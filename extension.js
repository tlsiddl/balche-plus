// 발췌기 v1.1.4
// 메시지 아래 가위 아이콘 → 그 턴을 꾸며서 이미지로 저장
// 이미지 변환: html-to-image 1.11.11 (MIT, https://github.com/bubkoo/html-to-image) 내장

const H2I = (() => {
  const module = { exports: {} };
  const exports = module.exports;
  !function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function u(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function c(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=u(n=t,"border-left-width"),i=u(n,"border-right-width"),n.clientWidth+r+i),c=e.height||function(t){var e=u(t,"border-top-width"),n=u(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:c}}var a=16384;function s(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function l(t){return new Promise((function(e,n){var r=new Image;r.decode=function(){return e(r)},r.onload=function(){return e(r)},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function f(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function h(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,f(o)]}))}))}var d=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||d(n,e))};function v(t,e,n){var r=".".concat(t,":").concat(e),i=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t){return o(t).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n);return document.createTextNode("".concat(r,"{").concat(i,"}"))}function p(t,e,n){var r=window.getComputedStyle(t,n),o=r.getPropertyValue("content");if(""!==o&&"none"!==o){var u=i();try{e.className="".concat(e.className," ").concat(u)}catch(t){return}var c=document.createElement("style");c.appendChild(v(u,n,r)),e.appendChild(c)}}var g="application/font-woff",m="image/jpeg",w={woff:g,woff2:g,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:m,jpeg:m,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function b(t){var e=function(t){var e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return w[e]||""}function y(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function S(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var E={};function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=E[e])return[2,E[e]];i.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,S(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return E[e]=o,[2,o]}}))}))}function P(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,l(e)]}))}))}function R(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,l(e.toDataURL())]):(o=t.poster,u=b(o),[4,C(o,u,r)]);case 1:return[2,l(n.sent())]}}))}))}function T(t){var r;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(r=null==t?void 0:t.contentDocument)||void 0===r?void 0:r.body)?[4,L(t.contentDocument.body,{},!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}function A(t,e){return d(e,Element)&&(function(t,e){var n=e.style;if(n){var r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):o(r).forEach((function(i){var o=r.getPropertyValue(i);if("font-size"===i&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}d(t,HTMLIFrameElement)&&"display"===i&&"inline"===o&&(o="block"),"d"===i&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),n.setProperty(i,o,r.getPropertyPriority(i))}))}}(t,e),function(t,e){p(t,e,":before"),p(t,e,":after")}(t,e),function(t,e){d(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),d(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(d(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function L(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return d(t,HTMLCanvasElement)?[2,P(t)]:d(t,HTMLVideoElement)?[2,R(t,r)]:d(t,HTMLIFrameElement)?[2,T(t)]:[2,t.cloneNode(!1)]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):d(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||d(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return L(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())];case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return A(t,e)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,L(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var N=/url\((['"]?)([^'"]+?)\1\)/g,k=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,I=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function D(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=b(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,C(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1"),new RegExp("(url\\(['\"]?)(".concat(f,")(['\"]?\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function M(t){return-1!==t.search(N)}function H(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return M(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(I,(function(t){for(;;){var e=k.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(N,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!y(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return D(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function V(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,H(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function F(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,V("background",t,r)];case 1:return e.sent()?[3,3]:[4,V("background-image",t,r)];case 2:e.sent(),e.label=3;case 3:return[4,V("mask",t,r)];case 4:return e.sent()?[3,6]:[4,V("mask-image",t,r)];case 5:e.sent(),e.label=6;case 6:return[2]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=d(t,HTMLImageElement))&&!y(t.src)||d(t,SVGImageElement)&&!y(t.href.baseVal)?[4,C(i=e?t.src:t.href.baseVal,b(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,r){t.onload=n,t.onerror=r;var i=t;i.decode&&(i.decode=n),"lazy"===i.loading&&(i.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function q(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return U(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function U(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return d(t,Element)?[4,F(t,r)]:[3,4];case 1:return e.sent(),[4,j(t,r)];case 2:return e.sent(),[4,q(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var O={};function B(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=O[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},O[t]=e,[2,e]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\(["']?([^"')]+)["']?\)/g,u=i.match(/url\([^)]+\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,S(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function W(t){if(null==t)return[];for(var e=[],n=t.replace(/(\/\*[\s\S]*?\*\/)/gi,""),r=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function $(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=B(t.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push(B(e.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){n.insertRule(t,e.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function _(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return M(t.style.getPropertyValue("src"))}))}function G(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,$(o(t.ownerDocument.styleSheets),r)];case 1:return[2,_(e.sent())]}}))}))}function J(t,r){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return[4,G(t,r)];case 1:return e=n.sent(),[4,Promise.all(e.map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return H(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\n")]}}))}))}function Q(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,J(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function X(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,L(t,r,!0)];case 1:return[4,Q(u=n.sent(),r)];case 2:return n.sent(),[4,U(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,h(u,i,o)];case 4:return[2,n.sent()]}}))}))}function K(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,s,f,h,d,v;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,X(t,r)];case 1:return[4,l(n.sent())];case 2:return u=n.sent(),s=document.createElement("canvas"),f=s.getContext("2d"),h=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,s.width=d*h,s.height=v*h,r.skipAutoScale||function(t){(t.width>a||t.height>a)&&(t.width>a&&t.height>a?t.width>t.height?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a):t.width>a?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a))}(s),s.style.width="".concat(d),s.style.height="".concat(v),r.backgroundColor&&(f.fillStyle=r.backgroundColor,f.fillRect(0,0,s.width,s.height)),f.drawImage(u,0,0,s.width,s.height),[2,s]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,J(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[4,s(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=K,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,K(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=X}));
  return module.exports;
})();

// ───────────────────────── 기본값 ─────────────────────────
const DEFAULT_STYLE = {
  width: 630, fontSize: 17, lineHeight: 1.85, letter: 0, paraGap: 0.9, padding: 56,
  align: "justify", indent: false,
  font: "pretendard", nameFont: "pretendard", localFont: "",
  text: "#2a2a2e", dialogue: "#1f4f7a", italic: "#6b6b76", nameColor: "#2a2a2e",
  dialogueBold: false, italicMode: "italic",
  bgMode: "tpl", tpl: "plain-cream", bgColor: "#ffffff", bgKey: "", bgFit: "cover", dim: 0,
  panel: false, panelColor: "#ffffff", panelAlpha: 85, panelRadius: 14, panelPad: 36,
  radius: 0, showName: true, nameStyle: "line", showAvatar: false,
  title: "", footer: "", divider: "line", showChar: false, showModel: false, modelCustom: "", showMarinara: false, footAlign: "right",
  ratio: "free", scale: 1, decoColor: "#ffe066", texGrain: 0, texCrumple: 0, texKraft: 0,
  tplTheme: "", tplPick: {}, tplPickSide: "left", tplPickCorners: "2", divSize: 0.5, divLen: 60, divAuto: true, divColor: "#999999", stickers: [], hideTplDecos: false,
};

const J = "https://cdn.jsdelivr.net/gh/";
const SYS = "system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif";
const FONTS = [
  { id: "system", label: "기기 기본 글꼴" },
  { id: "pretendard", label: "Pretendard", files: {
    400: J + "orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff2/Pretendard-Regular.woff2",
    700: J + "orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff2/Pretendard-Bold.woff2" } },
  { id: "wanted", label: "Wanted Sans", files: {
    400: J + "wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/static/complete/woff2/WantedSans-Regular.woff2",
    700: J + "wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/static/complete/woff2/WantedSans-Bold.woff2" } },
  { id: "suit", label: "SUIT", files: {
    400: J + "projectnoonnu/noonfonts_suit@1.0/SUIT-Regular.woff2",
    700: J + "projectnoonnu/noonfonts_suit@1.0/SUIT-Bold.woff2" } },
  { id: "suite", label: "SUITE", files: {
    400: J + "projectnoonnu/noonfonts_2304-2@1.0/SUITE-Regular.woff2",
    700: J + "projectnoonnu/noonfonts_2304-2@1.0/SUITE-Bold.woff2" } },
  { id: "bookk", label: "부크크 명조", files: {
    400: J + "projectnoonnu/noonfonts_2302@1.0/BookkMyungjo-Lt.woff2",
    700: J + "projectnoonnu/noonfonts_2302@1.0/BookkMyungjo-Bd.woff2" } },
  { id: "dandi", label: "부산단디명조", files: {
    400: J + "Project-Noonnu/2610132210@l-2/l/%EB%B6%80%EC%82%B0%EB%8B%A8%EB%94%94%EB%AA%85%EC%A1%B0M.woff2",
    700: J + "Project-Noonnu/2610132210@l-2/l/%EB%B6%80%EC%82%B0%EB%8B%A8%EB%94%94%EB%AA%85%EC%A1%B0B.woff2" } },
  { id: "chosun", label: "조선일보명조", files: { 400: J + "projectnoonnu/noonfonts_one@1.0/Chosunilbo_myungjo.woff" } },
  { id: "kbiz", label: "KBIZ한마음명조", files: { 400: J + "projectnoonnu/noonfonts_one@1.0/KBIZHanmaumMyungjo.woff" } },
  { id: "dangam", label: "창원단감둥근체", files: { 400: J + "projectnoonnu/2511-1@1.0/ChangwonDangamRound-Regular.woff2" } },
  { id: "galmuri", label: "갈무리11", files: {
    400: J + "quiple/galmuri@v2.40.4/dist/Galmuri11.woff2",
    700: J + "quiple/galmuri@v2.40.4/dist/Galmuri11-Bold.woff2" } },
  { id: "limgul", label: "Limgul12", files: { 400: J + "projectnoonnu/2601-4@1.1/Limgul12.woff2" } },
  { id: "leferi", label: "레페리포인트 (기울임)", files: {
    400: J + "projectnoonnu/noonfonts_2201-2@1.0/LeferiPoint-WhiteObliqueA.woff",
    700: J + "projectnoonnu/noonfonts_2201-2@1.0/LeferiPoint-BlackObliqueA.woff" } },
  { id: "mona", label: "Mona12", files: {
    400: J + "MonadABXY/mona-font@07029e3c1f4e3491b0ed707b27953d1ace78d9b2/web/Mona12.woff2",
    700: J + "MonadABXY/mona-font@07029e3c1f4e3491b0ed707b27953d1ace78d9b2/web/Mona12-Bold.woff2" } },
  { id: "monaemoji", label: "Mona12 컬러 이모지", files: { 400: J + "MonadABXY/mona-font@07029e3c1f4e3491b0ed707b27953d1ace78d9b2/web/Mona12ColorEmoji.woff2" } },
  { id: "local", label: "내 기기에 설치된 글꼴 (이름 입력)" },
];

const DECOS = [
  ["hl", "형광펜"], ["half", "반형광펜"], ["u", "밑줄"], ["dot", "점선"], ["dash", "대시"],
  ["wave", "물결"], ["dbl", "두 줄"], ["strike", "취소선"], ["box", "테두리"], ["emph", "드러냄표"],
  ["bold", "굵게"], ["ital", "기울임"], ["color", "글자색"], ["spoil", "가리기"],
];
const SWATCHES = ["#ffe066", "#ffb3c7", "#a5e3b5", "#9fd3ff", "#c9b6ff", "#ffc38a", "#e5484d", "#2a2a2e"];
const RATIOS = { free: 0, "1:1": 1, "4:5": 1.25, "3:4": 4 / 3, "9:16": 16 / 9 };

const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>';

// 그림 장식 (사용자가 그려 온 수채화 시트에서 잘라 배경을 투명하게 다듬은 WebP)
const ASSETS = {
  "cherries": {"k": "st", "l": "체리", "w": 161, "h": 167, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "tulips": {"k": "st", "l": "튤립 세 송이", "w": 380, "h": 122, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "violet": {"k": "st", "l": "보라 들꽃", "w": 140, "h": 181, "g": "꽃·과일","d":"data:image/webp;base64,UklGRjwYAABXRUJQVlA4WAoAAAAQAAAAiwAAtAAAQUxQSNkLAAARf0CQbRu6wbZHRMzX4/m68LZtuyO1tbaP8xzV3cDMVchBYa61CpCjpLU1KDjbgNMMkiZyTkjgnK3gbEvCOYOCsw3IURFpoZyjo2iabS0lBB1WlEToMVZeSxJd14caY1R1QUT/JwCD1hyGIXFRyxlDgX2S/6mQDb45GX5niWVZVlnJYLJ/Iv7ohOLisqe27jh3MFiymVkS71074aZlWRLxSPDsj8OSg0Si6Zan9pN7SvAWUjUDYPYQidVvbuYuMQgOUfosAHafQ7xlRbfjojGBs3uJqhnM0gEip2VblqQjA1czQNQRhjmtn4hiCUcWCdxCh4jOZ9bLWRKUyJA0bQRuvWuyZb2UcYRQNSDwPxARVVtWbYYolXRkIwJndroetayKfkFxxWMscNE+17uWVdTrEOfkbgwheAOuzwst6zAXnJPItL8TwiA47WocZhnHuBAOpR86h2EQ2qeISLQMs9hJnuZO/OEQBmVUsrrEsgYold7x3GhrcNg9rqYSqyLrtK9e9eyEQhagGyeqzBOuhvHFixy+Y3vis48/fcgIzNdOOqLADw6RqC6uXLry5/3JZIJz3hgKyCsOOX9RrXeInMtKXvnsjp6+ZIpzzsWUYNRkiSjNFLMGSPDzSjZ89mZ7JsM5EYl4OBD/Ru48RWmPEGtKyra+9U1KOA65+V1BME9LxinM73nqz0WzP7tuS4YLkvMLcmIWMwA1JJ2hwEL+8LDi9c/dF3McrhCX5aJ8aazlLGCJrEFVvrLEqlx2y5EE55zL6o1cnCCijjz8vWyNxh3Fxn2f/ZjIcM6FJH0+clhO7l3h/5I1M0XVJcOsj2Jt7UnOOXdIkPgzclknofn/J2tQzbx4mN27/bnrbn6gk/MUF/xFlpNWR0JZ2Qwo68616pJzDQDT9vNUe+wFAzk9QHJHdrlq4Tns++0RuG/Yz1dPMhAM5dkao6OxCyAvvf8M5HqPh+YSpvgq3PoiUwSxzkPjik+vZ5IPrK4IAmxn9YgodYnk47XVCPQxT9QRAVD1eXckWDMdTzQFwJId1Qi2+aO3NQzYtyMvYKg46qnDAE5UI+hFN/Z5SUdg948I3vuOFycfdfFI4GafJq8ijL2PsaCZJ8jzdKDzUgS9xvGUzkN57KzA7SOv4i7giw4jaGaPXjrZfocBHHocQbdP600fXwLAPDUycDVZvRlwlydDwXP0GiR18xBUq9Dyp1myb4yeafhmPrl8xdujmauOpCnZGklnnpa5aVXIr28yRJT+E3NxV/p+R9LssrcxHbOTnGqfFjnkTv+RAdGuLFH6kmhW0uCqq4buV0RE+b5U9pG842wAd29KvnAOcFIy3bV3jE50wDXdD3uzo6A1YQBWIQNwUDLSdbxA5wtydxg+LHJIsxrqmQ4RpSMAzO6wzjEJRXxYS7oiojKPEdHjDEDNDqZhn5KN9GGRo0NXqlDVT/S3ALBkLjSrsrIrfVin12GoUPlm9irXvst16hzZDB/W6tFwDbCeGa7Dw3UWkPwJb+U9pD+XaeDgfFdXWGIWM+ALRYO3DeSxI6yzpBmAHWOuyp+3vxPGWt+iA17oEp2ZOxlQ1QQAtQkiahq2VzGPefmCPDcZGtFYCKirBmD2kHvuIcVkVnT1tYbOv3lL52mYXRFgz+8B1JC8X3HJa2081RLROM49iTEaOJIPHPwFgL9TKMWn/URE9Uz1VYJ7oek63/0C6IkA+B8v6nxV9MNuT81Mo3UkzBgDcNInMVaF0icHvKRDGnWTUdUEAP/r1wwNmHOyHniBRlU9vnjMdcCvBqYB831HT0zRKN/JDoxztfpEYoQO7E2OVjoeUkV3sGO/cs30iwq0ULHZ0eHJsSq7rbCnwGUP+NQR0kPph/0KQSK5minMrpLusAuHfWqG16LXuiWCKJXqL1Cg8/puQzIr689UT7BvXLpte4KT2L6Zp6pVR57fziT4xvGlwBtgFhffuGXVQ+Mrl/K4oTi0rRFye2nWh2bmh7uokAH2Rv4LxcHYYwqUPjXgSQxHbkuPzlPsTU5VFdVmPT3GcmS/lojIWpNjVdYh8ijeDSFX9+y/S8FHqqZlPTwy0UDOS1//PCL5IpWn+p48ViOIpRsfVoQV9mkv6VAQULs97GptNxR1jhcaFQj8MEaymikOkOf5wXipkbnqofx/bx1GIOzuPAB7pyvMU94oEggcGuu6UjEt60N+MBa+B+DAOMXdjqLh/1UFwShPhIBDv5eZ35By3J6A4egvgMMjZdFeVd7MoO2bAnQWyGb3K5qZnVXkB2RmE3A0X/ZNMuW4xHDg/2TpUEDs7pDZnScxNydauhwiuhNAnawB2mbZhKuvnlBy9UTLG47n291hSXTLtj/etDnZ/ggDgB8kV2iVvd7WnkwmY7H4p+cyT3tHRmOGZNrW6w2UXjOBwR3d7JBI5WlUvLHfIfXO269hHuouL9/OJIufN6Btf9j2/PVQlj213yHtdPJSD9EXqxrhjm6+GB7NskIoq9o4eU6H9bBlTr1k0fMhL9pV+8nH+pDe91sfd5mbz0IuS3/0gR5lWmtTkpceYTlB+WkfxCVaC5LTXZuGI8eLfKB0WKdOUrPKyJX5/z7Q5TpViakAvr8TOV/oxxpDw+67Aoh25+fOHvBBXKCB3t8DXzSy3OH/fKAGpnFqJHD8QgRwneNDOk+j5xcobw8HYVbWB7pCZR4vYOvmWUGwT/jRrHEi3zp6OfOl4oFbb37qgQdGK1Dr+CBCqqNn1fbnwc9pfSKeIBItkxQ44gPlK+yusxa3MwCmxfQqeomEQ0Si/WzFrAEfRimi3WdunApXWaFWxSZyBOcOEdFfFNEffZiqqEpMPPELydWjdewfY5yIc9Iz5wx4a2aymuRNbYZsAtN4JZlxiBN3iIQzQoHafm+7FDNTS6dDNl6joivFOXFBrnhIo9tbh2JBvPeXssoSVcUm7nYE50Q0D2pzg39L4v1hWVkJpHblpowjOI+3JTkRpYdroCbrKa1oTTVAXmS4zJuWbs0IEpzveO6NtiSP/wna3zh+/YPze4VdCKBiaSzBBSfiPNU48Zqb7r/W0LM7/ToowgrLYrina+eD97/Rx4mEw8WjDN5n9XnoUBybD5VhvtrfMonBXE8OkeBO+gIf7I0edkF+cpzCtKzX2t45EwBqBohIOMJpNrxhsaPXLDNPXajxQezhENzmYUEOCSJxoQ/2Rr0mJon2D1e92v5QGPLZWc6JiEQT8wa7UyseklQlI4rZiYfDUBb1yIjn+4DozzqpsyV18ZAs2vNCGJrrOecucbkfiC7tl4iWFfxR5vpipyHb0HImdGsznDuux30BKj9sa499dtsw83A85NpXzyQzY+dD2z6aTHJXPfMHKC4pZgBqMr9wHXwMbrPzEaaHOcu2uGi14Zf6yBWuI5MlC1dH4NG84Z4uQSSacragydUzxmX23sm8wCzawAWJXaFc2YkQYPb9wvXljjOZVVzItIDao0KIneFc4cgvgPJMPgB7/yPFN3284tNnJzIt3N2W2f6okbPWycDMZATAwh0XvZZIJjmP3860cM8bN12MnM/8nGFBPASgs+XDrOBEROJOQwswjdzZ20JoXc2A8mTLAKnv9BDIn/Oxrx7AF0mHdPMC9/0IdngqgAOcdMWUwK0dxXrGAjhE+muMoL002e77BXDDaQ/pSNCqGisyeajqI6+jghZNPJkMmT8mHS9PBM3sXb7TeDn28CkvHaGA4USs3vzpReNfvdAvgnYsOWVWLM864GlU0A5lRnx/F1irpxFBO8gndkeAGsfLmMDFF88FYPZ4mRG0f9nVOQIA1nqZH7SDO1eFXNFOR29N0I6n7oK0fAMfTL3ps2WwX405Gg0BM/viIQVQuiXDHVlzwMoHHoOufd+bPw2OmcnhWoBZ9NS3SSd4XzQaHtxlr2WpIWCH5sLXxU7Qei73B8efCFa0v8CnmVOCNTMe8sk8L1itTfCbBevgZN8CfmLkkGAnIkPCzHY2JOyZiyHx+OVDgtldMCTUJMNDQmsLGxKOVWMotBMjhoS6eGhI2DsXQ+KhMUOCuSw8NFyDQAMAVlA4IDwMAAAwOwCdASqMALUAPpE+mkkloyKhKZMNkLASCWQnM5+jLNqMxAGKBcgDvAf0n6AP6A5s39VsQh2fw3Y9kLSD1yaScyglu2x6O/MA58vmc83j0vf4f0XOpd9AD9VfTr9mL+4f9L0ps1y/s24DZCNSLmbmVOkhZvKqjx/1/lq/cB8RtC3+qf7PgMP1jcsjMoK4O266bYwwGtwb7Qx8DcYbuImzD7Nvv0O3mjBd/B4t7Hy0muvpQ2etOvw7X2tnn6jzMzGNXEPK+ig6aW1f7Dd6/UTKXJXpUL70O6eIbqWZ6Xx1/W/C1ByjMD+sj5jltQLh15pxo2aQMphQTQmWBGv0geFsm7yd7mynYs5fMnec4pRSyJHhQWEt/QWMNbNJ+WncMR5LKAsTK1fd+7x1YMWDbe18VPfgL9HFN0dulcQcLYjuIYy6bPdqR9P3QC32Ksahv0lLrmoq0hNOajN+7ttemDfsi66Z6S5/dKo8ufU+Uh0ve6VskvnIhimk0mh6eCVSY011xa66pftPASfS7LeQcMWhWUYkhCixIub3j//T8wU7xw55lqZ8FnIp2AlB5sFtKfJpCOEUxBy1F+bHCZiBulliF7iVSXbrJz7414T1Kr2GqR58kb7e3ScRCKER771N7VpeAAD+2R8ABeZ441qe+VewBJ8gKlERTM05bCsIeFIMTfUY/3rCSHrXsLvFeaLzoqbJ8CeNIVHI8Aar6Mu8fY2G5kUhyi44/c5KwBUkwcaKqaFoW25jfKySsA7CtN5k4d1Utj4PE2JQyeJVd5TYo7e5f6S+WPnlpkREKvWc54JmMh89d/hTPdNlI1NkRurowyhKPNfM38L7zcgzJXC+5jEfYKAkfgqKEs3pRP+KGjnirljopF3V/pSlT4bZ0o5SvEoE7+9nAjUWinhy/GcbwuSHV74i3GRGlLSoWwj3OS+EaHSCSlQZ1H7FpERyTGW1R1tUdQ4PhlUx4p4/fcNVWcDnNTo/bGYQHQsU+YFas/KYHuXxoaRAWH7stapgAYwiQTsQDUYpiU4jxFobEz46/XsIoTOX66i5cobz8AEIfksf7KPNkm9oukOk5OCMFnWspOo/s/xONIB7lKgTXmZKsH5vQ9JLIZfW3MOViLjcZ6niHwhdecJAp7kQ6Kb/a0MvMtJoeAaSbJo3H+bTbIbA+zMhxYBGc2v4Ub+LT0N1H/JF9cF+PlGg8Ra03a7j+4G/8NRB4vA7BJV4U3W4WcofdadOeIipZ89qhI5WEcSPfuhKy/gbZtyqKKfrXu9FR7FWiyR6oEfe09c9vellkv+Yn2Po2wYLLGC7HhtWoOcwK3fnFY70qszI0CiIw75aKrYuPt89RYyJzPZmPEbG4ESNfV8wmi7fi38HzeFYyYaXtMb7n+S3iInI86odOhsf7ky37ipsjeXpWTC8gFsoNr9Hypw/AW9GB5f/1CkZ01KJ+vMitnxeGCHfyaLb89ez0Qklki2LIP/Q3HvabTcx//0xv/9DLPZkmGKnfs5kbgnT6SOOlbHoa9y7oXeXx3rohvx3P4Xu1uBWH2javdktA72uacq7PaNS00A0QQugQGqN9Yh+3vdikLdYhb067HnaJPOSsWMAUaL/f0amC4XGdN+eI6XAPN79u3IPqR7Rx2PQnCqvX2nAK3vs2UxGzduWnoGUU5FOfBN/5wxTHKLe8tXClMbF1Jhd8A3crE6euy7l4XCD0FZchmAzbErN2zAoJSmFo/Nm4dnsMWlkZVSGsnMaNpEVZzFq9+Py5zpHi49B/fHqvW9FY1AoEm1brD/wv4Bj5ijvF/5X4DDeQi/F+8KVmLJU3/c3i0lPm/MivPbEtyc7trsf1mTfRbtE4u4pB453SH6QDlbK2+9/t66SyBJbmIoL0qwqqO1Zv+TPdGFlXQSVhZYaEl8GnDc3lLT/Vx4XHFOv5+dB3SZ+tFmrTnaY5o1a1z95kqHFv3tXdThDw7BNI/p9Fc6KfuJPyPVSuiJgI2ZFSNNGcHBTvvhh52FwQ3h9zgRVc+vwMDPLqbkQVi+jKn6YQg77b+z2AZt/WEiOlEMXPzs8ZRgsR80GAIlzYdHAmmAw4qlTgBpEfoGWhw72KijYdOT+Lfb7/VMJ6QcEj5iO7R+VVJ+YrGt/ZGHrVDGW9GDyNx8VE1ZfvPiQaT/C62KcQ/tTQAfwShdq+t+/R/rmEabFaa2vec0929eE0bH9vARZQZVzzRRrhN38J6Xcn1TqvMasa7T+ubY9kHIcblxRBPk0qIHzaPJAG0Xd52P24ykxTIe0DhSFbjE7hF/KwQOhGkDTqGhvWA+Eg5KDUCi9hdLOveRj4WOR7zv39z6YoW1qJb5uotIrBCJx2y742t7Ti1jjYrrW6/rxpl9ip5tlkFkxbJNfef2Up8P/Uv/FB8BYx/8v/oF3Z9RbmI8AbcBEbrqdlp6HAe0V7osVVWiYul6IUVwHTWzmh7b/XIA9dGi6R6sEbLLHVu7tqLMNqZKOMUvQCL5krFh0ec892mqa9U6auiSEg5jir78E/mFXyAEU7EKxw/oTSd9ShfhvBj7B3rkUkRDMMKwE6ff2AX3nrV4IHlDyYViiymEWQsQnlHKYpz1t3vCHrtoHLBRHJve1a+19PQKbZYNnOSaH8GRsp5ROTCP95g8sYHqIOhIQrVIXmod5B0jnVyKe4rUlk4F3pLKzFGm+NJU2VKq1ShSLxi6Quri3jEpu4AQWqewIDceeefIBCtytfR9PhfRZkE/Lkf/ZPjTdxGTpLOa24SVJDjkAFfYGxIj6V0fttUlFiAwLcDMefKkOEE3rY7fRSeHop72Th10pm5AOM/dMqG2+Grx+oAUeYmZBMwSrh4Gvtv8jCjmk4kKOkHY/71n/bH/93EfLoUmp3i1oNgs2A/L/4QTKrCwtwuH4J8IN8BVdKDr8FAYOQEQQLhyNhhyzFl8qTiNfninfEPxDyV3Yy/0Y8aF9R+E8E+je+FqwFlhDVa2Utwumd2mle+ro6RUfr7G0+GgblRe7+5UrwwzVrqtBwYIIiqpa7Zl5BwurXE0WAmaBfOj/G+QE9KMMcHg+LVvbsw3hAr9aV2+9h3ALgAg1veoY10sz9e/kI55+xXgV9xrmeuaHTgVu5vY9PIem1afAX/80X14kzWQ4UHQQr/VPSB2FTPrAat8l6h/sI7cC8AZxHACsnGAnhzATOvs8mqzEugxK4Di7KOHreRsoNtvw6RT0yCauwzxtT/zYCjtPFslOCGquTdAHv2JfFafkkx5VqJyBNLb7AP5BlcXq0cSOYBq8Stn9EsLc8go6s6bZZU8r+xUHQj+YBpKqOE7JYehT+6peFYqi+M/CH5sgUUysSp494paH4MnQYRaKZRR9cMGvBb/P38y0eYWFFNRA1VwGkECwJYRGntlTAN9Q11d+7c7UXaNQrAsKx78/4RMebzw2DkY2Q6tJfZxY8BdWiOYflj6C1DCesfAMXPByWPQ4mUmh1CHXlXWYXR6NoAOQ9lUpMcAi7pQyIr49pgvIAL2O15edWxQGfpKONybHVtJE4+vxb4k79xEWmSU34l6AP5tlbHyL8vQANTofx8v9zoK1jzf0YkuFns62sZE842ednnBPirNjhndDbX0rmi83Axgabt1ZlFIDSut/UdYQVgXtFJ3aPfVrjZlHU+vrJWh8e5H/GToPny7vEUXK+oaljSdnDCFaZZza0SABDI4mD1bRJEfrMjV7KwC6PhLws8XmPrqP+ZLqq65pEun9Aw2BNDHdHh5zpj1ePX/iSSjfo9pl17u/tPma/oB9yzrusGUhQABP5H22VPOJn/Mydi7pS4Xy0ii4nplv1cc/7D++ddly5sTmHUdYGHR1oD/ixSd+ct9fDIjNd/RPdQluTSGkPfK5fgEaYD9rokf/llgOxPatjBK65H/kEP34b/cwYkKiot/yIAmLe/hA//Hb8AGihvlU3Pfx8t3621v+wq29/dudeeeLF5zH0ft17ylpp5Fmf3/9LYL4/5pmvwI/kNjp960VJplXsdueY3M9rpuheTywY02u3TI58bhbZVwP/9dEB9I6YiDvXEwaMb76RncU9I3mrVNJG3SWpKQmOM5NSD4F2CsJtJYevW//Oc4eYDXNb/aIb7Rkz751x1buuxvISzu6rZdcyHKUZ7ai4VYacHA8cjyiTvmkLwns6UZbgpdXIcDI5DSYg+QAAAA="},
  "flower_sprig": {"k": "st", "l": "꽃 가지", "w": 354, "h": 102, "g": "꽃·과일","d":"data:image/webp;base64,UklGRiQgAABXRUJQVlA4WAoAAAAQAAAAYQEAZQAAQUxQSDENAAARf0AgQNGE8P+uDRGRuJgHe/z/qW2bSQqMN8kp9wE7KdMrKcMDoTJzO0yz0LjsZlCGNGVm5gbGWxpoxhAck2m8QC39VYyte73su9+ddNb+jui/RNl247a5kux4awESG0F9gfC3c8jc5bYPtxy77ubNmd6WY2FpFF+72OvpaDmmoWNcz7O6L9ZyJAbRNpEfa4NIu8uKoEncSG5FSOtkRfjNjvwxQkjvbL23Q6AdvEQOhEB9LMdqhPg9nUFh/mM5dmLaPs7ndTPGZIvSGMUlc+j4GHND5MbrGKgLDz5EGE/wYl1RjLC4Jxe+wlnFg78IiTmxJohWTg96O3PEJ3GottpwTvDBfgch7UeEqqP4ocVwyFY6zg4+vIGI4z/8QPeYT4bO84V8h6Ra4kc/br9EL3BhIUKI3wSdIvgvPyZTWTBswTjjfB3CRH3tgoNiUQST+c1OX6pLtVxt9fYxzE2IEyb4aE1ubW+46NJxnuP30JnGtyh0vCqaE9jMSpV/hYWLBv3uNs7z/L4SS5uHACaM0Zpomg6B7jJHvX+AknyDs5JHeckWXk6bY9irEUgXw4GXIWbv5PaQGGD75UfmxNg1MP2McgM3WAleOfD6itzGNDHKtzg7RBMwK2XJt/ACIJqhFukDCvfkgUuFcyUqqdnLc0bHgYLcYtBAFiMQhYldVJ9LOX8NIaQVU0o4+36XX1W9xWNBq6NbcGZBwdiPCU80yCIdZJSxv0U7E/Y2iiSZLp0IdOMhpn9OCON7WAScjlr6rHWrasPnBE9ePDyWDUd8SO4MmD5GmLHpqYSbBLOcc6OAiALnjYxWQAUfcC6GhNEeASLnNaQ/Bxd+mKw4V1sRahjPEtEu1VYWDhWnB0B6C/ZlBZu7M7HgJ1U7ij9ol/yqulUCn/qTrt+CEHSOIEwHVkzrDC3NvDEsqdpQ8kz8EYWOhuFJbSB3ZdboCHmfhoyXMgRBUMR7SZF+g9LOxwjBZy9sPu6AwoC183f6Y3AhxUCjxFrMNg67BaqWjVuNNpG5ugIZAHgBMAnJQUQblGGikPgDVd5RpCZ6Vzhm6HSqRSq3yClvAkezhb02+ECjcx/Q1wNS7tcMynac9rlOl6Ud/iKD0rx5Q2N4iGZIccThBy3bQKp9HdEB5iWZ9AF7gIo2X/pIZxiBl+MwEgP3MFsOXEBSwoGxYzKV0zqdV0WSUlwC+VONAtbtS90QYNCpZKyIpWuY1QQMkTJlsI18YTIfIANkrMTDbRmDZJi7vkWf7jp3VV43UVBOYfUH1e0YosnpyiPzJEy9oEH60NdgDOwA/BQb1PVur0enGX8H3IS+p+AbGp+6oXzzGJs9mVK8NzFwN66VhrSj0ViJbgxfDI6cll0gYpmfgSkkX4eMXN7v3jpm8NKf4BnsRXppM30G5NSNB/PiHOUSyG6drnoUbjeqjtB2MVSiG0TDM0DKBbf/VQx7G8PAE8hNdwvy+cpxYa2T3tUByUdAmbEVYjwh7MwD+d0/joF9+Xsqz5OZOKzKSHk3QkbPXljtgZBKeNFHOo3jEjlxdTHyuaM9RFzdfUGWEkbIJE8NkiZpf+FZyros+YJbB6nqQPYSwlTHvWUYtFII5xpNVbsQelyB1fBtaQ9UmdtDFyCFvKRGR5p3Sw9BgM8yP5bOx8Hx/J062nLD8Qk0TUUrhpLi/Inp2/tt45xQlDO6ipBKmlzSeehsGCdBRt973RHsIuXL3jR3CD072rOcBc6cbtQqwxfFHOC1HjaoW6mFecwEXrU5mkMX8sYwRbxqKPvJ+zcWtxc4HYuC/QTmFNBFhsRRMcs35SEzqCOklYpMKwytkwgMX52b46bkd5S17x8gL0DY8Q82mPC2/U0UPrZBijDmszf1R0WOOzOBUeDrNuaK683wy8bBbYaZbMcyhDYKav3B8y6S6rUc5buj2RjD1OagroES28K0M/xD7W5HeFmrQVuk9iBII8meqx14XmLiD6+I1A7JEZ2hu3hGD+nfPSlg9JtS0q3Qpb8iUrthVbipAC0z3rcBpPw4EppAjB4BIB0CU/SuH2m9xDcNMlJOuY1UvTEWEhcnH39BmOc7z4h8kHFNBg20La7vSOmQVEu3McOKpQTe7DL/c0pis7FfS0pKm655R9Dbd1p6EOwJrTvC50tJ2c7c2YMGZV+oqys65C5pBzdDHxO+wdgq0vLH0qIYZYFLZ6exgyzPbPXUz4fFvY4FLeUm1A+eXjNcmTknZ87s9EHp6QmSaWTWqKrqqXTp9UW1bo9HP0akj8WBcGLBylffFTSCLu04RUjJvuhipGG4IE5f4ZwzWqIkxCId+WLFNTpCpdHY9Xn9oXK3V9W8Ho/XW39krGgO60in3TrEFj8obeMVfwlRP7zlLg7b5d5rvgmOpsYO9HOITRDktUz/UVV+99CwbMqjWtlHryY0h01TPhesxjSb+ZNWcnjzilxnDWEhvmckc9IquUKTiAnY4CoZRvhSHF5BjhFCP98aTZU4KydnecGPLJSElyFJBwqH2ESYxf7x8syhYliR9eGIJC9t1bZgcghJ72jEH8+KxklsAyp9sE6rGicypAb/sxIFZW8t6ydVRYc3F5Qdm6soMImfbwXlVgR5n6thvkRfSGsTTKgCEEIMveIZZXXz46j7wPbz/mcg23KkLbvk8ugqY6pyq6q3vnjeQMrAfnKcCCK4Po79nuJhIku14Is1vkPB2O5M2V9ROMZGDbkbygu74wxcFnLR+ooXnU2MT8UVFZV1noYjc+NAD/WPpCh2wXN0KCjHSaj0Mb5RTHI3tey9WLF5TjfwSQ75w4bDQ+IUR+rGn9T6w3np6YMS2hipTps7a9OhWtX7NFBOZ7ofFkVIh5k19S9S+n7JkNSMT5S0T++8ErO3scZduXmoSBm+C3XFhw7V6L4tY8KOvGQ9c/kSnS4pqdkHaz2h4bApiiNtQwXojI5ZF90l86ih6w7AE0b3eimfUN/cWOuvP5w7etCghPj4UKCdlXOxwuM56mypxxxLSJ73DWI9uiYPiw+Pz8ZyteHIikOXy4vzJNz1FcesTeX+hvzu9GDyewgz9ufl28Y69vYNl0PppL6uoqLi8uXLFXV1dZWFOaNtSypwJxV3d7zJzOPysjibEpItaVmLdvRSnaf44KGCFSsKCg5ervCr3nqmumW1sV1cSuXKvosvx+8rzE0YmDY7x1kQPpzOOekJtpCsteQewn7pNjOr5LU9FZFI+sW5y2vdXo+nvs7v9VQWFc5Nn30wd7CNYW8H6qYaYScieZ6eFpYdPOQnyy8lfJDTTZaRcuZWSpNMB9mhTM+PIyRN+axkbNronOVOZ27unNmDsSQ244eqI/lDRXavMAJg+1os9fpB11TG3dS3yTbG+taVAvhCc1FIKgOS0YKalxkUWBAktknghZUpH/xJ8ihLGtP8bCOcoXYE7n3ZIdyA8JXBCI4fPL2AWsA9QaEb3l8qQholIwi7TPlHbxOURjF5nv4YE02vAGFC3wGGFNS4D2Sl4GhWAWXkTxo6MtgUUwj/BOiws2MP6HgRSi0ACZ/ozMLqhlhoKHeIH4ArsUyQ5wV7q6r2gW5FeEWkcprpJgn7ZwT/Y2chUST1YAhazNWE/BdZxf2OLbh3ggEpVL2BsTnZr2vHgdHZ3RDLqFqjSPPYMt3ovRMnG4suXT6c105g7HkzzIbsWO/vA3YKTsAtpFGEIxJ3RE5TNeSNBSRunuiwiUyZ526qZk8evBTKNJUSMxk9FEZ5buBbXVQlZm68ck0jNEsO4hPwHVIRItxgDdzSz1ApexsflFw8nN+d5fa8/mxqK6miYPaBjfo2iXbtuwaG3QwdX78mX8m/g/EY0J/xXdNHCSGIpALKeXWYSL8ldooQGYe9jeVZ3qvDe+cLSVdNivsTT9DQPRgznRKxj/Eq5BU6g7FgPcHnI4TEANbGprCY8JIuYLy9GwqMj0LLFTwIJwcofbVpRMyF+1af6QidiBAy/GoDdWkGtD7+C9US1VFAYNyKi4B1dPpA7fZGiV5SrRRBXQ7U+n1SZLAm3zmEKsoZRDCFyIZQVk6+dPlFQl35vB/Y9vwDIc0XxbDb2AnWxpF2ISoySBIZjPMOyQvEWIJmJYMhLnXjMGDNp4HFyPvMBZUsROpxGlFZjaqM9w4/QSr09ldgarDEITcBrCJelLY3IWT8CLryb1D9bA2mBems6WiGtMm3VzGhRVmCUwjCVJtf+BwJXE52tQTfIl6WNISNVZbgFris5SX5VxCNohW+2QYxOQLwRVmAxCB4SycvTiLouDviodwPp8Vwi28g/S3ALvjmFV7Yg6D7WYCPIkLJm+BS3lr/Vhd+fA1xwlI0RvFjIWjOFuBPqAMbGSG52gpERiT83VLcjAyrz7BUiv0rQlLNTQALvVgp8GWhHvkv6FthpTG8xT8TJMpEKxAxi6q3cKZaBe/4SKg23zUdvtmxZGhk1Mef6uHeriXQiqMjpaI/67cGv1ePi6CQndlqibL2mz4RpUTyHSuQKUWWFgv7Cn+7h2gyAgBWUDggzBIAAFBYAJ0BKmIBZgA+kTyZSCWjIqEssk3osBIJaCdVXkTqZZ6+LqVxDv8AwDPTDaBcx/rlYxu01/APwd/UD+gORus2ucuue9Z4Xzs7r/mfxN8g2MX2bnp8RfWv6R/7ju4fMb+0P7M+8L/zP2M95P+S9QD+udR36AH7Kes3+UHwi/3T/vemZ6gHoAcLB/ffR14z/lvyG/dL2N9AOrHmufNeH3wX/LTlj2Cd/VAF9WP9R6bPYD8M/f/uTf9V5Qf+A8qqZT/LP7L+VH95+aL+v+2n3/ahX8k/lP+f/t/7wf5X///V71DH6pup7L75WUWWWhLcJodD00YGYdcqbwHe+MmHQ9Mu4/iEAvarH32K5PdPDVG15I6MntYMuOJSN3s3qUe+YJrf9zXgUTSExZGuWw4rcEaivvVRQiPEQQYKdMN8+Qb1Supe9TdWB8JkClpsZQNqhLlfnc9JfDsP4VnPS0naNrtJupjP2sVmllK8ysv9m0XP3UkV7M727ByWluOkQjh3RFKLt5Bj9WP6SrqRz63XjPyNl+6Q5BjJXKCp/McRzP0CpdP/oCGUJE5ZLNsNUWylRv/Qa+4vhypn/MeL9PydHNOuiSy4P4YK7TElk1s6G1eaLfL1MewQ6B/awoA3h+X4ZAypmJDP0n+ajLsMBT5THy77LzDsNY4aVt3olq3oIkIY7paySxkwmNIO9TkxRAZmSckhh/CX3epaZxYvanMKowTe76w6iR8P7L9/Mo+SMt/PzAnbInfvArXIMDHv34KCd9Cz4z1+PVnpl/OuP/0VwK5mETkFUwjMe5oxg/wSNFh92pBPFjPA0Y1i3oG1wivqi4uQCCeHCyVFmNt2zPEHRVQCmaOIyLLun8grqolhZYXOXEHeyxHwiuClj2exNH7ketQsH1dem4dniXX/h+DtZbqI+XElHxVEn5ecH2fkZRpLpSbi0q3MTyxWcAAA/iTgZGDVhu1oxbXJwq/qEjIFglOIveCD8QVvNa9LWQnGMPUuCOqBDuRiHA7ccj3y8oNOQPZEQwFevXE7K32rlpT/hv2NoLAzL12iAFyBjbc9fxLqLC6/3J4z2MgWL/Jiz40G0CfaRNcxjeHTJaCArliD3pDhIA0XpN/URFhelWlSMdCccXDuGWQeZr/ss8XUa6Cv2Qqs7KgNkCiUaOMx9cHryf/KZ//y+R/p0Sgf1pu352xeO3NO7X5dTSUJ773Y1wGDZy3nd5hN/Ia4gSSYtOMw4R9GOzi/M9SmoXcwJgWRi7+Zgo4vyy0eQ2+gBNee73USdjd0GZxVJpox3e1Ltu42/5DZQVEPREHYQm9B1LS4WRf6/SI7iD7BNtZ05v/3wjRtCXa0FOf9OUHdRRicurL/N+9OAes/FZjGL5fZqGTQ8WJaKF6ABcaIrM2eDnerDN0h0acg8dE85tNbypUPhy0/sm4j2C9s4WKvDx75+68D8z2zffX4m2amjpntqkXq4bkgdCwi8tfzhdri1mIWAXGukMvVHFiq9S+EUwLeyPboDCd651oWqcgJ+Lc7PJOVEO/FrPBO6vB/63MKbWbM5BLp1zR9TfAQ3myaUwIqm1brpcJ+u28QCeBTPE/Vncwb62u/2dDHgtv2vng/tHaxiC7CgK8UCHCAqxkoZu51qUBpLiSXu2ICOrTbJlCE7u5ZgG9doUrN2ibLCQTp+Hh1IiXTrsVlUcJ+zeThE9AmRN0XIp754zUVuZ9is71uxoGrzJxunL3wFkDbZlWyl5uFb/Xww0H/+g8G+j0jgcDeyjvnf4XcW1j4+tQbbSY/1HdaRbHJ93INlPfkIQnMDaQgk6jHjYsW/0gn0P6nCYvbkXS5vX1Unw8tHkNF4xFBAgT676rGUwOCMSprxb3MyTgEpboCOQZ2qygKg6tB/wNXjGZ4SxGivnpn1x3K7jsGQm3MoXPezycaFrjq9PQ/+WGqZx/ntLw6mFe1Eh0FzYMyesNvzErHvtjmeAt3nMrKfw6YXs/LnjSielciXun/t/xroMrbZ7IUmqg2HG/0uxPKih0d0LGNbvKw3IzzDkDx5z5nXvhRHr9T4cwnaR7lvlOvdPJyj7aHN4Jd6WsigYzVcdiNl4Q6Y6qnZWj9FBleETL6nB6MPJe9erBxJw3CGOiJAgUdgxGnLgwtzCAQJOsJWa1dNZC7uoQ7uJYskQZdiW3pal07TZNtKzLJHa1oBdPPCH4xLjl261uX6VRCXgRJUyezEbN/dP/BSjpyQreWSGZrPHRaWLTxGFpCpnmsvBX1rnfdnC0vA7EM73c77KSO3nMD1M0ZQmODqNcRqrUixA9Ncm6pTDsdNUv832q5JTA3QQGlZPSTlT2fmpsifD172e+1dc1tzpr38Gq1MBpFyCORsWaRbMJ2TcA3PnnJHxXX/wN8pI26Z+Cak3cMnXuKfk/LKhauNB9x/ax1+REmRsyjfNRRR9OKSXINzA4dj5WsWI/PaLAUywElI9OPQf2p61mgttQ9IEaPzkaRh2meKQZhUBjlN+xJXeC59CvweDi6f70+JQyP6F9sS7JrQB2NmDupbF/6cpoVmavfESYGO53tAPtbSV8/jVPdkYCUnHix6Rvp4ExXKYWNeZLXn0IK23EH2z5RJu1yvPe4Ud8adhMAZY+pnELQat/Zb3FEER8tlUtWbS/Zl7M1UKw4N4BQ3UY0LQOl3Ls0dMIKKtdYRlcNS0u4d3poJgcj59p80qVi0srkP17IpYEJPS5/F/pCDfkwtz+07D9tG/YJ5g6K6fqav76j7qVZZdCtaHM3ZgnwAHeS4i3WTAP5AZ7R60aTgiU6QfMplOHPX4ldOB7FkBlj2kYTl/bSflaEyNMM8Fd/OD+ZMqfgCuhYZehGgRr1azTeC33HRqRW69IvGNNZmiIq8EAtSbi6d6hPXIv8mN3UK1riZ3R4K49RtVviN+Gtoms7a58pVoVNJ/NMP6DhwptFDOhTMu70TK/prchyqplyTjWLuVlom69juU/L9ARVrnfpnRxl+U11Rc+0pXh3iu4dNEY8onwfXDVjl8n8+UwvtxNQyI57uI0ZP2X33l+v8428396mSyKD4F2Yvr4HaxtP4un8p0iJmxTdcq2Rc/q91IFdAKNuEgA5/9pFsfKp+GQvFQJM54x8ztf2yYr6d+gB7ADbLgdWj5cUtSkW5Nsncd0cRh61iND+jeDaY3A4kFDofJ6ZRy95ZxsFDNEz67ZPbJ58hmNlfoDiimbBX+CXvfvNjoCge+CNcqqSYU9DYOJl0On5hI3yAI8fV6bDMQElnZCAuB0NNThZDmgk+4aKy7LM7nbmS3JfowI2wlEK8Orz5NUYTP1/GUTiMUYuyFQSYQRbOH2aAFWOpJE1hwbIOt4uDqTlFjGZovaowQVA2mjXimXI7LAEhWEjJX9Y+WubWqmM/xJ8UaYPrZhMdzBau8eNs3JrAYtjAxFf5x2e/jZkevY8uw4UitRmTsh/58vSW+7bQ7XQt0542K9LdaxBBqxyK65qSLMMIjCW/HcOcDVZ6oHFtdB2xgxytzrzbQDq5DclFb8U/+NlatSsMtDK0LCp9LwxAgUP1e1xPIPKnj8OOO+1XTBMUvEXDNyr1E+CPHbogW8DHW1c6DMOCACp/cRyTFJrploohWfNG1q0bMeDfVo0i2DAleSnNHcxa39pwYZG3s8BixvpQZdZiNtv+hqN+uxfAvazxr7Fot0DbpwsCcwTnEguF3e6arhlM7/m2r0pQyub8NCpV48Al8hmRUWUi6wkNrRShXjdl68co13tIFvcYdvUUa5r6NorG5Ouc+ly6/AkzQjUBW3PmDmprPgb1417/9/MNjRYMAHOyQWsgiBrgcTq3ye4pH/i6RbWP/DLhPAAdjZtBrfixeNjCWoKovEYPnUvhmC15DkH/y6ZkF2kyK5E7tHV3H6E3PUpEAAJqPfbqDMSzJteqVhov7GoZAKsFnJ7ZO13PMtuQWPtMB/2rFsrJhuXLFPKynpV/qgw7WXjOgj0NANBdWs3apmBZfNKhrZAjyQ2ibN1yxjAhdc3s6BvOvoVa9kxty2e5VhlqRJg2PgKj0uD+Lg1EYvaLvdKwe9Yl7rRCtMKcoZxpDxeLqfk3qMgmIbApLMh+/JoEwqjHJof6yMHtJLioDpy6Ws7zHeVIbl/uEfpE/I9SaA5rJfgsYB9Ws+O/Ww7S35BSAWEjwnyKYQyuRK3eXAQ6YRUHm4BFwSLMCARDP3gVZI0oLQeeBAlOIZk3HgO0K+NpoWTIXcFSw+gHYMbmaq/u5P/1n//9Cf/5io8sHZx0lfnVHFSsaDOM1KfhufJmiZIqyFr0oSoPrORmIssubC1u4pMqc5DJgovh0gbNNsR13Zno/9x7DVy1TbEG9N8npRghRryENTpNN3Uc5xWP97vt0j+2z5NliXLwkG0MSZLmXgrrR5mSHXbPBVaQAu2Rdg/QYaotGkug4kWm6jjEzOOvK9EjC9I8DGYy0atGQP/phGpxqUhzxcePFAMriFZhY9wp3pz0V3RJSWAlekFze8IvSF3UYtl2+iXny70dcny2gs5ybjkhy9zLFcvqDFjMS2ciM/tj6rOd2adSheNuFEahXHo8XjN9df7PYeTXvZO2Ta9TuDjsRtLMUOlSg126O8BWombRmaDP7ZPX5TRNp1Dzuj0oYvvvCDHeHymCF5FfqcY2NA7K9IGGCsbqfZPUrwT7da8SKg/PIkHwnxE9r67R8ZVjypQSVwHv3282EtoZreXH+Ae8xHIlvjy9opneHFvY2kCcw5JY4Cho8DIt/u8x04j5552Wd0dfCmocImSXjg0IfMJAhwhO8LyYAuxjbvZ4rFN44AlNBUXFhhGIk3xmayes8AAAApNcK4uEI50FYkVR06y4DEnM+d6WNF9baudgIpyY2NGHfU8h+L1MxsXdhtr0UHSl+U6IExx774jRYJxSew6vj02sIo4mmEMo6PGKBlZlV+AE/InQs6pIxDwOxRK2CXYCQBOr9ECAH0VbYA/+lFf33QpZh292vcC8R8BXgWiVOVbieA+IQmpHiK5gaX32POgOakm2YYkQnwzy1i+D0bsBLhmkGh4nIoJL8aG8TVTP/cOz//co+Vr6zSQsVjXgb+RGjBfP1/5VKRC9Q92OoNo7opArMgCGqCV6dpwtUNkZENRfyt+aPqmBty3wPEO9nx5UGHdIwUgLV52b8iJH50zmQX6n7zd2w4REZ8Kep92ehoVXByiYveXYIhPaeJZKYVA6QAEd1Cf9jg6e/9mEcR8SbNbQxkLDhdH/Sa4D9UtZFzQjaciz9Z/u2GakqemoX2wrtQJ9OcstEPSM2GxwdbqwSwn0d8uSD+3b//wWqB06TnzmIXz/83qAWQ3SYDXas+P/wyOUxQhUKfzOmRF7SG+bOYyPHCB8IA4Nd/I0LN2yFnMq99Ohgio9MEOjdEbxz3JsXJv36EM79QruA+4FKdR/GI9TWv/yta/kX/S7xsizoybFYZyCUdhd+XlXiAM/NNDwa+MeLr+7D+IfN/LYif0TVgl8l/+U77rwLJME0p5aR0R47Oy5ydxTCInZzKD8T/7e41Yb2afxrTtjr6oBpd962J4LojN+PqsuCJRfyt+aPqmBf36z228d//tkaeceSibCprwJOdFG3AFKNzI1BjhX62Z4ng3ddEbLMAw2FytDF/6g+zI6DnZYQqt1VaVif9dMCZpU8QtD2PYeKbJFQbLzpt6635ZeBzxk+Noh4d7Yu69NDCFLFJvJATimuyx8nED/evIq1n7Aac8e/iWuM9UXMG1bRytiuEP2U/o5umjjg0DTPfV7Bu4562j0GYqFyWBmyy8xlNcBHsqsFO/Hfy6QxupNFaqlomrEj6ME6OqB/s9m1eJLN0y7gGYZG/5nAmb02GuMzkVkKxaFtdAoN54sFEsgFw6uhCCWdlznbAL94iRxSAa7UoWwsAmiomJdX/goKHfSz64LW4FIWaJSiIEwgFB/q72Qt9WL2df5/FVfQQ7xbPQ9f7pwu/3ZgmzaVV1/WrjDoPoyKdYlv+wTil7f/78FE1Fii3uz7UQQnIxiozakQNgM9YrckxzrYHVtRV/0LyJmr57dQC+Fzz9K9Y+wNc2Vf4yP7VoEs0MY3mNYk6zfnvxibjsUCuY07neuj1612l18kP+MpCwE91VYBJ61v4jbjQHoskuOfoMWB0SHmbvxV0hI+vfkAyyfWkGfcJ2jkis/j2j19IXeTWk8POg7v2s2ASKjaQKA3r7IBnCQXelFa+XOKvaQq7+mvj0k0KU8Plsd/DP6Uz4YRrulCQnW2bRwAHPIuws3vcWVS+mD4zFY4R5B7TkdXn5f1RgTHcaSiJNBPm+fp1CFj6Bx2kQqr/eV5RSj0DswZyh1ex5q4krOhMIR3nj2IXx+V0BaqDZEcpQy+RwLLoiD8J6B1b3dcgCgfzc9PTddx8ZQ+eiEtkY7zk4AAAAAA=="},
  "cat_sleep": {"k": "st", "l": "자는 고양이", "w": 303, "h": 164, "g": "동물","d":"data:image/webp;base64,UklGRhgkAABXRUJQVlA4WAoAAAAQAAAALgEAowAAQUxQSPsFAAARf2AgbdvYHbQdj4g414eVazIUtG0jJfxh3x8dgIiYAHblquudpdsVJ55W1AgNPse4RZsStv9pG+kvl292hnmSzDIHhnmmsIzJMM+ks4yF4VNxmctdptIyFZapNHQMXZcs3ZbX/0McW5bcLpwi+j8Bkqptc6zol1A4KAl1HVQ7oFHAdZAOAsKMAZKAKCDDOjYC8j6DgLld4Z+wnP/71hH9nwAQX9U0X9ADk8uFgaDfd39TS/1rDdXFDxws9ns0MvFpvmCwoumN/v4RHRlNJpOjeqr/cDQ6BYhzxNUW1jQlaEqnzEDLbKClpbjYQ5xR39+quJfq2/9swkC+NNl1WzFxQv3GYMtdK1Dx0aiODrLx1qmE31eI+IniTldUDFN0fLws4OG0bCAiFrnSfcMGisgOl2iER0iYudOFfIEPdBR0vDTM4ws0/URxnXX1r/+MwqYbFmu2Fv5lxgrcRr35tb9R4PGeg37NxvOY9WKXWfds3EChGRs8l1j7LdujLvN0wkDhe8PEyg2Y/SQxZf0PKOORzVbOWmB5hqgPDBtSsO7zVGKm/m4B59ihvqKjpKw9mGN2A1o9YYavGDZkQWwrVUzespRWXMItfKSjvGxss5LxiyUsdIl4a6DUqdK6fLj8L2tz3cEdq+w09RB5HK2fcIeV8t8hsi3f2/jEFcKjWsjQJst1AX+jJhfJ5/aLTavli7dqc6d8TTIqrcgWOrU6X7L2vJo1V7JxUbN3SXaodn8iV5MNw/M1idpntbyvfIpHFjctpmHqtiWyNKdqPLt9gyTTbB2e7MqT41jtZ1t8MjQJALZvJBLsKMJ0Y1gVrukhIBuoJoK5Y0V5slQRyz/CwJ5ziFDDgoMdXkRE2lGgJzeXe8Rpn5BgT9cicSYZChssIcJsVCjIjuSK4jswePIqUWJStL0bFSEGx4p3YKkQ7RcgdhURYbEAwvbzBHDHipitECA8QMKOKc75d0y41blxBfXJOY5dKOp2xSE/g4WzHBpVXMf8mkYIvzXFzQZa6surqmKxSCRyyy0HYrFiH7FyDAwRGaUGzUzqlCbHuhpKpmTx79g40u6Dikn7RQYibjdZLXykc0TE71c+WK6IxEfl8yQRkbkXQh6Ff38RcklGKIQUZIyUz07IvCRkTob75COdkzH65uMuyFwvfMw2mWY60jkmk0rH3WB6qXTOMnHvdHyimMwnOlaA6XJl45Mcs3Fh4yIwX69k9ClZrtiYBVn3ChePQla3V7kozCaHSuWjYPGAi0IL7p6KPmLBv1MxB6zMmPgkx4qjYhlY9T0RHcRSzEQUguVx4eEksdZmHo6D9UhEkQ3/SUMfsRG/aLgIJimf5NgJnyysgEnKJzm23AcJd4L9dxKW23MzDtJ5HHpaHjnozLEne5WCHcSe2y8UrAQOWxzM5CA/KTg5lccwM/AJ8IwUdPBJDFzFpyeALePiPwj4ZDoXeSOgI4fPPQHbFD67FR5bCnzHGd7QOZxiQsduI5zkHl16CfA+QHdyGrdRBdeRwy1mcL0ebqEHl87hJvfgWD6/7YoN5/CbT+BW8XN3tKyBu4ufDAu24w7ED2w7HZDrCu1aJ1Y+oV3kRLhGli5wQnaQdRJHQgK2HBx1V7iGFGdkucC6CBz2HaqTuU7JegG1AhwPj5g6FedkPSMaygMBwwke1noOCNl2aD4p1UDQ4ReY4wREdesVy0oQ119hmSmQxLMK5GSOSNKcAbmDCCWDrqIYmgqCD7oKgd22CIQfLD2bQimnIwrIGHj1Z7dgY4cikcq6jxLU1kMKyKnuf1V3g1T3phABAFCv2FjZ9PGIkYWOH1ZAWnX/6/0/S0Npcqy//43NIQ9Y9gZuqX1tJDnQGA35QOpAaN1rI7oU483V0bDXpxHgqHoDfgIu6N0QezZOdZHo2BsN9SV+DSZANVBR2Tys26OGPZoa62qoiganaDBhqpp3Q6Suqb+/ayRp0ExEpJTSFKUGIktVNzXXN5RHQn6PBhOxpvkCwf31VbHK8gOVdfXVVXWbIpHIgVgs6tFgEujVNE1TQcuE/0cCAFZQOCD2HQAA0IsAnQEqLwGkAD6JOJVHpSOiITHXfrCgEQlBDoCwAEeAaf+Q6q2SfhP8P0A+T/KII97M+l6evKN6Vfmb84X0wf5nfevQr86H1Xv8Z52Oay/238OP2O+Rvjt+18J+2HJ0+f8M/pN/ErtL/Z8z8iM+B+eF9xY135VfO3iQxsf2L8iv8l9N/3vfcz8W9Q7+Z/0z/LfmX+///2+6rzmfYO/R1jJLzbnLQ4nCVfAuOIqCLFk00m6ONTqfHHp291a7XioS5VuNnz92bmuDufmi4olsrjLNOfU+gnD8qmY4F5FEQBQdAD2MX3dvWQ76dhPRiqpErzugaqlUihMM8uoj1iPssqO6x4Y1mK5KSpV7c29nHTEFKxnxnDGTO4gGqqz7oeNokerMVRmmoJzpnfqVIogWWc0uwtnu/sO+XvLDT/hENlEF0N4f9+UvgpkZNoMB2manUWhbeNE1x38QUicR4rvxbz16/FHO5oDyUVvbN9J63vBZKgfC8FH7+TKBygW717fooCnbB0VE22yprkhQwZE+7LpSdWkwN55Y4gGqjZ7VYIB5fR/jrulI5QoyRFpsUJKzxGjbCAdN1KKqGzOOWGLiw3ZkZfXdfZWuAFwsVRFpqpKq4EvXOIa7ssaPbqUr9p6HypXQEOAflEPuNgcgk6ZoYSTPZC/QHHsWH3YboS0yaPYGL02f3Ts233g2qddbP4TsyhxBdWU4R4QSDJwCsraCVWhZG7oMexQK+OaLDrbqX4S4Rzqmhckt0l3ylIRpdB//749NF5xu/q+jK0rGdG5y7Ko6HVTzDA0ZT0a+4YRiwNfVpoMy3M+1bUDkoKsTBcGE6JxwOLpBWxpBH+xu0nMuMXfyi4c3qCVgEZ+K/kaygSXNkM97kEDMzxzIrzfyRulL0CNi2BrfyJSbenm5/rd/fd/icnObm5lfA+75hTfQ7RB/xWRdcFIMaY9eIZF7XcuFBi2zetghKtGcveivsNIkjqUKsf+HgNU8gYGZnVU8Up0myIhhJ5f6sAEDe74VhmcCjNVddiSDsACEYUbd28UhGzWznklSquFfUAU0lHWJn39ZF+Cn+S+w9tP6PWZkHmP526TxQnHziwNRzVmf//glCoaYmGIkAdjD57tee1MmnrroRuB+DgM8JespkiyO4wrgyRht73GxUL34il6m8LhJwYQWG/Ukr26IXDyBHjQOMXY0x4fX8FJibSCAOrcs/Cln1U5z5gLc3/XYVT92/9A7jlodCC/4BXTnLjikE7m1erqu1vl5q7FVDlXrMPQdqFbSllmNJCXjWwgHhOjLTk6MAHnX9AP9hQN9q7jzqSx8AYkY6ja1dd+E0GnKP3FzwXmjpNSvyGsj+j9nOcB6DcRcsT7pHOtz1te1ByAP9MARHs8hvGjaPIA0mEio3FmE37/20p/jhDreqzHoN8QQwKImE9w4aY9O42FJ1D9INb+4GfQIcnfvbZL52vE1k7ThW6KN/UxXo8Uu/idHrNMH9p9sv/U3uqXiTkAA/t7qgA5Vplu+4YovIDn2GgK/QueWCHsS0PxB4j3qzaDidSInpRbWf9t/Wm/5F+6pjEYPi1CQpiaA0nohUaIisfnIjpHd2fO4chY6IZI+cUFjzRMk3VtnKS6Je0DkeXLogCGthICx5KcFfLckLOgnNCGqc749L+bvM2blOvlT/hl1Do3xlJ04v0oayVRnRq2UGz84/jZVw69fWOtZqPJ1SQGuDigsmO5xvQYcRp/Ofo3aGEVh00TNMHUKEhLf3lOpuHzG1Qu+Gm5kQZZJmabEyPdHeMMXn0EKiqD+7WmC1/za5mAgzq/9pYA4TSja9rIjHWjqJ1dManhkCNVzotGLr0f2VqAT3c2T91IuzBPpeHMlBjIkPSBGScR7IOUpLohFfI+BRyNoS+Rfc9K3wcVR2TXhgZLsvEyyAQJBkELZ+rdsoxKFOag29UnVY8jVNRZw3ly1nzY1RLkcw1f/dhyExsAY02KExtFqiq+526xZymPmbJaQ8DJ3yDbiWab/kLBlGo/E7IZLFJCC+TndwkBePW2Y9lcwk1g7qZIQyYDOh04HrWGsuM+3twPl37oiCrEqI1qyptLY8EQbsRPGD387gEjUveGRk9rfkgjcND4Klnyy67/tBnIgD/wZK/t7ZCwAVP//9HwAD/fAqZM53xCWKSZ21X20Qv3N7wqNgXei/kG8VysX7gGGxYrSTbvDzmM+W8I2R/lHM0s3F2piauqMRAF6SHM6mCagwFIioU4h6V0w1M9hMN5DjZsIIvztzLfjCLkSKlWOPmZJ6X3jl1imAJ0jcLhMwsZlL/6iWauKCUs/Z7VDdqhjbU6MwzS/hHI4Z9DatpyoC54mjXld/uj5i9kOXBI3lyK2soTWLWIEbTnCNlLSyHOWyHNjUF3cOHz7u2FaZ54H+5VqH3XQ+XTbQnwAb0Gd/LjNcESceqc7iUUdWxxlJvSuSuoGeYePVOTDTzK6bqpnufYO6WanQHRHN9JVvtH9g0X4SK+rsaDLJLEhkED09p+NasIzVX7LHqoLE3wEK3vEDmwvwNMdVF66p1cvocoBRD6ZBDcabpw/vDS8fonohjrMUy1LwF8amvvDPAGVLerzydm+OIq1R4yJu1tTnBnU2jOb0qO+GEnZdFd8aNtQVQsc/Xf3ZITgz0ApDtV83QlcN9gQx/87jMe7kaA9WiC8PMjP4yblq2DLlWhH//0xsDw8r674RKEpRIC34sbvmtQv1TOP03Kf6S9AjoAe8FtStuet/7dehuT2//pEoQsAGkev/K0pPlluU9mj+wilXD3qmjRj//Oif4fXb4IZ270Lh3a8XN2DgCTCI1L1a/9Xaof/4NfnFkNYn4FS5Jyv/Wf3fpyeSsPJwNIN43W6XJludHze56eWJD6A/bkxp7eGuBekViAY1E6WlA0Ld2bXzHppo8ltGnhknY9+lW15ouxL2F9kHIM2OpVXP7OQPvGgkIXnjvZFLKx9hGZvorvX6Dq+PTO+WpuhaQZZpRJXVACvC5R+s7IDhDZdwoV/+IWkJt+jragpHur3HAJ82DjxurcgWstzFeYPYINrrbl57TmqfmMUqftmZd196sq2+uMXP5xJHyjN25xqa4DDr78YCnVTZeqZgDzdS5NVzIrzkcroc1QczPe7wU7WH7GW2B1HHwU405s3Q64t40SvFAtIVc+Te4H/TSBjjw73upnmxZu8ce49vPbQj+76jRL9gM9Ie74ggmJHb7aUVhfNxIjlEZ5HuEaXOw6NzuUPucdGNoaQuixspIQSaYaQikJ7TVn7ldDsAz89EFA12PWZYJMcA4W0WnSc9odXedjbdULWCpjW2qt7H0JX4tfuR56dc73sTg29PzCBtW80JUqgjbgsS3J6dhUBxh7BUwUebAvmpy16NMVKR1juz+62Cjp2J7TFpgMz8sf9t3j0dOVW/qlEDwdDAcOVRUiqwDmxjWsAJ/0mPieixmzRTVR3gsxOjvFt03bfEwLA3uLejwqnoHt+jiQ9o+w5RFG9n6/7mbr7A2P5/xHFnaFcTPFbZbeO4tH/ekIGN6BuLuRUT9snIr2fUQ++7/lMFi6l8oZjtP6bSKPY1oj++xb8zuNdqEIVrs7TtwKiSVro7y3lmWdi6lxrOT2MTq35X7dg7uLQuhDHlNXI3UiAu4BKbRvWnbBMrvN1xqhV3sM+NLoRDGBD4JO2KCO/REbt1TJiwXJCHsL/Q99HkoABGho2f082OK1Dag+FJLmAgwTpuf/BrfgfrR7K6RwSUC4bICPJcde11TMH0s3EDDf3BnI9KXvOYs+wktOy2PyTmD1N3hyH4OmOY52SWeSrIFTm+t7j/QZXam+MDz3r0zeczlluzYsgWWvxm7yzusH8evNsywuipO9PaGuMpayiHb3ahWRb+ocEvNwHPfJjHC3OArDOQq2MBF8VVPvqRDL7f8OVqWDTmbU61VMFq7XV6FbwXON+O7c2n6CMpXNf7Rju6CyYbJlVfWbnbkOtInXIGpJWlsloW3t4WgyPC58MmyXl1lf1MW5k9aRzMHItEtMdOOSlcPz+SwNVXWSSpcBJFVPP1H8qNNHIK/FswcDkMIUP3ssBb1b7LCsmBvnnrgLgsN8DylRfQAeSyU2OOW6ox81vv3T1C8+TSOp3eeJXwi/gBXjo5Qnd6HixRAMZHLJsW8/o/ydFxqtXLJOnjele5o76yUlRaKMQVxBk1AFiB1vUZiSMKSl/tPN3kMNq+6Qsv9wLwwu7GNOrgrK1YEYSVOAqJBfMYA+xjyqwT+EhVy8poNVKffIl78z3VO+ZGSi4ePNPhenNAykwGhz3OF6Cdl3JUw0S5pgawau8+xQNVfinA2NAfcbvLyZwk7Eba4BqUrnskO+moPZDXLHduTuQgbGNYrfrlQve5ninVuiKDte4zw8sr/OVPC5iNLU4nQRxzghOvfHQLJfqIl2aMMhLEZWlN0iDcQubmv+ZGPDetLr8t0KJbPNqlv51QcHimpy3bkrOLSYQIJkVUzJ+jrTPGd/Ibj06ugXAdBzuFTkJoD1q8OggcgXiPHNyhBKoMWzYvLc7UXf/HSc9LXfj/PeJ1myXIXUxpbawBUtqe3F7JlAbI3l65ovwg/9fWAH3zcQf22YCMCkz8sU3ZkMe1Hx+acULbOuLZfKAWAPkhXzWkr/DnOIo7I+J6CnGeWaJOAHbZWZEHVOHXCiUPxTFiXhWPbRZ8QL3QBJJ+7AHPAsVNy8g7mbkR5TFlOyvV0tGcZv915KIOa3d+qTGR4HpWg1b373ignpAjIrncGxSxPPqo4loEIFSJlkbLajMp4jfQxteys/9W4DyVO0MtjWLyTapme7MbC94e1p5/ASb61jq0ZqkS1wk/QjtEHFAwdVQ8cGi5YZSiEfboVk01K7DCJD1PZRZUejRmP+KEsag07sleyI2+WtktLDGjDI0VMDcXNjVcqn6P8osMHM2RAov2w644xFCDwDydE7Ok+o/5ISd1CZRJTobhaURq5MLemHzPM/zQShjP0IXSgytgxI9vV9SupJgvM/Chq/dKUSs4cMTewo3nQ9+2g8PwLdnywigNTCsIHtt2eTxB5fvUulPaX0RD87IDXleCTw0ZReHVve/nR54Nq1xjuJbgwHV4nO4TKohi/54o85Eyj6gh31HtkJzoXnwPkcxgsv/9csFTBh6/LytfyrBuxz77T5yXevi4guYy+Zae19bnPa58BGoxSyQXNnJxiN7Z1LO6adYFXfcuZ96vZBz0N/E5IZC9xvZ04VjgfWJZW7xYjB27YqEr9/MAeDD40YzRk7xzTZixfNC1ooPiEMZR+6PdqfqNiB729PGmAPH9tp3y+REEHWWCLDIxnWii4m/sglLpfRn8moA6PdncGf9RpyjMafxP6aJyztlRaQaVQp47WaQwAwnb1fyj1fTbiP+H1/azTADXN2MmRUvYCJYMLwFHSac7yuWL9qrb6OGmr7xssxbGVn8lLVeAWAlp50HqqcqSkE3X7b+tBCzksDTwgc+GVUtsuAn3DfFPPAl0QBav+aGZ/fDT39y7n8izmPEBunDlcyTR7iQdB+1f9mg09+oYtvhgM8Zr/yjSx6Wu/jqil3slMueseB15/xgtfZR3mW9A1s3n7wttx6FWSLHMinF93Wg4/kueCpXrAQs+WVlsG1JKDiirx7TGMAtP2OoHMhC0rtDn/1rMM/zP4HiS1xPexmWvWgQNWaTlBvL7os3nOtjnnun9l6qoZZlxO00ke+eEdE+s5/pqydBEwDIN3T7HbCnM1PnGJEzF+DaD86ke12sUKLCQzC4VE11wOwN31HxXN2lQDyDchXAKCOdFL3/kIVXNtfbTUoNUrfvXKQs0QMWXJENR+e/BKHNlVa9lEk78dELZ/Mp5Ae0fSUh27DSxeYBQSGkGbJkdUMWKDkRbutnwyQwWG5NJGRZfHbCpAYGVqzKe1Mj8/PcZtWUt1VZ72LZY9BuGcIyMg12FQ2hSYJCYWqwylzZI1gAFjASGkGjcF+78k8aaz996z+4Bbf3VJdpt+be3I44A35brgLQ8fFmHRyPu8aPFC/aFa7h9PH+Ia/73YXpvUdb1a5UmWkh38n8i4FT9Jv8u5djopms68WjgwpH3P2zEMfq4/TxlNcsJTE9oNF+dn7Vx/fAxwtbps8EOe9wwV7++KiQmfR98+wF9SLajZZBTC9DcMeak4WRLrayRXHGXWq+qvcXZqLAM7NhEushPwsGMhEpAo8joVTiXz2lrg5ABOGMJCLqY+w1ODu9WOlaX5IWVHpa8KSqWs66FXeuCVPhPm1W82tReTKnEvKvM8ZiBiwQEEk1Mp5NI1+l/DuUq2OUzvmYM0tEQ2UiN3wnh2cXvAb/WXaZhxWUUwhtRH1KnROwzPDFOhyIAgyS/BGRdgULQb4PVW0ME4i92XmrroyGdril4tbsvm6YTvt+T6XGc92SeQDGXR2zWfMFiD+kym29+8rV3mYnXkTdQO0EJmsyeWRPG0rMd8pVfZrIZutqLDsVdnmmMlB7ZF62Jh4c5+OKXJZ+a+jNTk3oqVQSlmr/x4ieEJfRuNqbE+CQjJYIue3D4KI7/M6PlkdbVS/9uijgSS7bDis/CHL3ZmZgreApr848s+4985ZVqV8fog1W/yPD3tvshK9lQuGZbt7RxSilsIMPMmbJhYaSfcgF7Id+ui77B4yM5RvyUBBREJt174mfShp3FmOIhhyNGijPolenglUdlxuFukw12ogRMXj1jDnZ8drkytEEJ+aHbQsLVzJFckp6FpOQY5XkhJfPVTa7rQybiU3QoTx/b3A08XibTYmfMITT30iB+5Djj+dRsdm1jOIz5R2DrxchV1d28ASCFo70R4XKID3R59mYrWJb/6b/+GE//q9S7Vk0R6iFXc8/n9MUbR27RRNfvDGaD2WY+zsSoB68bW5pXv52uW86l/cqrfjeSnETrkh7WP90vPte0E1fsd9i010BSoGGOHh+rRgdkP+bfzXc2g9v/7Oep/3XQ9jPRPyrJIYQstXTQI1P/5I3aKOq/+bardZF/WZi+6e22HLrp39nJok97Bo++O9cyU4CpP5kTj50TSJ+EToy+nDMGIEdTDM4pbe+rwAB3rMPpWXSfzl3geMSN5DwkBCEH+xvm3jtRGVX7WT5U5ut/rAzKDZ1rWQP1jntNYkhwFUUS6JMkkI2W/SFajj8Q7aORLXOWX4GLV9/imrref4B7XLRmd16XVdfWW7/suwp727H+9X5rPgZddiXauPL4PraiWhOGdJslswJDBHQ4S1PERzZxMylxNPzaA6DB1OJSnEdREd/aKKn9Ae0ZCiZKJdRWpM9yV+KSVGf0GB5YwOcoqv+OLTRGy2+QCoHkAMTjxaQObuOQKAmGJfwaAZXxtB/EjMgZIHuNjnAivSvaj4R+v6d+8g1AkO0j+CvsWUhMhEY37ml8imugMQjO2Yw+papRWSuneF2ce2rFaFd6B9nMzjs/uzWKmIQWwS9JbmPf8Qth/X5oQTYwyvKCGyUzVlp6QscZq0fnAWBQcXE5eHVI13//U+kLpyCDBx9oJhwbXRMVJ89Ox4dDFGCxVZg1eeQVehKRRiM7mDBX0FGVYk7+QhvFpU1iKbO4NJ+TMFQeJ/MWIAz1e9nSlI3Ar64f/zZuF1ulPUAx5tKGKxVBBI65uctyuQTgTufmvP52u8QuOrT5tcrAHzaKLjk+1W37KsYcsgiVtc6jrPXh234E3qI/Px0lSoxXCLcZRhN2b3A/3QL9t+fMjQDU3/K7eeXAXHrt6c2J+ZhLw/i34Pr0dh9v+6xBHzuK4F9jfkftSu8+MhrUg83GtMTt2H+fg3zT1+JlfN+lcagPPyn8ffjx43DDXl6ZdY1b8d5QSddmeeVMfB1wgmFwpu9182V2cHZFcYHjPfLlgO2qNXcZ3iOi7c4B4gaZtlsFAHzek0k7Lywp9UZOac/erBk2XAvhzSwOk4YUDtvq5vhhFtVCwsWDWjeu66JASlHqDZ3qg4A5U9IDLoTlxVvROu/lWfJ8ud2sLX2sUYdOuPEschjuuB+lUhCzw+odX68OU45xPskPxAm/tBOZ2XjeTMEZKVY818daoTaH2wCPmFNO+15eScdxgYUMq505UGT/75k7NrQCE/bl4fNJ8P0ccz9lRgQS+Wglb1B24Qud1C3laOweCXSW42keuZ1tUVpZRIoBD54oKk2xMy7waoDzi9X9r0IGDQMJD2RCnzAWGCiixCUK9h3E0dmSU6idxZhOUgkfnwcgG7S3cs6FLzUn0iREbY4pp+YKYUW2qt7yzwnvNCPWzSX6hc7as9TLhdjDw7FVFTSF0ZNCoxZAgabiDGqLYiPnyJ2USGcPcRBqrMcZSfQzOFLYCEyqO3a3GZHS/Wf8SHkSCzq/eIVZ3SZa8TOcXBcpaZKVab4oIzSGVTxnPpxkYdAriurPW23DOoXRnZtcmQwjfj3OzhXabLrznWu8FrQHnD2ZYjtjPAoxrZAodsFpUR5PfZp/Lnz5WbzbHl6215QzBCMJifx52Iyd1+O4Cyak1eBgk54efLzqYlQjA5sypV3l1oLp+hvL9oVrhc/hGADnZlEvr/4lus0hOI2/nF/VLQCaCPDtSbwSRCTSL4WQmyyu8KJSH2tZJabAvZHQincdOnr1X/h/kbqnBZOrlP2WOeM3WGPhJ6dpdUvDtouLLJ//MCcDriu4QsRpoYhv7jdmiwan6mbrDOuZ7Oi+/0uVa8mDhZQ8VlooPAICUMvdy6r81EKD2j5KkHuA9leWlkH4CDmlyGpKjpDJ1WCzbeUi+RmitKyz0M27kjCz9R/QxQYddOvCfV208XtLzidSUiUhNjuVDsx54W1YUDaoNQaIM51UP4l3FFH0nDNPVwvBbFjlgZU2yVmPwONl8O29awHQchgndcGHnjjtEkO0zAVSjjOK6HhxF8DgfQ6eRpOIdsItlJ21xNBj4D7/6X2e7+v1FWXfKGjwaGSvmgv8HQini+zrG5iX0T1o5Km2mVwL9vPbUkYiC886ZpBqgwblAIv5kP0tojG/pxcT7thAS5p0cGpSKhKklUcp//QxLraQwnLmkhHYcB72QbEOCuE5JC9kfaYMZLMTfhXbe6H+xvTU9ATIoLPE+/dqgTkGvWc7AtPWYxQQBfmZPAXJrHaEm+fL6nfmg+66sIq/64VDpsfWFmctssb2DQ/B948M4cwcxuauyq4qokSk97ufCQAdyUw6kC+ucmfHgr5z9M8QwTXFSErvL4mPEAYTKfnAQS/SE0ihMWt4zVw+8imaa89rhDeAEx0GhfEQ0zKCQehj0VEklX3JrrIyzASCX1Ixc92OolSa5PUqeOqft8gGSsmsLxDR+rGwEeOAH/sdHi3n3oGrtvLG/9ONHox4NAmSamYBp0yUmYoxOXB9yq+6yYBWgRhIR8E61ziiS4Eku+/aTt6jdbbOi+OcgrkFbZJgyKZj6Nxi41i/eYfmL/2VEEXkIhwF+HyCWvv0Aj8YvTNhL0lUXMtBumACEHDNvGR7q8+VJa/Vb4ewo7Ikvvb2qEEiMqVUmLMIpYvH/6YshtXxRxBbPIGaVd8WK04A/UjUTeUeqTc2jFm9PBwX6EE8v/pb5+t/+Xj8cyAet7bXmRdD4R+arljAlJY4AOk4B9lYViZ+/9kuYvbKNoyTuaO5I6R+SwlfQpdTY9ujKsVpou9oUcTSjqgCEh9tGMKEEdDggDtk1Dw2li8oe2nhqeRQgc9hn+kJupV3GtAjes5SwNk5dG1rSh4gZiEg38H2Z2RcbFLjg6pN71jn7Que0qGqrZE8fCrU0JjUNBQHgbR0n76OSxEkJdGSs5amRlM7ViSUb4xFX27YZ33Zf/xZguy2dJt3a/NFlq2D3TRZHS3HF3Sz8C+z+/sx6GtONjlF9z0b2LYH1XNk8Ye8Pe3wEYoKxlP9lh1xj1PGcrp/pAe3CtOit/2mwOvGcHkJZYTJ2FiNKqxva6fTNQlcMkrU2rlo4oqUzEANANDT9DyyO4swoNnW5OPwD0bZ7R8vF01aP6Di/ocaH9asdHdJ/HblvY6S1sI9vNeBkpvXmENwtCeUhAJCsE6AFQYLHcRlyBVOohaDd2k3rn7CubmRXn2YwCalbI7KhYdab39w4pL2bj49KW2stEWt15PGE/BCZf8X2fkKFWuf7gyFiS4JUAAoNigfd4YAbxZE02sOPuuAJW97HO6g8XqGayJ3fxooCNfn/L//c9Y1vnVf/wARmMcgDwTqozpynw30cUVoAwAAAA="},
  "cat_peek": {"k": "st", "l": "빼꼼 고양이", "w": 298, "h": 147, "g": "동물","d":"data:image/webp;base64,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"},
  "heart_big": {"k": "st", "l": "하트", "w": 167, "h": 141, "g": "리본·하트","d":"data:image/webp;base64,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"},
  "berry_corner": {"k": "corner", "l": "딸기 덩굴 모서리", "w": 297, "h": 226, "g": "모서리", "o": "tr","d":"data:image/webp;base64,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"},
  "div_sakura_dot": {"k": "dc", "l": "벚꽃 가운데", "w": 760, "h": 61, "g": "", "cp": 29.9,"d":"data:image/webp;base64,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"},
  "row_sakura_vine": {"k": "dr", "l": "벚꽃 덩굴", "w": 211, "h": 41, "g": "", "c": 1,"d":"data:image/webp;base64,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"},
  "row_bear_sprig": {"k": "dr", "l": "곰돌이", "w": 53, "h": 33, "g": "", "c": 0,"d":"data:image/webp;base64,UklGRrIEAABXRUJQVlA4WAoAAAAQAAAANAAAIAAAQUxQSOsAAAABgBQAbNxGBARBGITBJIwhFIzBEELBHERBGERBAHr5VLu9I2ICYExECCcRYSNXEZGaaRPl2lotaQEvffQlAwAiEaeUmLCT1R+fdtMMVn+M7UrlFlH71FYzY7bHWGiiPKbdH/Nuoo/ZhoNkc8fz4H6EbtghiaXUSR7LucMWy3rYYil1IHuoCsMSSWiExcIIw2yyGF4IpkljGMF8siC8kP3fQQvJYugKBxFcwBbjhtUrhKcl0gg3rGc/p7wByjFLsLUeUobNWQ94JdhORTe5ZDhKpakv2Z0RTiOlqzYxczdTbSUTREUkYmZCRNgLAFZQOCCgAwAA8BEAnQEqNQAhAD4pEIZCIaELVZtsDAFCWIAtRtHO1+68fJtb4Syi/olCAcyf+qvuA3hD0APKk9kv9wPSAu63FfzC8NfuAzLcanZA6Z+hOlBtAPgP0JvUuomhOeMvZLVwGL/cV+Yfs6sUGqxhQbbxoYlBAoDhyQ6PQJnd8fOHl2M0f0tVDXx2pMj+cPFrctPK955Dec4k8hgA/v0u7Vuoiq4SYqiEXpX8FOWYI2TW8Mlqq8Psu5uRsAukncg5tZhqWBjL4hhHg+nWyxIqD+YCwLK+sqkyojd+HR/L7BKNxHpxLyzYFf/sS0/EffS71l4jOqkV1/2ppFxRj4ausj5KV9bq+R34843AT9AwFkJsbUCgAgXYbFJoMf+q3lTnfU44rN1VHSxt4g27gZcaUJioL8PyCnUyh4iWWropTzyBHwkpXiZOP8DPJZepBxIXVS4uLqhYYEOE+rqHT7yNn5+k102baTFijLDcGdJKbRk143UBjI+oMLibC82Nd0o5uvq+5D4C1xVP1/7VNwcDb88AJnuVaBNBltGGaomoqlFAy7rOboJgraClqkiyBh6R9+lOHCO0OxzmjK4f0PRa8vsqFjlSV3nhKUAbgYkDgDPWqPXcLGX/DX93Iz5/8cUuxmsRK8HUH/v/0cmdG4ZdfzJWNu1whLlFdNPOHvcof6AovZvlQMplXhd3PH1uE/2f8KIxi+Ft3A7zLdJ/VaqohOQqb+JDW7W/hIS7sOi1Vs8mW5r48hYHk6z5F4/+KthtEr2RvFFDswpQvxatvxeqsa/xqf/zRW8NTI85FHkKYY0KD5vZyXuqUlrzJuUFkS5VW/r57F/FVuqPct2y9eE7Q0Y8pPtYfEiqoY+G/g2ucMRSc6WDPbGwvtSwYQc/r7zv3/+I9flE39nrZ1z545SUqPAFOntpVevuL+NrP+QJ4aSG7QSXn0TzMfsJomyv+W/9/ub/drhH+Tbyb1TOk3rNy4ck47TWel/ffTfUclWtqEV4dnh7/kRK7y4v7PZXAZ2slOf/yIK/xKCMbfHgjZh4j4eQ41pN9O8F7A5PQy7MG2Z+8K//3hUvroPjaVAKrwfRgweVePcwyacofRv//75dn//9lh/8xL9ZIKnOCXZz/kgp7bOf8kFPOEMvUedEQkqTlr1jqaW4UBoANuoq9ti6h05TNWadYki1GilezFgaZH11X/uFS+w6+NgnkE2Y1ldbASJ4Hj8bx2DRlwhfLTAAAAAAAA=="},
  "row_flower_trio": {"k": "dr", "l": "꽃 셋", "w": 235, "h": 63, "g": "", "c": 0,"d":"data:image/webp;base64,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"},
  "k_maple_green": {"k": "st", "l": "초록 단풍", "w": 307, "h": 304, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_leaf_red": {"k": "st", "l": "붉은 잎", "w": 170, "h": 296, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_maple": {"k": "st", "l": "단풍", "w": 322, "h": 306, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_ginkgo": {"k": "st", "l": "은행잎", "w": 285, "h": 260, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_oak": {"k": "st", "l": "떡갈잎", "w": 198, "h": 281, "g": "꽃·과일","d":"data:image/webp;base64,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"},
};

// ───────────────────────── 종이 템플릿 ─────────────────────────
// 그림 파일이 아니라 카드 크기에 맞춰 다시 그려지는 종이. 줄은 글 줄 간격에 맞춰진다.
const svgWrap = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="100%" style="display:block;overflow:visible">${inner}</svg>`;

const M = {};
M.sakuraG = (c = "#f5a9bd") => {
  const petals = [0, 72, 144, 216, 288].map((a) =>
    `<path transform="rotate(${a} 12 12)" d="M12 12C9.2 10.2 8.2 6 10.2 3.3L12 4.9L13.8 3.3C15.8 6 14.8 10.2 12 12Z"/>`).join("");
  const dots = [0, 72, 144, 216, 288].map((a) => {
    const r = (a - 90) * Math.PI / 180;
    return `<circle cx="${(12 + Math.cos(r) * 3.3).toFixed(2)}" cy="${(12 + Math.sin(r) * 3.3).toFixed(2)}" r=".6"/>`;
  }).join("");
  return `<g fill="${c}">${petals}</g><circle cx="12" cy="12" r="2.1" fill="#fff1f5"/><g fill="#e27f9b">${dots}</g>`;
};
M.sakura = () => svgWrap("0 0 24 24", M.sakuraG());
M.sakuraTrio = () => svgWrap("0 0 100 24",
  [0, 38, 76].map((x) => `<g transform="translate(${x} 0)">${M.sakuraG()}</g>`).join(""));
M.treeG = () =>
  `<path d="M27.5 38L26.5 62H33.5L32.5 38Z" fill="#a8775d"/><path d="M30 46L38 40" stroke="#a8775d" stroke-width="2" stroke-linecap="round"/>` +
  `<g fill="#f6bccb"><circle cx="30" cy="22" r="16"/><circle cx="17" cy="30" r="12"/><circle cx="43" cy="30" r="12"/><circle cx="30" cy="35" r="11"/></g>` +
  `<g fill="#fad3de"><circle cx="25" cy="17" r="6"/><circle cx="15" cy="27" r="4.5"/><circle cx="40" cy="25" r="5"/></g>` +
  `<g fill="#ee98b0"><circle cx="34" cy="20" r="1.2"/><circle cx="22" cy="31" r="1.1"/><circle cx="44" cy="33" r="1.1"/><circle cx="29" cy="28" r="1"/></g>`;
M.tree = () => svgWrap("0 0 60 62", M.treeG());
M.treeHill = () => svgWrap("0 0 160 92",
  `<ellipse cx="112" cy="104" rx="104" ry="24" fill="#f9d6df"/><g transform="translate(86 8) scale(.95)">${M.treeG()}</g>` +
  `<g fill="#f3b3c4"><circle cx="58" cy="78" r="1.6"/><circle cx="70" cy="70" r="1.2"/></g>`);
M.berryG = () =>
  `<path d="M15 33C6 31 2 21 3 15C4 10 9 9 15 10C21 9 26 10 27 15C28 21 24 31 15 33Z" fill="#e8615f"/>` +
  `<path d="M9 14C10 13 12 13 13 14" stroke="#f08d89" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
  `<g fill="#ffe7a6"><ellipse cx="10" cy="19" rx=".8" ry="1.2"/><ellipse cx="16" cy="17" rx=".8" ry="1.2"/><ellipse cx="21" cy="20" rx=".8" ry="1.2"/><ellipse cx="13" cy="24" rx=".8" ry="1.2"/><ellipse cx="19" cy="26" rx=".8" ry="1.2"/><ellipse cx="15" cy="29" rx=".7" ry="1"/></g>` +
  `<path d="M15 11L9 7L13.5 9L11.5 3L15 8L18.5 3L16.5 9L21 7Z" fill="#6aa85a"/>`;
M.flowerG = (c = "#ffffff", center = "#f6c75b") =>
  [0, 72, 144, 216, 288].map((a) => {
    const r = (a - 90) * Math.PI / 180;
    return `<circle cx="${(10 + Math.cos(r) * 4.6).toFixed(2)}" cy="${(10 + Math.sin(r) * 4.6).toFixed(2)}" r="4.1" fill="${c}" stroke="#e6ddd3" stroke-width=".7"/>`;
  }).join("") + `<circle cx="10" cy="10" r="2.6" fill="${center}"/>`;
M.leafG = (x, y, rot, s = 1, c = "#77ab62") =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C4 -6 12 -6 16 0C12 6 4 6 0 0Z" fill="${c}"/><path d="M1 0H14" stroke="#5e8f4c" stroke-width=".8"/></g>`;
M.berryCluster = () => svgWrap("0 0 84 72",
  M.leafG(6, 22, -30) + M.leafG(30, 8, -70, .9) + M.leafG(52, 40, 20, .9) +
  `<g transform="translate(22 18)">${M.berryG()}</g>` +
  `<g transform="translate(4 34) scale(.66)">${M.berryG()}</g>` +
  `<g transform="translate(54 6) scale(.9)">${M.flowerG()}</g>` +
  `<g transform="translate(58 48) scale(.6)">${M.flowerG()}</g>`);
M.autumnRow = () => svgWrap("0 0 230 40",
  `<g transform="translate(23 20)"><path d="M-11 -1Q0 -15 11 -1L1.2 4V13H-1.2V4Z" fill="#8aa64a"/></g>` +
  `<g transform="translate(69 20)"><polygon points="0,-13 3,-5 10,-8 6,-1 12,3 3,3 1,10 -1,3 -10,4 -6,-1 -10,-8 -3,-5" fill="#d4522f"/><path d="M0 4V14" stroke="#9c3b22" stroke-width="1.4"/></g>` +
  `<g transform="translate(115 20)"><path d="M0 -14C5 -10 9 -6 8 0C9 4 5 8 0 10C-5 8 -9 4 -8 0C-9 -6 -5 -10 0 -14Z" fill="#e0812f"/><path d="M0 -10V15" stroke="#a65a1e" stroke-width="1.3"/></g>` +
  `<g transform="translate(161 20)"><path d="M-12 -1Q0 -16 12 -1L1.2 4V13H-1.2V4Z" fill="#e7b62c"/></g>` +
  `<g transform="translate(207 20)"><path d="M0 -13C6 -9 7 -3 4 2C6 6 3 9 0 10C-3 9 -6 6 -4 2C-7 -3 -6 -9 0 -13Z" fill="#9a6a35"/><path d="M0 -9V14" stroke="#6e4a23" stroke-width="1.3"/></g>`);
M.sleepCat = () => svgWrap("0 0 92 56",
  `<path d="M80 44C92 44 92 30 82 30" stroke="#f0b36d" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="50" cy="38" rx="35" ry="16" fill="#fff8ee" stroke="#e5a35d" stroke-width="1.5"/>` +
  `<path d="M60 23C70 24 80 30 84 38C76 34 66 33 58 32Z" fill="#f4c07f"/>` +
  `<circle cx="24" cy="36" r="14" fill="#fff8ee" stroke="#e5a35d" stroke-width="1.5"/>` +
  `<path d="M13 28L14 15L22 23Z M27 22L35 15L35 28Z" fill="#f4c07f" stroke="#e5a35d" stroke-width="1.2" stroke-linejoin="round"/>` +
  `<path d="M17 37Q20 39.5 23 37 M27 37Q30 39.5 33 37" stroke="#7a5a40" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="25" cy="41" rx="1.4" ry="1" fill="#e98c8c"/>`);
M.peekCat = () => svgWrap("0 0 110 64",
  `<path d="M8 64C8 32 28 20 55 20C82 20 102 32 102 64Z" fill="#ffffff" stroke="#5c506e" stroke-width="2"/>` +
  `<path d="M22 36L25 8L46 23Z" fill="#ffffff" stroke="#5c506e" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M64 23L85 8L88 36Z" fill="#f2c58f" stroke="#5c506e" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M66 24C76 24 86 30 90 40C80 38 70 34 64 30Z" fill="#f2c58f"/>` +
  `<path d="M36 44Q41 48 46 44 M64 44Q69 48 74 44" stroke="#5c506e" stroke-width="2" fill="none" stroke-linecap="round"/>` +
  `<path d="M53 50L55 52L57 50" stroke="#5c506e" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
  `<path d="M20 48H32 M20 54L31 51 M78 48H90 M79 51L90 54" stroke="#5c506e" stroke-width="1.2" stroke-linecap="round"/>`);
M.tulipG = (c) =>
  `<path d="M15 21V44" stroke="#6fa35b" stroke-width="2.4"/><path d="M15 37C8 35 6 29 7 25C11 28 14 31 15 37Z" fill="#7fb66a"/>` +
  `<path d="M7 8L11 13L15 6L19 13L23 8C24 18 21 22 15 22C9 22 6 18 7 8Z" fill="${c}"/>`;
M.tulipRow = () => svgWrap("0 0 130 44",
  [["#f08c8c", 0], ["#f4a0a8", 50], ["#f08c8c", 100]].map(([c, x]) => `<g transform="translate(${x} 0)">${M.tulipG(c)}</g>`).join(""));
M.heartD = "M12 21C5 16 1 12 1 7C1 3.6 3.8 1 7 1C9.2 1 11 2.2 12 4C13 2.2 14.8 1 17 1C20.2 1 23 3.6 23 7C23 12 19 16 12 21Z";
M.heart = () => svgWrap("0 0 24 22", `<path d="${M.heartD}" fill="#ee96a8"/>`);
M.heartPair = () => svgWrap("0 0 62 46",
  `<path transform="translate(0 18) scale(1.1)" d="${M.heartD}" fill="#f8c6cf"/><path transform="translate(20 0) scale(1.7)" d="${M.heartD}" fill="#ee96a8"/>`);
M.heartRow = () => svgWrap("0 0 92 24",
  [2, 34, 66].map((x) => `<path transform="translate(${x} 1)" d="${M.heartD}" fill="none" stroke="#c46a8f" stroke-width="1.7"/>`).join(""));
M.bowG = (c, s) =>
  `<path d="M30 14C22 2 6 2 6 12C6 20 20 20 30 14Z M30 14C38 2 54 2 54 12C54 20 40 20 30 14Z" fill="${c}" stroke="${s}" stroke-width="1.4" stroke-linejoin="round"/>` +
  `<path d="M28 16L20 33L25 30.5L28 34L30 17Z M32 16L40 33L35 30.5L32 34L30 17Z" fill="${c}" stroke="${s}" stroke-width="1.4" stroke-linejoin="round"/>` +
  `<circle cx="30" cy="14" r="4.2" fill="${c}" stroke="${s}" stroke-width="1.4"/>`;
M.bowPink = () => svgWrap("0 0 60 36", M.bowG("#f6b8c6", "#d9768f"));
M.bowBlue = () => svgWrap("0 0 60 36", M.bowG("#c7dcf3", "#7fa6d6"));
M.sprigG = (c) =>
  `<path d="M2 7H36" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/>` +
  [10, 18, 26].map((x) => `<path d="M${x} 7Q${x + 3} 1 ${x + 7} 2Q${x + 5} 6 ${x} 7Z M${x} 7Q${x + 3} 13 ${x + 7} 12Q${x + 5} 8 ${x} 7Z" fill="${c}"/>`).join("");
M.bowSprig = () => svgWrap("0 0 180 36",
  `<g transform="translate(52 10) scale(-1 1)">${M.sprigG("#8fb07c")}</g><g transform="translate(60 0)">${M.bowG("#f6b8c6", "#d9768f")}</g><g transform="translate(128 10)">${M.sprigG("#8fb07c")}</g>`);
M.flowerSprig = () => svgWrap("0 0 120 20",
  `<g transform="translate(48 3) scale(-1 1)">${M.sprigG("#9aa87e")}</g><g transform="translate(51 0)">${M.flowerG("#e7a0a6", "#c86c76")}</g><g transform="translate(72 3)">${M.sprigG("#9aa87e")}</g>`);
M.sparkleLine = () => svgWrap("0 0 300 20",
  `<path d="M0 10H128 M172 10H300" stroke="#9fb8ab" stroke-width="1.3"/>` +
  `<circle cx="134" cy="10" r="2" fill="#9fb8ab"/><circle cx="166" cy="10" r="2" fill="#9fb8ab"/>` +
  `<path d="M150 1.5L152.6 7.4L158.5 10L152.6 12.6L150 18.5L147.4 12.6L141.5 10L147.4 7.4Z" fill="#88a597"/>`);
M.purpleFlower = () => svgWrap("0 0 60 74",
  `<path d="M24 32C24 48 26 60 30 74 M42 22C40 40 34 56 30 74" stroke="#8fb07a" stroke-width="1.8" fill="none"/>` +
  M.leafG(28, 58, -150, .9, "#9cbc86") + M.leafG(32, 50, -40, .8, "#9cbc86") +
  `<g transform="translate(12 18)">${M.flowerG("#b99ce3", "#f4d77a")}</g>` +
  `<g transform="translate(32 6) scale(.85)">${M.flowerG("#c8b1ea", "#f4d77a")}</g>`);
M.sparks = () => svgWrap("0 0 40 40",
  `<path d="M8 30L3 18 M18 26L22 11 M28 32L37 24" stroke="#b7a3dc" stroke-width="3" stroke-linecap="round"/>`);
M.bubbleTail = () => svgWrap("0 0 50 46",
  `<path d="M6 -4C9 16 6 30 0 44C18 36 32 22 44 -4Z" fill="#ffffff"/>` +
  `<path d="M7 1C9 18 6 30 0 44C18 36 32 22 41 1" fill="none" stroke="#c9b8e6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);

const pat = (w, hgt, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${hgt}">${inner}</svg>`)}")`;
const gingham = (c) => pat(24, 24, `<rect width="24" height="24" fill="#ffffff"/><rect width="12" height="24" fill="${c}" fill-opacity=".38"/><rect width="24" height="12" fill="${c}" fill-opacity=".38"/>`);
const berryPattern = (rc = (x) => x) => pat(96, 96, `<rect width="96" height="96" fill="${rc("#fbe1e6")}"/><g transform="translate(14 10) scale(.62) rotate(-12 15 17)">${M.berryG()}</g><g transform="translate(62 56) scale(.55) rotate(14 15 17)">${M.berryG()}</g>`);
const cherryG = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  `<path d="M13 2C11 8 7 13 5 19M13 2C15 8 19 12 22 18" fill="none" stroke="#5b7f3a" stroke-width="1.4" stroke-linecap="round"/>` +
  `<path d="M13 2.5C16 -0.5 21 0 23 2.5C20 5 16 5 13 2.5Z" fill="#79a64e"/>` +
  `<circle cx="5.5" cy="22" r="5.2" fill="#d8323f"/><circle cx="22" cy="21" r="5.2" fill="#d8323f"/>` +
  `<circle cx="3.6" cy="20" r="1.3" fill="#ffffff" fill-opacity=".75"/><circle cx="20.1" cy="19" r="1.3" fill="#ffffff" fill-opacity=".75"/></g>`;
const cherryBand = (rc = (x) => x) => pat(100, 100, `<rect width="100" height="100" fill="${rc("#ffffff")}"/>${cherryG(12, 10, 1.1)}${cherryG(60, 54, 1.1)}`);
const cherryRow = () => pat(96, 30, cherryG(35, 1, 1));
const cherryCol = () => pat(30, 96, cherryG(2, 34, 1));
const ringTile = (outer) => pat(40, 36, `<circle cx="20" cy="25" r="4.6" fill="${outer}" stroke="#cfc4ba" stroke-width="1"/><rect x="17" y="1" width="6" height="25" rx="3" fill="none" stroke="#a9a097" stroke-width="2"/>`);
const tornTile = (paper) => pat(24, 10, `<path d="M0 0H24V3L20 8L16 4L12 9L8 5L4 8L0 4Z" fill="${paper}"/>`);

const PINK = { text: "#4b3a40", nameColor: "#b65774", dialogue: "#b04a68", italic: "#9a8a90" };
const TEMPLATES = [
  { id: "simple-grid", name: "심플 모눈", outer: "#ffffff", paper: "#ffffff", rule: ["grid", "#e5e7ea"], pad: [64, 56, 64],
    colors: { text: "#2f3237", nameColor: "#2f3237", dialogue: "#2d5f8f", italic: "#7d838c" } },
  { id: "simple-lines", name: "심플 줄노트", outer: "#ffffff", paper: "#ffffff", rule: ["lines", "#e3e5e8", "full"], pad: [64, 56, 64],
    colors: { text: "#2f3237", nameColor: "#2f3237", dialogue: "#2d5f8f", italic: "#7d838c" } },
  { id: "nap-cat", name: "모눈 고양이", outer: "#fdeeb8", inset: 22, paper: "#fffdf3", rule: ["grid", "#efe8cf"], pad: [56, 52, 56],
    decos: [["cat_sleep", "br", 20, 16, 150, false, false, 0.85]], colors: { text: "#4b4436", nameColor: "#a9822a", dialogue: "#9a6c26", italic: "#8f8a7a" } },
  { id: "cream-ruled", name: "크림 편지지", outer: "#fdf6ee", paper: "#fdf6ee", frame: { type: "line", inset: 14, w: 1.5, color: "#eadccd", r: 2 },
    rule: ["lines", "#e2c4bd"], pad: [72, 60, 72], colors: { text: "#4a3b36", nameColor: "#9e4a4a", dialogue: "#9a4545", italic: "#8e817b" } },
  { id: "berry", name: "딸기 편지", outer: "#fdf8f3", paper: "#fdf8f3", frame: { type: "line", inset: 14, w: 1.5, color: "#efe2d7", r: 2 },
    rule: ["lines", "#efd0d4"], pad: [72, 60, 72],
    colors: { text: "#4a3a3a", nameColor: "#c9555b", dialogue: "#bd474f", italic: "#8e7f7f" } },
  { id: "pink-tree", name: "분홍 모눈 2", outer: "#fbe3ea", inset: 20, paper: "#ffffff", rule: ["grid", "#f2e5e9"], pad: [92, 48, 56],
    pill: [24, 34, 170, "#f8cdd8", "#a8506c"], flank: "#f3c2cf", colors: PINK },
  { id: "autumn", name: "단풍", outer: "#fbf8f0", paper: "#fbf8f0", rule: ["lines", "#e3d9c5"], pad: [116, 60, 72],
    decos: [["k_maple_green", "tc", -104, 30, 48], ["k_leaf_red", "tc", -52, 30, 30], ["k_maple", "tc", 0, 26, 54], ["k_ginkgo", "tc", 54, 32, 44], ["k_oak", "tc", 102, 30, 34]], colors: { text: "#4a4136", nameColor: "#a0582e", dialogue: "#9a5426", italic: "#8e8678" } },
  { id: "plain-cream", name: "크림 줄노트", outer: "#faf6ec", paper: "#faf6ec", rule: ["lines", "#e6dcc8"], pad: [72, 60, 72],
    colors: { text: "#45403a", nameColor: "#7a6a52", dialogue: "#76603f", italic: "#8b847b" } },
  { id: "pink-label", name: "분홍 이름표", outer: "#fdecef", paper: "#fdecef", pill: [26, 34, 190, "#f6c3cf", "#a3475f"], flank: "#f2bccb",
    rule: ["lines", "#f2c4cf"], pad: [96, 60, 72], colors: PINK },
  { id: "sky-label", name: "하늘 이름표", outer: "#f5f9fd", paper: "#f5f9fd", band: [64, "#e4eff8"], pill: [16, 32, 180, "#bcdaf0", "#3d6f97"],
    rule: ["lines", "#c9e0ef"], pad: [100, 60, 72], colors: { text: "#36414d", nameColor: "#3d6f97", dialogue: "#3a6d96", italic: "#8a95a0" } },
  { id: "vintage-frame", name: "빈티지 액자", outer: "#f8f2e8", paper: "#f8f2e8", frame: { type: "notch", inset: 22, w: 1.6, color: "#a88f86", n: 20 },
    rule: ["lines", "#ddd2c2"], pad: [92, 66, 92], decos: [["flower_sprig", "tc", 0, 2, 150, false, true]],
    colors: { text: "#46403a", nameColor: "#8c5e5a", dialogue: "#8c5450", italic: "#8b847b" } },
  { id: "pink-grid", name: "분홍 모눈 1", outer: "#fff8fa", inset: 16, paper: "#fffbfc", border: "2px solid #f6cad6", band: [54, "#fbdbe3"],
    titleMode: "band", titleColor: "#b2557a", rule: ["grid", "#f6d6df"], pad: [80, 46, 54], colors: PINK },
  { id: "tulip", name: "튤립 카드", outer: "#fdf0c4", inset: [100, 28, 28], paper: "#fffdf6", radius: 24, rule: ["lines", "#efe6cf"], pad: [48, 48, 48],
    decos: [["tulips", "tc", 0, -76, 170]], colors: { text: "#4b4436", nameColor: "#c6604e", dialogue: "#b8584a", italic: "#8f8a7a" } },
  { id: "bubble-cat", name: "고양이 말풍선", outer: "#efe9f7", inset: [36, 28, 70], paper: "#ffffff", radius: 48, border: "3px solid #c9b8e6",
    pad: [56, 58, 56], decos: [["bubbleTail", "bl", 44, -44, 50], ["cat_peek", "br", 30, -10, 150]],
    colors: { text: "#3f3a4a", nameColor: "#7d64ad", dialogue: "#6c55a0", italic: "#8c8696" } },
  { id: "spring-torn", name: "스프링 노트", outer: "#ebe4df", inset: [40, 30, 44], paper: "#fffdf8", rings: "#ebe4df", torn: true,
    rule: ["lines", "#e7ddd0"], pad: [56, 54, 44], colors: { text: "#45403a", nameColor: "#8a6a58", dialogue: "#86604c", italic: "#8b847b" } },
  { id: "tape-grid", name: "테이프 모눈", outer: "#e3dff2", inset: 24, paper: "#fdfafd", rule: ["grid", "#f0dfe7"], pad: [66, 48, 56],
    tape: [150, 30, "rgba(185,180,230,.78)"], colors: { text: "#3f3a4a", nameColor: "#7d64ad", dialogue: "#6c55a0", italic: "#8c8696" } },
  { id: "violet", name: "보라꽃", outer: "#fbf7f2", paper: "#fbf7f2", rule: ["lines", "#e9dfd6"], pad: [72, 60, 72],
    decos: [["violet", "br", 26, 18, 100, false, false, 0.5]], colors: { text: "#423d47", nameColor: "#8467b8", dialogue: "#7357a8", italic: "#8c8696" } },
  { id: "gingham-berry", name: "깅엄 딸기", outerImg: (rc = (x) => x) => gingham(rc("#3f6fae")), outerSize: 22, inset: 22, paper: "#ffffff", radius: 6,
    rule: ["lines", "#cfe5ec"], pad: [100, 62, 100], decos: [["berry_corner", "tr", -16, -20, 150], ["berry_corner", "bl", -16, -18, 140, "xy"]],
    colors: { text: "#33404d", nameColor: "#c24a52", dialogue: "#3f6fae", italic: "#8a95a0" } },
  { id: "rose-double", name: "장미 이중 테두리", outer: "#d9939f", paper: "#d9939f", frame: { type: "double", inset: 24, w: 2, gap: 6, color: "#fbe9ec" },
    rule: ["lines", "rgba(255,255,255,.35)"], pad: [84, 66, 84], colors: { text: "#fffafa", nameColor: "#ffffff", dialogue: "#ffe6ea", italic: "#fbe0e5" } },
  { id: "berry-field", name: "딸기밭", outerImg: berryPattern, outerSize: 96, inset: [70, 40, 40], paper: "#fffaf3", radius: 26,
    pill: [-24, 46, 220, "#ffffff", "#c45063"], rule: ["lines", "#f1e1d6"], pad: [60, 50, 56], colors: PINK },
  { id: "heart-note", name: "하트 줄노트", outer: "#f7eef4", paper: "#f7eef4", rule: ["lines", "#e4cfe0"], pad: [100, 60, 72],
    decos: [["heartRow", "tc", 0, 38, 62]], colors: { text: "#45394a", nameColor: "#b45d88", dialogue: "#a5507c", italic: "#8e8592" } },
  { id: "margin-note", name: "여백선 노트", outer: "#fbf6ea", paper: "#fbf6ea", rule: ["lines", "#e5d9bf", "full"], margin: [92, "#e3a3a3"], pad: [72, 52, 72, 118],
    colors: { text: "#45403a", nameColor: "#9e4a4a", dialogue: "#9a4545", italic: "#8b847b" } },
  { id: "yellow-margin", name: "노랑 여백선", outer: "#fdf6d8", paper: "#fdf6d8", rule: ["lines", "#e9dfb4", "full"], margin: [92, "#7d7350"], pad: [76, 52, 72, 118],
    colors: { text: "#45403a", nameColor: "#5f5636", dialogue: "#8a6a1e", italic: "#8b847b" } },
  { id: "gingham-lilac", name: "라일락 깅엄", outerImg: (rc = (x) => x) => gingham(rc("#c9a9dc")), outerSize: 44, inset: 44, paper: "rgba(255,255,255,.9)", radius: 18,
    pad: [56, 52, 56], colors: { text: "#3f3a4a", nameColor: "#8467b8", dialogue: "#7357a8", italic: "#8c8696" } },
  { id: "mint-ornament", name: "민트 장식선", outer: "#f2f8f4", paper: "#f2f8f4", rule: ["lines", "#dbe8e0"], pad: [96, 60, 96],
    decos: [["sparkleLine", "tc", 0, 38, 220], ["sparkleLine", "bc", 0, 34, 220]],
    colors: { text: "#34423c", nameColor: "#4b7a66", dialogue: "#3f705c", italic: "#7b8a83" } },
  { id: "navy-note", name: "네이비 줄노트", outer: "#ffffff", paper: "#ffffff", band: [30, "#3a5f8f"], titleRule: true,
    rule: ["lines", "#e3e5e8", "full"], pad: [72, 56, 64], colors: { text: "#2f3237", nameColor: "#1f3a5f", dialogue: "#24497a", italic: "#7d838c" } },
  { id: "navy-grid", name: "네이비 모눈", outer: "#ffffff", paper: "#ffffff", band: [30, "#3a5f8f"], titleRule: true,
    rule: ["grid", "#e5e7ea"], pad: [72, 56, 64], colors: { text: "#2f3237", nameColor: "#1f3a5f", dialogue: "#24497a", italic: "#7d838c" } },
  { id: "spring-grid", name: "스프링 모눈", outer: "#f6f1ea", inset: [40, 26, 26], paper: "#ffffff", radius: 4, border: "1px solid #e4d8c8", rings: "#f6f1ea",
    rule: ["grid", "#e8e2d8"], pad: [54, 46, 46], colors: { text: "#45403a", nameColor: "#7a6a52", dialogue: "#76603f", italic: "#8b847b" } },
  { id: "editorial", name: "에디토리얼", outer: "#f8f7f4", paper: "#f8f7f4", pad: [54, 56, 40], padNT: 50, edRules: "#2b2b2b", cls: "tpl-ed",
    colors: { text: "#2f2f2f", nameColor: "#5f5f5f", dialogue: "#2f2f2f", italic: "#777777" } },
];
// ───────────────────────── 0.4: 새 템플릿용 단순 도형 ─────────────────────────
const IMG = {}; // 그림 장식(실제 이미지)이 들어올 자리. 이름이 같으면 SVG 대신 이 그림을 씀
M.sparkG = (x, y, r, fill) =>
  `<path d="M${x} ${y - r}C${x + r * 0.12} ${y - r * 0.12} ${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}C${x + r * 0.12} ${y + r * 0.12} ${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}C${x - r * 0.12} ${y + r * 0.12} ${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}C${x - r * 0.12} ${y - r * 0.12} ${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z" ` +
  (fill ? `fill="#2b2b2b"/>` : `fill="#ffffff" stroke="#2b2b2b" stroke-width="1"/>`);
M.sparkBig = () => svgWrap("0 0 30 30", M.sparkG(15, 15, 14, true));
M.sparkPair = () => svgWrap("0 0 50 20", M.sparkG(10, 10, 8, false) + M.sparkG(32, 10, 9, true) + `<circle cx="46" cy="10" r="2" fill="#2b2b2b"/>`);
M.sparkPairV = () => svgWrap("0 0 20 50", M.sparkG(10, 10, 8, false) + M.sparkG(10, 32, 9, true) + `<circle cx="10" cy="46" r="2" fill="#2b2b2b"/>`);
M.folderTab2 = (t) => svgWrap("0 0 210 30",
  `<rect x="2" y="26" width="206" height="5" fill="${t?.paper || "#f6efb5"}"/>` +
  `<path d="M1 28.5L15 3H195L209 28.5" fill="${t?.paper || "#f6efb5"}" stroke="${t?.tabColor || "#5e8f62"}" stroke-width="1.6" stroke-linejoin="round"/>`);
M.navIcons = () => svgWrap("0 0 66 20",
  `<g fill="none" stroke="#3b3346" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 10L9 16 M25 4L31 10L25 16"/>` +
  `<path d="M61 10A6 6 0 1 1 55.6 4"/></g><path d="M58.6 4L54.6 1.3V6.7Z" fill="#3b3346" stroke="#3b3346" stroke-width="1" stroke-linejoin="round"/>`);
M.closeX = () => svgWrap("0 0 20 20", `<path d="M3 3L17 17M17 3L3 17" stroke="#3b3346" stroke-width="3" stroke-linecap="round"/>`);
M.cloud = () => svgWrap("0 0 150 72",
  `<path d="M14 70C3 70 0 56 8 49C2 38 14 26 27 32C30 16 50 10 62 20C70 4 98 4 104 24C118 18 134 28 130 42C146 44 148 66 132 70Z" fill="#fffaf0" stroke="#3b3346" stroke-width="3" stroke-linejoin="round"/>`);
M.sparkW = () => svgWrap("0 0 30 30", M.sparkG(15, 15, 13, false).replace('stroke-width="1"', 'stroke-width="1.6"'));
M.winDots = () => svgWrap("0 0 46 12", [0, 17, 34].map((x) => `<rect x="${x}" y="0" width="12" height="12" rx="2" fill="#3d4f8f"/>`).join(""));
M.winBtns = () => svgWrap("0 0 56 30",
  `<rect x="2" y="8" width="24" height="20" rx="3" fill="#eef3fc" stroke="#3d4f8f" stroke-width="2"/><rect x="14" y="2" width="24" height="20" rx="3" fill="#eef3fc" stroke="#3d4f8f" stroke-width="2"/>` +
  `<path d="M44 6L54 12L44 18Z" fill="none" stroke="#3d4f8f" stroke-width="2" stroke-linejoin="round"/>`);
M.winBar = () => svgWrap("0 0 90 10", `<path d="M1 5H60" stroke="#3d4f8f" stroke-width="2" stroke-linecap="round"/><rect x="70" y="1" width="8" height="8" fill="none" stroke="#3d4f8f" stroke-width="1.6"/><rect x="82" y="1" width="8" height="8" fill="#3d4f8f"/>`);
M.folderTab = () => svgWrap("0 0 220 46",
  `<path d="M1 45V20H120L132 4H219V45" fill="none" stroke="#5e8f62" stroke-width="1.4" stroke-linejoin="round"/>` +
  `<path d="M1 37H219 M150 14H205" stroke="#5e8f62" stroke-width="1" />`);
M.dateLabel = () => svgWrap("0 0 150 34",
  `<g font-family="system-ui, sans-serif" fill="#46518a"><text x="0" y="12" font-size="12">date    /    /</text>` +
  `<text x="0" y="29" font-size="10.5" letter-spacing="4">m t w t f s s</text></g>`);

// 물결 테두리 무늬
const waveH = (c) => pat(24, 12, `<path d="M0 6Q6 0 12 6T24 6" fill="none" stroke="${c}" stroke-width="1.6"/>`);
const waveV = (c) => pat(12, 24, `<path d="M6 0Q0 6 6 12T6 24" fill="none" stroke="${c}" stroke-width="1.6"/>`);

TEMPLATES.push(
  { id: "sparkle-frame", name: "반짝 액자", outer: "#ffffff", paper: "#ffffff",
    frame: { type: "notch", inset: 22, w: 1.3, color: "#2b2b2b", n: 28, corners: ["tl", "br"] },
    rule: ["lines", "#dcdcdc"], pad: [84, 66, 84],
    decos: [["sparkBig", "tl", 9, 9, 28], ["sparkPair", "tr", 84, 12, 52], ["sparkPairV", "ml", 10, 0, 20],
      ["sparkPairV", "mr", 10, 0, 20], ["sparkPair", "bc", 0, 12, 52], ["sparkBig", "br", 9, 9, 28]],
    colors: { text: "#2b2b2b", nameColor: "#111111", dialogue: "#3b3b3b", italic: "#7a7a7a" } },
  { id: "retro-window", name: "레트로 창", outer: "#ffffff", inset: [30, 40, 44], paper: "#eef3fc", border: "2px solid #3d4f8f", radius: 8,
    shadow: [12, 12, "#a9bce8"], pad: [66, 52, 60],
    decos: [["winDots", "tl", 18, 18, 46], ["winBtns", "tr", 14, 12, 58], ["winBar", "bl", 18, 18, 92]],
    colors: { text: "#2a3358", nameColor: "#3d4f8f", dialogue: "#34468a", italic: "#6b7396" } },
  { id: "spring-title", name: "스프링 무지 노트", outer: "#f1ede4", inset: [44, 26, 26], paper: "#ffffff", border: "1px solid #ddd5c4", radius: 3,
    rings: "#f1ede4", pad: [80, 34, 34], padNT: 52,
    titleBox: [24, 36, "#46518a", "#2f3870"], colors: { text: "#2f3346", nameColor: "#46518a", dialogue: "#3d4a8a", italic: "#7d7f8f" } },
  { id: "legal-pad", name: "리갈 패드", outer: "#ffffff", paper: "#ffffff", rule: ["lines", "#bfd5ea", "full"], margin: [88, "#e88a8a"], margin2: [94, "#e88a8a"],
    pad: [72, 52, 64, 118], colors: { text: "#2f3440", nameColor: "#b84848", dialogue: "#2f5f95", italic: "#7d838c" } },
  { id: "cherry-gingham", name: "체리 깅엄", outerImg: (rc = (x) => x) => gingham(rc("#d94a52")), outerSize: 24, inset: 26, paper: "#fff5f6",
    border: "1.5px solid #f0b8bf", radius: 4, pad: [64, 58, 64],
    decos: [["cherries", "br", 18, 16, 92, false, false, 0.5]], colors: { text: "#4a3236", nameColor: "#c0393f", dialogue: "#b8333b", italic: "#9a8588" } },
  { id: "retro-dot", name: "레트로 브라우저", outer: "#fbe3ef", inset: [52, 40, 56], paper: "#efe9ff", border: "3px solid #3b3346", radius: 14,
    band: [58, "#d4c6f6", "#3b3346"], bandKeep: true, rule: ["grid", "#ddd3fb"], pad: [92, 44, 44],
    pill: [13, 32, 360, "#ffffff", "#3b3346"], pillBorder: "2px solid #3b3346",
    decos: [["navIcons", "tl", 16, 18, 66], ["closeX", "tr", 18, 18, 20], ["cloud", "bl", -56, 26, 150], ["cloud", "br", -44, -16, 120, "x"],
      ["sparkW", "tr", -30, -40, 30], ["sparkW", "tl", 150, -38, 20], ["sparkW", "ml", -30, 0, 24], ["sparkW", "bl", 120, -42, 26], ["sparkW", "mr", -30, 60, 20]],
    colors: { text: "#3b3346", nameColor: "#6a4fc4", dialogue: "#6a4fc4", italic: "#857c99" } },
  { id: "cherry-memo", name: "체리 메모", outer: "#ffffff", outerImg: cherryBand, outerSize: 100, outerRep: "repeat-x", outerPos: "-30px 0",
    pill: [-35, 31, 0, "#c8323e", "#ffffff"], titleCherryMemo: true, padNT: 40,
    inset: [96, 14, 14], paper: "#ffffff", border: "1.5px solid #d9474f", rule: ["grid", "#f4d6d8"], pad: [40, 34, 40],
    colors: { text: "#3d3132", nameColor: "#c8323e", dialogue: "#b52d38", italic: "#8f8283" } },
  { id: "cherry-frame", name: "체리 테두리", outer: "#ffffff", cherryRing: true, titleCherryInline: true, inset: 40, paper: "#ffffff",
    border: "2px solid #d9474f", radius: 18, rule: ["grid", "#ecdfe0"], pad: [44, 38, 44],
    colors: { text: "#3d3132", nameColor: "#c8323e", dialogue: "#b52d38", italic: "#8f8283" } },
);

// ───────────────────────── 템플릿 색 바꾸기 ─────────────────────────
const THEMES = [["", "원래 색"], ["pink", "분홍", 345], ["sky", "하늘", 205], ["mint", "민트", 155], ["lavender", "라벤더", 265],
  ["lemon", "레몬", 48], ["beige", "베이지", 32], ["gray", "회색"], ["navy", "남색", 226]];
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [hh * 60, s, l];
}
function hslToRgb(hh, s, l) {
  const f = (n) => { const k = (n + hh / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  return [f(0), f(8), f(4)];
}
function themeColor(col, th) {
  const t = THEMES.find((x) => x[0] === th);
  if (!t || !th) return col;
  let r, g, b, a = null, m;
  if ((m = /^#([0-9a-f]{6})$/i.exec(col))) { const n = parseInt(m[1], 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; }
  else if ((m = /^rgba?\(([^)]*)\)$/i.exec(col))) { const p = m[1].split(",").map((x) => parseFloat(x)); [r, g, b] = p; a = p[3] ?? null; }
  else return col;
  let [hh, s, l] = rgbToHsl(r, g, b);
  if (th === "gray") s = Math.min(s, 0.04);
  else if (s >= 0.06 || (r === 255 && g === 255 && b === 255)) {
    if (!(r === 255 && g === 255 && b === 255)) {
      hh = t[2];
      if (th === "beige") s = Math.min(s, 0.4);
    }
  }
  const [R, G, B] = hslToRgb(hh, s, l);
  if (a != null) return `rgba(${R},${G},${B},${a})`;
  return "#" + [R, G, B].map((v) => v.toString(16).padStart(2, "0")).join("");
}
const recolorStr = (str, th) => str.replace(/#[0-9a-f]{6}\b|rgba?\([^)]*\)/gi, (m) => themeColor(m, th));
const themedCache = new Map();
function themed(tpl, th) {
  if (!tpl || !th) return tpl;
  const key = tpl.id + "|" + th;
  if (themedCache.has(key)) return themedCache.get(key);
  const walk = (v, k) => {
    if (k === "decos") return v;
    if (typeof v === "string") return recolorStr(v, th);
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (typeof v === "function") return v;
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([kk, vv]) => [kk, walk(vv, kk)]));
    return v;
  };
  const out = walk(tpl);
  out.id = tpl.id; out.name = tpl.name;
  if (tpl.outerImg) out.outerImg = () => tpl.outerImg((c) => themeColor(c, th));
  themedCache.set(key, out);
  return out;
}
const TPL_RENAMED = { "wine-note": "navy-note", "g-box": "g-side", "g-angle": "g-corner", "g-underline": "g-orn", "g-bar": "g-bracket" };
const getTpl = (st) => (st.bgMode === "tpl" ? themed(TPL[st.tpl] || TPL[TPL_RENAMED[st.tpl]] || TPL["plain-cream"], st.tplTheme) : null);

// ───────────────────────── 구분선 ─────────────────────────
// 늘어나는 방식: 선(늘리기) · 가운데 장식 + 좌우 선 · 양끝 장식 + 선 · 무늬 반복 · 크기 고정
const dHeart = "M12 21C5 16 1 12 1 7C1 3.6 3.8 1 7 1C9.2 1 11 2.2 12 4C13 2.2 14.8 1 17 1C20.2 1 23 3.6 23 7C23 12 19 16 12 21Z";
const dStar = (cx, cy, r) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    d += (i ? "L" : "M") + (cx + Math.cos(a) * rr).toFixed(2) + " " + (cy + Math.sin(a) * rr).toFixed(2);
  }
  return d + "Z";
};
const dDia = (x, y, r, c) => `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" fill="none" stroke="${c}" stroke-width="1.3"/>`;
const dAst = (x, y, r, c) => [0, 60, 120].map((a) => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y - r}V${y + r}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`).join("");
// 켈틱 매듭(반장 매듭) — 45도 돌린 격자에 가장자리 고리
const dKnot = (cx, cy, c) => {
  const s = [-4.5, -1.5, 1.5, 4.5];
  let d = "";
  for (const v of s) d += `M${v} -6V6M-6 ${v}H6`;
  for (const [a, b] of [[-4.5, -1.5], [1.5, 4.5]]) {
    const m = (a + b) / 2, r = (b - a) / 2;
    d += `M${a} -6A${r} ${r} 0 0 1 ${b} -6M${a} 6A${r} ${r} 0 0 0 ${b} 6M-6 ${a}A${r} ${r} 0 0 0 -6 ${b}M6 ${a}A${r} ${r} 0 0 1 6 ${b}`;
    void m;
  }
  d += "M-6 -6m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M6 6m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0";
  return `<g transform="translate(${cx} ${cy}) rotate(45) scale(1.15)"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.05" stroke-linecap="round"/></g>`;
};
const dFlourish = (c) =>
  `<path d="M40 11C34 3 24 3 22 9C20 15 30 17 34 11C38 5 46 5 46 11C46 17 36 18 32 12" fill="none" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>` +
  `<path d="M40 11C46 19 56 19 58 13C60 7 50 5 46 11M40 11C34 19 24 19 22 13" fill="none" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>` +
  `<path d="M22 9C16 6 9 9 3 11M58 13C64 16 71 13 77 11" fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>` +
  `<path d="M37 4Q40 0 43 4Q40 7 37 4Z" fill="${c}"/>`;
const spark = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
const DIV_PRESETS = [
  { id: "line", name: "가는 선", line: true, plain: true },
  { id: "double", name: "두 줄", line: "double", plain: true },
  { id: "dash", name: "끊긴 선", tile: (c) => [20, 10, `<path d="M3 5H15" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`] },
  { id: "dotline", name: "점선", tile: (c) => [10, 10, `<circle cx="5" cy="5" r="1.3" fill="${c}"/>`] },
  { id: "diamond", name: "가운데 마름모", line: true, center: (c) => [16, 12, `<path d="M8 1.5L14 6L8 10.5L2 6Z" fill="none" stroke="${c}" stroke-width="1.3"/>`] },
  { id: "diamond3", name: "마름모 셋", line: true, center: (c) => [46, 12,
    `<path d="M8 3L12 6L8 9L4 6Z M38 3L42 6L38 9L34 6Z" fill="none" stroke="${c}" stroke-width="1.2"/><path d="M23 1L29 6L23 11L17 6Z" fill="${c}"/>`] },
  { id: "heart", name: "가운데 하트", line: true, center: (c) => [24, 22, `<path d="${dHeart}" fill="${c}"/>`] },
  { id: "sparkle", name: "반짝이", line: true, center: (c) => [40, 16,
    `<path d="${spark(10, 8, 7)}" fill="none" stroke="${c}" stroke-width="1"/><path d="${spark(27, 8, 7.5)}" fill="${c}"/><circle cx="37" cy="8" r="1.6" fill="${c}"/>`] },
  { id: "astcenter", name: "가운데 *", line: true, center: (c) => [16, 16,
    `<path d="M8 3.2V12.8M3.85 5.6L12.15 10.4M12.15 5.6L3.85 10.4" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`] },
  { id: "diaends", name: "양끝 마름모", line: true, caps: (c) => [12, 12, `<path d="M6 1L11 6L6 11L1 6Z" fill="${c}"/>`],
    center: (c) => [12, 12, `<path d="M6 2L10 6L6 10L2 6Z" fill="none" stroke="${c}" stroke-width="1.2"/>`] },
  { id: "starcenter", name: "가운데 별", line: true, center: (c) => [20, 20, `<path d="${dStar(10, 10.6, 9.5)}" fill="${c}"/>`] },
  { id: "beads", name: "동글동글", tile: (c) => [16, 12, `<circle cx="8" cy="6" r="4.4" fill="none" stroke="${c}" stroke-width="1.3"/>`] },
  { id: "hearts", name: "하트 줄", tile: (c) => [30, 22, `<path transform="translate(3 0)" d="${dHeart}" fill="${c}"/>`] },
  { id: "hearto", name: "하트 테두리 줄", tile: (c) => [30, 22, `<path transform="translate(3 0)" d="${dHeart}" fill="none" stroke="${c}" stroke-width="1.6"/>`] },
  { id: "stars", name: "별 줄", tile: (c) => [26, 22, `<path d="${dStar(13, 11.5, 10)}" fill="${c}"/>`] },
  { id: "zigzag", name: "지그재그", cont: true, tile: (c) => [16, 10, `<path d="M0 7L4 3L8 7L12 3L16 7" fill="none" stroke="${c}" stroke-width="1.3" stroke-linejoin="round"/>`] },
  { id: "wave", name: "물결", cont: true, tile: (c) => [20, 10, `<path d="M0 5Q5 1 10 5T20 5" fill="none" stroke="${c}" stroke-width="1.3"/>`] },
  { id: "crossx", name: "엑스·마름모", tile: (c, cl = c) => [28, 12,
    `<path d="M3 2L11 10M11 2L3 10" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><path d="M21 2L25 6L21 10L17 6Z" fill="none" stroke="${cl}" stroke-width="1.3"/>`] },
  { id: "dotsize", name: "점 크기", fixed: (c) => [80, 12,
    [[4, 1], [16, 1.8], [28, 2.6], [40, 4], [52, 2.6], [64, 1.8], [76, 1]].map(([x, r]) => `<circle cx="${x}" cy="6" r="${r}" fill="${c}"/>`).join("")] },
  { id: "dots", name: "점 세 개", fixed: (c) => [40, 10, [8, 20, 32].map((x) => `<circle cx="${x}" cy="5" r="1.8" fill="${c}"/>`).join("")] },
  { id: "star", name: "⁂", fixed: (c) => [26, 22,
    [[13, 6], [6, 16], [20, 16]].map(([x, y]) => `<path d="M${x} ${y - 4.5}V${y + 4.5}M${x - 3.9} ${y - 2.25}L${x + 3.9} ${y + 2.25}M${x + 3.9} ${y - 2.25}L${x - 3.9} ${y + 2.25}" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`).join("")] },
  { id: "knot", name: "매듭과 마름모", line: true, center: (c) => [64, 24, dDia(10, 12, 5, c) + dKnot(32, 12, c) + dDia(54, 12, 5, c)] },
  { id: "knot2", name: "매듭과 마름모 둘", line: true, center: (c) => [92, 24, dDia(8, 12, 4.4, c) + dDia(22, 12, 5, c) + dKnot(46, 12, c) + dDia(70, 12, 5, c) + dDia(84, 12, 4.4, c)] },
  { id: "knotring", name: "매듭과 고리", line: true, center: (c) => [70, 24,
    `<circle cx="9" cy="12" r="3.2" fill="none" stroke="${c}" stroke-width="1.2"/><circle cx="61" cy="12" r="3.2" fill="none" stroke="${c}" stroke-width="1.2"/>` + dKnot(35, 12, c)] },
  { id: "fleuron", name: "꽃 문양", line: true, center: (c) => [64, 20,
    `<path d="M32 2L38 10L32 18L26 10Z" fill="${c}"/><path d="M26 10Q20 4 15 10Q20 16 26 10Z M38 10Q44 4 49 10Q44 16 38 10Z" fill="${c}"/>` +
    `<path d="M10 7L13 10L10 13L7 10Z M54 7L57 10L54 13L51 10Z" fill="none" stroke="${c}" stroke-width="1.1"/><circle cx="3" cy="10" r="1.4" fill="${c}"/><circle cx="61" cy="10" r="1.4" fill="${c}"/>`] },
  { id: "flourish", name: "곡선 장식", line: true, center: (c) => [80, 22, dFlourish(c)] },
  { id: "flourish2", name: "곡선 장식 점", line: true, caps: (c) => [6, 22, `<circle cx="3" cy="11" r="2" fill="${c}"/>`], center: (c) => [80, 22, dFlourish(c)] },
  { id: "asterisk3", name: "별표 셋", fixed: (c) => [64, 16, [12, 32, 52].map((x) => dAst(x, 8, 5.5, c)).join("")] },
  { id: "space", name: "빈 줄", empty: true },
];
const DIVMAP = Object.fromEntries(DIV_PRESETS.map((d) => [d.id, d]));
const svgUrl = (w, hh, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}">${inner}</svg>`)}")`;
const f1 = (v) => v.toFixed(1);

function presetDivLayers(def, c, H, cl = c) {
  const out = [];
  if (!def || def.empty) return out;
  const t = Math.max(1, Math.round(H * 0.08 * 2) / 2);
  const g = H * 0.35;
  if (def.tile) {
    const [w, hh, inner] = def.tile(c, cl);
    out.push({ img: svgUrl(w, hh, inner), size: `${f1((w / hh) * H)}px ${f1(H)}px`, pos: "center", rep: def.cont ? "round no-repeat" : "space no-repeat" });
    return out;
  }
  if (def.fixed) {
    const [w, hh, inner] = def.fixed(c);
    out.push({ img: svgUrl(w, hh, inner), size: `${f1((w / hh) * H)}px ${f1(H)}px`, pos: "center", rep: "no-repeat" });
    return out;
  }
  let cw = 0, capW = 0;
  if (def.center) {
    const [w, hh, inner] = def.center(c);
    cw = (w / hh) * H;
    out.push({ img: svgUrl(w, hh, inner), size: `${f1(cw)}px ${f1(H)}px`, pos: "center", rep: "no-repeat" });
  }
  if (def.caps) {
    const [w, hh, inner] = def.caps(c);
    capW = (w / hh) * H;
    out.push({ img: svgUrl(w, hh, inner), size: `${f1(capW)}px ${f1(H)}px`, pos: "left center", rep: "no-repeat" });
    out.push({ img: svgUrl(w, hh, `<g transform="translate(${w} 0) scale(-1 1)">${inner}</g>`), size: `${f1(capW)}px ${f1(H)}px`, pos: "right center", rep: "no-repeat" });
  }
  if (def.line) {
    const lc = def.center || def.caps || def.plain ? cl : c;
    const grad = `linear-gradient(${lc},${lc})`;
    const off = capW ? capW + g * 0.4 : 0;
    const ys = def.line === "double" ? [`calc(50% - ${f1(t * 1.6)}px)`, `calc(50% + ${f1(t * 1.6)}px)`] : ["center"];
    for (const y of ys) {
      if (cw) {
        const wexpr = `calc(50% - ${f1(cw / 2 + g + off)}px)`;
        out.push({ img: grad, size: `${wexpr} ${t}px`, pos: `left ${f1(off)}px ${y === "center" ? "center" : "top " + y}`, rep: "no-repeat" });
        out.push({ img: grad, size: `${wexpr} ${t}px`, pos: `right ${f1(off)}px ${y === "center" ? "center" : "top " + y}`, rep: "no-repeat" });
      } else {
        out.push({ img: grad, size: `calc(100% - ${f1(off * 2)}px) ${t}px`, pos: y === "center" ? "center" : `center ${y}`, rep: "no-repeat" });
      }
    }
  }
  return out;
}

// 내가 올린 구분선 이미지
const divImgCache = new Map(); // key → { url, ar, mode, cpct, centerUrl, stripUrl }
async function loadDivImg(key) {
  const rec = await idbGet("div", key);
  if (!rec?.blob) return null;
  const bmp = await createImageBitmap(rec.blob);
  const out = { url: await blobToDataUrl(rec.blob), ar: bmp.width / bmp.height, mode: rec.mode || "stretch", cpct: rec.cpct ?? 30, name: rec.name };
  if (out.mode === "center") {
    const cw = Math.max(2, Math.round(bmp.width * out.cpct / 100));
    const cx = Math.round((bmp.width - cw) / 2);
    const cv = h("canvas", { width: cw, height: bmp.height });
    cv.getContext("2d").drawImage(bmp, cx, 0, cw, bmp.height, 0, 0, cw, bmp.height);
    out.centerUrl = cv.toDataURL("image/png");
    const sx = Math.max(0, cx - 8);
    const sv = h("canvas", { width: 4, height: bmp.height });
    sv.getContext("2d").drawImage(bmp, sx, 0, 4, bmp.height, 0, 0, 4, bmp.height);
    out.stripUrl = sv.toDataURL("image/png");
  }
  divImgCache.set(key, out);
  return out;
}
function imgDivLayers(d, H) {
  if (!d) return [];
  const w = d.ar * H;
  if (d.mode === "repeat") return [{ img: `url("${d.url}")`, size: `${f1(w)}px ${f1(H)}px`, pos: "center", rep: "space no-repeat" }];
  if (d.mode === "sym") return [{ img: `url("${d.url}")`, size: `${f1(w)}px ${f1(H)}px`, pos: "left center", rep: "repeat-x" }];
  if (d.mode === "round") return [{ img: `url("${d.url}")`, size: `${f1(w)}px ${f1(H)}px`, pos: "center", rep: "round no-repeat" }];
  if (d.mode === "fixed") return [{ img: `url("${d.url}")`, size: `${f1(w)}px ${f1(H)}px`, pos: "center", rep: "no-repeat" }];
  if (d.mode === "center" && d.centerUrl) {
    const cw = w * d.cpct / 100;
    return [
      { img: `url("${d.centerUrl}")`, size: `${f1(cw)}px ${f1(H)}px`, pos: "center", rep: "no-repeat" },
      { img: `url("${d.stripUrl}")`, size: `calc(50% - ${f1(cw / 2)}px) ${f1(H)}px`, pos: "left center", rep: "no-repeat" },
      { img: `url("${d.stripUrl}")`, size: `calc(50% - ${f1(cw / 2)}px) ${f1(H)}px`, pos: "right center", rep: "no-repeat" },
    ];
  }
  return [{ img: `url("${d.url}")`, size: `100% ${f1(H)}px`, pos: "center", rep: "no-repeat" }];
}
// 확장에 들어 있는 그림 구분선
const IMG_DIV_SCALE = 2.6;
async function loadBuiltinDiv(name) {
  const a = ASSETS[name];
  if (!a) return null;
  const out = { url: a.d, ar: a.w / a.h, mode: a.k === "dr" ? (a.b != null ? "sym" : a.c ? "round" : "repeat") : "center", cpct: a.cp ?? 30, name: a.l, b: a.b };
  if (a.k === "dc") {
    const bmp = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("그림을 읽지 못했어요")); im.src = a.d; });
    const cw = Math.max(2, Math.round(bmp.width * out.cpct / 100)), cx = Math.round((bmp.width - cw) / 2);
    const cv = h("canvas", { width: cw, height: bmp.height });
    cv.getContext("2d").drawImage(bmp, cx, 0, cw, bmp.height, 0, 0, cw, bmp.height);
    out.centerUrl = cv.toDataURL("image/png");
    const sx = Math.max(0, cx - 10);
    const sv = h("canvas", { width: 4, height: bmp.height });
    sv.getContext("2d").drawImage(bmp, sx, 0, 4, bmp.height, 0, 0, 4, bmp.height);
    out.stripUrl = sv.toDataURL("image/png");
  }
  divImgCache.set("b:" + name, out);
  return out;
}
function divColor(st) {
  return st.divAuto !== false ? st.dialogue : st.divColor || "#999999";
}
function divLineColor(st) {
  return st.divAuto !== false ? st.text : st.divColor || "#999999";
}
function divLayersFor(st, id, H) {
  if (String(id).startsWith("bimg:")) {
    const name = id.slice(5), d = divImgCache.get("b:" + name);
    if (!ASSETS[name]) return presetDivLayers(DIVMAP.line, divColor(st), H, divLineColor(st));
    if (!d) { loadBuiltinDiv(name).then(() => UI && applyStyle()).catch((e) => marinara.log.warn(e)); return []; }
    return imgDivLayers(d, H * IMG_DIV_SCALE);
  }
  if (String(id).startsWith("img:")) {
    const key = id.slice(4);
    const d = divImgCache.get(key);
    if (!d) { loadDivImg(key).then(() => UI && applyStyle()).catch(() => {}); return []; }
    return imgDivLayers(d, H);
  }
  return presetDivLayers(DIVMAP[id] || DIVMAP.line, divColor(st), H, divLineColor(st));
}
const layerCss = (ls) => ls.length
  ? { img: ls.map((l) => l.img).join(","), size: ls.map((l) => l.size).join(","), pos: ls.map((l) => l.pos).join(","), rep: ls.map((l) => l.rep).join(",") }
  : { img: "none", size: "auto", pos: "center", rep: "no-repeat" };
function paintDivider(card, st, ruledL) {
  let H = st.fontSize * (st.divSize || 0.5);
  const isImg = String(st.divider).startsWith("bimg:") || String(st.divider).startsWith("img:");
  let boxH = isImg ? H * (String(st.divider).startsWith("bimg:") ? IMG_DIV_SCALE : 1) : H;
  if (ruledL) {
    if (!isImg) H = Math.min(H, ruledL - 2);
    boxH = isImg ? Math.max(1, Math.ceil(boxH / ruledL)) * ruledL : ruledL;
    card.style.setProperty("--mxd-lines", boxH + "px");
  } else card.style.removeProperty("--mxd-lines");
  const css = layerCss(divLayersFor(st, st.divider, H));
  const c = card.style;
  c.setProperty("--mxd-img", css.img);
  c.setProperty("--mxd-size", css.size);
  c.setProperty("--mxd-pos", css.pos);
  c.setProperty("--mxd-rep", css.rep);
  c.setProperty("--mxd-h", f1(isImg ? boxH : H) + "px");
  c.setProperty("--mxd-w", (st.divLen || 60) + "%");
  // 대칭 반복 구분선은 폭을 '마디 n개 + 장식 하나'에 딱 맞춤
  if (String(st.divider).startsWith("bimg:")) {
    const d = divImgCache.get("b:" + st.divider.slice(5));
    if (d?.mode === "sym" && UI?.doc) {
      const Hs = H * IMG_DIV_SCALE, wT = d.ar * Hs, wB = d.b * wT;
      const avail = UI.doc.clientWidth * (st.divLen || 60) / 100;
      const n = Math.max(1, Math.floor((avail - wB) / wT));
      c.setProperty("--mxd-w", f1(n * wT + wB) + "px");
    }
  }
}
function dividerPreview(st, id) {
  if (String(id).startsWith("bimg:")) {
    const a = ASSETS[id.slice(5)];
    const el = h("span", { class: "mxc-divprev" });
    if (a) Object.assign(el.style, { backgroundImage: `url("${a.d}")`, backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: a.k === "dr" ? "repeat-x" : "no-repeat" });
    if (a?.k === "dr") el.style.backgroundSize = "auto 100%";
    return el;
  }
  const H = 14;
  const css = layerCss(divLayersFor(st, id, H));
  const el = h("span", { class: "mxc-divprev" });
  Object.assign(el.style, { backgroundImage: css.img, backgroundSize: css.size, backgroundPosition: css.pos, backgroundRepeat: css.rep });
  return el;
}

// ───────────────────────── 내 스티커 ─────────────────────────
const stickerCache = new Map(); // key → { url, ar, name }
async function loadSticker(key) {
  const rec = await idbGet("sticker", key);
  if (!rec?.blob) return null;
  const bmp = await createImageBitmap(rec.blob);
  const out = { url: await blobToDataUrl(rec.blob), ar: bmp.width / bmp.height, name: rec.name };
  stickerCache.set(key, out);
  return out;
}
const ANCHORS = [["tl", "왼쪽 위"], ["tc", "위 가운데"], ["tr", "오른쪽 위"], ["ml", "왼쪽 가운데"], ["mc", "가운데"], ["mr", "오른쪽 가운데"],
  ["bl", "왼쪽 아래"], ["bc", "아래 가운데"], ["br", "오른쪽 아래"]];
// 텍스트 상자 템플릿
const TEXT_TPLS = {
  bubble: { name: "말풍선", sample: "thinking of you ☁ ♡", bg: "#ffffff", border: [1.5, "#cfcfcf"], radius: "pill", color: "#333333", pad: [0.45, 1.1], font: "dangam" },
  tagPink: { name: "분홍 태그", sample: "angel", bg: "#f8c9d4", border: [1.5, "#eba3b5"], radius: 10, color: "#7d3347", pad: [0.3, 0.9], font: "leferi" },
  tagBlack: { name: "검정 태그", sample: "darling", bg: "#2b2b2b", radius: 10, color: "#ffffff", weight: 700, pad: [0.3, 0.9], font: "galmuri" },
  tagWhite: { name: "흰 태그", sample: "baby", bg: "#ffffff", border: [1.5, "#f2a7b8"], radius: 10, color: "#e07a93", pad: [0.3, 0.9], font: "kbiz" },
  boxBlack: { name: "검정 박스", sample: "Intermission", bg: "#111111", radius: 2, color: "#ffffff", weight: 800, italic: true, pad: [0.2, 0.7], font: "chosun" },
  pillPink: { name: "분홍 알약", sample: "ADRENALINE", bg: "#f6a9bf", radius: "pill", color: "#111111", weight: 800, pad: [0.35, 1.1], font: "wanted" },
  popPill: { name: "그림자 알약", sample: "Sergio Trendy", bg: "#ffffff", border: [1.5, "#2b2b2b"], radius: "pill", color: "#2b2b2b", weight: 500, pad: [0.4, 1.2], shadow: [3, 4, "#f7c3d4"], font: "dandi" },
  // 레페리포인트는 글꼴 자체가 기울어 있어서 기울임을 따로 걸지 않는다 (겹치면 두 번 기울어짐)
  sticker: { name: "스티커 글씨", sample: "Should Be", color: "#e0457b", weight: 800, outline: [0.16, "#ffffff"], pad: [0.25, 0.45], font: "leferi" },
  stickerUp: { name: "스티커 글씨 (반듯)", sample: "Should Be", color: "#111111", weight: 800, outline: [0.16, "#ffffff"], pad: [0.25, 0.45], font: "suit" },
  plain: { name: "글자만 (투명)", sample: "🍒 ♡ ✨", color: "#111111", weight: 400, pad: [0.1, 0.2], font: "monaemoji" },
  frameBlack: { name: "테두리 검정", sample: "Taste", border: [1, "#111111"], radius: 6, color: "#111111", weight: 700, pad: [0.3, 0.9], font: "mona" },
  framePink: { name: "테두리 분홍", sample: "Taste", border: [1, "#e0457b"], radius: 6, color: "#e0457b", weight: 400, pad: [0.3, 0.9], font: "limgul" },
  lilacPill: { name: "보라 알약", sample: "lilac", bg: "#e4dcf6", radius: "pill", color: "#4a3f73", weight: 700, pad: [0.35, 1.1], shadow: [3, 4, "#f7c3d4"], font: "galmuri" },
  orangeSticker: { name: "귤 스티커 글씨", sample: "yummy!", color: "#f08a24", weight: 800, outline: [0.16, "#ffffff"], pad: [0.25, 0.45], font: "leferi", fs: 32 },
  serifLabel: { name: "명조 라벨", sample: "No. 07", bg: "#fffdf6", border: [1, "#111111"], radius: 0, color: "#111111", weight: 700, pad: [0.3, 0.9], font: "bookk" },
  dotBubble: { name: "도트 말풍선", sample: "오늘도 수고했어", bg: "#ffffff", border: [1.5, "#8fa8c4"], radius: 4, color: "#4a5566", weight: 400, pad: [0.35, 0.9], font: "mona" },
};
// ───────── 내 텍스트 상자 템플릿 (JSON 파일로 추가) ─────────
// 파일 안의 값이 그대로 CSS가 되므로, 색·숫자는 모양을 검사해서 허용된 것만 받는다.
const TPL_COLOR = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([0-9.,%\s/-]+\)|[a-z]{3,20})$/i;
const okColor = (v) => typeof v === "string" && TPL_COLOR.test(v.trim()) && (!globalThis.CSS?.supports || CSS.supports("color", v.trim()));
const tplNum = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const tplPair = (v, lo, hi) => (Array.isArray(v) && v.length >= 2 && okColor(v[1]) && Number.isFinite(Number(v[0])) ? [tplNum(v[0], lo, hi, lo), v[1].trim()] : null);
// 템플릿의 글꼴·글자 크기 (붙일 때 따라감)
function tplFontBits(raw) {
  const o = {};
  if (typeof raw?.font === "string" && raw.font !== "local" && /^[\w:-]{1,80}$/.test(raw.font)) o.font = raw.font;
  if (raw?.fs != null && Number.isFinite(Number(raw.fs))) o.fs = Math.round(tplNum(raw.fs, 10, 120, 26));
  return o;
}
function cleanTextTpl(raw, fallbackId) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const name = String(raw.name ?? "").replace(/\s+/g, " ").trim().slice(0, 20) || "내 템플릿";
  let slug = String(raw.id ?? fallbackId ?? "").toLowerCase().replace(/^u-/, "").replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);
  if (!slug) { let hsh = 0; for (const ch of name) hsh = (hsh * 31 + ch.codePointAt(0)) >>> 0; slug = "t" + hsh.toString(36); }
  const t = { name, sample: String(raw.sample ?? name).slice(0, 40) || name };
  t.color = okColor(raw.color) ? raw.color.trim() : "#111111";
  if (okColor(raw.bg)) t.bg = raw.bg.trim();
  const bd = tplPair(raw.border, 0.5, 12); if (bd) t.border = bd;
  t.radius = raw.radius === "pill" ? "pill" : tplNum(raw.radius, 0, 60, 0);
  t.weight = Math.round(tplNum(raw.weight, 100, 900, 500) / 100) * 100;
  if (raw.italic) t.italic = true;
  const pd = Array.isArray(raw.pad) ? raw.pad : [];
  t.pad = [tplNum(pd[0], 0, 2, 0.3), tplNum(pd[1], 0, 3, 0.9)];
  if (Array.isArray(raw.shadow) && okColor(raw.shadow[2])) t.shadow = [tplNum(raw.shadow[0], -20, 20, 3), tplNum(raw.shadow[1], -20, 20, 4), raw.shadow[2].trim()];
  const ol = tplPair(raw.outline, 0.02, 0.5); if (ol) t.outline = ol;
  Object.assign(t, tplFontBits(raw));
  return { id: "u-" + slug, tpl: t };
}
// 파일 하나에서 템플릿 목록 꺼내기: 한 개 · 배열 · {"templates":[...]} · {"id":{...}} 모두 허용
function tplsFromJson(data) {
  if (Array.isArray(data)) return data.map((x) => [x, ""]);
  if (!data || typeof data !== "object") return [];
  if (Array.isArray(data.templates)) return data.templates.map((x) => [x, ""]);
  if ("name" in data || "bg" in data || "color" in data) return [[data, ""]];
  return Object.entries(data).map(([k, v]) => [v, k]);
}
function addUserTpl(c) {
  if (Object.keys(S.userTpls).length >= 60 && !S.userTpls[c.id]) return false;
  S.userTpls[c.id] = c.tpl;
  TEXT_TPLS[c.id] = { ...c.tpl, user: true };
  return true;
}
function textRing(w, c) {
  const out = [];
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; out.push(`${f1(Math.cos(a) * w)}px ${f1(Math.sin(a) * w)}px 0 ${c}`); }
  return out.join(",");
}
// 글자 모양(위치 제외)
function textBoxCss(s, k) {
  const T = TEXT_TPLS[s.tpl];
  const fs = (s.fs || 28) * k;
  let css = `font-family:${familyFor(s.font)}, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";font-size:${f1(fs)}px;line-height:1.35;` +
    `white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere;box-sizing:border-box;text-align:${s.align || "center"};`;
  if (!T) {
    // 예전 방식(직접 꾸민 상자)
    return css + `color:${s.color || "#3b3346"};font-weight:${s.bold ? 700 : 400};padding:${f1(6 * k)}px ${f1(10 * k)}px;` +
      (s.bg ? `background:${hexToRgba(s.bgColor || "#ffffff", (s.bgAlpha ?? 85) / 100)};` : "") + `border-radius:${f1((s.radius ?? 12) * k)}px;` +
      (s.bStyle && s.bStyle !== "none" ? `border:${f1(Math.max(1, (s.bW ?? 2) * k))}px ${s.bStyle} ${s.bColor || "#3b3346"};` : "");
  }
  css += `color:${s.color || T.color};font-weight:${T.weight || 500};font-style:${T.italic ? "italic" : "normal"};` +
    `padding:${f1(T.pad[0] * fs)}px ${f1(T.pad[1] * fs)}px;width:max-content;max-width:${f1(s.size * k)}px;` +
    `border-radius:${T.radius === "pill" ? f1((fs * 1.35) / 2 + T.pad[0] * fs) + "px" : f1((T.radius || 0) * k) + "px"};`;
  if (T.bg) css += `background:${T.bg};`;
  if (T.border) css += `border:${f1(Math.max(1, T.border[0] * k))}px solid ${T.border[1]};`;
  if (T.shadow) css += `box-shadow:${f1(T.shadow[0] * k)}px ${f1(T.shadow[1] * k)}px 0 ${T.shadow[2]};`;
  if (T.outline) { const w = Math.max(1.5, fs * T.outline[0]); css += `text-shadow:${textRing(w, T.outline[1])}, 0 ${f1(w * 0.7)}px ${f1(w * 1.6)}px rgba(0,0,0,.18);`; }
  return css;
}
function stickerTransform(s, k) {
  const row = s.at[0], col = s.at[1];
  const tx = col === "c" ? "-50%" : "0px", ty = row === "m" ? "-50%" : "0px";
  return `translate(calc(${tx} + ${f1(s.x * k)}px), calc(${ty} + ${f1(s.y * k)}px)) rotate(${s.rot || 0}deg)${s.flip ? " scaleX(-1)" : ""}`;
}
function stickerStyle(s, k) {
  const row = s.at[0], col = s.at[1];
  const pos = [col === "l" ? "left:0" : col === "c" ? "left:50%" : "right:0", row === "t" ? "top:0" : row === "m" ? "top:50%" : "bottom:0"];
  const tx = col === "c" ? "-50%" : "0px", ty = row === "m" ? "-50%" : "0px";
  return `position:absolute;${pos.join(";")};width:${f1(s.size * k)}px;z-index:2;` +
    `transform:translate(calc(${tx} + ${f1(s.x * k)}px), calc(${ty} + ${f1(s.y * k)}px)) rotate(${s.rot || 0}deg)${s.flip ? " scaleX(-1)" : ""}`;
}
function stickerData(key) {
  if (String(key).startsWith("b:")) {
    const a = ASSETS[key.slice(2)];
    return a ? { url: a.d, ar: a.w / a.h, name: a.l } : null;
  }
  return stickerCache.get(key);
}
function paintStickers(card, st) {
  const memo = JSON.stringify([st.width, st.stickers || []]) + [...(st.stickers || [])].map((s) => (s.type === "text" || stickerData(s.key) ? 1 : 0)).join("");
  if (card._stkMemo === memo) return;
  card._stkMemo = memo;
  card.querySelectorAll(":scope > .mx-stk").forEach((e) => e.remove());
  const k = st.width / 720;
  (st.stickers || []).forEach((s, i) => {
    if (s.type === "text") {
      const box = h("div", { class: "mx-stk mx-stk-text", "data-i": i });
      box.style.cssText = stickerStyle(s, k) + ";" + textBoxCss(s, k);
      if (TEXT_TPLS[s.tpl]) box.classList.add("mx-stk-fit");
      box.append(s.text || "텍스트", h("span", { class: "mx-stk-rt", title: "끌어서 돌리기" }), h("span", { class: "mx-stk-rs", title: "끌어서 크기 조절" }));
      card.insertBefore(box, card.querySelector(":scope > .mx-tex"));
      return;
    }
    if (String(s.key).startsWith("b:") && !ASSETS[s.key.slice(2)]) return;
    const d = stickerData(s.key);
    if (!d) { loadSticker(s.key).then((r) => r && UI && applyStyle()).catch(() => {}); return; }
    const img = h("div", { class: "mx-stk mx-stk-img", "data-i": i },
      h("img", { src: d.url, alt: "", draggable: "false", style: "display:block;width:100%;height:auto;pointer-events:none" }),
      h("span", { class: "mx-stk-rt", title: "끌어서 돌리기" }), h("span", { class: "mx-stk-rs", title: "끌어서 크기 조절" }));
    img.style.cssText = stickerStyle(s, k);
    card.insertBefore(img, card.querySelector(":scope > .mx-tex"));
  });
}
async function saveImageFile(store, f, maxSide) {
  let blob = f;
  const bmp = await createImageBitmap(f);
  if (Math.max(bmp.width, bmp.height) > maxSide) {
    const sc = maxSide / Math.max(bmp.width, bmp.height);
    const cv = h("canvas", { width: Math.round(bmp.width * sc), height: Math.round(bmp.height * sc) });
    cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    blob = (await new Promise((r) => cv.toBlob(r, "image/webp", 0.92))) || (await new Promise((r) => cv.toBlob(r, "image/png")));
  }
  const key = store + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await idbPut(store, key, { name: f.name.replace(/\.[^.]+$/, ""), blob });
  return key;
}

// ───────────────────────── 1.0: 소설 · 인용 프레임 · 카드 ─────────────────────────
const svgData = (s) => `url('data:image/svg+xml,${encodeURIComponent(s)}')`;
// 따옴표 그림 (글꼴과 상관없이 늘 같은 모양)
//  kind: round(동글) · block(네모) / dir: close(” 머리가 위) · open(“ 머리가 아래)
//  hx·hy = 두 '머리' 사이 가운데 → 이 점을 꼭지점에 맞춘다
function quoteSvg(kind, dir, color) {
  const blk = kind === "block";
  // round: 동그란 머리에서 꼬리가 끊김 없이 흘러내리는 '9' 한 덩어리 / block: 네모 머리에서 비스듬한 꼬리가 이어짐
  const W = blk ? 72 : 84, H = blk ? 62 : 68, off = blk ? 40 : 44;
  const d = blk ? "M0 0H32V36L16 62H6L15 30H0Z" : "M38 20C38 42 27 58 5 66C17 57 23 48 24 37.6A18 18 0 1 1 38 20Z";
  const one = (x) => `<path transform="translate(${x} 0)" d="${d}"/>`;
  let hx = blk ? 36 : 42, hy = blk ? 15 : 20, body = one(0) + one(off);
  if (dir === "open") { body = `<g transform="rotate(180 ${W / 2} ${H / 2})">${body}</g>`; hx = W - hx; hy = H - hy; }
  return { W, H, hx, hy, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="${color}" style="display:block;width:100%;height:auto">${body}</svg>` };
}
// 꼭지점(corner: tl·tr·bl·br, 해당 모서리에서 ix·iy만큼 안쪽)에 머리가 오게 놓기. 크기·위치는 720 기준
function quoteCorner(add, P, kind, dir, color, corner, ix, iy, w) {
  const q = quoteSvg(kind, dir, color), s = w / q.W, h = q.H * s;
  const hx = q.hx * s, hy = q.hy * s;
  const x = corner[1] === "l" ? `left:${P(ix - hx)}` : `right:${P(ix - (w - hx))}`;
  const y = corner[0] === "t" ? `top:${P(iy - hy)}` : `bottom:${P(iy - (h - hy))}`;
  add(`position:absolute;${x};${y};width:${P(w)};line-height:0;z-index:2;pointer-events:none`, q.svg);
  // 따옴표가 차지하는 칸 (선을 끊을 자리 계산용)
  return { left: hx, right: w - hx, up: hy, down: h - hy };
}
// 가로선 한가운데에 따옴표 (뒤를 바탕색으로 덮어 선을 끊는다)
function quoteMid(add, P, kind, dir, color, edge, iy, w, back) {
  const q = quoteSvg(kind, dir, color), h = q.H * w / q.W;
  add(`position:absolute;left:50%;${edge}:${P(iy - h / 2)};width:${P(w)};margin-left:${P(-w / 2 - 12)};padding:0 ${P(12)};background:${back};line-height:0;z-index:2;box-sizing:content-box`, q.svg);
}
const hLine = (add, P, edge, at, l, r, css) => add(`position:absolute;${edge}:${P(at)};left:${P(l)};right:${P(r)};height:0;border-top:${css}`);
const vLine = (add, P, edge, at, t, b, css) => add(`position:absolute;${edge}:${P(at)};top:${P(t)};bottom:${P(b)};width:0;border-left:${css}`);

const NOVEL = (id, name, paper, v, colors) => ({ id, name, outer: paper, paper, pad: [58, 58, 54], cls: "tpl-novel foot-row", vars: v, colors });
const GREEN = "#1d5a3c", GBG = "#fbf4d6";
const GC = { text: "#1d5a3c", nameColor: "#1d5a3c", dialogue: "#14482f", italic: "#4f7d63" };
const green = (id, name, extra) => ({ id, name, outer: GBG, paper: GBG, pad: [58, 54, 58], colors: GC, ink: GREEN, ...extra, vars: { "--ink": GREEN, ...(extra.vars || {}) }, cls: ("tpl-green q-head " + (extra.cls || "")).trim() });

// 장식 라벨: 테두리를 '픽셀 칸에 맞춘' 조각으로 만든다 (모서리·아치는 벡터, 곧은 선은 CSS 1px)
// → 화면에서 줄여 봐도, 1배로 저장해도 선이 번지거나 계단지지 않게
// 각진 모서리 틀: 곧은 변은 1px 선, 깎인 모서리만 벡터 대각선
function octaHtml(P, C) {
  const c = Math.max(8, Math.round(parseFloat(P(14))));
  const corner = (tf, pos) => `<svg xmlns="http://www.w3.org/2000/svg" width="${c}" height="${c}" viewBox="0 0 ${c} ${c}" style="position:absolute;${pos};width:${c}px;height:${c}px;display:block;overflow:visible${tf ? ";transform:" + tf : ""}"><path d="M0.5 ${c}L${c} 0.5" fill="none" stroke="${C}" stroke-width="1" stroke-linecap="round"/></svg>`;
  return `<div style="position:absolute;left:${c}px;right:${c}px;top:0;height:1px;background:${C}"></div>` +
    `<div style="position:absolute;left:${c}px;right:${c}px;bottom:0;height:1px;background:${C}"></div>` +
    `<div style="position:absolute;top:${c}px;bottom:${c}px;left:0;width:1px;background:${C}"></div>` +
    `<div style="position:absolute;top:${c}px;bottom:${c}px;right:0;width:1px;background:${C}"></div>` +
    corner("", "left:0;top:0") + corner("scaleX(-1)", "right:0;top:0") + corner("scaleY(-1)", "left:0;bottom:0") + corner("scale(-1,-1)", "right:0;bottom:0");
}
function labelHtml(P, C) {
  const bw = Math.max(12, Math.round(parseFloat(P(28))));   // 모서리 조각 크기(px, 정수)
  const sc = bw / 24, R = 14 * sc, o = Math.round(6 * sc) + 0.5;  // 오목 반지름, 안쪽 선 위치(픽셀 가운데)
  const dm = 12 * sc, ds = 1.8 * sc;
  const corner = (tf, pos) => `<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bw}" viewBox="0 0 ${bw} ${bw}" style="position:absolute;${pos};width:${bw}px;height:${bw}px;display:block;overflow:visible${tf ? ";transform:" + tf : ""}">` +
    `<path d="M${R} 0H${bw}V${bw}H0V${R}A${R} ${R} 0 0 0 ${R} 0Z" fill="#fff"/>` +
    `<path d="M${o} ${bw}V${o + R}A${R} ${R} 0 0 0 ${o + R} ${o}H${bw}" fill="none" stroke="${C}" stroke-width="1"/>` +
    `<path d="M${dm} ${dm - ds}L${dm + ds} ${dm}L${dm} ${dm + ds}L${dm - ds} ${dm}Z" fill="${C}"/></svg>`;
  const lineH = (y) => `linear-gradient(${C},${C}) 0 ${y}px / 100% 1px no-repeat`;
  const lineV = (x) => `linear-gradient(${C},${C}) ${x}px 0 / 1px 100% no-repeat`;
  // 변 가운데 뾰족한 아치 (위쪽 기준 px 좌표, 테두리 바깥선 = y 0). 안쪽 선은 변의 선과 같은 줄(o)에 맞춘다
  const X = (x) => +((x - 40) * sc).toFixed(2), Y = (y) => (y === 20 ? o : +((y - 14) * sc).toFixed(2));
  const vy = -Math.round(17 * sc), vh = -vy + Math.round(13 * sc), aw = +(80 * sc).toFixed(2);
  const archBody = `<path d="M${X(0)} 0H${X(18)}C${X(27)} 0 ${X(31)} ${Y(11)} ${X(35)} ${Y(5)}Q${X(40)} ${Y(-2)} ${X(45)} ${Y(5)}C${X(49)} ${Y(11)} ${X(53)} 0 ${X(62)} 0H${X(80)}V${Y(26)}H${X(0)}Z" fill="#fff"/>` +
    `<path d="M${X(0)} ${o}H${X(20)}C${X(28)} ${o} ${X(32)} ${Y(17)} ${X(36)} ${Y(12)}Q${X(40)} ${Y(7)} ${X(44)} ${Y(12)}C${X(48)} ${Y(17)} ${X(52)} ${o} ${X(60)} ${o}H${X(80)}" fill="none" stroke="${C}" stroke-width="1"/>` +
    `<path d="M0 ${Y(11)}L${2.4 * sc} ${Y(14.5)}L0 ${Y(18)}L${-2.4 * sc} ${Y(14.5)}Z" fill="${C}"/>`;
  // 아치를 변 한가운데에: 기준점(아치 가운데의 바깥선)을 각 변의 가운데에 두고 돌린다
  const arch = (pos, rot) => `<svg xmlns="http://www.w3.org/2000/svg" width="${aw}" height="${vh}" viewBox="${-aw / 2} ${vy} ${aw} ${vh}" style="position:absolute;${pos};width:${aw}px;height:${vh}px;display:block;overflow:visible;transform-origin:${aw / 2}px ${-vy}px${rot ? ";transform:" + rot : ""}">${archBody}</svg>`;
  return `<div style="position:absolute;inset:0;border-radius:${R}px;box-shadow:0 ${Math.round(6 * sc)}px ${Math.round(14 * sc)}px rgba(0,0,0,.35)"></div>` +
    `<div style="position:absolute;inset:${bw}px;background:#fff"></div>` +
    `<div style="position:absolute;left:${bw}px;right:${bw}px;top:0;height:${bw}px;background:${lineH(o - 0.5)},#fff"></div>` +
    `<div style="position:absolute;left:${bw}px;right:${bw}px;bottom:0;height:${bw}px;background:${lineH(bw - o - 0.5)},#fff"></div>` +
    `<div style="position:absolute;top:${bw}px;bottom:${bw}px;left:0;width:${bw}px;background:${lineV(o - 0.5)},#fff"></div>` +
    `<div style="position:absolute;top:${bw}px;bottom:${bw}px;right:0;width:${bw}px;background:${lineV(bw - o - 0.5)},#fff"></div>` +
    corner("", "left:0;top:0") + corner("scaleX(-1)", "right:0;top:0") + corner("scaleY(-1)", "left:0;bottom:0") + corner("scale(-1,-1)", "right:0;bottom:0") +
    arch(`left:calc(50% - ${aw / 2}px);top:${vy}px`, "") +
    arch(`left:calc(50% - ${aw / 2}px);top:calc(100% + ${vy}px)`, "scaleY(-1)") +
    arch(`left:${-aw / 2}px;top:calc(50% + ${vy}px)`, "rotate(-90deg)") +
    arch(`left:calc(100% - ${aw / 2}px);top:calc(50% + ${vy}px)`, "rotate(90deg)");
}
// 중괄호: 가운데와 끝이 뾰족하게 가늘어지는 채운 모양 (세로로 늘려도 굵기는 그대로)
const braceSvg = (flip, ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 100" preserveAspectRatio="none" style="display:block;width:100%;height:100%${flip ? ";transform:scaleX(-1)" : ""}"><path d="M19 0C11 1 8 5 8 13V37C8 44 6 48 0 50C6 52 8 56 8 63V87C8 95 11 99 19 100C13 98 12 93 12 86V63C12 56 10 52 5 50C10 48 12 44 12 37V14C12 7 13 2 19 0Z" fill="${ink}"/></svg>`;

const TPL_V1 = [
  // 소설 · 책
  NOVEL("novel-cream", "웹소설 미색", "#f6f4ef", { "--nv-label": "#aaa59b", "--nv-rule": "#8a857b", "--nv-line": "#dcd8cf" },
    { text: "#3a3732", nameColor: "#1f1d1a", dialogue: "#8a5a2b", italic: "#8a857b" }),
  NOVEL("novel-dark", "다크 서재", "#1d1c1b", { "--nv-label": "#8f877a", "--nv-rule": "#8f877a", "--nv-line": "#35332f", "--nv-strong": "#efe7d8" },
    { text: "#cfc8ba", nameColor: "#efe7d8", dialogue: "#e2c08a", italic: "#9a9183" }),
  NOVEL("novel-blue", "블루그레이 저널", "#eef1f5", { "--nv-label": "#7b8aa0", "--nv-rule": "#3a5a8c", "--nv-line": "#d5dce6" },
    { text: "#2d3646", nameColor: "#1f2a3d", dialogue: "#3a5a8c", italic: "#7b8aa0" }),
  NOVEL("novel-rose", "로즈 에세이", "#fbf3f1", { "--nv-label": "#c79aa0", "--nv-rule": "#d9a3ad", "--nv-line": "#efd9d6" },
    { text: "#4a3a3c", nameColor: "#5a2f3a", dialogue: "#b0475f", italic: "#a88a8e" }),
  { id: "book-page", name: "책 페이지", outer: "#f5f4f9", paper: "#f5f4f9", pad: [50, 54, 54], cls: "tpl-book",
    vars: { "--bk-cap": "#c98a3f", "--bk-wave": "#c9ccd8", "--bk-label": "#9a97a6" },
    colors: { text: "#37353f", nameColor: "#17151d", dialogue: "#a8642f", italic: "#7b7886" } },
  { id: "mono-band", name: "흑백 세로띠", outer: "#ffffff", inset: 24, paper: "#ffffff", border: "1px solid #111111", pad: [28, 26, 24, 74], cls: "tpl-vband foot-row",
    vars: { "--vb": 40 }, colors: { text: "#222222", nameColor: "#111111", dialogue: "#111111", italic: "#666666" },
    draw: ({ add, P }) => add(`position:absolute;left:0;top:0;bottom:0;width:${P(40)};background:#111111`) },

  // 인용 프레임
  { id: "q-octa", name: "각진 모서리", outer: "#f0dfcf", paper: "#f0dfcf", pad: [104, 62, 104], cls: "q-center q-head", ink: "#111111",
    colors: { text: "#1a1a1a", nameColor: "#111111", dialogue: "#111111", italic: "#5a5149" },
    draw: ({ add, P, tpl }) => {
      add(`position:absolute;inset:${Math.round(parseFloat(P(32)))}px;pointer-events:none`, octaHtml(P, tpl.ink));
      quoteMid(add, P, "round", "open", tpl.ink, "top", 32.5, 48, tpl.paper);
      quoteMid(add, P, "round", "close", tpl.ink, "bottom", 32.5, 48, tpl.paper);
    } },
  { id: "q-lines", name: "위아래 줄", outer: "#f0dfcf", paper: "#f0dfcf", pad: [70, 44, 70], cls: "q-center q-head", ink: "#111111",
    colors: { text: "#1a1a1a", nameColor: "#111111", dialogue: "#111111", italic: "#5a5149" },
    draw: ({ add, P, tpl }) => {
      hLine(add, P, "top", 24, 24, 24, `1px solid ${tpl.ink}`);
      hLine(add, P, "bottom", 24, 24, 24, `1px solid ${tpl.ink}`);
      quoteMid(add, P, "round", "open", tpl.ink, "top", 25, 46, tpl.paper);
      quoteMid(add, P, "round", "close", tpl.ink, "bottom", 25, 46, tpl.paper);
    } },
  { id: "q-blue", name: "블루 점선", outer: "#f6f7fa", paper: "#f6f7fa", pad: [92, 68, 92, 72], cls: "q-head", ink: "#4a5fa6",
    colors: { text: "#45599f", nameColor: "#3f5394", dialogue: "#2f417c", italic: "#7f8db8" },
    draw: ({ add, P, tpl }) => {
      const fi = 46, c = tpl.ink, a = quoteCorner(add, P, "block", "open", c, "tl", fi, fi, 60), b = quoteCorner(add, P, "block", "close", c, "br", fi, fi, 60);
      hLine(add, P, "top", fi, fi + a.right + 10, fi, `${P(3)} dotted ${c}`);
      vLine(add, P, "right", fi, fi, fi + b.up + 10, `${P(3)} dotted ${c}`);
      vLine(add, P, "left", fi, fi + a.down + 10, fi, `${P(3)} solid ${c}`);
      hLine(add, P, "bottom", fi, fi, fi + b.left + 10, `${P(3)} solid ${c}`);
    } },
  { id: "q-label", name: "장식 라벨", outer: "#1e3550", inset: [32, 24, 32], paper: "transparent", pad: [80, 70, 78], cls: "q-center q-head", ink: "#1f6a52",
    colors: { text: "#1f6a52", nameColor: "#1f6a52", dialogue: "#145a43", italic: "#5f8a7b" },
    draw: ({ add, P, tpl }) => add(`position:absolute;inset:${Math.round(parseFloat(P(16)))}px;pointer-events:none`, labelHtml(P, tpl.ink)) },
  green("g-bold", "초록 · 굵은 따옴표", { cls: "g-bold",
    draw: ({ add, P, tpl }) => add(`position:absolute;left:${P(54)};right:${P(54)};bottom:${P(30)};height:${P(7)};background:${tpl.ink}`) }),
  green("g-side", "초록 · 양옆 점선", { pad: [58, 66, 58],
    draw: ({ add, P, tpl }) => {
      vLine(add, P, "left", 36, 40, 40, `${P(3)} dotted ${tpl.ink}`);
      vLine(add, P, "right", 36, 40, 40, `${P(3)} dotted ${tpl.ink}`);
    } }),
  green("g-corner", "초록 · 꺾임 선", { pad: [58, 74, 70, 54],
    draw: ({ add, P, tpl }) => {
      vLine(add, P, "right", 42, 96, 42, `2px solid ${tpl.ink}`);
      hLine(add, P, "bottom", 42, 54, 42, `2px solid ${tpl.ink}`);
    } }),
  green("g-brace", "초록 · 중괄호", { cls: "q-center", pad: [58, 80, 58],
    draw: ({ add, P, tpl }) => {
      add(`position:absolute;left:${P(30)};top:${P(108)};bottom:${P(44)};width:${P(26)}`, braceSvg(false, tpl.ink));
      add(`position:absolute;right:${P(30)};top:${P(108)};bottom:${P(44)};width:${P(26)}`, braceSvg(true, tpl.ink));
    } }),
  green("g-dotband", "초록 · 점선 띠", { pad: [80, 54, 80],
    draw: ({ add, P, tpl }) => {
      add(`position:absolute;left:${P(44)};top:${P(30)};width:${P(40)};line-height:0;z-index:2`, quoteSvg("block", "open", tpl.ink).svg);
      add(`position:absolute;right:${P(44)};bottom:${P(30)};width:${P(40)};line-height:0;z-index:2`, quoteSvg("block", "close", tpl.ink).svg);
      hLine(add, P, "top", 46, 98, 44, `${P(3)} dotted ${tpl.ink}`);
      hLine(add, P, "bottom", 46, 44, 98, `${P(3)} dotted ${tpl.ink}`);
    } }),
  green("g-orn", "초록 · 마름모 장식선", { cls: "g-orn" }),
  green("g-dotbox", "초록 · 점선 상자", { pad: [92, 70, 92],
    draw: ({ add, P, tpl }) => {
      const fi = 42, ln = `${P(3)} dotted ${tpl.ink}`;
      const a = quoteCorner(add, P, "block", "open", tpl.ink, "tl", fi, fi, 52), b = quoteCorner(add, P, "block", "close", tpl.ink, "br", fi, fi, 52);
      hLine(add, P, "top", fi, fi + a.right + 8, fi, ln);
      vLine(add, P, "left", fi, fi + a.down + 8, fi, ln);
      hLine(add, P, "bottom", fi, fi, fi + b.left + 8, ln);
      vLine(add, P, "right", fi, fi, fi + b.up + 8, ln);
    } }),
  green("g-bracket", "초록 · 대괄호", { pad: [58, 54, 58, 86],
    draw: ({ add, P, tpl }) => add(`position:absolute;left:${P(38)};top:${P(42)};bottom:${P(42)};width:${P(28)};border:${P(11)} solid ${tpl.ink};border-right:0`) }),

  // 카드 · 슬라이드
  { id: "s-gradient", name: "보라 그라데이션", outer: "#4b52bd", outerImg: (rc = (x) => x) => `linear-gradient(110deg,${rc("#3f5fc8")} 0%,${rc("#5a46b0")} 62%,${rc("#6a3fa5")} 100%)`, outerSize: "cover",
    paper: "transparent", pad: [34, 52, 40], cls: "tpl-grad foot-row", vars: { "--gx": 18 },
    colors: { text: "#eef0ff", nameColor: "#ffffff", dialogue: "#a9c4ff", italic: "#c9cdf2" },
    draw: ({ add, P }) => {
      for (const [l, t, w] of [[16, 20, 14], [84, 30, 16], [9, 52, 10], [80, 66, 12], [22, 86, 11]])
        add(`position:absolute;left:${l}%;top:${t}%;width:${P(w)};height:${P(2)};background:rgba(255,255,255,.2);transform:rotate(-35deg)`);
    } },
  { id: "s-panel", name: "파란 패널", outer: "#ffffff", paper: "#ffffff", pad: [34, 30, 30, 233], cls: "tpl-panel foot-row",
    vars: { "--pw": 207, "--pp": 22, "--panel": "#3550d6", "--sep": "#b8bdd6" }, colors: { text: "#222222", nameColor: "#3550d6", dialogue: "#3550d6", italic: "#6b7090" },
    draw: ({ add, P, tpl }) => add(`position:absolute;left:0;top:0;bottom:0;width:${P(207)};background:${tpl.vars["--panel"]}`) },
  { id: "c-band", name: "보라 머리띠", outer: "#ece8f0", inset: 24, paper: "#faf7f1", border: "1.5px dashed #b9b4c6", pad: [0, 26, 40], cls: "tpl-flex tpl-band",
    vars: { "--ps": 26, "--band": "#6e5a86", "--ring": "#d9bf7a" }, colors: { text: "#3a3540", nameColor: "#ffffff", dialogue: "#6e5a86", italic: "#8a8494", showAvatar: true },
    draw: ({ add, P, tpl }) => add(`position:absolute;left:${P(26)};bottom:${P(22)};width:${P(48)};height:${P(2)};background:${tpl.vars["--band"]}`) },
  { id: "c-ring", name: "원형 프레임", outer: "#1b1b2f", inset: 44, paper: "#1b1b2f", pad: [92, 104, 92], cls: "q-center q-head tpl-ring", vars: { "--acc": "#f3c400" },
    colors: { text: "#e6e6f0", nameColor: "#ffffff", dialogue: "#f3c400", italic: "#b9b9cc" },
    draw: ({ add, P, tpl }) => {
      add(`position:absolute;inset:0;border:${P(2.5)} solid #ffffff;border-radius:50% / ${P(170)}`);
      // 테두리는 가로 반지름 316 · 세로 반지름 170인 타원 모서리 → 옆쪽(30°) 지점에 따옴표 머리를 얹는다
      const ex = 316 * (1 - Math.cos(Math.PI / 6)), ey = 170 * (1 - Math.sin(Math.PI / 6));
      quoteCorner(add, P, "round", "open", tpl.vars["--acc"], "tl", ex, ey, 80);
      quoteCorner(add, P, "round", "close", tpl.vars["--acc"], "br", ex, ey, 80);
    } },
  { id: "c-dark", name: "다크 노란 따옴표", outer: "#3b3c4a", paper: "#3b3c4a", pad: [98, 96, 112], cls: "tpl-flex tpl-testi q-center", vars: { "--acc": "#f3e415" },
    colors: { text: "#f2f2f6", nameColor: "#ffffff", dialogue: "#f3e415", italic: "#c7c8d4", showAvatar: true },
    draw: ({ add, P, tpl }) => {
      const fi = 66, ln = "1.5px solid #ffffff";
      const a = quoteCorner(add, P, "round", "close", tpl.vars["--acc"], "tr", fi, fi, 96), b = quoteCorner(add, P, "round", "open", tpl.vars["--acc"], "bl", fi, fi, 96);
      hLine(add, P, "top", fi, fi, fi + a.left + 14, ln);
      vLine(add, P, "right", fi, fi + a.down + 14, fi, ln);
      hLine(add, P, "bottom", fi, fi + b.right + 14, fi, ln);
      vLine(add, P, "left", fi, fi, fi + b.up + 14, ln);
    } },
  { id: "c-mustard", name: "점선 후기", outer: "#f6f2ec", inset: 24, paper: "#f6f2ec", border: "1.5px dashed #5b4a2a", pad: [44, 48, 44], cls: "tpl-flex tpl-testi2 q-center", vars: { "--acc": "#e6b422", "--acc2": "#e0b020" },
    colors: { text: "#1d1a14", nameColor: "#111111", dialogue: "#8a6412", italic: "#6b6455", showAvatar: true } },
  { id: "c-fabric", name: "직물 발췌", outer: "#4b4a42", paper: "transparent", pad: [44, 36, 44], cls: "tpl-flex tpl-fabric foot-row",
    outerImg: () => "repeating-linear-gradient(45deg,rgba(255,255,255,.045) 0 2px,transparent 2px 5px),repeating-linear-gradient(-45deg,rgba(0,0,0,.07) 0 2px,transparent 2px 5px)", outerSize: "cover",
    colors: { text: "#2b2b2b", nameColor: "#e6dfcb", dialogue: "#2b2b2b", italic: "#666666" } },
];
TEMPLATES.push(...TPL_V1);

// 책 페이지: 첫 글자를 크게 (미리보기·저장 페이지에만 넣고, 원문에는 남기지 않는다)
function addDropcap(page) {
  const p = page.querySelector(".mx-doc section.mxs p");
  if (!p || p.querySelector(".mx-dropcap")) return;
  const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = tw.nextNode()) && !n.nodeValue.trim());
  if (!n) return;
  const i = n.nodeValue.search(/\S/);
  const m = /^[\p{L}\p{N}]/u.exec(n.nodeValue.slice(i));
  if (!m) return;
  const cap = n.splitText(i);
  cap.splitText(m[0].length);
  const span = h("span", { class: "mx-dropcap" });
  cap.replaceWith(span);
  span.append(cap);
}

const TPL = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
const TPL_GROUPS = [
  ["심플", ["simple-grid", "simple-lines", "navy-grid", "navy-note"]],
  ["줄노트 · 편지지", ["plain-cream", "cream-ruled", "berry", "pink-label", "sky-label", "pink-grid", "pink-tree", "rose-double", "gingham-lilac", "tape-grid", "spring-torn", "spring-grid", "spring-title"]],
  ["여백선 노트", ["margin-note", "yellow-margin", "legal-pad"]],
  ["소설 · 책", ["editorial", "novel-cream", "novel-dark", "novel-blue", "novel-rose", "book-page", "mono-band"]],
  ["인용 프레임", ["q-octa", "q-lines", "q-blue", "q-label", "g-bold", "g-side", "g-corner", "g-brace", "g-dotband", "g-orn", "g-dotbox", "g-bracket"]],
  ["카드 · 슬라이드", ["s-gradient", "s-panel", "c-band", "c-ring", "c-dark", "c-mustard", "c-fabric"]],
  ["도형 장식", ["heart-note", "mint-ornament", "sparkle-frame", "retro-window", "retro-dot", "berry-field", "cherry-memo", "cherry-frame"]],
  ["그림 장식", ["nap-cat", "bubble-cat", "gingham-berry", "cherry-gingham", "autumn", "tulip", "violet", "vintage-frame"]],
];
{
  const listed = new Set(TPL_GROUPS.flatMap((g) => g[1]));
  const rest = TEMPLATES.map((t) => t.id).filter((id) => !listed.has(id));
  if (rest.length) TPL_GROUPS.push(["기타", rest]);
}

// "그림 장식 숨기기"는 그림 장식 묶음의 템플릿에만
const PIC_DECO_TPLS = new Set(TPL_GROUPS.find((g) => g[0] === "그림 장식")?.[1] || []);

const lineBoxPx = (st) => Math.round(st.fontSize * st.lineHeight);

// 카드 하나에 템플릿을 칠한다 (편집 카드, 미리보기 썸네일 공용)
function paintTemplate(card, inner, title, st, tpl, hasTitle = true) {
  const memo = tpl ? JSON.stringify([tpl.id, st.tplTheme, st.width, st.fontSize, st.lineHeight, hasTitle, !!st.hideTplDecos,
    (st.tplPick || {})[tpl.id], st.tplPickSide, st.tplPickCorners]) : "none";
  if (card._tplMemo === memo) return;
  card._tplMemo = memo;
  // 장식(그림·틀)은 글자 크기와 무관 → 장식 조건이 같으면 그대로 두고 줄·여백만 다시 계산
  const decoKey = tpl ? JSON.stringify([tpl.id, st.tplTheme, st.width, hasTitle, !!st.hideTplDecos, (st.tplPick || {})[tpl.id], st.tplPickSide, st.tplPickCorners]) : "none";
  const reuseDeco = card._decoKey === decoKey;
  card._decoKey = decoKey;
  if (!reuseDeco) inner.querySelectorAll(":scope > .mxt").forEach((e) => e.remove());
  title.style.cssText = "";
  if (!tpl) {
    inner.style.cssText = "";
    card.classList.remove("tpl", "ruled", "title-rule", "lined");
    if (card.dataset.tplcls) { card.classList.remove(...card.dataset.tplcls.split(/\s+/).filter(Boolean)); delete card.dataset.tplcls; }
    card.style.removeProperty("--mx-L");
    return;
  }
  const k = st.width / 720;
  const P = (v) => `${(v * k).toFixed(2)}px`;
  const L = lineBoxPx(st);
  card.classList.add("tpl");
  card.classList.toggle("ruled", !!tpl.rule);
  card.classList.toggle("title-rule", !!tpl.titleRule);
  card.classList.toggle("lined", tpl.rule?.[0] === "lines");
  // 템플릿 전용 모양 (예: 에디토리얼)
  if (card.dataset.tplcls !== (tpl.cls || "")) {
    if (card.dataset.tplcls) card.classList.remove(...card.dataset.tplcls.split(/\s+/).filter(Boolean));
    if (tpl.cls) card.classList.add(...tpl.cls.split(/\s+/).filter(Boolean));
    card.dataset.tplcls = tpl.cls || "";
  }
  card.style.setProperty("--mx-L", L + "px");

  // 바깥 (카드)
  card.style.backgroundColor = tpl.outer || tpl.paper;
  if (tpl.outerImg) {
    card.style.backgroundImage = tpl.outerImg();
    card.style.backgroundSize = tpl.outerSize === "cover" ? "100% 100%" : P(tpl.outerSize || 24) + " " + P(tpl.outerSize || 24);
    card.style.backgroundRepeat = tpl.outerRep || "repeat";
    card.style.backgroundPosition = tpl.outerPos || "0 0";
  } else card.style.backgroundImage = "none";

  // 종이 (본문 영역)
  const ins = Array.isArray(tpl.inset) ? tpl.inset : [tpl.inset || 0, tpl.inset || 0, tpl.inset || 0];
  // 제목이 없으면 제목 칸(이름표·띠·상자)을 숨기고 위 여백을 줄인다
  const pad = [...tpl.pad];
  const titleSlot = tpl.pill || tpl.titleBox || tpl.titleMode === "band";
  if (!hasTitle && titleSlot && !tpl.bandKeep) {
    const used = Math.max(tpl.pill ? Math.max(0, tpl.pill[0]) + tpl.pill[1] : 0, tpl.band && (tpl.titleMode === "band" || tpl.pill) ? tpl.band[0] : 0,
      tpl.titleBox ? tpl.titleBox[0] + tpl.titleBox[1] : 0);
    pad[0] = tpl.padNT ?? Math.max(48, pad[0] - used);
  }
  // 고를 수 있는 그림 장식 (상단 레이스 · 세로 기둥 · 모서리)
  const pickDecos = [];
  if (tpl.pick) {
    const nm = (st.tplPick || {})[tpl.id];
    const name = ASSETS[nm] && ASSETS[nm].k === tpl.pick.type ? nm : tpl.pick.def;
    const a = ASSETS[name];
    while (pad.length < 4) pad.push(pad[1]);
    if (tpl.pick.type === "top") {
      pickDecos.push([name, "tl", 0, 0, 720]);
      pad[0] = Math.round(720 * a.h / a.w) + 30;
    } else if (tpl.pick.type === "side") {
      const W = 118, side = st.tplPickSide || "left";
      if (side !== "right") { pickDecos.push([name, "tl", 22, 30, W]); pad[3] = 22 + W + 30; }
      if (side !== "left") { pickDecos.push([name, "tr", 22, 30, W, "x"]); pad[1] = 22 + W + 30; }
    } else if (tpl.pick.type === "corner") {
      const W = 210, H = W * a.h / a.w, four = st.tplPickCorners === "4";
      const spots = four ? ["tl", "tr", "bl", "br"] : ["tr", "bl"];
      for (const c of spots) {
        const fx = a.o[1] !== c[1], fy = a.o[0] !== c[0];
        pickDecos.push([name, c, 8, 8, W, fx && fy ? "xy" : fx ? "x" : fy ? "y" : false]);
      }
      pad[0] = Math.max(pad[0], Math.round(H * 0.62));
      pad[2] = Math.max(pad[2], Math.round(H * 0.62));
    }
  }
  const showBand = tpl.band && (hasTitle || tpl.bandKeep || !(tpl.titleMode === "band" || tpl.pill));
  const layers = [];
  if (showBand && tpl.band[2]) layers.push({ img: `linear-gradient(${tpl.band[2]},${tpl.band[2]})`, size: `100% 3px`, pos: `0 ${P(tpl.band[0])}`, rep: "no-repeat", org: "padding-box", clip: "padding-box" });
  if (showBand) layers.push({ img: `linear-gradient(${tpl.band[1]},${tpl.band[1]})`, size: `100% ${P(tpl.band[0])}`, pos: "0 0", rep: "no-repeat", org: "padding-box", clip: "padding-box" });
  for (const mg of [tpl.margin, tpl.margin2]) if (mg) layers.push({ img: `linear-gradient(${mg[1]},${mg[1]})`, size: `1.5px 100%`, pos: `${P(mg[0])} 0`, rep: "no-repeat", org: "padding-box", clip: "padding-box" });
  if (tpl.rule?.[0] === "lines") {
    const c = tpl.rule[1];
    const shift = Math.max(0, Math.round((L - st.fontSize) / 2) - 3);
    card.style.setProperty("--mx-rs", shift + "px");
    const lw = st.thumbLine || 1;
    layers.push({ img: `linear-gradient(to bottom, transparent ${L - lw}px, ${c} ${L - lw}px)`, size: `100% ${L}px`, pos: `0 ${-shift}px`, rep: tpl.rule[2] === "full" ? "repeat" : "repeat-y", org: "content-box", clip: tpl.rule[2] === "full" ? "padding-box" : "content-box" });
  }
  if (tpl.rule?.[0] === "grid") {
    const c = tpl.rule[1], cell = L / 2, gw = Math.max(1, (st.thumbLine || 1) - 1);
    layers.push({ img: `linear-gradient(to right, ${c} ${gw}px, transparent ${gw}px)`, size: `${cell}px ${cell}px`, pos: "0 0", rep: "repeat", org: "content-box", clip: "padding-box" });
    layers.push({ img: `linear-gradient(to bottom, ${c} ${gw}px, transparent ${gw}px)`, size: `${cell}px ${cell}px`, pos: "0 0", rep: "repeat", org: "content-box", clip: "padding-box" });
  }
  const css = [
    `position:relative`,
    `margin:${P(ins[0])} ${P(ins[1])} ${P(ins[2])}`,
    `padding:${P(pad[0])} ${P(pad[1])} ${P(pad[2])} ${P(pad[3] ?? pad[1])}`,
    `min-height:calc(100% - ${P(ins[0] + ins[2])})`,
    `background-color:${tpl.paper}`,
    `border-radius:${tpl.radius ? P(tpl.radius) : "0"}`,
    tpl.border ? `border:${tpl.border}` : "border:0",
    tpl.shadow ? `box-shadow:${P(tpl.shadow[0])} ${P(tpl.shadow[1])} 0 ${tpl.shadow[2]}` : tpl.shadowCss ? `box-shadow:${tpl.shadowCss}` : "box-shadow:none",
  ];
  if (layers.length) {
    // 맨 아래 빈 층: 종이 바탕색이 종이 전체(padding-box)에 칠해지게
    layers.push({ img: "none", size: "auto", pos: "0 0", rep: "no-repeat", org: "padding-box", clip: "padding-box" });
    css.push(`background-image:${layers.map((l) => l.img).join(",")}`);
    css.push(`background-size:${layers.map((l) => l.size).join(",")}`);
    css.push(`background-position:${layers.map((l) => l.pos).join(",")}`);
    css.push(`background-repeat:${layers.map((l) => l.rep).join(",")}`);
    css.push(`background-origin:${layers.map((l) => l.org).join(",")}`);
    css.push(`background-clip:${layers.map((l) => l.clip).join(",")}`);
  }
  inner.style.cssText = css.join(";");

  const add = (style, html) => {
    if (reuseDeco) return null;
    const d = document.createElement("div");
    d.className = "mxt";
    d.setAttribute("aria-hidden", "true");
    d.style.cssText = style;
    if (html && typeof html === "object") d.append(html);
    else if (html) d.innerHTML = html;
    inner.prepend(d);
    return d;
  };

  // 틀
  const f = tpl.frame;
  if (f) {
    const base = `position:absolute;inset:${P(f.inset)};border:${f.w}px ${f.type === "dash" ? "dashed" : "solid"} ${f.color};border-radius:${P(f.r || 0)}`;
    if (f.type === "double") add(base + `;box-shadow:inset 0 0 0 ${P(f.gap)} ${tpl.paper}, inset 0 0 0 ${(f.gap * k + f.w).toFixed(2)}px ${f.color}`);
    else add(base);
    if (f.type === "notch") {
      const n = f.n * k, wv = f.w;
      for (const [v, hz] of [["top", "left"], ["top", "right"], ["bottom", "left"], ["bottom", "right"]]) {
        if (f.corners && !f.corners.includes(v[0] + hz[0])) continue;
        const at = `${hz === "left" ? 0 : "100%"} ${v === "top" ? 0 : "100%"}`;
        add(`position:absolute;${v}:${(f.inset * k - 0.5).toFixed(2)}px;${hz}:${(f.inset * k - 0.5).toFixed(2)}px;width:${(n + 1).toFixed(2)}px;height:${(n + 1).toFixed(2)}px;` +
          `background:radial-gradient(circle at ${at}, ${tpl.paper} ${(n - wv).toFixed(2)}px, ${f.color} ${(n - wv + 0.4).toFixed(2)}px, ${f.color} ${n.toFixed(2)}px, transparent ${(n + 0.4).toFixed(2)}px)`);
      }
    }
  }
  if (tpl.scallop) {
    const r = tpl.scallop * k, d = (2 * r).toFixed(2), rr = r.toFixed(2);
    const g = (at) => `radial-gradient(circle at ${at}, ${tpl.paper} ${(r - 0.5).toFixed(2)}px, transparent ${rr}px)`;
    add(`position:absolute;left:0;right:0;top:-${rr}px;height:${rr}px;background:${g("50% 100%")};background-size:${d}px ${rr}px;background-repeat:repeat-x`);
    add(`position:absolute;left:0;right:0;bottom:-${rr}px;height:${rr}px;background:${g("50% 0")};background-size:${d}px ${rr}px;background-repeat:repeat-x`);
    add(`position:absolute;top:0;bottom:0;left:-${rr}px;width:${rr}px;background:${g("100% 50%")};background-size:${rr}px ${d}px;background-repeat:repeat-y`);
    add(`position:absolute;top:0;bottom:0;right:-${rr}px;width:${rr}px;background:${g("0 50%")};background-size:${rr}px ${d}px;background-repeat:repeat-y`);
  }
  if (tpl.wave) {
    const wv = tpl.wave, i0 = P(wv.inset), sz = wv.size * k;
    add(`position:absolute;left:${i0};right:${i0};top:${i0};height:${f1(sz)}px;background:${waveH(wv.color)};background-size:${f1(sz * 2)}px ${f1(sz)}px;background-repeat:round no-repeat`);
    add(`position:absolute;left:${i0};right:${i0};bottom:${i0};height:${f1(sz)}px;background:${waveH(wv.color)};background-size:${f1(sz * 2)}px ${f1(sz)}px;background-repeat:round no-repeat`);
    add(`position:absolute;top:${i0};bottom:${i0};left:${i0};width:${f1(sz)}px;background:${waveV(wv.color)};background-size:${f1(sz)}px ${f1(sz * 2)}px;background-repeat:no-repeat round`);
    add(`position:absolute;top:${i0};bottom:${i0};right:${i0};width:${f1(sz)}px;background:${waveV(wv.color)};background-size:${f1(sz)}px ${f1(sz * 2)}px;background-repeat:no-repeat round`);
  }
  if (tpl.folder) {
    // 뒤 폴더(오른쪽 탭) → 삐져나온 종이 두 장 → 앞 폴더(종이 자체)
    const fo = tpl.folder;
    add(`position:absolute;left:${P(12)};right:${P(12)};top:${P(-60)};height:${P(160)};background:${fo.back};border:2px solid ${fo.line};border-radius:${P(16)};z-index:-3`);
    add(`position:absolute;right:${P(44)};top:${P(-90)};width:${P(200)};line-height:0;z-index:-3`,
      svgWrap("0 0 200 34", `<rect x="2" y="30" width="196" height="6" fill="${fo.back}"/><path d="M1 32.5L14 4Q16 2 19 2H181Q184 2 186 4L199 32.5" fill="${fo.back}" stroke="${fo.line}" stroke-width="2" stroke-linejoin="round"/>`));
    const sh = (l, r, t, rot, c) => add(`position:absolute;left:${P(l)};right:${P(r)};top:${P(t)};height:${P(140)};background:${c};border:1.5px solid ${fo.sheetLine};border-radius:${P(6)};transform:rotate(${rot}deg);z-index:-2;` +
      `background-image:repeating-linear-gradient(to bottom, transparent 0 ${P(17)}, ${fo.sheetLine} ${P(17)} ${P(18)});background-origin:content-box;padding:${P(22)} ${P(20)} 0;box-sizing:border-box`);
    sh(70, 190, -42, -1.6, fo.sheets[0]);
    sh(170, 70, -30, 1.2, fo.sheets[1]);
  }
  if (tpl.cherryRing) {
    const ins = Array.isArray(tpl.inset) ? tpl.inset[0] : tpl.inset;
    const tn = ins * 0.72 * k, t = f1(tn), L = f1(tn * 96 / 30), off = f1(ins * k - ins * 0.86 * k);
    const hz = `background:${cherryRow()};background-size:${L}px ${t}px;background-repeat:space no-repeat`;
    const vt = `background:${cherryCol()};background-size:${t}px ${L}px;background-repeat:no-repeat space`;
    add(`position:absolute;left:${P(-ins + 6)};right:${P(-ins + 6)};top:calc(-${t}px - ${off}px);height:${t}px;${hz}`);
    add(`position:absolute;left:${P(-ins + 6)};right:${P(-ins + 6)};bottom:calc(-${t}px - ${off}px);height:${t}px;${hz}`);
    add(`position:absolute;top:${P(26)};bottom:${P(26)};left:calc(-${t}px - ${off}px);width:${t}px;${vt}`);
    add(`position:absolute;top:${P(26)};bottom:${P(26)};right:calc(-${t}px - ${off}px);width:${t}px;${vt}`);
  }
  if (tpl.rings) add(`position:absolute;left:${P(24)};right:${P(24)};top:${P(-14)};height:${P(36)};background:${ringTile(tpl.rings)};background-size:${P(40)} ${P(36)};background-repeat:repeat-x;background-position:center 0`);
  if (tpl.torn) add(`position:absolute;left:0;right:0;bottom:${P(-10)};height:${P(10)};background:${tornTile(tpl.paper)};background-size:${P(24)} ${P(10)};background-repeat:repeat-x`);
  if (tpl.tape) add(`position:absolute;top:${P(-14)};left:50%;width:${P(tpl.tape[0])};height:${P(tpl.tape[1])};margin-left:${P(-tpl.tape[0] / 2)};background:${tpl.tape[2]};transform:rotate(-2deg)`);

  // 에디토리얼: 위아래 두 줄 (굵은 줄 + 가는 줄)
  if (tpl.edRules) {
    // 위: 굵은 줄 위 · 가는 줄 아래 / 본문 끝: 가는 줄 위 · 굵은 줄 아래 (두께는 둘이 같게)
    card.style.setProperty("--ed-thick", P(4));
    card.style.setProperty("--ed-gap", P(3));
    const dbl = `height:${P(3)};border-top:${P(4)} solid ${tpl.edRules};border-bottom:1px solid ${tpl.edRules};box-sizing:content-box`;
    add(`position:absolute;left:${P(pad[1])};right:${P(pad[1])};top:${P(30)};${dbl}`);
    // 맨 아래는 가는 줄 하나 (두 줄은 본문 끝 = 맺음말 위에 붙는다)
    add(`position:absolute;left:${P(pad[1])};right:${P(pad[1])};bottom:${P(20)};height:0;border-top:1px solid #d8d5cf`);
  }
  // 템플릿 전용 값(숫자는 720 기준 px, 글자는 그대로)과 전용 그림
  for (const [kk, v] of Object.entries(tpl.vars || {})) card.style.setProperty(kk, typeof v === "number" ? P(v) : v);
  if (tpl.draw) tpl.draw({ add, P, ins, pad, tpl });
  // 장식 그림
  for (const [motif, at, x, y, w, flip, mask, op] of st.hideTplDecos && PIC_DECO_TPLS.has(tpl.id) ? pickDecos : [...(tpl.decos || []), ...pickDecos]) {
    let art = "";
    if (ASSETS[motif]) {
      art = document.createElement("img");
      art.alt = ""; art.decoding = "async";
      art.style.cssText = "display:block;width:100%;height:auto";
      art.src = ASSETS[motif].d;
    } else if (M[motif]) art = M[motif](tpl);
    if (!art) continue;
    const pos = {
      ml: `left:${P(x)};top:50%`, mr: `right:${P(x)};top:50%`, mc: `left:50%;top:50%;margin-left:${P(-w / 2)}`,
      tl: `left:${P(x)};top:${P(y)}`, tr: `right:${P(x)};top:${P(y)}`,
      bl: `left:${P(x)};bottom:${P(y)}`, br: `right:${P(x)};bottom:${P(y)}`,
      tc: `left:50%;top:${P(y)};margin-left:${P(-w / 2 + x - (mask ? 8 : 0))}`, bc: `left:50%;bottom:${P(y)};margin-left:${P(-w / 2 + x - (mask ? 8 : 0))}`,
    }[at];
    const fl = flip === "xy" ? "scale(-1,-1)" : flip === "y" ? "scaleY(-1)" : flip ? "scaleX(-1)" : "";
    const tf = (at[0] === "m" ? "translateY(-50%) " : "") + fl;
    add(`position:absolute;${pos};width:${P(w)};line-height:0;pointer-events:none;z-index:1;${op != null ? `opacity:${op};` : ""}${tf ? `transform:${tf};` : ""}` +
      (mask ? `box-sizing:content-box;padding:0 ${P(8)};background:${tpl.paper};` : ""), art);
  }

  // 제목 자리
  const tc = tpl.titleColor || tpl.pill?.[4] || "";
  if (tpl.titleCherryInline && hasTitle) {
    // Keep the frame title in its original flow position and reserve its original line.
    title.style.cssText = `position:relative;display:table;max-width:100%;margin:0 auto var(--mx-L);height:var(--mx-L);line-height:var(--mx-L);font-size:1.15em;` +
      `padding:0 ${P(22)};border-radius:999px;background:#c8323e;color:#ffffff;overflow-wrap:anywhere;text-align:center;box-sizing:border-box;z-index:1`;
  } else if (tpl.pill && hasTitle) {
    const [py, ph, pw, pc] = tpl.pill;
    if (tpl.flank) add(`position:absolute;left:${P(pad[1])};right:${P(pad[1])};top:${P(py + ph / 2)};height:1.5px;background:${tpl.flank}`);
    title.style.cssText = `position:absolute;top:${P(py)};left:50%;transform:translateX(-50%);height:${P(ph)};line-height:${P(ph)};min-width:${P(pw)};` +
      `padding:0 ${P(22)};border-radius:999px;background:${pc};color:${tc};font-size:${P(ph * 0.48)};margin:0;white-space:nowrap;z-index:1;text-align:center;box-sizing:border-box` +
      (tpl.pillBorder ? `;border:${tpl.pillBorder}` : "");
    if (tpl.titleCherryMemo) {
      title.style.top = `calc(-1 * ${P(48)} - var(--mx-L) / 2)`;
      title.style.height = "var(--mx-L)";
      title.style.lineHeight = "var(--mx-L)";
      title.style.fontSize = "1.15em";
      title.style.minWidth = "0";
    }
  } else if (tpl.titleBox && hasTitle) {
    const [by, bh, bc, btc] = tpl.titleBox;
    title.style.cssText = `position:absolute;top:${P(by)};left:${P(pad[1] - 6)};right:${P(pad[1] - 6)};height:${P(bh)};line-height:${P(bh - 2)};margin:0;` +
      `border:1.5px solid ${bc};padding:0 ${P(10)};color:${btc};font-size:${P(bh * 0.46)};text-align:left;z-index:1;white-space:nowrap;overflow:hidden;box-sizing:border-box`;
  } else if (tpl.titleMode === "band" && showBand) {
    title.style.cssText = `position:absolute;top:0;left:0;right:0;height:${P(tpl.band[0])};line-height:${P(tpl.band[0])};margin:0;color:${tc};font-size:${P(tpl.band[0] * 0.42)};text-align:center;z-index:1`;
  }
  if (hasTitle && title.style.cssText) {
    const t = title.style, H0 = t.height || P(32);
    Object.assign(t, { whiteSpace: "pre-line", wordBreak: "keep-all", overflowWrap: "anywhere", textWrap: "balance",
      display: "-webkit-box", webkitBoxOrient: "vertical", webkitLineClamp: "2", overflow: "hidden" });
    if (tpl.titleCherryInline) {
      // 종이 줄 칸에 맞춰 한 줄 = 줄 한 칸
      Object.assign(t, { height: "auto", lineHeight: "var(--mx-L)", width: "fit-content" });
    } else if (tpl.pill) {
      // 옆 여백은 본문 여백과 같게, 가운데 정렬
      const side = P(Math.max(pad[1], 24));
      Object.assign(t, { left: "0", right: "0", transform: "none", width: "fit-content", marginLeft: "auto", marginRight: "auto",
        maxWidth: `calc(100% - 2 * ${side})`, height: "auto", minHeight: H0, lineHeight: "1.32",
        padding: `calc((${H0} - 1.32em) / 2) ${P(22)}`, borderRadius: `calc(${H0} / 2)` });
      // 체리 메모: 체리 띠 한가운데를 기준으로 위아래로 늘어나게
      if (tpl.titleCherryMemo) Object.assign(t, { top: `calc(-1 * ${P(48)})`, transform: "translateY(-50%)" });
    } else if (tpl.titleBox) {
      Object.assign(t, { height: "auto", minHeight: H0, lineHeight: "1.3", padding: `calc((${H0} - 1.3em) / 2 - 1px) ${P(10)}` });
    } else {
      Object.assign(t, { height: "auto", minHeight: H0, lineHeight: "1.25", padding: `calc((${H0} - 1.25em) / 2) ${P(20)}` });
    }
  }
}

const thumbCache = new Map();
function cachedThumb(t, st) {
  const key = t.id + "|" + (st.tplTheme || "") + "|" + JSON.stringify((st.tplPick || {})[t.id] || "");
  if (!thumbCache.has(key)) {
    if (thumbCache.size >= 160) thumbCache.delete(thumbCache.keys().next().value);
    thumbCache.set(key, templateThumb(t, { ...st, hideTplDecos: false, fontSize: 17, lineHeight: 1.85 }));
  }
  return thumbCache.get(key);
}
// 설정 패널용 작은 견본
function templateThumb(tpl, st) {
  const ps = { ...st, width: 720, thumbLine: 4 };
  const title = h("div", { class: "mx-title" });
  const doc = h("div", { class: "mx-doc" });
  const inner = h("div", { class: "mx-inner" }, title, doc);
  const card = h("div", { class: "mx-card" }, inner);
  card.style.setProperty("--mx-w", "720px");
  card.style.height = "720px";
  card.style.setProperty("--mx-fs", ps.fontSize + "px");
  // 견본 글 (정사각형 미리보기에서 글이 어떻게 앉는지 보이게)
  doc.append(h("section", { class: "mxs", "data-role": "assistant" },
    h("div", { class: "mxh" }, h("span", { class: "mxn" }, "서하")),
    h("p", null, "해가 기울자 창가의 먼지가 천천히 금빛으로 떠올랐다."),
    h("p", null, h("span", { class: "mxq" }, "“늦었네.”")),
    h("p", null, "문이 닫히는 소리와 함께 낮은 목소리가 방 안을 채웠다.")));
  card.classList.add("name-line");
  paintTemplate(card, inner, title, ps, tpl, true);
  title.hidden = !(tpl.pill || tpl.titleBox || tpl.titleCherryInline || tpl.titleMode === "band");
  return card;
}

// ───────────────────────── 공용 도구 ─────────────────────────
const h = (tag, attrs, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const kid of kids.flat(3)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : String(kid));
  }
  return el;
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hexToRgba = (hex, a) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  const n = m ? parseInt(m[1], 16) : 0xffffff;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const blobToDataUrl = (blob) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result);
  r.onerror = () => rej(r.error);
  r.readAsDataURL(blob);
});
const stamp = () => {
  const d = new Date(), p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
};

// ───────────────────────── 저장소 ─────────────────────────
const saved = await marinara.storage.get().catch(() => ({}));
const S = {
  style: { ...DEFAULT_STYLE, ...(saved.style || {}), ...(saved.style?.divSize === 1.2 && !saved.v5 ? { divSize: 0.5 } : {}) },
  presets: saved.presets || {},
  rules: Array.isArray(saved.rules) && saved.rules.length ? saved.rules : [{ from: "", to: "" }],
  autoRules: !!saved.autoRules,
  josa: saved.josa !== false,
  userTpls: {},
  tplOverrides: {},
};
for (const [key, raw] of Object.entries(saved.userTpls || {})) { const c = cleanTextTpl(raw, key); if (c) addUserTpl(c); }
// 내 템플릿 예시: 처음 한 번만 넣어 두고, 지우면 다시 생기지 않는다
S.seeded = saved.seeded && typeof saved.seeded === "object" ? saved.seeded : {};
if (!S.seeded.mint) {
  const c = cleanTextTpl({ id: "mint-tag", name: "민트 태그", sample: "mint", bg: "#cdeee2", border: [1.5, "#8fd1b8"], radius: 10, color: "#2f6f58", pad: [0.3, 0.9], font: "dangam" });
  if (c && !S.userTpls[c.id]) addUserTpl(c);
  S.seeded.mint = true;
  marinara.storage.patch({ userTpls: S.userTpls, seeded: S.seeded }).catch(() => {});
}
// 기본 템플릿에 저장해 둔 글꼴·크기·색
for (const [id, o] of Object.entries(saved.tplOverrides || {})) {
  if (!TEXT_TPLS[id] || TEXT_TPLS[id].user || !o || typeof o !== "object") continue;
  const c = { ...tplFontBits(o), ...(okColor(o.color) ? { color: o.color.trim() } : {}) };
  if (Object.keys(c).length) { S.tplOverrides[id] = c; Object.assign(TEXT_TPLS[id], c); }
}
let saveTimer = 0;
function persist() {
  marinara.clearTimeout(saveTimer);
  saveTimer = marinara.setTimeout(() => {
    marinara.storage.patch({ v5: true, style: S.style, presets: S.presets, rules: S.rules, autoRules: S.autoRules, josa: S.josa, userTpls: S.userTpls, tplOverrides: S.tplOverrides, seeded: S.seeded })
      .catch((e) => marinara.log.warn("설정 저장 실패", e));
  }, 400);
}

// 배경 이미지·글꼴 파일은 커서 브라우저 IndexedDB에 둔다
let dbPromise = null;
function openDB() {
  if (!dbPromise) dbPromise = new Promise((res, rej) => {
    const r = indexedDB.open("marinara-excerpt", 2);
    r.onupgradeneeded = () => {
      for (const n of ["bg", "font", "div", "sticker"]) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n);
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbPromise;
}
async function idb(store, mode, fn) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => res(req && req.result);
    t.onerror = () => rej(t.error);
  });
}
const idbGet = (s, k) => idb(s, "readonly", (st) => st.get(k));
const idbPut = (s, k, v) => idb(s, "readwrite", (st) => st.put(v, k));
const idbDel = (s, k) => idb(s, "readwrite", (st) => st.delete(k));
async function idbAll(store) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t = db.transaction(store, "readonly");
    const s = t.objectStore(store);
    const kr = s.getAllKeys(), vr = s.getAll();
    t.oncomplete = () => res(kr.result.map((key, i) => ({ key, ...vr.result[i] })));
    t.onerror = () => rej(t.error);
  });
}

// ───────────────────────── 글꼴 ─────────────────────────
const fontCache = new Map(); // id → Promise<css>
function familyFor(id) {
  if (id === "system" || !id) return SYS;
  if (id === "local") return S.style.localFont ? `"${S.style.localFont.replace(/"/g, "")}", ${SYS}` : SYS;
  return `"mxc-${id.replace(/[^a-z0-9_-]/gi, "")}", ${SYS}`;
}
function fontFormat(nameOrType) {
  const s = String(nameOrType).toLowerCase();
  if (s.includes("woff2")) return "woff2";
  if (s.includes("woff")) return "woff";
  if (s.includes("otf") || s.includes("opentype")) return "opentype";
  return "truetype";
}
async function faceFromBlob(family, blob, weight, format) {
  const buf = await blob.arrayBuffer();
  const face = new FontFace(family, buf, { weight: String(weight) });
  await face.load();
  document.fonts.add(face);
  const url = await blobToDataUrl(new Blob([buf], { type: "font/" + format }));
  return `@font-face{font-family:"${family}";src:url(${url}) format("${format}");font-weight:${weight};font-display:block;}`;
}
function ensureFont(id) {
  if (!id || id === "system" || id === "local") return Promise.resolve("");
  if (fontCache.has(id)) return fontCache.get(id);
  const family = "mxc-" + id.replace(/[^a-z0-9_-]/gi, "");
  const p = (async () => {
    if (id.startsWith("up-")) {
      const rec = await idbGet("font", id);
      if (!rec) throw new Error("저장된 글꼴 파일이 없어요");
      return faceFromBlob(family, rec.blob, 400, fontFormat(rec.file || rec.blob.type));
    }
    const def = FONTS.find((f) => f.id === id);
    if (!def || !def.files) return "";
    const parts = await Promise.all(Object.entries(def.files).map(async ([w, url]) => {
      const r = await marinara.fetch(url);
      if (!r.ok) throw new Error(`글꼴을 받지 못했어요 (${r.status})`);
      return faceFromBlob(family, await r.blob(), w, fontFormat(url));
    }));
    return parts.join("\n");
  })();
  fontCache.set(id, p);
  p.catch(() => fontCache.delete(id));
  return p;
}

// ───────────────────────── 메시지 읽기 ─────────────────────────
function topMessages() {
  return [...document.querySelectorAll("[data-message-id]")].filter(
    (el) => !el.parentElement?.closest("[data-message-id]") && el.querySelector(".mari-message-content"),
  );
}
const SKIP = new Set(["IMG", "SVG", "STYLE", "SCRIPT", "BUTTON", "DETAILS", "VIDEO", "AUDIO", "IFRAME", "CANVAS",
  "INPUT", "TEXTAREA", "SELECT", "FIGURE", "PICTURE", "NOSCRIPT", "TEMPLATE", "OBJECT"]);
const BLOCK = /^(P|DIV|H[1-6]|LI|BLOCKQUOTE|PRE|SECTION|ARTICLE|TR|UL|OL|TABLE|TBODY|THEAD|CENTER|HEADER|FOOTER|ASIDE|DL|DT|DD|MAIN|NAV)$/;

function toParas(root) {
  const out = [];
  let cur = null;
  const flush = () => { if (cur && cur.textContent.trim()) out.push(cur); cur = null; };
  const ensure = () => (cur ||= document.createElement("p"));
  const addText = (txt, m) => {
    if (!txt) return;
    let node = document.createTextNode(txt);
    if (m.i) { const e = document.createElement("em"); e.append(node); node = e; }
    if (m.b) { const s = document.createElement("strong"); s.append(node); node = s; }
    ensure().append(node);
  };
  const walk = (node, m) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) {
        const parts = n.nodeValue.split(/(\n+)/);
        for (const part of parts) {
          if (!part) continue;
          if (part[0] === "\n") {
            if (part.length >= 2) flush();
            else if (cur) cur.append(document.createElement("br"));
          } else addText(part, m);
        }
        continue;
      }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName.toUpperCase();
      if (SKIP.has(tag) || n.hidden || n.getAttribute("aria-hidden") === "true") continue;
      if (tag === "BR") { if (cur) cur.append(document.createElement("br")); continue; }
      if (tag === "HR") { flush(); out.push(document.createElement("hr")); continue; }
      const next = { i: m.i || tag === "EM" || tag === "I", b: m.b || tag === "STRONG" || tag === "B" };
      if (BLOCK.test(tag)) { flush(); walk(n, next); flush(); } else walk(n, next);
    }
  };
  walk(root, { i: false, b: false });
  flush();
  for (const p of out) {
    if (p.tagName !== "P") continue;
    while (p.firstChild?.nodeName === "BR") p.firstChild.remove();
    while (p.lastChild?.nodeName === "BR") p.lastChild.remove();
    p.normalize();
  }
  return out;
}

// 대사로 칠할 따옴표: 둥근·곧은·전각 큰따옴표, 짝 안 맞게 쓴 둥근 따옴표(“…“ / ”…”), 〝…〞, 낫표.
// 작은따옴표는 don't 같은 글자와 헷갈려서 넣지 않는다.
const QUOTE_RE = /“[^“”]*”|“[^“”\n]*“|”[^“”\n]*”|"[^"\n]*"|＂[^＂\n]*＂|〝[^〝〞〟]*[〞〟]|「[^」]*」|『[^』]*』/g;
function markDialogue(root) {
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  for (const n of nodes) {
    if (n.parentElement?.closest(".mxq, .mxh")) continue;
    const v = n.nodeValue;
    QUOTE_RE.lastIndex = 0;
    if (!QUOTE_RE.test(v)) continue;
    QUOTE_RE.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while ((m = QUOTE_RE.exec(v))) {
      if (m.index > last) frag.append(v.slice(last, m.index));
      frag.append(h("span", { class: "mxq" }, m[0]));
      last = m.index + m[0].length;
    }
    if (last < v.length) frag.append(v.slice(last));
    n.replaceWith(frag);
  }
}

// 프사: 큰 원본을 카드 위 작은 동그라미로 한 번에 줄이면 계단이 지고 깨져 보여서,
// 가운데를 정사각형으로 잘라 고품질로 320px까지 미리 줄여 둔다 (저장 이미지도 이걸 씀)
const avatarCache = new Map();
function smoothAvatar(src) {
  if (!src || src.startsWith("data:")) return Promise.resolve(src);
  if (avatarCache.has(src)) return avatarCache.get(src);
  const p = (async () => {
    const im = new Image();
    im.decoding = "async";
    im.src = src;
    await im.decode();
    const W = im.naturalWidth, H = im.naturalHeight, side = Math.min(W, H), T = 320;
    if (!side || side <= T) return src;
    const bmp = await createImageBitmap(im, Math.round((W - side) / 2), Math.round((H - side) / 2), side, side, { resizeWidth: T, resizeHeight: T, resizeQuality: "high" });
    const cv = h("canvas", { width: T, height: T });
    cv.getContext("2d").drawImage(bmp, 0, 0);
    bmp.close?.();
    return cv.toDataURL("image/webp", 0.92);
  })().catch(() => src);
  avatarCache.set(src, p);
  return p;
}
function smoothAvatars(ui) {
  for (const img of ui.doc.querySelectorAll("img.mxa")) {
    const src = img.getAttribute("src");
    smoothAvatar(src).then((out) => {
      if (out === src || UI !== ui || !img.isConnected) return;
      img.src = out;
      schedulePages();
    });
  }
}
function buildSection(msgEl) {
  const id = msgEl.getAttribute("data-message-id");
  const role = msgEl.getAttribute("data-message-role") || "";
  const name = (msgEl.querySelector(".mari-message-name")?.textContent || "").trim() || (role === "user" ? "나" : "캐릭터");
  const av = msgEl.querySelector(".mari-message-avatar img");
  const sec = h("section", { class: "mxs", "data-mid": id, "data-role": role });
  sec.append(h("div", { class: "mxh", contenteditable: "false" },
    av?.src ? h("img", { class: "mxa", src: av.src, alt: "", contenteditable: "false" }) : null,
    h("span", { class: "mxn" }, name)));
  // 번역문이 있으면 번역문만 (외국어로 출력하고 번역해 둔 경우)
  const tr = [...msgEl.querySelectorAll(".translation-text")].find((e) => e.textContent.trim());
  // 단체 대화방은 본문 칸 이름이 달라서 말풍선·글 칸을 대신 읽는다
  const blocks = [...msgEl.querySelectorAll(".mari-message-bubble, .mari-chat-style-text")].filter((e) => !e.parentElement.closest(".mari-message-bubble, .mari-chat-style-text"));
  const content = tr || msgEl.querySelector(".mari-message-content");
  const paras = content ? toParas(content) : blocks.flatMap((b) => toParas(b));
  if (!paras.length) paras.push(h("p", null, ""));
  sec.append(h("div", { class: "mx-body", contenteditable: "true", spellcheck: "false", "aria-label": "발췌 본문" }, ...paras));
  markDialogue(sec);
  return sec;
}

// ───────────────────────── 이름 바꾸기 ─────────────────────────
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function fixJosa(word, j) {
  const ch = word.charCodeAt(word.length - 1);
  if (!(ch >= 0xac00 && ch <= 0xd7a3)) return j;
  const jong = (ch - 0xac00) % 28, has = jong !== 0;
  switch (j) {
    case "은": case "는": return has ? "은" : "는";
    case "이": case "가": return has ? "이" : "가";
    case "을": case "를": return has ? "을" : "를";
    case "과": case "와": return has ? "과" : "와";
    case "아": case "야": return has ? "아" : "야";
    case "으로": case "로": return has && jong !== 8 ? "으로" : "로";
    default: return j;
  }
}
function replaceIn(root, rules, josa) {
  const active = rules.filter((r) => r.from);
  if (!active.length) return 0;
  const map = Object.fromEntries(active.map((r) => [r.from, r.to ?? ""]));
  const alt = Object.keys(map).sort((a, b) => b.length - a.length).map(escRe).join("|");
  const re = new RegExp(`(${alt})` + (josa ? "(?:(으로|로|은|는|이|가|을|를|과|와|아|야)(?![가-힣]))?" : ""), "g");
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  let count = 0;
  for (const n of nodes) {
    const v = n.nodeValue;
    const nv = v.replace(re, (all, w, j) => { count++; const to = map[w]; return to + (j ? fixJosa(to, j) : ""); });
    if (nv !== v) n.nodeValue = nv;
  }
  return count;
}

// ───────────────────────── 편집기 ─────────────────────────
let UI = null;
let staleRoot = null;

function deferCleanup(fn) {
  if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 500 });
  else setTimeout(fn, 16);
}
function closeEditor(force) {
  if (!UI) return;
  try { globalThis.CSS?.highlights?.delete("mx-multi"); } catch {}

  const closed = UI;
  UI = null;
  document.removeEventListener("selectionchange", closed.onSel);
  closed.ro?.disconnect();
  closed.docObserver?.disconnect();
  closed.pageObserver?.disconnect();
  marinara.clearTimeout(closed.pageTimer);
  marinara.clearTimeout(closed.toastTimer);
  // Detach once, without hiding/reflowing the entire editor first.
  closed.root.style.display = "none";
  if (staleRoot && staleRoot !== closed.root) staleRoot.remove();
  staleRoot = closed.root;
  // Cached nodes must not retain the closed editor through their parent chains.
  for (const thumb of thumbCache.values()) if (closed.root.contains(thumb)) thumb.remove();
  // Retain the bounded thumbnail cache for reopening. Release URL handles in small batches.
  const urls = closed.urls.splice(0);
  const releaseBatch = () => {
    for (let n = 0; n < 16 && urls.length; n++) URL.revokeObjectURL(urls.pop());
    if (urls.length) deferCleanup(releaseBatch);
  };
  if (urls.length) deferCleanup(releaseBatch);
}

function toast(msg, ms = 2400) {
  if (!UI) return;
  UI.toast.textContent = msg;
  UI.toast.hidden = !msg;
  marinara.clearTimeout(UI.toastTimer);
  if (ms) UI.toastTimer = marinara.setTimeout(() => { if (UI) UI.toast.hidden = true; }, ms);
}

// 커서 바로 앞/뒤 노드 (빈 글자 노드는 건너뜀). 커서 앞뒤로 글자가 있으면 null
const blankText = (n) => n && n.nodeType === 3 && !n.nodeValue.replace(/[\s\u200b]/g, "");
function nodeBeside(r, before) {
  let c = r.startContainer, o = r.startOffset;
  if (c.nodeType === 3) {
    const side = before ? c.nodeValue.slice(0, o) : c.nodeValue.slice(o);
    if (side.replace(/[\s\u200b]/g, "")) return null;
    let n = before ? c.previousSibling : c.nextSibling;
    while (blankText(n)) n = before ? n.previousSibling : n.nextSibling;
    return n || "edge";
  }
  let n = before ? c.childNodes[o - 1] : c.childNodes[o];
  while (blankText(n)) n = before ? n.previousSibling : n.nextSibling;
  return n || "edge";
}
// 문단 안 '줄바꿈 두 번(빈 줄)'을 문단 나눔으로 → 빈 줄 다음 줄은 들여쓰기가 적용됨
function normalizeBlankLines(root) {
  const q = [...root.querySelectorAll("p")];
  while (q.length) {
    const p = q.shift();
    const kids = [...p.childNodes];
    for (let i = 0; i < kids.length; i++) {
      if (kids[i].nodeName !== "BR") continue;
      let j = i + 1;
      while (j < kids.length && blankText(kids[j])) j++;
      if (kids[j]?.nodeName !== "BR") continue;
      const np = document.createElement("p");
      let n = kids[j].nextSibling;
      while (n) { const nx = n.nextSibling; np.append(n); n = nx; }
      let m = kids[i];
      while (m) { const nx = m.nextSibling; m.remove(); m = nx; }
      while (np.firstChild && (np.firstChild.nodeName === "BR" || blankText(np.firstChild))) np.firstChild.remove();
      if (np.childNodes.length) { p.after(np); q.unshift(np); }
      break;
    }
  }
}
// 빈 문단에는 문단 간격을 주지 않는다 → 엔터 한 번 = 한 줄
function markEmpty() {
  if (!UI) return;
  for (const p of UI.doc.querySelectorAll("p")) p.classList.toggle("mx-empty", !p.textContent.replace(/\u200b/g, "").trim());
}
function snap() {
  syncPageEdits();
  UI.hist.push(UI.doc.innerHTML);
  if (UI.hist.length > 60) UI.hist.shift();
  UI.redo = [];
  UI.dirty = true;
}
function undo() {
  if (!UI.hist.length) return toast("되돌릴 작업이 없어요. 글자 입력은 Ctrl+Z로 되돌릴 수 있어요.");
  UI.redo.push(UI.doc.innerHTML);
  UI.pageEdits = false;
  UI.doc.innerHTML = UI.hist.pop();
  UI.savedRange = null;
  markEmpty();
  UI.pagesDirty = true;
  refreshPages();
  if (UI.tab === "msgs" || UI.tab === "layout") renderTab();
}
function redo() {
  if (!UI.redo.length) return toast("다시 할 작업이 없어요.");
  UI.hist.push(UI.doc.innerHTML);
  UI.pageEdits = false;
  UI.doc.innerHTML = UI.redo.pop();
  UI.savedRange = null;
  markEmpty();
  UI.pagesDirty = true;
  refreshPages();
  if (UI.tab === "msgs" || UI.tab === "layout") renderTab();
}

// Each message body is an independent editing host; headers cannot be merged into it.
function bodyOf(node) {
  return (node?.nodeType === 3 ? node.parentElement : node)?.closest?.(".mx-body");
}
function bodyRange(range) {
  const body = bodyOf(range?.startContainer);
  return !!body && (UI?.doc.contains(body) || UI?.pageList.contains(body)) && body === bodyOf(range.endContainer);
}
// 선택 영역
function currentRange() {
  const sel = getSelection();
  if (sel.rangeCount) {
    const r = sel.getRangeAt(0);
    if (!r.collapsed && bodyRange(r)) return r;
  }
  const s = UI.savedRange;
  if (s && !s.collapsed && bodyRange(s)) return s;
  return null;
}
function textNodesIn(range) {
  const root = range.commonAncestorContainer.nodeType === 3 ? range.commonAncestorContainer.parentNode : range.commonAncestorContainer;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const out = [];
  while (tw.nextNode()) {
    const n = tw.currentNode;
    if (!range.intersectsNode(n) || n.parentElement?.closest(".mxa")) continue;
    const start = n === range.startContainer ? range.startOffset : 0;
    const end = n === range.endContainer ? range.endOffset : n.length;
    if (end > start && n.nodeValue.slice(start, end).length) out.push({ n, start, end });
  }
  return out;
}
function selectNodes(first, last) {
  const r = document.createRange();
  r.setStartBefore(first);
  r.setEndAfter(last);
  const sel = getSelection();
  sel.removeAllRanges();
  sel.addRange(r);
  UI.savedRange = r.cloneRange();
}
function unwrap(el) {
  const p = el.parentNode;
  while (el.firstChild) p.insertBefore(el.firstChild, el);
  el.remove();
  p.normalize();
}

// 여러 군데 고르기: Ctrl(맥은 Cmd)을 누른 채 드래그하면 앞서 고른 곳이 남아 있다
function multiRanges() { return (UI?.extra || []).filter((r) => !r.collapsed && bodyRange(r)); }
function paintMulti() {
  try {
    if (!globalThis.CSS?.highlights) return;
    const rs = multiRanges();
    if (rs.length) CSS.highlights.set("mx-multi", new Highlight(...rs)); else CSS.highlights.delete("mx-multi");
  } catch {}
}
function clearMulti() { if (UI) UI.extra = []; paintMulti(); }
function pickedRanges() {
  const cur = currentRange();
  const list = multiRanges().filter((r) => !cur || r.compareBoundaryPoints(Range.START_TO_START, cur) !== 0 || r.compareBoundaryPoints(Range.END_TO_END, cur) !== 0);
  return { cur, list: cur ? [...list, cur] : list };
}
function applyDeco(kind) {
  const { cur, list } = pickedRanges();
  if (!list.length) return toast("꾸밀 부분을 먼저 드래그해서 골라 주세요.");
  const sets = list.map((r) => ({ r, parts: textNodesIn(r) })).filter((x) => x.parts.length);
  if (!sets.length) return;
  snap();
  const allParts = sets.flatMap((x) => x.parts);
  // 이미 같은 꾸미기로 덮여 있으면 끄기
  const owners = allParts.map(({ n }) => n.parentElement.closest(".mxd-" + kind));
  if (owners.every(Boolean)) {
    const set = [...new Set(owners)];
    const first = set[0].firstChild, last = set[set.length - 1].lastChild;
    set.forEach(unwrap);
    clearMulti();
    if (sets.length === 1 && first && last && first.isConnected && last.isConnected) selectNodes(first, last);
    return;
  }
  const color = S.style.decoColor;
  // 문단마다 한 덩어리로 감싸서 안에 다른 꾸미기가 있어도 테두리·형광펜이 끊기지 않게
  const blockOf = (n) => n.parentElement.closest("p, .mxh, li") || n.parentElement;
  // 뒤쪽 범위부터 감싸야 앞쪽 글자 위치가 흐트러지지 않는다
  sets.sort((a, b) => b.r.compareBoundaryPoints(Range.START_TO_START, a.r));
  const madeBy = new Map();
  for (const { r, parts } of sets) {
    const groups = [];
    for (const part of parts) {
      const b = blockOf(part.n);
      const g = groups[groups.length - 1];
      if (g && g.block === b) g.last = part;
      else groups.push({ block: b, first: part, last: part });
    }
    const made = [];
    for (const g of groups.reverse()) {
      const sub = document.createRange();
      sub.setStart(g.first.n, g.first.start);
      sub.setEnd(g.last.n, g.last.end);
      const frag = sub.extractContents();
      const span = h("span", { class: "mxd mxd-" + kind, style: `--xc:${color}` });
      span.append(frag);
      sub.insertNode(span);
      made.unshift(span);
    }
    madeBy.set(r, made);
  }
  UI.doc.querySelectorAll(".mxd:empty, .mxq:empty, em:empty, strong:empty").forEach((e) => e.remove());
  // 다시 누르면 같은 곳들이 한꺼번에 꺼지도록 고른 상태를 그대로 남긴다
  const spanRange = (m) => { const x = document.createRange(); x.setStartBefore(m[0]); x.setEndAfter(m[m.length - 1]); return x; };
  const keep = sets.map((x) => x.r).filter((r) => r !== cur && madeBy.get(r)?.[0]?.isConnected).map((r) => spanRange(madeBy.get(r)));
  UI.extra = keep;
  paintMulti();
  const main = madeBy.get(cur) || madeBy.get(sets[0].r);
  if (main?.length && main[0].isConnected) selectNodes(main[0], main[main.length - 1]);
}
// 고른 부분에 이미 칠해진 꾸미기가 있으면, 색 버튼을 눌렀을 때 그 색도 같이 바꾼다
function recolorPicked(color) {
  if (!UI) return;
  const { list } = pickedRanges();
  if (!list.length) return;
  const spans = [...UI.root.querySelectorAll(".mxc-pageframe .mxd, .mxc-box .mxd")].filter((sp) => list.some((r) => r.intersectsNode(sp)));
  if (!spans.length) return;
  snap();
  for (const sp of spans) sp.style.setProperty("--xc", color);
  UI.pageEdits = true;
  toast(`고른 부분의 꾸미기 ${new Set(spans).size}군데 색을 바꿨어요.`, 2500);
}
function clearDeco() {
  const { list } = pickedRanges();
  if (!list.length) return toast("지울 부분을 먼저 드래그해서 골라 주세요.");
  const spans = [...UI.root.querySelectorAll(".mxc-pageframe .mxd, .mxc-box .mxd")].filter((s) => list.some((r) => r.intersectsNode(s)));
  if (!spans.length) return toast("고른 부분에 꾸미기가 없어요.");
  snap();
  spans.reverse().forEach(unwrap);
  clearMulti();
}
// 구분선 넣기: 마지막으로 누른 자리 바로 뒤의 빈 줄에 넣는다
//  · 문단 안 빈 줄(줄바꿈 두 번) → 그 줄을 구분선으로 바꾸고 문단을 나눔
//  · 빈 문단 → 그 문단을 구분선으로 바꿈
//  · 문단 사이 간격 → 두 문단 사이에 넣음 (간격 자리를 구분선이 차지)
function insertDivider() {
  const doc = UI.caret && UI.pageList.contains(UI.caret.startContainer) ? UI.pageList : UI.doc;
  const r0 = UI.caret && doc.contains(UI.caret.startContainer) ? UI.caret : null;
  const hr = document.createElement("hr");
  snap();
  const done = () => { markEmpty(); UI.caret = null; };
  if (!r0) { (doc.querySelector("section.mxs:last-of-type .mx-body") || doc).append(hr); return done(); }
  const node = r0.endContainer.nodeType === 3 ? r0.endContainer.parentElement : r0.endContainer;
  let block = node.closest(".mx-doc p, .mx-doc .mxh");
  if (block?.classList.contains("mxh")) { block.after(hr); return done(); }
  if (!block) {
    // 섹션·문서 바로 아래(구분선 사이 등)를 누른 경우
    const cont = r0.endContainer.nodeType === 1 ? r0.endContainer : r0.endContainer.parentNode;
    const ref = cont.childNodes[r0.endOffset] || null;
    cont.insertBefore(hr, ref);
    return done();
  }
  if (block.classList.contains("mx-empty")) { block.replaceWith(hr); return done(); }
  {
    const prev = nodeBeside(r0, true), next = nodeBeside(r0, false);
    if (prev?.nodeName === "BR" && next?.nodeName === "BR") {
      const tail = document.createRange();
      tail.setStartAfter(next); tail.setEnd(block, block.childNodes.length);
      const frag = tail.extractContents();
      const cut = document.createRange();
      cut.setStartBefore(prev); cut.setEnd(block, block.childNodes.length);
      cut.deleteContents();
      block.after(hr);
      const p2 = document.createElement("p"); p2.append(frag);
      while (p2.firstChild && (p2.firstChild.nodeName === "BR" || blankText(p2.firstChild))) p2.firstChild.remove();
      if (p2.textContent.replace(/[\s\u200b]/g, "")) hr.after(p2);
      if (!block.textContent.trim()) block.remove();
      return done();
    }
  }
  // 커서 뒤에서 처음 나오는 '줄바꿈 두 번'(빈 줄) 찾기
  const after = document.createRange();
  after.setStart(r0.endContainer, r0.endOffset);
  after.setEnd(block, block.childNodes.length);
  const brs = [...block.querySelectorAll("br")].filter((b) => after.intersectsNode(b));
  const textBetween = (a, b) => { const rr = document.createRange(); rr.setStartAfter(a); rr.setEndBefore(b); return rr.toString().replace(/[\s\u200b]/g, ""); };
  let pair = null;
  for (let i = 0; i + 1 < brs.length; i++) if (!textBetween(brs[i], brs[i + 1])) { pair = [brs[i], brs[i + 1]]; break; }
  if (pair) {
    const tail = document.createRange();
    tail.setStartAfter(pair[1]);
    tail.setEnd(block, block.childNodes.length);
    const frag = tail.extractContents();
    const cut = document.createRange();
    cut.setStartBefore(pair[0]);
    cut.setEnd(block, block.childNodes.length);
    cut.deleteContents();
    block.after(hr);
    const p2 = document.createElement("p");
    p2.append(frag);
    if (p2.textContent.replace(/[\s\u200b]/g, "") || p2.querySelector("img")) hr.after(p2);
    while (block.lastChild?.nodeName === "BR") block.lastChild.remove();
    if (!block.textContent.trim()) block.remove();
    return done();
  }
  // 문단 안에 빈 줄이 없으면 이 문단 바로 뒤(문단 사이 간격)에
  const next = block.nextElementSibling;
  if (next?.matches("p.mx-empty")) next.replaceWith(hr);
  else block.after(hr);
  return done();
}

// 모델 이름
function prettyModel(raw) {
  let m = String(raw || "").split("/").pop().replace(/-maas$/i, "").trim();
  if (!m) return "";
  m = m.replace(/(\d)-(\d)(?=$|-)/g, "$1.$2");
  return m.split(/[-_ ]+/).filter(Boolean).map((w) => {
    if (/^gpt$/i.test(w)) return "GPT";
    if (/^v?\d/.test(w)) return w.toUpperCase().replace(/^V(?=\d)/, "V");
    return w[0].toUpperCase() + w.slice(1);
  }).join(" ");
}
function modelText() {
  return (S.style.modelCustom || "").trim() || UI?.model || "";
}
// 1) 마리나라가 화면에 모델 이름을 띄워 둔 경우 그걸 읽고  2) 그 메시지 하나의 스와이프 기록에서 찾고
// 3) 그래도 없으면 예전처럼 최근 메시지부터 거슬러 올라가며 찾는다
async function quickModel(ids) {
  for (const id of ids) {
    const el = document.querySelector(`[data-message-id="${CSS.escape(id)}"]`);
    const label = el?.querySelector("span.italic.truncate[title]")?.getAttribute("title");
    if (label) return prettyModel(label.split(" · ")[0].trim());
  }
  const chatId = document.querySelector("[data-chat-composer][data-chat-id]")?.getAttribute("data-chat-id")
    || document.querySelector("textarea[data-chat-id]")?.getAttribute("data-chat-id");
  if (!chatId) return "";
  const headers = {};
  try { const sec = localStorage.getItem("marinara_admin_secret")?.trim(); if (sec) headers["X-Admin-Secret"] = sec; } catch {}
  for (const id of ids.slice(0, 3)) {
    try {
      const r = await marinara.fetch(`/api/chats/${encodeURIComponent(chatId)}/messages/${encodeURIComponent(id)}/swipes`, { headers });
      if (!r.ok) continue;
      const rows = await r.json();
      for (const sw of Array.isArray(rows) ? rows : []) {
        let ex = sw.extra;
        if (typeof ex === "string") { try { ex = JSON.parse(ex); } catch { ex = null; } }
        if (ex?.generationInfo?.model) return prettyModel(ex.generationInfo.model);
      }
    } catch {}
  }
  return "";
}
async function detectModel(ids) {
  const quick = await quickModel(ids).catch(() => "");
  if (quick) return quick;
  const chatId = document.querySelector("[data-chat-composer][data-chat-id]")?.getAttribute("data-chat-id")
    || document.querySelector("textarea[data-chat-id]")?.getAttribute("data-chat-id");
  if (!chatId || !ids.length) return "";
  const headers = {};
  try { const sec = localStorage.getItem("marinara_admin_secret")?.trim(); if (sec) headers["X-Admin-Secret"] = sec; } catch {}
  const want = new Set(ids);
  let before = "";
  for (let i = 0; i < 12 && want.size; i++) {
    const url = `/api/chats/${encodeURIComponent(chatId)}/messages?limit=60` + (before ? `&before=${encodeURIComponent(before)}` : "");
    const r = await marinara.fetch(url, { headers });
    if (!r.ok) return "";
    const rows = await r.json();
    if (!Array.isArray(rows) || !rows.length) return "";
    for (const m of rows) {
      if (!want.has(m.id)) continue;
      let ex = m.extra;
      if (typeof ex === "string") { try { ex = JSON.parse(ex); } catch { ex = null; } }
      const model = ex?.generationInfo?.model;
      if (model) return prettyModel(model);
      want.delete(m.id);
    }
    if (rows.length < 60) break;
    const oldest = rows.reduce((a, b) => (String(a.createdAt) <= String(b.createdAt) ? a : b));
    before = `${oldest.createdAt}|${encodeURIComponent(oldest.id)}`;
  }
  return "";
}
// 모델 이름은 맺음말에 넣기로 했을 때만 찾는다 (직접 쓴 이름이 있으면 안 찾음)
function refreshModel(force) {
  if (!UI || UI.model || S.style.modelCustom || !S.style.showModel) return;
  const ids = [...UI.doc.querySelectorAll("section.mxs")].filter((s) => s.dataset.role !== "user").map((s) => s.dataset.mid);
  const key = ids.join(",");
  if (!force && UI.modelTried === key) return;
  UI.modelTried = key;
  const owner = UI;
  detectModel(ids).then((m) => {
    if (UI !== owner || !m) return;
    UI.model = m;
    applyStyle();
    const inp = UI.side.querySelector(".mxc-modelin");
    if (inp) inp.placeholder = m;
  }).catch((e) => marinara.log.warn("모델 이름 확인 실패", e));
}

// 종이 질감 (구겨짐·크라프트지·종이결): 카드 위에 얹는 반투명 막
const TEX_SVG = {
  grain: () => pat(220, 220, `<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .27  0 0 0 0 .2  0 0 0 1.3 -.5"/></filter><rect width="220" height="220" filter="url(#n)"/>`),
  crumpleSoft: () => pat(720, 720, `<filter id="c" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0075" numOctaves="4" seed="5" stitchTiles="stitch"/><feDiffuseLighting surfaceScale="9" lighting-color="#ffffff" diffuseConstant="1.05"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting></filter><rect width="720" height="720" filter="url(#c)"/>`),
  fiber: () => pat(260, 260, `<filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .07" numOctaves="2" seed="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .42  0 0 0 0 .3  0 0 0 0 .18  0 0 0 2.2 -1.15"/></filter><rect width="260" height="260" filter="url(#f)"/>`),
};
let facetCache = "";
function facetCrumple() {
  if (facetCache) return facetCache;
  let seed = 20261104;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = 7, S = 720, cell = S / N;
  // 이음매 없이 반복되도록 가장자리 점은 반대편과 같게
  const base = [];
  for (let i = 0; i < N; i++) { base[i] = []; for (let j = 0; j < N; j++) base[i][j] = { x: (rnd() - 0.5) * cell * 0.7, y: (rnd() - 0.5) * cell * 0.7, z: rnd() * 38 }; }
  const pt = (i, j) => { const b = base[((i % N) + N) % N][((j % N) + N) % N]; return { x: i * cell + b.x, y: j * cell + b.y, z: b.z }; };
  const L = [-1, -1.25, 1.7], ll = Math.hypot(...L);
  const tri = (a, b, c) => {
    const u = [b.x - a.x, b.y - a.y, b.z - a.z], v = [c.x - a.x, c.y - a.y, c.z - a.z];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[2] < 0) n = n.map((x) => -x);
    const d = Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / (Math.hypot(...n) * ll));
    const g = Math.round(255 * Math.min(1, 1 - (1 - d) * 0.3));
    const col = `rgb(${g},${g},${g})`;
    return `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}L${c.x.toFixed(1)} ${c.y.toFixed(1)}Z" fill="${col}" stroke="${col}" stroke-width=".8" stroke-linejoin="round"/>`;
  };
  let out = "";
  for (let i = -1; i <= N; i++) for (let j = -1; j <= N; j++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
    if (rnd() < 0.5) out += tri(a, b, c) + tri(a, c, d); else out += tri(a, b, d) + tri(b, c, d);
  }
  facetCache = pat(S, S, `<rect width="${S}" height="${S}" fill="#fff"/>${out}`);
  return facetCache;
}
function paintTexture(card, st) {
  const k = st.width / 720;
  const layer = (cls, amt, css) => {
    let el = card.querySelector(":scope > ." + cls);
    if (!amt) { el?.remove(); return; }
    if (!el) { el = h("div", { class: "mx-tex " + cls, "aria-hidden": "true" }); card.append(el); }
    el.style.cssText = css + `;opacity:${(amt / 100).toFixed(2)}`;
  };
  layer("mx-tex-kraft", st.texKraft,
    `background-color:#b98d5c;background-image:${TEX_SVG.fiber()};background-size:${(260 * k).toFixed(1)}px;mix-blend-mode:multiply`);
  layer("mx-tex-crumple", st.texCrumple,
    `background-image:${facetCrumple()};background-size:${f1(st.width * 0.36)}px ${f1(st.width * 0.36)}px;mix-blend-mode:multiply`);
  layer("mx-tex-grain", st.texGrain,
    `background-image:${TEX_SVG.grain()};background-size:${(220 * k).toFixed(1)}px;mix-blend-mode:multiply`);
}

// 스타일 반영
function applyStyle() {
  const st = S.style, card = UI.card, c = card.style;
  if (st.showModel && !UI.model && !st.modelCustom) refreshModel();
  const vars = {
    "--mx-w": st.width + "px", "--mx-fs": st.fontSize + "px", "--mx-lh": st.lineHeight,
    "--mx-ls": st.letter + "em", "--mx-pg": st.paraGap + "em", "--mx-pad": st.padding + "px",
    "--mx-text": st.text, "--mx-dlg": st.dialogue, "--mx-ital": st.italic, "--mx-name": st.nameColor,
    "--mx-font": familyFor(st.font), "--mx-nfont": familyFor(st.nameFont), "--mx-align": st.align,
    "--mx-radius": st.radius + "px", "--mx-dim": st.dim / 100,
    "--mx-panel": hexToRgba(st.panelColor, st.panelAlpha / 100), "--mx-prad": st.panelRadius + "px",
    "--mx-ppad": st.panelPad + "px",
  };
  const tpl = getTpl(st);
  if (tpl) {

    if (tpl.rule) {
      const L = lineBoxPx(st);
      vars["--mx-lh"] = L + "px";
      vars["--mx-pg"] = Math.round(st.paraGap) * L + "px";
    }
  }
  for (const [k, v] of Object.entries(vars)) c.setProperty(k, String(v));
  if (!tpl) c.backgroundColor = st.bgColor;
  if (tpl) {
    // 템플릿이 카드 배경을 칠함
  } else if (st.bgMode === "image" && UI.bgUrl) {
    const fit = {
      cover: ["cover", "no-repeat", "center"], contain: ["contain", "no-repeat", "center"],
      tile: ["auto", "repeat", "top left"], top: ["100% auto", "no-repeat", "top center"],
    }[st.bgFit] || ["cover", "no-repeat", "center"];
    c.backgroundImage = `url("${UI.bgUrl}")`;
    [c.backgroundSize, c.backgroundRepeat, c.backgroundPosition] = fit;
  } else c.backgroundImage = "none";
  const cl = card.classList;
  cl.toggle("panel", !!st.panel && !tpl);
  cl.toggle("indent", !!st.indent);
  cl.toggle("dlgbold", !!st.dialogueBold);
  cl.toggle("ital-plain", st.italicMode === "plain");
  cl.toggle("noname", !st.showName);
  cl.toggle("noavatar", !st.showAvatar);
  for (const k of ["line", "tag", "plain"]) cl.toggle("name-" + k, st.nameStyle === k);
  paintTemplate(card, UI.inner, UI.title, st, tpl, !!st.title);
  paintDivider(card, st, tpl?.rule ? lineBoxPx(st) : 0);
  paintTexture(card, st);
  paintStickers(card, st);
  UI.title.textContent = st.title;
  UI.title.hidden = !st.title;
  const parts = [];
  if (st.showChar) {
    const names = [...new Set([...UI.doc.querySelectorAll("section.mxs")].filter((s) => s.dataset.role !== "user").map((s) => (s.querySelector(".mxn")?.textContent || "").trim()).filter(Boolean))];
    if (names.length) parts.push([names.join(", "), "mx-char"]);
  }
  if (st.footer) parts.push([st.footer, ""]);
  if (st.showModel && modelText()) parts.push([modelText(), "mx-model"]);
  if (st.showMarinara) parts.push(["MARINARA", "mx-brand"]);
  UI.foot.replaceChildren(...parts.flatMap(([t, cls], i) => (i ? [h("span", { class: "mx-sep" }, " · ")] : []).concat(h("span", { class: cls }, t))));
  UI.foot.hidden = !parts.length;
  UI.foot.style.textAlign = st.footAlign;
  UI.root.querySelectorAll(".mxc-tools .mxd").forEach((s) => s.style.setProperty("--xc", st.decoColor));
  fitPreview();
  liveStylePages();
  const single = !RATIOS[st.ratio];
  UI.root.classList.toggle("mxc-single", single);
  if (single && UI.pages?.length) { for (const pg of UI.pages) pg.check.checked = true; syncPageChecks(); }
  schedulePages();
}
function liveStylePages() {
  if (!UI?.pages?.length) return;
  const src = UI.card.style;
  const keys = [...src].filter((n) => n.startsWith("--") || n.startsWith("background"));
  for (const { page } of UI.pages) {
    for (const n of keys) page.style.setProperty(n, src.getPropertyValue(n));
    for (const c of ["panel", "indent", "dlgbold", "ital-plain", "noname", "noavatar", "name-line", "name-tag", "name-plain"]) page.classList.toggle(c, UI.card.classList.contains(c));
    paintTexture(page, S.style);
    page.querySelectorAll(":scope > .mx-stk").forEach((e) => e.remove());
    const texEl = page.querySelector(":scope > .mx-tex");
    UI.card.querySelectorAll(":scope > .mx-stk").forEach((e) => page.insertBefore(e.cloneNode(true), texEl));
  }
}
function fitPreview() {
  if (!UI) return;
  const w = S.style.width;
  const avail = Math.max(120, UI.scroll.clientWidth - 24);
  const sc = UI.fit ? Math.min(1, avail / w) : 1;
  UI.sc = sc;
  UI.card.style.transform = sc === 1 ? "" : `scale(${sc})`;
  UI.box.style.width = w * sc + "px";
  UI.box.style.height = UI.card.offsetHeight * sc + "px";
  fitPages();
  scaleThumbs();
}
async function useBg(key) {
  const owner = UI;
  if (!owner) return;
  owner.bgUrl = "";
  if (key) {
    try {
      const rec = await idbGet("bg", key);
      if (rec?.blob) { const url = await blobToDataUrl(rec.blob); if (UI !== owner) return; owner.bgUrl = url; }
    } catch (e) { marinara.log.warn(e); }
  }
  if (UI === owner) applyStyle();
}
async function loadFonts() {
  const owner = UI;
  if (!owner) return;
  const token = owner.fontToken = (owner.fontToken || 0) + 1;
  const ids = [...new Set([S.style.font, S.style.nameFont, ...(S.style.stickers || []).filter((x) => x.type === "text").map((x) => x.font)])].filter(id => id && id !== "system" && id !== "local");
  if (!ids.length) return;
  toast("글꼴을 가져오는 중이에요…", 0);
  const results = await Promise.allSettled(ids.map(ensureFont));
  if (UI !== owner || owner.fontToken !== token) return;
  const failed = results.some(r => r.status === "rejected");
  toast(failed ? "일부 글꼴을 불러오지 못했어요. 기본 글꼴로 표시해요." : "글꼴을 불러왔어요.", failed ? 4500 : 1800);
  schedulePages();
}

// ───────────────────────── 설정 패널 ─────────────────────────
function setStyle(key, v) { S.style[key] = v; applyStyle(); persist(); }
function ctlSlider(key, min, max, step) {
  const rng = h("input", { type: "range", min, max, step, value: S.style[key] });
  const num = h("input", { type: "number", min, max, step, value: S.style[key], class: "mxc-num" });
  const set = (raw) => {
    const v = Number(raw);
    if (Number.isNaN(v)) return;
    const c = clamp(v, min, max);
    rng.value = c; num.value = c;
    setStyle(key, c);
  };
  rng.addEventListener("input", () => set(rng.value));
  num.addEventListener("change", () => set(num.value));
  return h("div", { class: "mxc-slider" }, rng, num);
}
function ctlColor(key) {
  const i = h("input", { type: "color", value: S.style[key] });
  i.addEventListener("input", () => setStyle(key, i.value));
  return i;
}
function ctlSelect(key, opts, after) {
  const s = h("select", { class: "mxc-sel" }, opts.map(([v, l]) => h("option", { value: v, selected: S.style[key] === v }, l)));
  s.addEventListener("change", () => { setStyle(key, s.value); after?.(s.value); });
  return s;
}
function ctlToggle(key) {
  const c = h("input", { type: "checkbox", checked: !!S.style[key] });
  c.addEventListener("change", () => setStyle(key, c.checked));
  return c;
}
function ctlText(key, ph) {
  const i = h("input", { type: "text", value: S.style[key] || "", placeholder: ph || "", class: "mxc-txt" });
  i.addEventListener("input", () => setStyle(key, i.value));
  return i;
}
const row = (label, ctl) => h("div", { class: "mxc-row" }, h("span", { class: "mxc-lab" }, label), ctl);
// 이름 옆 ∨ ∧ 로 접고 펴는 묶음. 펼칠 때 처음 한 번만 내용을 만들어서 가볍다. 접힘 상태는 탭을 다시 그려도 유지.
const foldState = new Map();
const CHEV = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
function foldBox(key, label, defOpen, build) {
  const isOpen = () => (foldState.has(key) ? foldState.get(key) : defOpen);
  const body = h("div", { class: "mxc-foldbody" });
  let built = false;
  const head = h("button", { type: "button", class: "mxc-fold", "aria-expanded": String(isOpen()) }, label, h("span", { class: "mxc-chev", "aria-hidden": "true", html: CHEV }));
  const sync = () => {
    const o = isOpen();
    head.setAttribute("aria-expanded", String(o));
    body.hidden = !o;
    if (o && !built) { built = true; body.append(...[].concat(build()).filter(Boolean)); }
  };
  head.addEventListener("click", () => { foldState.set(key, !isOpen()); sync(); scaleThumbs(); });
  sync();
  return h("div", { class: "mxc-foldbox" }, head, body);
}
function foldGroup(key, title, defOpen, build) {
  const box = foldBox(key, title, defOpen, build);
  box.classList.add("mxc-group", "mxc-foldgroup");
  return box;
}
const group = (title, ...rows) => h("div", { class: "mxc-group" }, title ? h("div", { class: "mxc-gtitle" }, title) : null, ...rows);
const btn = (label, onclick, cls = "") => h("button", { type: "button", class: "mxc-btn " + cls, onclick }, label);

async function fontOptions() {
  const list = FONTS.map((f) => [f.id, f.label]);
  try {
    const ups = await idbAll("font");
    for (const u of ups) list.splice(list.length - 1, 0, [u.key, "내 글꼴: " + u.name]);
  } catch {}
  return list;
}

function nameFields() {
  const owner = UI;
  const secs = [...owner.doc.querySelectorAll("section.mxs")];
  return secs.map((section, index) => {
    const name = section.querySelector(".mxn");
    const label = secs.length > 1 ? `표시 이름 ${index + 1}` : "표시 이름";
    return row(label, h("input", {
      type: "text", class: "mxc-txt", "aria-label": label, value: name?.textContent || "",
      onchange: (e) => {
        if (UI !== owner || !name || name.textContent === e.target.value) return;
        snap(); name.textContent = e.target.value; applyStyle();
      },
    }));
  });
}

const TABS = [["text", "글자"], ["layout", "판"], ["divider", "구분선"], ["bg", "배경"], ["stickers", "스티커"], ["replace", "이름 바꾸기"], ["msgs", "메시지"], ["presets", "내 스타일"]];

async function renderTab() {
  const owner = UI;
  if (!owner) return;
  const pane = UI.side;
  const tab = UI.tab;
  UI.tabbar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
  const body = h("div", { class: "mxc-tabbody" });
  const st = S.style;

  if (tab === "text") {
    const opts = await fontOptions();
    if (UI !== owner || UI.tab !== tab) return;
    const localRow = row("글꼴 이름", ctlText("localFont", "예: 나눔손글씨 펜"));
    localRow.hidden = st.font !== "local" && st.nameFont !== "local";
    const onFont = () => { localRow.hidden = S.style.font !== "local" && S.style.nameFont !== "local"; loadFonts(); };
    const upInput = h("input", { type: "file", accept: ".ttf,.otf,.woff,.woff2", hidden: true });
    upInput.addEventListener("change", async () => {
      const f = upInput.files?.[0];
      if (!f) return;
      const key = "up-" + Date.now().toString(36);
      try {
        await idbPut("font", key, { name: f.name.replace(/\.[^.]+$/, ""), file: f.name, blob: f });
        setStyle("font", key);
        loadFonts();
        renderTab();
      } catch (e) { toast("글꼴 파일을 저장하지 못했어요: " + e.message, 4000); }
    });
    let ups = [];
    try { ups = await idbAll("font"); } catch {}
    if (UI !== owner || UI.tab !== tab) return;
    body.append(
      group("글꼴",
        row("본문", ctlSelect("font", opts, onFont)),
        row("이름·제목", ctlSelect("nameFont", opts, onFont)),
        localRow,
        h("div", { class: "mxc-inline" },
          btn("글꼴 파일 추가", () => upInput.click()), upInput,
          ...ups.map((u) => h("span", { class: "mxc-chip" }, u.name,
            h("button", { type: "button", class: "mxc-x", title: "이 글꼴 지우기", onclick: async () => {
              await idbDel("font", u.key).catch(() => {});
              fontCache.delete(u.key);
              if (S.style.font === u.key) setStyle("font", "pretendard");
              if (S.style.nameFont === u.key) setStyle("nameFont", "pretendard");
              loadFonts(); renderTab();
            } }, "×"))))),
      group("크기와 간격",
        row("글자 크기", ctlSlider("fontSize", 8, 30, 0.5)),
        row("줄 간격", ctlSlider("lineHeight", 1.2, 2.6, 0.05)),
        row("자간", ctlSlider("letter", -0.08, 0.2, 0.01)),
        row("문단 간격", ctlSlider("paraGap", 0, 2, 0.05)),
        row("정렬", ctlSelect("align", [["left", "왼쪽"], ["justify", "양쪽"], ["center", "가운데"]])),
        row("첫 줄 들여쓰기", ctlToggle("indent"))),
      group("색",
        row("본문", ctlColor("text")),
        row("대사 \u201C \u201D", ctlColor("dialogue")),
        row("기울임 글", ctlColor("italic")),
        row("이름·제목", ctlColor("nameColor")),
        row("대사 굵게", ctlToggle("dialogueBold")),
        row("기울임 글 모양", ctlSelect("italicMode", [["italic", "기울여 쓰기"], ["plain", "바로 쓰기 (색만)"]]))),
    );
  }

  if (tab === "layout") {
    body.append(
      group("판",
        st.bgMode === "tpl" ? h("p", { class: "mxc-note" }, "템플릿에서는 모서리 둥글기가 종이 바깥 윤곽에도 적용돼요.") : null,
        row("너비", ctlSlider("width", 360, 1200, 10)),
        row("모서리 둥글기", ctlSlider("radius", 0, 40, 1))),
      group("이름",
        ...nameFields(),
        row("이름 보이기", ctlToggle("showName")),
        row("이름 모양", ctlSelect("nameStyle", [["line", "밑줄"], ["tag", "이름표"], ["plain", "글자만"]])),
        row("프로필 사진", ctlToggle("showAvatar"))),
      group("제목",
        row("제목", (() => {
          const ta = h("textarea", { class: "mxc-txt mxc-titlearea", rows: 2, placeholder: "비워 두면 제목 칸도 숨겨져요 (엔터로 줄바꿈, 최대 2줄)" });
          ta.value = S.style.title || "";
          ta.addEventListener("input", () => setStyle("title", ta.value));
          return ta;
        })())),
      group("맺음말",
        row("캐릭터 이름 넣기", ctlToggle("showChar")),
        row("직접 쓰기", ctlText("footer", "예: 작성자, 날짜")),
        row("모델 이름 넣기", ctlToggle("showModel")),
        row("모델 이름", (() => {
          const i = h("input", { type: "text", class: "mxc-txt mxc-modelin", value: st.modelCustom || "", placeholder: UI.model || "찾는 중이거나 찾지 못했어요" });
          i.addEventListener("input", () => setStyle("modelCustom", i.value));
          return i;
        })()),
        h("p", { class: "mxc-note" }, "비워 두면 메시지에 기록된 모델 이름을 자동으로 써요."),
        row("MARINARA 넣기", ctlToggle("showMarinara")),
        row("맺음말 정렬", ctlSelect("footAlign", [["right", "오른쪽"], ["center", "가운데"], ["left", "왼쪽"]]))),
      group("저장",
        row("이미지 비율", ctlSelect("ratio", [["free", "길이대로 한 장"], ["1:1", "1:1 여러 장"], ["4:5", "4:5 여러 장"], ["3:4", "3:4 여러 장"], ["9:16", "9:16 여러 장"]]))),
    );
  }

  if (tab === "bg") {
    const upInput = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
    upInput.addEventListener("change", async () => {
      const files = [...(upInput.files || [])];
      if (!files.length) return;
      let lastKey = "", done = 0;
      for (const f of files) {
      toast(`배경 넣는 중… (${done + 1}/${files.length})`, 0);
      try {
        let blob = f;
        const bmp = await createImageBitmap(f);
        const maxSide = 2600;
        if (f.size > 3.5e6 || Math.max(bmp.width, bmp.height) > maxSide) {
          const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
          const cv = h("canvas", { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
          cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
          blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.92));
        }
        const key = "bg-" + Date.now().toString(36) + "-" + done;
        await idbPut("bg", key, { name: f.name, blob });
        lastKey = key; done++;
      } catch (e) { toast(`'${f.name}'을 넣지 못했어요: ` + e.message, 4000); }
      }
      upInput.value = "";
      if (lastKey) {
        S.style.bgKey = lastKey; S.style.bgMode = "image"; persist();
        await useBg(lastKey);
        toast(`배경 ${done}장을 넣었어요.`);
      }
      renderTab();
    });
    let bgs = [];
    try { bgs = await idbAll("bg"); } catch {}
    if (UI !== owner || UI.tab !== tab) return;
    const grid = h("div", { class: "mxc-bggrid" },
      bgs.map((b) => {
        const url = URL.createObjectURL(b.blob);
        UI.urls.push(url);
        return h("div", { class: "mxc-bgitem" + (st.bgKey === b.key && st.bgMode === "image" ? " on" : "") },
          h("button", { type: "button", class: "mxc-bgpick", title: b.name, onclick: async () => {
            S.style.bgKey = b.key; S.style.bgMode = "image"; persist(); await useBg(b.key); renderTab();
          } }, h("img", { src: url, alt: b.name })),
          h("button", { type: "button", class: "mxc-x", title: "이 배경 지우기", onclick: async () => {
            await idbDel("bg", b.key).catch(() => {});
            if (S.style.bgKey === b.key) { S.style.bgKey = ""; S.style.bgMode = "color"; persist(); await useBg(""); }
            renderTab();
          } }, "×"));
      }),
      h("button", { type: "button", class: "mxc-bgadd", onclick: () => upInput.click() }, "+ 이미지 추가 (여러 장)"), upInput);
    const mode = st.bgMode;
    const tplCard = (t0) => {
      const t = themed(t0, st.tplTheme);
      const box = h("button", { type: "button", class: "mxc-tpl" + (mode === "tpl" && st.tpl === t.id ? " on" : ""), title: t.name,
        onclick: () => {
          Object.assign(S.style, { bgMode: "tpl", tpl: t.id }, t.colors || {});
          persist(); applyStyle(); renderTab();
        } },
        h("span", { class: "mxc-tplbox" }, cachedThumb(t, st)),
        h("span", { class: "mxc-tplname" }, t.name));
      return box;
    };
    const curGroup = TPL_GROUPS.find(([, ids]) => ids.includes(S.style.tpl))?.[0];
    const tplGrid = h("div", { class: "mxc-tplgroups" }, TPL_GROUPS.map(([gname, ids]) => foldBox("tpl:" + gname, gname, gname === curGroup, () => [
      gname === "그림 장식" ? h("label", { class: "mxc-decooff" }, (() => {
        const c = h("input", { type: "checkbox", checked: !!S.style.hideTplDecos });
        c.addEventListener("change", () => { setStyle("hideTplDecos", c.checked); renderTab(); });
        return c;
      })(), "그림 장식 숨기기") : null,
      h("div", { class: "mxc-tplgrid" }, ids.filter((id) => TPL[id]).map((id) => tplCard(TPL[id]))),
    ])));
    body.append(
      group("배경",
        row("배경 종류", ctlSelect("bgMode", [["tpl", "템플릿"], ["color", "단색"], ["image", "내 이미지"]], (v) => {
          if (v === "image") useBg(S.style.bgKey);
          renderTab();
        }))),
      mode === "tpl" ? group("템플릿",
        h("div", { class: "mxc-themes" }, THEMES.map(([id, label]) => h("button", {
          type: "button", class: "mxc-theme", "aria-pressed": String((st.tplTheme || "") === id), title: label,
          onclick: () => {
            S.style.tplTheme = id;
            const t = getTpl(S.style);
            if (t?.colors) Object.assign(S.style, t.colors);
            persist(); applyStyle(); renderTab();
          },
        }, h("span", { class: "mxc-themedot", style: `background:${id ? themeColor("#f2b8c6", id) : "conic-gradient(#f6c3cf 0 25%, #bcdaf0 0 50%, #cfe9dc 0 75%, #fdeeb8 0)"}` }), label))),
        tplGrid) : null,
      mode === "tpl" && TPL[st.tpl]?.pick ? pickGroup(TPL[st.tpl]) : null,
      mode === "color" ? group("단색", row("배경색", ctlColor("bgColor"))) : null,
      mode === "image" ? group("내 이미지",
        h("p", { class: "mxc-note" }, "여러 장을 한 번에 골라 넣을 수 있어요."),
        grid,
        row("배경색", ctlColor("bgColor")),
        row("채우기", ctlSelect("bgFit", [["cover", "꽉 채우기"], ["contain", "전체 보이기"], ["top", "위쪽 맞춤"], ["tile", "바둑판 반복"]])),
        row("어둡게", ctlSlider("dim", 0, 80, 1))) : null,
      group("종이 질감",
        h("p", { class: "mxc-note" }, "어떤 배경 위에도 얹을 수 있어요. 0이면 꺼져요."),
        row("구겨짐", ctlSlider("texCrumple", 0, 100, 1)),
        row("크라프트지", ctlSlider("texKraft", 0, 100, 1)),
        row("종이 결", ctlSlider("texGrain", 0, 100, 1))),
      mode === "tpl" ? null : group("글 받침판",
        row("받침판 쓰기", ctlToggle("panel")),
        row("판 색", ctlColor("panelColor")),
        row("불투명도", ctlSlider("panelAlpha", 0, 100, 1)),
        row("둥글기", ctlSlider("panelRadius", 0, 40, 1)),
        row("바깥 여백", ctlSlider("padding", 12, 120, 2)),
        row("안쪽 여백", ctlSlider("panelPad", 12, 80, 2))),
    );
  }

  if (tab === "divider") body.append(await dividerGroup());

  if (tab === "stickers") await stickerTab(body);

  if (tab === "replace") {
    const list = h("div", { class: "mxc-rules" });
    const drawRules = () => {
      list.replaceChildren(...S.rules.map((r, i) => h("div", { class: "mxc-rule" },
        Object.assign(h("input", { type: "text", class: "mxc-txt", placeholder: "찾을 말", value: r.from }), {
          oninput: (e) => { r.from = e.target.value; persist(); } }),
        h("span", { class: "mxc-arrow", "aria-hidden": "true" }, "→"),
        Object.assign(h("input", { type: "text", class: "mxc-txt", placeholder: "바꿀 말", value: r.to }), {
          oninput: (e) => { r.to = e.target.value; persist(); } }),
        h("button", { type: "button", class: "mxc-x", title: "이 줄 지우기", onclick: () => {
          S.rules.splice(i, 1);
          if (!S.rules.length) S.rules.push({ from: "", to: "" });
          persist(); drawRules();
        } }, "×"))));
    };
    drawRules();
    const josa = h("input", { type: "checkbox", checked: S.josa });
    josa.addEventListener("change", () => { S.josa = josa.checked; persist(); });
    const auto = h("input", { type: "checkbox", checked: S.autoRules });
    auto.addEventListener("change", () => { S.autoRules = auto.checked; persist(); });
    body.append(group(null,
      h("p", { class: "mxc-note" }, "캐릭터 이름처럼 바꾸고 싶은 말을 적고 적용을 누르면 본문과 이름이 한 번에 바뀌어요. 바꾼 뒤에도 본문을 직접 고칠 수 있어요."),
      list,
      h("div", { class: "mxc-inline" }, btn("+ 줄 추가", () => { S.rules.push({ from: "", to: "" }); persist(); drawRules(); })),
      row("조사 자동 맞춤 (은/는, 이/가…)", josa),
      row("발췌 열 때마다 자동 적용", auto),
      h("div", { class: "mxc-inline" }, btn("본문에 적용", () => {
        snap();
        const n = replaceIn(UI.doc, S.rules, S.josa);
        if (!n) UI.hist.pop();
        toast(n ? `${n}곳을 바꿨어요.` : "바꿀 말을 본문에서 찾지 못했어요.");
      }, "primary"))));
  }

  if (tab === "msgs") {
    const secs = [...UI.doc.querySelectorAll("section.mxs")];
    body.append(group("발췌에 들어간 메시지",
      h("p", { class: "mxc-note" }, "이 메시지 앞뒤로 내용을 더 불러올 수 있어요."),
      h("div", { class: "mxc-msglist" }, secs.map((s) => h("div", { class: "mxc-msg" },
        h("input", { class: "mxc-txt mxc-msgname", type: "text", "aria-label": "표시 이름", value: s.querySelector(".mxn")?.textContent || "",
          onchange: (e) => { if (UI !== owner) return; snap(); const name = s.querySelector(".mxn"); if (name) name.textContent = e.target.value; applyStyle(); } }),
        h("span", { class: "mxc-msgtext" }, [...s.querySelectorAll("p")].map((p) => p.textContent).join(" ").slice(0, 60)),
        h("button", { type: "button", class: "mxc-x", title: "이 메시지 빼기", onclick: () => {
          if (UI.doc.querySelectorAll("section.mxs").length <= 1) return toast("메시지가 하나는 있어야 해요.");
          snap(); s.remove(); renderTab();
        } }, "×")))),
      h("div", { class: "mxc-inline" },
        btn("+ 앞 메시지", () => addAdjacent(-1)),
        btn("+ 뒤 메시지", () => addAdjacent(1))),
      h("p", { class: "mxc-note" }, "앞뒤 메시지는 채팅 화면에 불러와져 있어야 추가돼요."),
      h("div", { class: "mxc-inline" }, btn("원문으로 되돌리기", () => {
        if (!confirm("꾸미기와 수정한 내용을 모두 지우고 원문으로 되돌릴까요?")) return;
        snap();
        for (const s of [...UI.doc.querySelectorAll("section.mxs")]) {
          const html = UI.originals.get(s.dataset.mid);
          if (html != null) s.innerHTML = html;
        }
        renderTab();
      }))));
  }

  if (tab === "presets") {
    const name = h("input", { type: "text", class: "mxc-txt", placeholder: "스타일 이름" });
    const names = Object.keys(S.presets);
    body.append(group("지금 모양을 저장",
      h("div", { class: "mxc-rule" }, name, btn("저장", () => {
        const n = name.value.trim();
        if (!n) return toast("스타일 이름을 적어 주세요.");
        S.presets[n] = { ...S.style };
        persist(); toast(`'${n}' 저장했어요.`); renderTab();
      }, "primary"))),
    group("저장한 스타일",
      names.length ? h("div", { class: "mxc-msglist" }, names.map((n) => h("div", { class: "mxc-msg" },
        h("span", { class: "mxc-msgname" }, n),
        h("span", { class: "mxc-msgtext" }),
        btn("적용", () => applyPreset({ ...DEFAULT_STYLE, ...S.presets[n] })),
        h("button", { type: "button", class: "mxc-x", title: "이 스타일 지우기", onclick: () => {
          if (!confirm(`'${n}' 스타일을 지울까요?`)) return;
          delete S.presets[n]; persist(); renderTab();
        } }, "×"))))
        : h("p", { class: "mxc-note" }, "아직 저장한 스타일이 없어요. 글꼴·색·배경을 맞춘 뒤 위에서 저장해 두면 다음 발췌에 바로 쓸 수 있어요."),
      h("div", { class: "mxc-inline" }, btn("처음 설정으로", () => {
        if (confirm("모양 설정을 처음 상태로 되돌릴까요?")) applyPreset({ ...DEFAULT_STYLE });
      }))));
  }

  // null 같은 빈 자리가 글자로 찍히지 않게
  for (const n of [...body.childNodes]) if (n.nodeType === 3 && /^(null|undefined|false)$/.test(n.nodeValue)) n.remove();
  if (UI !== owner || UI.tab !== tab) return;
  pane.replaceChildren(body);
  scaleThumbs();
}
function pickGroup(tpl) {
  const st = S.style, type = tpl.pick.type;
  const cur = (st.tplPick || {})[tpl.id] || tpl.pick.def;
  const items = Object.entries(ASSETS).filter(([, a]) => a.k === type);
  const extra = type === "side"
    ? row("붙일 쪽", ctlSelect("tplPickSide", [["left", "왼쪽"], ["right", "오른쪽"], ["both", "양쪽"]]))
    : type === "corner" ? row("모서리", ctlSelect("tplPickCorners", [["2", "오른쪽 위 · 왼쪽 아래"], ["4", "네 모서리"]])) : null;
  return group("장식 고르기",
    h("div", { class: "mxc-bggrid mxc-stkgrid mxc-pickgrid" + (type === "top" ? " wide" : "") }, items.map(([n, a]) => h("div", { class: "mxc-bgitem" + (n === cur ? " on" : "") },
      h("button", { type: "button", class: "mxc-bgpick", title: a.l, onclick: () => {
        S.style.tplPick = { ...(S.style.tplPick || {}), [tpl.id]: n };
        persist(); applyStyle(); renderTab();
      } }, h("img", { src: a.d, alt: a.l, loading: "lazy", style: "object-fit:contain" }))))),
    extra);
}

async function dividerGroup() {
  const st = S.style;
  let mine = [];
  try { mine = await idbAll("div"); } catch {}
  for (const d of mine) if (!divImgCache.has(d.key)) await loadDivImg(d.key).catch(() => {});
  const pick = (id) => h("button", {
    type: "button", class: "mxc-divitem", "aria-pressed": String(st.divider === id),
    onclick: () => { setStyle("divider", id); renderTab(); },
  }, dividerPreview(st, id), h("span", { class: "mxc-divname" }, id.startsWith("bimg:") ? ASSETS[id.slice(5)]?.l : id.startsWith("img:") ? divImgCache.get(id.slice(4))?.name || "내 구분선" : DIVMAP[id]?.name || id));
  const up = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
  up.addEventListener("change", async () => {
    let last = "";
    for (const f of [...(up.files || [])]) {
      try {
        const key = await saveImageFile("div", f, 2400);
        const rec = await idbGet("div", key);
        await idbPut("div", key, { ...rec, mode: "center", cpct: 30 });
        last = key;
      } catch (e) { toast(`'${f.name}'을 넣지 못했어요: ` + e.message, 4000); }
    }
    up.value = "";
    if (last) { await loadDivImg(last); setStyle("divider", "img:" + last); }
    renderTab();
  });
  const cur = st.divider?.startsWith("img:") ? st.divider.slice(4) : "";
  const curRec = cur ? mine.find((m) => m.key === cur) : null;
  const updateRec = async (patch) => {
    const rec = await idbGet("div", cur);
    await idbPut("div", cur, { ...rec, ...patch });
    await loadDivImg(cur);
    applyStyle();
  };
  let editor = null;
  if (curRec) {
    const modeSel = h("select", { class: "mxc-sel" }, [["stretch", "선 늘리기 (ㅡ)"], ["center", "가운데 고정, 좌우만 늘리기 (ㅡ*ㅡ)"], ["repeat", "무늬 반복 (○○○)"], ["fixed", "크기 고정 (∴)"]]
      .map(([v, l]) => h("option", { value: v, selected: (curRec.mode || "stretch") === v }, l)));
    modeSel.addEventListener("change", async () => { await updateRec({ mode: modeSel.value }); renderTab(); });
    const cp = curRec.cpct ?? 30;
    const rng = h("input", { type: "range", min: 2, max: 90, step: 1, value: cp });
    const num = h("input", { type: "number", min: 2, max: 90, step: 1, value: cp, class: "mxc-num" });
    const setC = async (v) => { v = clamp(Number(v) || 30, 2, 90); rng.value = num.value = v; await updateRec({ cpct: v }); };
    rng.addEventListener("change", () => setC(rng.value));
    num.addEventListener("change", () => setC(num.value));
    editor = h("div", { class: "mxc-subgroup" },
      row("늘어나는 방식", modeSel),
      (curRec.mode || "stretch") === "center" ? row("가운데 장식 폭 %", h("div", { class: "mxc-slider" }, rng, num)) : null,
      h("div", { class: "mxc-inline" }, btn("이 구분선 지우기", async () => {
        if (!confirm("이 구분선 이미지를 지울까요?")) return;
        await idbDel("div", cur).catch(() => {});
        divImgCache.delete(cur);
        setStyle("divider", "line"); renderTab();
      })));
  }
  const colorRow = row("구분선 색", ctlColor("divColor"));
  colorRow.hidden = st.divAuto !== false;
  const autoT = h("input", { type: "checkbox", checked: st.divAuto !== false });
  autoT.title = "대사 색";
  autoT.addEventListener("change", () => { setStyle("divAuto", autoT.checked); renderTab(); });
  return group("구분선",
    h("p", { class: "mxc-note" }, "글자 칸 위 ‘구분선 넣기’로 넣은 선이 모두 이 모양이 돼요."),
    h("div", { class: "mxc-divgrid" }, DIV_PRESETS.map((d) => pick(d.id))),
    h("div", { class: "mxc-gtitle" }, "그림 구분선"),
    h("div", { class: "mxc-divgrid mxc-divgrid-img" }, Object.entries(ASSETS).filter(([, a]) => a.k === "dc" || a.k === "dr").map(([n]) => pick("bimg:" + n))),
    h("div", { class: "mxc-gtitle" }, "내 구분선 이미지"),
    mine.length ? h("div", { class: "mxc-divgrid" }, mine.map((m) => pick("img:" + m.key))) : h("p", { class: "mxc-note" }, "배경이 투명한 가로로 긴 PNG를 올려 주세요. 여러 장을 한 번에 올릴 수 있어요."),
    h("div", { class: "mxc-inline" }, btn("+ 구분선 이미지 추가", () => up.click()), up),
    editor,
    row("대사 색 따라가기", autoT),
    colorRow,
    row("크기", ctlSlider("divSize", 0.5, 4, 0.1)),
    h("p", { class: "mxc-note" }, "색은 선으로 된 구분선에만 적용돼요. 그림 구분선은 원래 색 그대로예요."),
    row("길이 %", ctlSlider("divLen", 10, 100, 1)));
}

async function stickerTab(body) {
  const st = S.style;
  let lib = [];
  try { lib = await idbAll("sticker"); } catch {}
  for (const r of lib) if (!stickerCache.has(r.key)) await loadSticker(r.key).catch(() => {});
  const placed = st.stickers || [];
  const add = (o) => { S.style.stickers = [...placed, o]; persist(); applyStyle(); renderTab(); };
  const up = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
  up.addEventListener("change", async () => {
    for (const f of [...(up.files || [])]) { try { await saveImageFile("sticker", f, 1600); } catch (e) { toast(`'${f.name}'을 넣지 못했어요: ` + e.message, 4000); } }
    up.value = ""; renderTab();
  });
  const tile = (src, title, onclick, onx) => h("div", { class: "mxc-bgitem" },
    h("button", { type: "button", class: "mxc-bgpick", title, onclick }, h("img", { src, alt: title, style: "object-fit:contain" })),
    onx ? h("button", { type: "button", class: "mxc-x", title: "지우기", onclick: onx }, "×") : null);
  const grid = h("div", { class: "mxc-bggrid mxc-stkgrid mxc-stklib" },
    ["heart_big"].filter((n) => ASSETS[n]).map((n) => tile(ASSETS[n].d, ASSETS[n].l + " 붙이기",
      () => add({ key: "b:" + n, at: "mc", size: 110, x: 0, y: 0, rot: 0, flip: false }))),
    lib.map((r) => tile(stickerCache.get(r.key)?.url || "", r.name + " 붙이기",
      () => add({ key: r.key, at: "mc", size: 140, x: 0, y: 0, rot: 0, flip: false }),
      async () => {
        if (!confirm("이 그림을 지울까요? 카드에 붙인 것도 같이 빠져요.")) return;
        await idbDel("sticker", r.key).catch(() => {});
        stickerCache.delete(r.key);
        S.style.stickers = placed.filter((p) => p.key !== r.key); persist(); applyStyle(); renderTab();
      })),
    h("button", { type: "button", class: "mxc-bgadd", title: "내 그림 추가", "aria-label": "내 그림 추가", onclick: () => up.click() }, "+"), up);

  const objSlider = (obj, key, min, max, step) => {
    const rng = h("input", { type: "range", min, max, step, value: obj[key] ?? min });
    const num = h("input", { type: "number", min, max, step, value: obj[key] ?? min, class: "mxc-num" });
    const set = (v) => { v = clamp(Number(v) || 0, min, max); rng.value = num.value = v; obj[key] = v; persist(); applyStyle(); };
    rng.addEventListener("input", () => set(rng.value));
    num.addEventListener("change", () => set(num.value));
    return h("div", { class: "mxc-slider" }, rng, num);
  };
  const fontOpts = await fontOptions();
  const tplUp = h("input", { type: "file", accept: ".json,application/json", multiple: true, hidden: true });
  tplUp.addEventListener("change", async () => {
    let ok = 0, bad = 0, full = false;
    for (const f of [...(tplUp.files || [])]) {
      try {
        if (f.size > 200000) throw new Error("파일이 너무 커요");
        for (const [raw, key] of tplsFromJson(JSON.parse(await f.text()))) {
          const c = cleanTextTpl(raw, key);
          if (!c) { bad++; continue; }
          if (addUserTpl(c)) ok++; else full = true;
        }
      } catch (e) { bad++; toast(`'${f.name}'을 읽지 못했어요: ` + e.message, 4000); }
    }
    tplUp.value = "";
    if (ok) persist();
    if (ok || bad || full) toast(ok ? `템플릿 ${ok}개를 넣었어요.` + (bad ? ` (${bad}개는 양식이 맞지 않아 건너뛰었어요)` : "") + (full ? " 템플릿은 60개까지 넣을 수 있어요." : "") : full ? "템플릿은 60개까지 넣을 수 있어요." : "넣을 수 있는 템플릿이 없었어요. README의 양식을 확인해 주세요.", 4500);
    renderTab();
  });
  const items = placed.map((s, i) => {
    const upd = () => { persist(); applyStyle(); };
    const remove = h("button", { type: "button", class: "mxc-x", title: "카드에서 빼기", onclick: () => { S.style.stickers = placed.filter((_, j) => j !== i); persist(); applyStyle(); renderTab(); } }, "×");
    const pick = (opts, val, on) => { const el = h("select", { class: "mxc-sel" }, opts.map(([v, l]) => h("option", { value: v, selected: val === v }, l))); el.addEventListener("change", () => on(el.value)); return el; };
    const color = (val, on) => { const el = h("input", { type: "color", value: val }); el.addEventListener("input", () => on(el.value)); return el; };
    const check = (val, on) => { const el = h("input", { type: "checkbox", checked: !!val }); el.addEventListener("change", () => on(el.checked)); return el; };
    if (s.type === "text") {
      const ta = h("textarea", { class: "mxc-txt mxc-titlearea", rows: 2, placeholder: "글자를 입력해요 (이모지도 돼요)" });
      ta.value = s.text || "";
      ta.addEventListener("input", () => { s.text = ta.value; upd(); });
      const tplOpts = Object.entries(TEXT_TPLS).map(([id, T]) => [id, T.name]);
      if (!TEXT_TPLS[s.tpl]) tplOpts.unshift([s.tpl || "", "텍스트 상자"]);
      const tplSel = pick(tplOpts, s.tpl || "", (v) => { s.tpl = v; persist(); applyStyle(); renderTab(); });
      tplSel.classList.add("mxc-tplsel");
      tplSel.title = "템플릿 바꾸기";
      const more = h("details", { class: "mxc-more" }, h("summary", null, "폰트 설정"),
        row("글꼴", pick(fontOpts, s.font || "pretendard", (v) => { s.font = v; ensureFont(v).catch(() => {}).finally(upd); })),
        row("글자 크기", objSlider(s, "fs", 10, 120, 1)),
        row("글자색", color(s.color || TEXT_TPLS[s.tpl]?.color || "#111111", (v) => { s.color = v; upd(); })));
      // 폰트 설정을 바꾸면 '저장'이 떠서, 지금 설정을 이 템플릿에 저장할 수 있다
      const T = TEXT_TPLS[s.tpl];
      const differs = () => !!T && ((s.font || "pretendard") !== (T.font || "pretendard") || (s.fs || 26) !== (T.fs || 26) || (!!s.color && s.color !== T.color));
      const saveBtn = T ? h("button", { type: "button", class: "mxc-btn mxc-tplsave", title: `지금 글꼴·크기·색을 '${T.name}' 템플릿에 저장`, "aria-label": "템플릿에 저장", onclick: () => {
        const patch = { font: s.font || "pretendard", fs: s.fs || 26 };
        if (s.color) patch.color = s.color;
        if (T.user) Object.assign(S.userTpls[s.tpl], patch);
        else S.tplOverrides[s.tpl] = { ...(S.tplOverrides[s.tpl] || {}), ...patch };
        Object.assign(T, patch);
        persist();
        toast(`'${T.name}' 템플릿에 저장했어요. 다음에 붙일 때부터 이 설정으로 나와요.`, 3000);
        renderTab();
      } }, h("span", { class: "mxc-ico", html: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>' })) : null;
      const refresh = () => { if (saveBtn) saveBtn.hidden = !differs(); };
      more.addEventListener("input", refresh);
      more.addEventListener("change", refresh);
      refresh();
      return h("div", { class: "mxc-subgroup" }, h("div", { class: "mxc-msg" }, tplSel, saveBtn, remove), ta, more);
    }
    const d = stickerData(s.key);
    return h("div", { class: "mxc-msg" },
      h("img", { class: "mxc-stkthumb", src: d?.url || "", alt: "" }),
      h("span", { class: "mxc-msgtext" }, d?.name || "스티커"),
      h("label", { class: "mxc-inline", title: "좌우 뒤집기" }, check(s.flip, (v) => { s.flip = v; upd(); }), "뒤집기"),
      remove);
  });
  const tplBtn = ([id, T]) => {
    const prev = h("span", { class: "mxc-txtprev" }, T.sample);
    prev.style.cssText = textBoxCss({ tpl: id, fs: 26, size: 400, font: T.font || "pretendard" }, 0.55);
    const btn1 = h("button", { type: "button", class: "mxc-txtplbtn", title: T.name + " 붙이기", onclick: () => add({
      type: "text", key: "text", tpl: id, text: T.sample, font: T.font || "pretendard", fs: T.fs || 26, align: "center", at: "mc", size: 420, x: 0, y: 0, rot: 0 }) }, prev);
    if (!T.user) return btn1;
    return h("div", { class: "mxc-txtplwrap" }, btn1,
      h("button", { type: "button", class: "mxc-x", title: "이 템플릿 지우기", onclick: () => {
        if (!confirm("이 템플릿을 지울까요? 이걸로 붙인 텍스트 상자는 기본 모양이 돼요.")) return;
        delete TEXT_TPLS[id]; delete S.userTpls[id]; persist(); applyStyle(); renderTab();
      } }, "×"));
  };
  for (const f of new Set(Object.values(TEXT_TPLS).map((T) => T.font || "pretendard"))) ensureFont(f).catch(() => {});
  body.append(
    group("텍스트 상자",
      h("p", { class: "mxc-note" }, "눌러서 붙이고, 카드 위에서 끌어 옮기고, 위 동그라미로 돌리고, 오른쪽 아래 네모로 너비를 바꿔요."),
      foldBox("txt:base", "기본 템플릿", true, () => h("div", { class: "mxc-txtpl" }, Object.entries(TEXT_TPLS).filter(([, T]) => !T.user).map(tplBtn))),
      foldBox("txt:mine", "내 템플릿", true, () => {
        const mine = Object.entries(TEXT_TPLS).filter(([, T]) => T.user);
        return [
          mine.length ? h("div", { class: "mxc-txtpl" }, mine.map(tplBtn)) : h("p", { class: "mxc-note" }, "아직 없어요. 아래 버튼으로 JSON 파일을 올려서 추가해요. 저장소의 examples 폴더에 예시 파일이 있어요."),
          h("div", { class: "mxc-inline" }, btn("+ 템플릿 추가 (JSON)", () => tplUp.click()), tplUp),
          h("p", { class: "mxc-note" }, "양식은 README에, 예시 파일은 저장소의 examples 폴더에 있어요."),
        ];
      })),
    foldGroup("stk:lib", "스티커", false, () => grid),
    group("붙인 것", ...(items.length ? items : [h("p", { class: "mxc-note" }, "아직 붙인 게 없어요.")])));
}

function scaleThumbs() {
  const boxes = UI?.side.querySelectorAll(".mxc-tplbox");
  if (!boxes?.length) return;
  const vis = [...boxes].find((b) => b.clientWidth > 0);
  if (!vis) return;
  const sc = vis.clientWidth / 720;
  boxes.forEach((b) => { const c = b.firstElementChild; if (c) c.style.transform = `scale(${sc})`; });
}

function applyPreset(style) {
  S.style = style;
  persist();
  loadFonts();
  useBg(style.bgMode === "image" ? style.bgKey : "");
  renderTab();
}

function addAdjacent(dir) {
  const all = topMessages();
  const secs = [...UI.doc.querySelectorAll("section.mxs")];
  const edge = dir < 0 ? secs[0] : secs[secs.length - 1];
  const idx = all.findIndex((m) => m.getAttribute("data-message-id") === edge?.dataset.mid);
  const target = idx >= 0 ? all[idx + dir] : null;
  if (!target) return toast(dir < 0 ? "앞 메시지가 화면에 없어요. 채팅을 위로 올려 불러온 뒤 다시 눌러 주세요." : "뒤 메시지가 없어요.", 3500);
  const id = target.getAttribute("data-message-id");
  if (secs.some((s) => s.dataset.mid === id)) return toast("이미 들어간 메시지예요.");
  snap();
  const sec = buildSection(target);
  UI.originals.set(id, sec.innerHTML);
  if (S.autoRules) replaceIn(sec, S.rules, S.josa);
  if (dir < 0) UI.doc.prepend(sec); else UI.doc.append(sec);
  smoothAvatars(UI);
  markEmpty();
  renderTab();
  if (!UI.model) refreshModel();
}

// ───────────────────────── 이미지 만들기 ─────────────────────────
function prepClone(node, keepBody) {
  const c = node.cloneNode(true);
  c.classList.remove("mx-editing");
  if (!keepBody) c.querySelectorAll(".mx-body").forEach((body) => body.replaceWith(...body.childNodes));
  c.querySelectorAll(".mx-hrsel").forEach((x) => x.classList.remove("mx-hrsel"));
  c.style.transform = "";
  c.querySelectorAll("[contenteditable]").forEach((e) => e.removeAttribute("contenteditable"));
  c.querySelectorAll("[spellcheck]").forEach((e) => e.removeAttribute("spellcheck"));
  // 문서에 바로 친 글자는 문단으로 감싸기
  for (const holder of [c.querySelector(".mx-doc"), ...c.querySelectorAll("section.mxs, .mx-body")]) {
    for (const n of [...holder.childNodes]) {
      if (n.nodeType === 3 && n.nodeValue.trim()) n.replaceWith(h("p", null, n.nodeValue));
      else if (n.nodeType === 1 && n.tagName === "DIV" && !n.classList.contains("mxh") && !n.classList.contains("mx-body")) {
        const p = h("p"); p.append(...n.childNodes); n.replaceWith(p);
      }
    }
  }
  return c;
}

function buildPages(host) {
  const st = S.style;
  const base = prepClone(UI.card);
  let part = 0;
  base.querySelectorAll(".mx-doc p").forEach(p => p.dataset.mxPart = String(++part));
  const ratio = RATIOS[st.ratio] || 0;
  if (!ratio) { host.append(base); return [base]; }
  const H = Math.round(st.width * ratio);
  const blocks = [];
  for (const n of [...base.querySelector(".mx-doc").children]) {
    if (n.matches("section.mxs")) for (const ch of [...n.children]) blocks.push({ el: ch, sec: n, head: ch.classList.contains("mxh") });
    else blocks.push({ el: n, sec: null, head: false });
  }
  // Clone only the page shell; content blocks are moved into their destination pages.
  base.querySelector(".mx-doc").replaceChildren();
  const foot = base.querySelector(".mx-foot");
  const pages = [];
  const newPage = (first) => {
    const pg = base.cloneNode(true);
    pg.querySelector(".mx-doc").replaceChildren();
    if (!first) pg.querySelector(".mx-title").hidden = true;
    pg.querySelector(".mx-foot").remove();
    pg.style.height = H + "px";
    host.append(pg);
    const p = { pg, doc: pg.querySelector(".mx-doc"), items: [], secSrc: null, secEl: null, full: false };
    pages.push(p);
    return p;
  };
  const over = (p) => p.pg.scrollHeight > H + 0.5;
  const place = (p, b) => {
    if (b.sec) {
      if (p.secSrc !== b.sec) { p.secEl = b.sec.cloneNode(false); p.doc.append(p.secEl); p.secSrc = b.sec; }
      p.secEl.append(b.el);
    } else { p.doc.append(b.el); p.secSrc = null; }
    p.items.push(b);
  };
  const unplace = (p, b) => {
    const parent = b.el.parentNode;
    b.el.remove();
    p.items.splice(p.items.indexOf(b), 1);
    if (parent && parent !== p.doc && !parent.children.length) {
      parent.remove();
      const last = p.items[p.items.length - 1];
      p.secSrc = last?.sec || null;
      p.secEl = last?.sec ? last.el.parentNode : null;
    }
  };
  const splitParagraph = (page, block) => {
    if (block.el.tagName !== "P" || block.el.textContent.length < 2) return null;
    const original = block.el.cloneNode(true), text = original.textContent;
    const rangeAt = (count, tail) => {
      const range = document.createRange(); range.selectNodeContents(original);
      const walker = document.createTreeWalker(original, NodeFilter.SHOW_TEXT);
      let n, left = count;
      while ((n = walker.nextNode())) {
        if (left <= n.length) { if (tail) range.setStart(n, left); else range.setEnd(n, left); break; }
        left -= n.length;
      }
      return range.cloneContents();
    };
    let lo = 1, hi = text.length - 1, best = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      block.el.replaceChildren(rangeAt(mid, false));
      if (!over(page)) { best = mid; lo = mid + 1; } else hi = mid - 1;
    }
    if (!best) { block.el.replaceChildren(...original.childNodes); return null; }
    if (best > 0 && /[\uD800-\uDBFF]/.test(text[best - 1])) best--;
    if (!best) { block.el.replaceChildren(...original.childNodes); return null; }
    const rest = original.cloneNode(false); rest.append(rangeAt(best, true));
    block.el.replaceChildren(rangeAt(best, false));
    return { ...block, el: rest };
  };
  let cur = newPage(true);
  for (let index = 0; index < blocks.length; index++) {
    const b = blocks[index];
    if (cur.full) cur = newPage(false);
    place(cur, b);
    if (!over(cur)) continue;
    const rest = splitParagraph(cur, b);
    if (rest) { blocks.splice(index + 1, 0, rest); cur.full = true; continue; }
    if (cur.items.length === 1) { cur.pg.style.height = "auto"; cur.full = true; continue; }
    unplace(cur, b);
    const carry = [];
    const last = cur.items[cur.items.length - 1];
    if (last?.head && cur.items.length > 1) { unplace(cur, last); carry.push(last); }
    cur = newPage(false);
    for (const c of carry) place(cur, c);
    place(cur, b);
    if (over(cur)) { cur.pg.style.height = "auto"; cur.full = true; }
  }
  if (foot && !foot.hidden) {
    cur.pg.querySelector(".mx-inner").append(foot);
    if (over(cur) && cur.items.length) {
      foot.remove();
      cur = newPage(false);
      cur.pg.querySelector(".mx-inner").append(foot);
    }
  }
  base.remove();
  return pages.map((p) => p.pg);
}

function syncPageEdits() {
  const owner = UI;
  if (!owner?.pageEdits) return;
  owner.pageEdits = false;
  const byMessage = new Map();
  for (const section of owner.pageList.querySelectorAll("section.mxs")) {
    const mid = section.dataset.mid;
    if (!byMessage.has(mid)) byMessage.set(mid, []);
    const body = section.querySelector(".mx-body");
    if (body) byMessage.get(mid).push(...[...body.childNodes].map(n => n.cloneNode(true)));
  }
  for (const section of owner.doc.querySelectorAll("section.mxs")) {
    const nodes = byMessage.get(section.dataset.mid);
    if (!nodes) continue;
    const merged = [];
    for (const node of nodes) {
      const last = merged[merged.length - 1];
      if (node.nodeType === 1 && node.dataset.mxPart && last?.nodeType === 1 && last.dataset.mxPart === node.dataset.mxPart) last.append(...node.childNodes);
      else merged.push(node);
    }
    section.querySelector(".mx-body").replaceChildren(...merged);
  }
  owner.doc.querySelectorAll(".mx-dropcap").forEach(unwrap);
  owner.pagesDirty = true;
  owner.dirty = true;
}
function schedulePages() {
  if (!UI) return;
  UI.pagesDirty = true;
  marinara.clearTimeout(UI.pageTimer);
  const owner = UI;
  if (owner.previewMode) owner.pageTimer = marinara.setTimeout(() => {
    if (UI !== owner || owner.dragging || owner.pageList.contains(document.activeElement)) return;
    refreshPages();
  }, 400);
}
function fitPages() {
  if (!UI?.pages) return;
  const sc = UI.fit ? Math.min(1, Math.max(120, UI.scroll.clientWidth - 40) / S.style.width) : 1;
  for (const item of UI.pages) {
    item.page.style.transform = `scale(${sc})`;
    item.frame.style.width = `${S.style.width * sc}px`;
    item.frame.style.height = `${item.height * sc}px`;
  }
}
function syncPageChecks() {
  if (!UI?.pages) return;
  const count = UI.pages.filter(p => p.check.checked).length;
  UI.allPages.checked = count === UI.pages.length && count > 0;
  UI.allPages.indeterminate = count > 0 && count < UI.pages.length;
  UI.pageCount.textContent = `${count} / ${UI.pages.length}장 선택`;
}
function refreshPages() {
  if (!UI || (!UI.pagesDirty && UI.pages?.length)) return;
  const owner = UI;
  syncPageEdits();
  owner.pageObserver?.disconnect();
  marinara.clearTimeout(owner.pageTimer);
  const previous = owner.pages?.map(p => p.check.checked) || [];
  const host = h("div", { class: "mxc-host" });
  owner.root.append(host);
  try {
    const pages = buildPages(host);
    const heights = pages.map(page => page.offsetHeight);
    const keepTop = owner.scroll.scrollTop, keepLeft = owner.scroll.scrollLeft;
    owner.pageList.style.minHeight = owner.pageList.offsetHeight + "px";
    owner.pageList.replaceChildren();
    owner.pages = pages.map((page, index) => {
      page.classList.add("mx-editing");
      for (const section of page.querySelectorAll("section.mxs")) {
        const header = section.querySelector(".mxh");
        if (header) header.contentEditable = "false";
        const body = h("div", { class: "mx-body", contenteditable: "true", spellcheck: "false", "aria-label": `${index + 1}장 본문` });
        for (const child of [...section.childNodes]) if (child !== header) body.append(child);
        section.append(body);
      }
      const check = h("input", { type: "checkbox", checked: pages.length === previous.length ? previous[index] : true, "aria-label": `${index + 1}장 선택` });
      check.addEventListener("change", syncPageChecks);
      const frame = h("div", { class: "mxc-pageframe" }, page);
      owner.pageList.append(h("section", { class: "mxc-savepage" }, h("label", { class: "mxc-pagecheck" }, check, h("span", { class: "mxc-pagenum" }, `#${index + 1}`)), frame));
      return { page, frame, check, height: heights[index] };
    });
    owner.pagesDirty = false;
    requestAnimationFrame(() => {
      owner.pageList.style.minHeight = "";
      owner.scroll.scrollTop = keepTop; owner.scroll.scrollLeft = keepLeft;
    });
    owner.scroll.scrollTop = keepTop; owner.scroll.scrollLeft = keepLeft;
    if (owner.pages[0]?.page.classList.contains("tpl-book")) addDropcap(owner.pages[0].page);
    owner.pageObserver?.observe(owner.pageList, {subtree:true, childList:true, characterData:true});
    fitPages(); syncPageChecks();
  } finally { host.remove(); }
}
async function makeImages() {
  const owner = UI;
  if (!owner || owner.busy) return;
  owner.busy = true;
  owner.saveButton.disabled = true;
  toast("저장할 이미지를 준비하는 중…", 0);
  const host = h("div", { class: "mxc-host", "aria-hidden": "true" });
  owner.root.append(host);
  try {
    const fonts = await Promise.allSettled([...new Set([S.style.font, S.style.nameFont, ...(S.style.stickers || []).filter((x) => x.type === "text").map((x) => x.font)])].map(ensureFont));
    const fontFailed = fonts.some(f => f.status === "rejected");
    const css = fonts.filter(f => f.status === "fulfilled").map(f => f.value).join("\n");
    await document.fonts.ready;
    if (UI !== owner) return;
    syncPageEdits();
    refreshPages();
    const selected = owner.pages.map((p, i) => ({ ...p, index: i + 1 })).filter(p => p.check.checked);
    if (!selected.length) { toast("저장할 페이지를 체크해 주세요."); return; }
    const name = (owner.doc.querySelector(".mxn")?.textContent || "발췌").trim().replace(/[\\/:*?"<>|]/g, "").slice(0, 20);
    const prefix = `발췌_${name}_${stamp()}`;
    const scale = 1;
    // Freeze exactly the pages shown in the preview before the first asynchronous export.
    const snapshots = selected.map(item => ({ index: item.index, page: prepClone(item.page, true) }));
    for (const item of snapshots) { item.page.style.transform = ""; host.append(item.page); }
    for (let i = 0; i < snapshots.length; i++) {
      if (UI !== owner) return;
      toast(`저장 중… ${i + 1} / ${snapshots.length}장`, 0);
      const item = snapshots[i];
      const blob = await H2I.toBlob(item.page, { pixelRatio: scale, fontEmbedCSS: css, cacheBust: false });
      if (UI !== owner) return;
      if (!blob) throw new Error("이미지 생성 결과가 비어 있어요.");
      download(blob, `${prefix}_${item.index}.png`);
      item.page.remove();
      if (i < snapshots.length - 1) await new Promise(r => marinara.setTimeout(r, 300));
    }
    toast(`${selected.length}장 저장을 요청했어요.${fontFailed ? " 일부 글꼴은 기본 글꼴로 저장됐어요." : ""}`, 4000);
  } catch (e) {
    marinara.log.error(e);
    if (UI === owner) toast("저장하지 못했어요: " + (e?.message || e), 5000);
  } finally {
    host.remove();
    owner.busy = false;
    owner.saveButton.disabled = false;
  }
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  marinara.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ───────────────────────── 창 열기 ─────────────────────────
const LOAD_ICONS = ["data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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"];
let loaderEl = null;
function showLoader() {
  loaderEl?.remove();
  const icon = LOAD_ICONS[Math.floor(Math.random() * LOAD_ICONS.length)];
  loaderEl = h("div", { class: "mxc-loader", role: "status", "aria-live": "polite" },
    h("div", { class: "mxc-loadcard" }, h("img", { src: icon, alt: "" }), h("span", null, "발췌기를 준비하고 있어요…")));
  document.documentElement.append(loaderEl);
}
function hideLoader() { loaderEl?.remove(); loaderEl = null; }
function openEditor(msgEl) {
  showLoader();
  // 로딩 화면이 먼저 그려지도록 두 프레임 쉰 뒤에 무거운 준비 작업
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    const t0 = performance.now();
    try {
      openEditorNow(msgEl);
      const t1 = performance.now();
      if (UI) { UI.root.style.visibility = "hidden"; await warmUp(UI); }
      marinara.log.info(`[발췌기] 열기 ${Math.round(performance.now() - t0)}ms (메시지 읽기 ${Math.round(t1 - t0)} · 준비 ${UI?.warmLog || "-"} · 화면 메시지 ${document.querySelectorAll("[data-message-id]").length}개)`);
    } catch (e) {
      marinara.log.error(e);
    } finally {
      const wait = 500 - (performance.now() - t0);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      if (UI) UI.root.style.visibility = "";
      hideLoader();
      if (UI) warmThumbs(UI);
    }
  }));
}
// 배경 탭 견본(템플릿 70여 개)은 창이 뜬 뒤 쉬는 틈에 조금씩 만들어 둔다
const idle = (fn) => (globalThis.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1000 }) : setTimeout(fn, 40));
function warmThumbs(ui) {
  const list = TEMPLATES.slice();
  const step = (dl) => {
    const until = performance.now() + 8;
    while (list.length && UI === ui && (dl?.timeRemaining ? dl.timeRemaining() > 3 : performance.now() < until)) {
      try { cachedThumb(themed(list.shift(), S.style.tplTheme), S.style); } catch {}
    }
    if (list.length && UI === ui) idle(step);
  };
  idle(step);
}
// 처음 열 때 무거운 일을 미리: 글꼴 → 페이지 나누기 → 탭과 그림을 한 번씩 그려 두기
async function warmUp(ui) {
  const lim = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  const decodeIn = (el) => lim(Promise.allSettled([...el.querySelectorAll("img")].filter((i) => i.loading !== "lazy").map((i) => i.decode?.())), 600);
  const ids = [...new Set([S.style.font, S.style.nameFont, ...(S.style.stickers || []).filter((x) => x.type === "text").map((x) => x.font)])].filter((id) => id && id !== "system" && id !== "local");
  const w0 = performance.now();
  await lim(Promise.allSettled(ids.map(ensureFont)), 4000);
  if (UI !== ui) return;
  const w1 = performance.now();
  marinara.clearTimeout(ui.pageTimer);
  ui.pagesDirty = true;
  refreshPages();
  const wp = performance.now();
  await decodeIn(ui.pageList);
  const w2 = performance.now();
  const start = ui.tab;
  for (const t of [...new Set(["layout", start])]) {
    if (UI !== ui) return;
    ui.tab = t;
    await renderTab();
    await decodeIn(ui.side);
    await new Promise((r) => setTimeout(r, 0));
  }
  ui.warmLog = `글꼴 ${Math.round(w1 - w0)} · 페이지 ${Math.round(wp - w1)}(${ui.pages?.length || 0}장, 문단 ${ui.doc.querySelectorAll("p").length}개, ${ui.doc.textContent.length}자) · 그림 ${Math.round(w2 - wp)} · 탭 ${Math.round(performance.now() - w2)}`;
}
function openEditorNow(msgEl) {
  closeEditor(true);
  if (staleRoot) { staleRoot.remove(); staleRoot = null; }
  const doc = h("div", { class: "mx-doc", contenteditable: "false", spellcheck: "false" });
  const title = h("div", { class: "mx-title", hidden: true });
  const foot = h("div", { class: "mx-foot", hidden: true });
  const inner = h("div", { class: "mx-inner" }, title, doc, foot);
  const card = h("div", { class: "mx-card mx-editing" }, h("div", { class: "mx-dim" }), inner);
  const box = h("div", { class: "mxc-box" }, card);
  const allPages = h("input", { type: "checkbox", checked: true, "aria-label": "전체 선택" });
  const pageCount = h("span", { class: "mxc-pagecount" });
  allPages.addEventListener("change", () => { if (!UI?.pages) return; for (const p of UI.pages) p.check.checked = allPages.checked; syncPageChecks(); });
  const pageList = h("div", { class: "mxc-pagelist" });
  const pagePreview = h("div", { class: "mxc-pagepreview" }, pageList);
  const scroll = h("div", { class: "mxc-scroll" }, box, pagePreview);
  box.classList.add("mxc-source-hidden");
  box.inert = true;

  const toolBtn = (id, label) => h("button", {
    type: "button", class: "mxc-tool", title: label, "aria-label": label,
    onpointerdown: (e) => e.preventDefault(), onclick: () => applyDeco(id),
  }, h("span", { class: "mxd mxd-" + id }, "가나"), h("span", { class: "mxc-tlab" }, label));
  const swatch = (c) => h("button", {
    type: "button", class: "mxc-sw", title: c, style: `background:${c}`,
    onpointerdown: (e) => e.preventDefault(),
    onclick: () => { setStyle("decoColor", c); picker.value = c; markSw(); recolorPicked(c); },
  });
  const picker = h("input", { type: "color", value: S.style.decoColor, title: "직접 고르기", class: "mxc-pick", onpointerdown: (e) => e.preventDefault() });
  picker.addEventListener("input", () => { setStyle("decoColor", picker.value); markSw(); });
  // 색 창이 닫힌 뒤에도 드래그해 둔 부분이 그대로 골라져 있게 되돌려 놓는다
  const restoreSel = () => {
    const r = UI?.savedRange;
    if (!r || r.collapsed || !r.startContainer.isConnected || !r.endContainer.isConnected) return;
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  };
  picker.addEventListener("change", () => { recolorPicked(picker.value); restoreSel(); });
  const sws = h("div", { class: "mxc-sws" }, SWATCHES.map(swatch), picker);
  const markSw = () => sws.querySelectorAll(".mxc-sw").forEach((b) => b.setAttribute("aria-pressed", String(b.title === S.style.decoColor)));

  const tools = h("div", { class: "mxc-tools" },
    h("div", { class: "mxc-toolrow" }, DECOS.map(([id, l]) => toolBtn(id, l))),
    h("div", { class: "mxc-toolrow mxc-toolrow2" }, sws,
      h("button", { type: "button", class: "mxc-btn mxc-icobtn", title: "실행 취소", "aria-label": "실행 취소", onpointerdown: (e) => e.preventDefault(), onclick: undo },
        h("span", { class: "mxc-ico", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>' })),
      h("button", { type: "button", class: "mxc-btn mxc-icobtn", title: "다시 실행", "aria-label": "다시 실행", onpointerdown: (e) => e.preventDefault(), onclick: redo },
        h("span", { class: "mxc-ico", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>' })),
      h("button", { type: "button", class: "mxc-btn mxc-icobtn", title: "꾸미기 지우기", "aria-label": "꾸미기 지우기", onpointerdown: (e) => e.preventDefault(), onclick: clearDeco },
        h("span", { class: "mxc-ico", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>' })),
      h("button", { type: "button", class: "mxc-btn mxc-icobtn mxc-astbtn", title: "구분선 넣기", "aria-label": "구분선 넣기", onpointerdown: (e) => e.preventDefault(), onclick: insertDivider },
        h("span", { class: "mxc-ico", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4.5 9.5v5M2.33 10.75l4.33 2.5M6.66 10.75l-4.33 2.5M12 9.5v5M9.83 10.75l4.33 2.5M14.16 10.75l-4.33 2.5M19.5 9.5v5M17.33 10.75l4.33 2.5M21.66 10.75l-4.33 2.5"/></svg>' })),
      h("label", { class: "mxc-allsel" }, allPages, h("span", null, "전체 선택"), pageCount)));

  const fitBtn = btn("실제 크기로 보기", () => {
    UI.fit = !UI.fit;
    fitBtn.textContent = UI.fit ? "실제 크기로 보기" : "화면에 맞춰 보기";
    fitPreview();
  });
  const tabbar = h("div", { class: "mxc-tabs", role: "tablist" }, TABS.map(([id, l]) => h("button", {
    type: "button", role: "tab", "data-tab": id, onclick: () => { UI.tab = id; renderTab(); },
  }, l)));
  const side = h("div", { class: "mxc-sidebody" });
  const toastEl = h("div", { class: "mxc-toast", role: "status", hidden: true });

  const saveButton = btn("저장하기", makeImages, "primary");
  const win = h("div", { class: "mxc-win", role: "dialog", "aria-modal": "true", "aria-label": "발췌" },
    h("div", { class: "mxc-top" },
      h("span", { class: "mxc-name" }, "발췌"),
      h("span", { class: "mxc-hint" }, "본문을 직접 편집하고, 체크한 페이지만 저장해요"),
      h("div", { class: "mxc-topbtns" },
        fitBtn,
        saveButton,
        h("button", { type: "button", class: "mxc-close", title: "닫기", "aria-label": "닫기", onclick: () => closeEditor(false) }, "×"))),
    h("div", { class: "mxc-body" },
      h("div", { class: "mxc-pane" }, tools, scroll),
      h("div", { class: "mxc-side" }, tabbar, side)),
    toastEl);
  const root = h("div", { class: "mxc-root" }, win);

  UI = {
    root, win, card, inner, box, scroll, doc, title, foot, side, tabbar, toast: toastEl, model: "",
    pagePreview, pageList, allPages, pageCount, saveButton, pages: [], pagesDirty: true, previewMode: true,
    tab: "text", fit: true, hist: [], redo: [], dirty: false, savedRange: null, bgUrl: "", urls: [], originals: new Map(), busy: false,
  };

  // 메시지 담기
  const sec = buildSection(msgEl);
  UI.originals.set(sec.dataset.mid, sec.innerHTML);
  if (S.autoRules) replaceIn(sec, S.rules, S.josa);
  doc.append(sec);
  smoothAvatars(UI);
  normalizeBlankLines(doc);
  markEmpty();

  const editorEvents = { addEventListener: (...args) => { doc.addEventListener(...args); pageList.addEventListener(...args); } };
  // 이벤트
  UI.onSel = () => {
    const sel = getSelection();
    if (!sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    if (bodyRange(r)) UI.caret = r.cloneRange();
    if (!r.collapsed && bodyRange(r)) UI.savedRange = r.cloneRange();
    doc.querySelectorAll("hr.mx-hrsel").forEach((x) => { if (!(r.intersectsNode(x) && !r.collapsed)) x.classList.remove("mx-hrsel"); });
  };
  document.addEventListener("selectionchange", UI.onSel);
  editorEvents.addEventListener("input", () => { UI.dirty = true; markEmpty(); });
  // 엔터 = 줄바꿈(문단 간격 없음). 이름 칸에서는 엔터 무시
  editorEvents.addEventListener("beforeinput", (e) => {
    const sel = getSelection();
    if (!sel.rangeCount || !bodyRange(sel.getRangeAt(0))) { e.preventDefault(); return; }
    if (e.inputType !== "insertParagraph") return;
    e.preventDefault();
    const n = getSelection().anchorNode;
    if ((n?.nodeType === 3 ? n.parentElement : n)?.closest(".mxh")) return;
    // 빈 줄에서 한 번 더 엔터 → 그 빈 줄을 문단 나눔으로 (다음 줄 들여쓰기)
    const r = sel.getRangeAt(0);
    const prev = nodeBeside(r, true), next = nodeBeside(r, false);
    if (prev?.nodeName === "BR") {
      // 줄 맨 앞에서 엔터 = 빈 줄 만들기 → 문단 나눔
      prev.remove();
      if (next?.nodeName === "BR" && next.nextSibling == null) next.remove();
      document.execCommand("insertParagraph");
      return;
    }
    document.execCommand("insertLineBreak");
  });
  // 스티커·텍스트 상자: 끌어 옮기기 / 위 동그라미로 돌리기 / 오른쪽 아래로 크기 (모양은 그대로)
  root.addEventListener("pointerdown", (e) => {
    const el = e.target.closest?.(".mx-stk");
    if (!el) return;
    e.preventDefault();
    const s = S.style.stickers?.[Number(el.dataset.i)];
    if (!s) return;
    const k = S.style.width / 720, sc = UI.sc || 1;
    // 끄는 동안은 페이지를 다시 만들지 않음 (스티커가 옛 자리로 튀는 것 방지)
    UI.stkDrag = true;
    UI.dragging = true;
    marinara.clearTimeout(UI.pageTimer);
    let move;
    if (e.target.closest(".mx-stk-rs")) {
      const sx0 = e.clientX;
      if (el.classList.contains("mx-stk-fit")) {
        const cur = el.getBoundingClientRect().width / sc / k;
        if (cur < s.size) { s.size = Math.round(cur); }
      }
      const w1 = s.size;
      move = (ev) => {
        s.size = Math.max(30, Math.round(w1 + (ev.clientX - sx0) / sc / k));
        if (el.classList.contains("mx-stk-fit")) el.style.maxWidth = f1(s.size * k) + "px"; else el.style.width = f1(s.size * k) + "px";
      };
    } else if (e.target.closest(".mx-stk-rt")) {
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const a0 = Math.atan2(e.clientY - cy, e.clientX - cx), rot0 = s.rot || 0;
      move = (ev) => {
        let d = rot0 + (Math.atan2(ev.clientY - cy, ev.clientX - cx) - a0) * 180 / Math.PI;
        d = ((d + 540) % 360) - 180;
        if (Math.abs(d) < 4) d = 0; // 똑바로에 살짝 붙음
        s.rot = Math.round(d);
        el.style.transform = stickerTransform(s, k);
      };
    } else {
      const sx = e.clientX, sy = e.clientY, ox = s.x, oy = s.y;
      move = (ev) => {
        s.x = Math.round(ox + (ev.clientX - sx) / sc / k);
        s.y = Math.round(oy + (ev.clientY - sy) / sc / k);
        el.style.transform = stickerTransform(s, k);
      };
    }
    const end = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      persist(); applyStyle();
      setTimeout(() => { if (UI) { UI.stkDrag = false; UI.dragging = false; } }, 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  });
  editorEvents.addEventListener("paste", (e) => {
    e.preventDefault();
    const sel = getSelection();
    if (!sel.rangeCount || !bodyRange(sel.getRangeAt(0))) return;
    const t = e.clipboardData?.getData("text/plain") || "";
    document.execCommand("insertText", false, t);
  });
  editorEvents.addEventListener("cut", (e) => {
    const sel = getSelection();
    if (!sel.rangeCount || !bodyRange(sel.getRangeAt(0))) e.preventDefault();
  });
  editorEvents.addEventListener("drop", (e) => e.preventDefault());
  // 구분선: 누르면 골라지고, 지우기 키로 지움. 구분선 바로 뒤/앞에서 지우기 키를 눌러도 지움
  editorEvents.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.ctrlKey || e.metaKey) {
      const sel = getSelection();
      const r = sel.rangeCount ? sel.getRangeAt(0) : UI.savedRange;
      if (r && !r.collapsed && bodyRange(r)) { (UI.extra ||= []).push(r.cloneRange()); paintMulti(); }
    } else if (!e.shiftKey) clearMulti();
  }, true);
  editorEvents.addEventListener("keydown", (e) => { if (e.key === "Escape" && UI?.extra?.length) clearMulti(); });
  editorEvents.addEventListener("mousedown", (e) => {
    if (e.target.nodeName !== "HR") return;
    e.preventDefault();
    const r = document.createRange();
    r.selectNode(e.target);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    doc.querySelectorAll("hr.mx-hrsel").forEach((x) => x.classList.remove("mx-hrsel"));
    e.target.classList.add("mx-hrsel");
  });
  editorEvents.addEventListener("keydown", (e) => {
    if (e.key !== "Backspace" && e.key !== "Delete") return;
    const sel = getSelection();
    if (!sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    const picked = doc.querySelector("hr.mx-hrsel");
    if (picked && !r.collapsed && r.intersectsNode(picked)) { e.preventDefault(); snap(); picked.remove(); markEmpty(); return; }
    if (!r.collapsed) return;
    const back = e.key === "Backspace";
    const isBlank = (n) => n && n.nodeType === 3 && !n.nodeValue.replace(/[\s\u200b]/g, "");
    // 커서가 있는 줄의 바로 앞/뒤 노드 찾기
    let cont = r.startContainer, off = r.startOffset, target = null;
    if (cont.nodeType === 3) {
      if (back ? off > 0 && cont.nodeValue.slice(0, off).replace(/[\s\u200b]/g, "") : cont.nodeValue.slice(off).replace(/[\s\u200b]/g, "")) return;
      off = back ? [...cont.parentNode.childNodes].indexOf(cont) : [...cont.parentNode.childNodes].indexOf(cont) + 1;
      cont = cont.parentNode;
    }
    // 문단 처음/끝이면 문단 밖으로
    while (cont !== doc && !cont.classList?.contains("mx-body") && cont.nodeName !== "SECTION") {
      const kids = [...cont.childNodes];
      const sideNodes = back ? kids.slice(0, off) : kids.slice(off);
      if (sideNodes.some((n) => !isBlank(n) && !(n.nodeName === "BR" && !back && n === kids[kids.length - 1]))) break;
      const parent = cont.parentNode;
      off = [...parent.childNodes].indexOf(cont) + (back ? 0 : 1);
      cont = parent;
      if (cont.nodeName === "P" || cont.nodeName === "SPAN" || cont.nodeName === "EM" || cont.nodeName === "STRONG") continue;
    }
    const kids = [...cont.childNodes];
    let i = back ? off - 1 : off;
    while (kids[i] && isBlank(kids[i])) i += back ? -1 : 1;
    target = kids[i];
    if (target?.nodeName === "HR") { e.preventDefault(); snap(); target.remove(); markEmpty(); }
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeEditor(false); }
    e.stopPropagation();
  });
  root.addEventListener("click", (e) => { if (e.target === root) closeEditor(false); });

  // body 바깥(html 바로 아래)에 붙여서, 채팅 화면을 지켜보는 마리나라 쪽 감시가 발췌창 변화마다 깨어나지 않게
  document.documentElement.append(root);
  try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch {}
  UI.pageObserver = new MutationObserver(() => { if (!UI || UI.stkDrag) return; UI.pageEdits = true; schedulePages(); });
  // 슬라이더를 끄는 동안에는 페이지를 다시 나누지 않고, 손을 뗀 뒤 한 번만
  root.addEventListener("pointerdown", (e) => { if (UI && e.target.closest?.(".mxc-side")) UI.dragging = true; });
  const endDrag = () => { if (UI?.dragging) { UI.dragging = false; schedulePages(); } };
  root.addEventListener("pointerup", endDrag);
  root.addEventListener("pointercancel", endDrag);
  pageList.addEventListener("focusout", () => { if (UI?.pageEdits) schedulePages(); });
  UI.docObserver = new MutationObserver(schedulePages);
  UI.docObserver.observe(doc, { subtree: true, childList: true, characterData: true, attributes: true });
  UI.ro = new ResizeObserver(() => fitPreview());
  UI.ro.observe(card);
  UI.ro.observe(scroll);
  markSw();
  applyStyle();
  loadFonts();
  if (S.style.bgMode === "image" && S.style.bgKey) useBg(S.style.bgKey);
  renderTab();
  refreshModel();
}

// ───────────────────────── 메시지 아래 버튼 ─────────────────────────
function inject(scope = document) {
  const bars = scope.matches?.(".mari-message-actions") ? [scope] : scope.querySelectorAll(".mari-message-actions");
  for (const bar of bars) {
    if (bar.querySelector(":scope > .mxc-act")) continue;
    if (!bar.closest("[data-message-id]")) continue;
    const buttons = [...bar.children].filter((c) => c.tagName === "BUTTON");
    const sample = buttons.find((b) => b.classList.contains("mari-chat-message-action"));
    const b = document.createElement("button");
    b.type = "button";
    b.className = (sample ? sample.className : "mari-chat-message-action") + " mxc-act";
    b.title = "발췌";
    b.setAttribute("aria-label", "발췌");
    b.removeAttribute("aria-pressed");
    b.innerHTML = ICON;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const m = b.closest("[data-message-id]");
      if (m) openEditor(m);
    });
    bar.insertBefore(b, buttons[buttons.length - 1] || null);
  }
}
let injectTimer = 0;
const pendingScopes = new Set();
const mo = new MutationObserver((records) => {
  for (const record of records) {
    if (record.target.nodeType === 1 && record.target.closest(".mxc-root")) continue;
    for (const node of record.addedNodes) {
      if (node.nodeType !== 1 || node.matches(".mxc-root, .mxc-act") || node.closest(".mxc-root")) continue;
      const bar = node.closest(".mari-message-actions");
      pendingScopes.add(bar || node);
    }
  }
  if (injectTimer || !pendingScopes.size) return;
  injectTimer = marinara.setTimeout(() => {
    injectTimer = 0;
    const scopes = [...pendingScopes]; pendingScopes.clear();
    for (const scope of scopes) if (scope.isConnected) inject(scope);
  }, 200);
});
mo.observe(document.body, { childList: true, subtree: true });
inject();

marinara.onCleanup(() => {
  if (staleRoot) { staleRoot.remove(); staleRoot = null; }
  hideLoader();
  mo.disconnect();
  marinara.clearTimeout(injectTimer);
  pendingScopes.clear();
  thumbCache.clear();
  document.querySelectorAll(".mxc-act").forEach((b) => b.remove());
  closeEditor(true);
});
marinara.log.info("발췌기 1.1.4 준비됨");
// 처음 열 때 글꼴을 받느라 몇 초씩 걸리지 않게, 마리나라가 뜬 뒤 쉬는 틈에 미리 받아 둔다
marinara.setTimeout(() => idle(() => {
  const ids = new Set([S.style.font, S.style.nameFont, ...(S.style.stickers || []).filter((x) => x.type === "text").map((x) => x.font)]);
  for (const id of ids) ensureFont(id).catch(() => {});
}), 2000);
