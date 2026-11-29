// 발췌기 v0.13.0
// 메시지 아래 가위 아이콘 → 그 턴을 꾸며서 이미지로 저장
// 이미지 변환: html-to-image 1.11.11 (MIT, https://github.com/bubkoo/html-to-image) 내장

const H2I = (() => {
  const module = { exports: {} };
  const exports = module.exports;
  /* 0.13.0 둥근 모서리: 웹킷 새 판은 둥근 모서리 + 모서리 모양을 「corner: 34px superellipse(1)」 줄임말로 적어 그림(SVG)에서 네모가 됨 → 스타일 복사 뒤 둥근 모양(기본)이면 모양 칸을 빼서 border-radius로 적히게 */
  function __mxRound(s){try{["top-left","top-right","bottom-right","bottom-left","start-start","start-end","end-start","end-end"].forEach(function(c){var k="corner-"+c+"-shape",v=s.getPropertyValue(k);if(v&&/^(round|superellipse\(1\))$/i.test(v.trim()))s.removeProperty(k)})}catch(e){}}
  /* 0.13.0 zoom 그리기: 웹킷은 1배 SVG를 캔버스에서 늘려 그리면 그림자 층을 옆으로 밀어 각진 회색 네모를 남김(아이폰) → SVG 안에서 zoom으로 처음부터 pixelRatio배로 그리고 캔버스에는 늘리지 않고 옮김 */
  function __mxZoom(r,w,h){var k=r.pixelRatio||window.devicePixelRatio||1;if(k===1||r.canvasWidth||r.canvasHeight)return r;var s={};for(var p in r.style||{})s[p]=r.style[p];s.zoom=String(k);var o={};for(var q in r)o[q]=r[q];o.width=w*k;o.height=h*k;o.style=s;return o}
  !function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function u(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function c(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=u(n=t,"border-left-width"),i=u(n,"border-right-width"),n.clientWidth+r+i),c=e.height||function(t){var e=u(t,"border-top-width"),n=u(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:c}}var a=16384;function s(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function l(t){return new Promise((function(e,n){var r=new Image;r.decode=function(){return e(r)},r.onload=function(){return e(r)},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function f(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function h(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,f(o)]}))}))}var d=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||d(n,e))};function v(t,e,n){var r=".".concat(t,":").concat(e),i=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t){return o(t).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n);return document.createTextNode("".concat(r,"{").concat(i,"}"))}function p(t,e,n){var r=window.getComputedStyle(t,n),o=r.getPropertyValue("content");if(""!==o&&"none"!==o){var u=i();try{e.className="".concat(e.className," ").concat(u)}catch(t){return}var c=document.createElement("style");c.appendChild(v(u,n,r)),e.appendChild(c)}}var g="application/font-woff",m="image/jpeg",w={woff:g,woff2:g,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:m,jpeg:m,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function b(t){var e=function(t){var e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return w[e]||""}function y(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function S(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var E={};function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=E[e])return[2,E[e]];i.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,S(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return E[e]=o,[2,o]}}))}))}function P(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,l(e)]}))}))}function R(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,l(e.toDataURL())]):(o=t.poster,u=b(o),[4,C(o,u,r)]);case 1:return[2,l(n.sent())]}}))}))}function T(t){var r;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(r=null==t?void 0:t.contentDocument)||void 0===r?void 0:r.body)?[4,L(t.contentDocument.body,{},!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}function A(t,e){return d(e,Element)&&(function(t,e){var n=e.style;if(n){var r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):o(r).forEach((function(i){var o=r.getPropertyValue(i);if("font-size"===i&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}d(t,HTMLIFrameElement)&&"display"===i&&"inline"===o&&(o="block"),"d"===i&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),n.setProperty(i,o,r.getPropertyPriority(i))})),__mxRound(n)}}(t,e),function(t,e){p(t,e,":before"),p(t,e,":after")}(t,e),function(t,e){d(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),d(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(d(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function L(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return d(t,HTMLCanvasElement)?[2,P(t)]:d(t,HTMLVideoElement)?[2,R(t,r)]:d(t,HTMLIFrameElement)?[2,T(t)]:[2,t.cloneNode(!1)]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):d(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||d(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return L(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())];case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return A(t,e)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,L(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var N=/url\((['"]?)([^'"]+?)\1\)/g,k=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,I=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function D(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=b(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,C(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1"),new RegExp("(url\\(['\"]?)(".concat(f,")(['\"]?\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function M(t){return-1!==t.search(N)}function H(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return M(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(I,(function(t){for(;;){var e=k.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(N,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!y(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return D(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function V(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,H(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function F(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,V("background",t,r)];case 1:return e.sent()?[3,3]:[4,V("background-image",t,r)];case 2:e.sent(),e.label=3;case 3:return[4,V("mask",t,r)];case 4:return e.sent()?[3,6]:[4,V("mask-image",t,r)];case 5:e.sent(),e.label=6;case 6:return[2]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=d(t,HTMLImageElement))&&!y(t.src)||d(t,SVGImageElement)&&!y(t.href.baseVal)?[4,C(i=e?t.src:t.href.baseVal,b(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,r){t.onload=n,t.onerror=r;var i=t;i.decode&&(i.decode=n),"lazy"===i.loading&&(i.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function q(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return U(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function U(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return d(t,Element)?[4,F(t,r)]:[3,4];case 1:return e.sent(),[4,j(t,r)];case 2:return e.sent(),[4,q(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var O={};function B(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=O[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},O[t]=e,[2,e]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\(["']?([^"')]+)["']?\)/g,u=i.match(/url\([^)]+\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,S(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function W(t){if(null==t)return[];for(var e=[],n=t.replace(/(\/\*[\s\S]*?\*\/)/gi,""),r=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function $(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=B(t.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push(B(e.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){n.insertRule(t,e.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function _(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return M(t.style.getPropertyValue("src"))}))}function G(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,$(o(t.ownerDocument.styleSheets),r)];case 1:return[2,_(e.sent())]}}))}))}function J(t,r){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return[4,G(t,r)];case 1:return e=n.sent(),[4,Promise.all(e.map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return H(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\n")]}}))}))}function Q(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,J(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function X(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,L(t,r,!0)];case 1:return[4,Q(u=n.sent(),r)];case 2:return n.sent(),[4,U(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,h(u,i,o)];case 4:return[2,n.sent()]}}))}))}function K(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,s,f,h,d,v;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,X(t,__mxZoom(r,i,o))];case 1:return[4,l(n.sent())];case 2:return u=n.sent(),s=document.createElement("canvas"),f=s.getContext("2d"),h=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,s.width=d*h,s.height=v*h,r.skipAutoScale||function(t){(t.width>a||t.height>a)&&(t.width>a&&t.height>a?t.width>t.height?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a):t.width>a?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a))}(s),s.style.width="".concat(d),s.style.height="".concat(v),r.backgroundColor&&(f.fillStyle=r.backgroundColor,f.fillRect(0,0,s.width,s.height)),f.drawImage(u,0,0,s.width,s.height),[2,s]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,J(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[4,s(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=K,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,K(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=X}));
  return module.exports;
})();

// ───────────────────────── 기본값 ─────────────────────────
const DEFAULT_STYLE = {
  width: 630, fontSize: 17, lineHeight: 1.85, letter: 0, paraGap: 0.9, padding: 56,
  align: "left", indent: false,
  font: "pretendard", nameFont: "pretendard", localFont: "",
  text: "#2a2a2e", dialogue: "#1f4f7a", italic: "#6b6b76", nameColor: "#2a2a2e",
  dialogueBold: false, italicMode: "italic",
  bgMode: "tpl", tpl: "plain-cream", bgColor: "#ffffff", bgKey: "", bgFit: "cover", dim: 0,
  panel: false, panelColor: "#ffffff", panelAlpha: 85, panelRadius: 14, panelPad: 36,
  radius: 0, showName: true, nameStyle: "line", showAvatar: false,
  title: "", footer: "", divider: "line", showChar: false, showModel: false, modelCustom: "", showMarinara: false, footAlign: "right",
  ratio: "free", scale: 1, decoColor: "#ffe066", texGrain: 0, texCrumple: 0, texKraft: 0,
  tplTheme: "", tplPick: {}, tplPickSide: "left", tplPickCorners: "2", divSize: 0.5, divLen: 60, divAuto: true, divColor: "#999999", stickers: [], hideTplDecos: false, figFit: false, tplWeather: true, showRpTag: false, propFonts: true,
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
  "sakura_branch": {"k": "st", "l": "벚꽃 가지", "w": 380, "h": 184, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "sakura_small": {"k": "st", "l": "벚꽃 송이", "w": 180, "h": 141, "g": "꽃·과일","d":"data:image/webp;base64,UklGRmQWAABXRUJQVlA4WAoAAAAQAAAAswAAjAAAQUxQSDUHAAARf6AQQAAUhTAREXjV5ruw/v+/2rb19n7HTtzt4nGZHjgps8vcBi+N3DHmNeYtyZhXGjNj4jFvLnPr13KHeWXxmDddKIP1qGlrW+f3wOf8ztGRIvo/ARCOvP6U4RDOyfX78+/fHA2jxKdYfmwYrUFpriJ8zvVkOD58dqIyEwmblFDh0WHzNRLnh8zwIqU5XPg7SE2HS0qQMixUFtOy4fIhkt1oqBzUqAiVIi0XCZOEoGUgTM9FenOoPKoxMVQ6NP4QKt9oxMLLjYbK17RsJFRW0pohwJMjeotp4wO0qPMKAGC0pEdxY8E5fy+6FbD0gQgJDlPSLDDnlRBxXLKI59BWUeZBUPlhRMT0akSMkR4lOP0C8wqWu0VEbCZ1EM5mQUkUJfJKyiFVWxSC2oHk4wm8IPv9/igElRdpOaZKlBDR3XrfdAaBfRQ1j1LxIiKmK8B/Ho/HmaHtOser4DAiLgAyP+mii04drlN13VubN7/z/KXDTfCCTpawHRFjFF71pIeIW2eR+PJOgdLufzC9GqGDFaqDiO1A5Ce9LrDcnUVIvO6h2pml9xJqD1Edwe4BBH7dPSWU5yoUiU8EUt1RWl/rLVQkBM4G4mtd+1A9T8bXoKbTT+c7vWbFYsxECKmSQGKT7DWhg5mIRkHvTsXXuACI3yJZdl4J9Y/VKOmlFbuwFyFZoj0SBQD+Ixp0KmieXlaW2J9jhCVIdwcBwGN5E3g8AMSre0u4uZYDTUD8twYOBkj+9NtvB4SeE619urOr67I+/nSIPxL49zpDgK97/rSGC+/ep4XH7MXybSN92eVWEpIFnaFQ84/eAACLNggddW4U8JJeRlJzIMMI13g6g4GDnD/lGUJnFBT10pIO93hQp/aibgyoT3qG0JlV0LtTckT8gfAd6joREqwRhtAp6i0sSwonqkrsFzrNQOefmDI5oWyxaAL1uXmtCRqQ2G3NYOB1F67z5kUU/PE86lbqQKpoy6iT3vw1j+i8OEOW+lnrTtB/zLMjd8M+lDujymo+ywsNN2YAPhZ2lFCdrQBI/ugKnWPAZOJTYQP9IZb8NC+2PtfZ9e5+mfvFGWA2uc6zDM/4ROTfHxGvnhJfvl8gojOTgWm+1rMsL/Lv9wfpic9s6tpyOgPzfK2wC/MfDAclr6ruDb4mDlm2dRRY3GFXdhbYvMqus6NWvWzXMXYtsau9v1Xn2oWZqE3Jkl042Kb4IcuGWsKrpk7tzVZZNt6Kyddv6Drw67v/eNKyIRbw5T8LlP5u2dH+8bUCAxrzb63AgDpR35YKDGqW+dW6DwN7NficLGJwx/v1MQbXrQTgk4cxY61egB4BmHxd53v3/p0Z2oEBnlf7xi8C0e2+P2rk3JKhbs+KG/ej8oMRBvjHaLb9RiscD9XOFxV6yaIZ59Q9aKNASltU7zE06v5rDdookDQH9A+ZeWiRZ0MeybmReik0mhv1Hfr/2yZBa+uj938j7u11nk/537bcd+oTSM7NimvxgplRr6K/zmkN9VOnfkzLjtBrQaMP99ntE5499cK73ynS3DOZVocRd3Cr55dzc9cBgZq/X8F0DhvJ9V6Nvjt5NHiMBjdzDN/ln1l3oEbBRCaSLAQDP4iQUmhyLNR4AcGxpJUm2hici0HNMMq3BnJ9AR4NDPYi8IJediYAfBic+YRkScsdDcG6mtCC2mdD+YrgPMJUHVr/YpLFwbkiotqu4Z4J8hoRlNy9UdU3NGckqLygpE+NmMmMAIIISq4vqA8RnOcHADHhBQV7qXhR9ftsBuQjgZmvSpRk7v2NDOjfBCbDVJ4k28hA99x371sfjHaCKOseCQbj8cWBcAeAsqasewSYXRGIO5iqxUX8YDgYXhmIQaBe7GK2L4TIQ4zwqOuOAuMpoeWWFG6nqbYKIK7EJvDxNU8n84rq4pKeeyDffXkfoH7txvzg9c/soS2oETJn2i69O6dNrQb69qvB5//T/hAvytLV3+plQHv7H/wqkJzKeEHWFH9ZDyu1Pq70qQXJaVZVlN0RX2xgvtYTEZ920Jp40pO1x1MGHtFKgL8JjzaBp4Tsg3hC6LkRHb8fRfogONdTRKCkh73s2k5zY6xVyLIROGRgqF2HaNko7X8GJlqVLNLuYNCKCgYtBhZYlRK0uUBIA/CS3kSrzkWy2x94i6IZAHboTbAqRXLbGPCUkM0HgEf1hlhVUySNAYCkJxsMALygFbMqeYTyUBQA+BFZDADgFUR0BMGJWMUp7kgGAHBQkmZlid2I2R9l7s8Hbge7DxGuYFDeIZkH0vNKmLu+KLukIWrZdlV7FKSLJZUyWOq5M67dV+b0BduXeLJsX5DXeIiYZgpY9stoqH3j1/zvtzHr+OuibFs/UCaKiDgYiBf0B+BTGhoiYD9/ysvnH+gLxAJihlECzS9snMaAegRxDIT07nyGhdc8CK3uWGjtaYaw5vuGhFbN1mhoLT4GQvvcWHhxsBgAVlA4IAgPAACwRQCdASq0AI0APo06l0elI6IhMJSeIKARiWQnAttPQA/gCyQPkATCFJn2vp0Pjoy7Fh9Qddkz0j7fjzAebl6WP7pvsnoAdKR/hsFY/nP4S/rl8sfHz9D+OH7XevO+Z6FNrcyxAF0Yvp13HXIJxzf078Tv3/98v/FfhF8GdQ/9QP8n+bf957Wb2C/04Xg0sBaKk5F9iRRLy7w58R/xoxJ4xQ7dagNDXIT2274g8Mjl2oP62DuNS/TWkwFGhTHv4bJXgCN0KwBZpsfwkSYQMT1Df9Zfk+n/YzS7t6mPNtkokwdimPD96OCiXNQt/1dWXOVE8jR9riIL1eRrCMPLC/SGScrpl1JZzr0Ae4id4C0zlfyRp4ZZDNXAzwJumo/+edpiPFlXQHx9+lxj2k6Y0ZLHnSalpEE85mp/qgxj4eM6+uyPZTR86Dw1uGiDX8k01uZ38S7uaTEMMGoWUsMdw3IvFVH1bX+eJXmmNKDCEE/hSFlk52lShzbl4BgtmVPXsUkzktpNuUwSk8gvhnLnYAiPjghpyTs3U1DcM1FQDibHo18cOPjeA5hQCGM1sRKGVnKZl/uoHZzNcF28UUmBfNOtsXnpFYpq9iM4M/ZDTCKQ/YHZzB33mjC6ua/NBKp95J3mw5zKIAGd1t2ko966Ess8MVHTwthFJ/RjV2WU5Lzsjy8EvWirOBAc9m15qjM3nWzlLSwrnLbPEu2Gw/r+JvE+I2tUKSMMKv2KcqjeX/hVd5dNQPwqYAD9pAgAAFweI4KhmfxErU6gxjZu1L6yTUzsMKRg2G41U26my4w1Y95cW/rUrVtaEYtXOwwGkn6teCL2hzvIWvYwVOJqV0Ekrc1inIkiwNg1JRj2LIKGfUjVTm18hpOplqSdSoOd+bbneBc9nMJP648VQ5tduHYzIv5clIbzCahDKsvcIGU+1wfRnq3+m/N/Gn+lXq83wIfcF/f/3XWalQflAyN88KQAApFitZkZniAIoP9uTg991yy91iJugptVFnZWlDRWELzd4Hfx1kUgYUfC0yghCm7bEHgStkL/GP+nF+hS+FVQMrBIS5wKe0LE1MbLtcO2sO2F5i21LlLqpyRZxXjJf4OC2HGbGGY8Gu9LnTw/kCVSwZ35kr+z8HmooJ38ald0ZLUV6Us5dMTEVKtsTK7PCqPh3IwCcsg9OSKeqoO1gnPMmzwahjpaF/wIUWpZ2GOPd92sRilD0+Q/Ql//ZxrcciEziIaGE2T/RsobPy8/+ClqIDs+jIfncK7P3vXuLR7JRWLDuNvvpvo8p00yF+ZLhdhs17nf705JJpekLVIlWC1xgITmpqQpXHeu7Ivga9yIZ7kAnDdzr3XmEHsk4co1vC3qSWzyVVKG2YCx2uEzmXp/TISvZLb13/svlhSk+1/dvH0fHjC9IxX0CkxMWVi4Y09mAnb6qhXY70I5DCYZBrlIPUbiJOqJI1krSq5R4aCata54BVE5rGoW5j/e5L+yxMOqME1k3Fqr0qOA6Xp9Oefkqy/YYRMcnMcDva/6yRWM48sXRm+VUE5FFKSnzipBDxYnVso335rQ4RVLGZXoQneL/RTF/+IzXjT3wFvvvy7CpO8kjBVP9RwwsYBWSfEBykAb4TTBYSxEdPgqiztrPFkqfCcDD8/Z+6mUKS0DcYRYUNVxIMerxIg+U9fX7EOKktyU/nykzUaXP31IRsZOFHEjB7kQpr1USTxPak7Ll66IGbEVEaOwrA02l9dhaHEwg/aG2uu3fMu52rDFVKbkEvWdLaAfKBiEPKsoF5JRxHZmCbU75qfB++3BG7j02DH60nKJcifLi46pTX6dVbCzwQjTNOS29AhYtXuWJ/LlgZOKS+FX6sUcDJ2jsmEhTkaSigfZ40Zj7Emp324d/eBxP8Gj6Rl3Tf9eQI7FOVQQvR9jO2KmPRa5y3akZEIGEl//lyoiJj91dl8ZKlAMPPjSHDPa0xdEpiJdagCKEw9XQDWBHFbvgP9Berwu2ZCHDOD+RUgI6heZK2JAbGeTRzKgdidalTM1hpgso+zb1TrHY0buPgw6nIuBU9vL0nmdIzhxDOW3Kr20VKxRw3wWmAEWiOTezREt8ICmW+oH0IHs4wZDmTC1TTdxkZofLUfabcL0Kj/anjCKwr4ZuGWzZB7894tQbyKjRJpPTVXS+KL98vC+m58VQsJNSReEE55aaDEUa4vrAu4y8zn66UhTGzoL9ZYkLruJBFU15Qt1G5NVLzhKVxF7cXe99KLGk6yDvVLv9qIIco2CUkM1mKnejT1V/urEWauO66lPSg835FDZk4iDLjYgfjFiJh5tX/e6h6l5hKohgvyfrqc5wnJpSNkv1DzTEbAleCOR9PNu25eutIU1/5ld4sxGkubr0eTn3Y675FkFir8A27CwAbmbgeoYtK1xhGP5u7tn3nqgL41XyWgPCfjsbJ6kqcxltMZfoN+F5kKc5KNdWNzXrpm96KUd3kg/kFrnwNasnmuI2bGlToi4GE43HvI2ZpJmFv0XJw17SIM/kWI7sd7ukm877ZXEEdLaW84Aouk+t2++zxQ9DPnMOFiX6vqP5PFn4YHhd+ZhD6b3Y4OK2CZWTAB02gZperxJwStujx62b7dS6465JAfraW/G0NOJMXU4AzDjX0cH7B4+9iWotjXv862dSwD8WNbBscklwYHwM/KYTEtCunj9KYDSyWyyVNFhSvsTgpwaLrSFv6KH+jIYN8DIolwaC1+gpjqaKA6JeMU+dGBhTTm7OJSr842yB1czWprwkLjLxSGoxrPVBUcM0Oy+9VtEZwBoEgYf/29sZf9WqxEII/FDkT7vlGWqgm3G5GW5tC+4yyqm44Y6PzCaMKEjC+F6UTzP+t/JnFiJaXZlOHBGFhRcvWaBD0i547yh+Onjyf2qBCSJZLMLwUUaT+n2aYM/r6/5bQTKui3WZcnYSBbiV+7jnY+zRLDWPxbZJ//4XEMiQQkrHfP4R9IKH31SDDmLCP0dJabKPltAXB8osANU2dGaAsPhq2xt9DlTXCdmIrxM54Ot5YaUIrvymu9cYkgbazpu+bz95DVqVAbBscPRT1z4kgbxmtB8V2UcT9R58NteoOEUFXjy34cgDtTmSha4D/znUdiISOiXnsdRo4VjSpmOOhqvGtXMLTY1guSHkVIXcqGTOOFkFVBowbroi987zl5uULPCWDY+QHj2r6QDRbW3x6r/uixdiQfunVyLyhqB1CaejVJNy5oomV1bsn+hhLqM/FTiURfoTXx4BMl/Zjwt+3SAOhiZOAHw2gnKHvqZB9YeHqVUi7HWkILPxfnDXWLymz5rUxo6QS8nT1e0UfRXom18f1GBZ7fuJlvOpPoxy1hvwoL8+fEaswdgEkFGwgqqrVK2hHSRAZI1DL9Nl9weiLSQCTQo6lNJG6xzR0l2Zk2m7I+O9+54GCaAt2gepq+i/0+VABtKJ+u8a+XqO8Qopc/gb3wSwVKQb/7XcXvmI/Cb2LJWEdtv5ESYP+FtJsWO43P8M6KAS/1ZT/1O+BYAt75XXCQIGi9S6X+Ynh+BBJxoIlB2ukNarcYd9D7BmUlfBFjguARlVtgp2DCUMwkHGBFT//y/780qDAD9WeynIlggBBgwdwjhYuZvHSXf1JU52lpth45MWH3s9ZzblwjM0/hQor+gUjgDsizc6VfIichULAOhzGqR9IhIcUCVcvRfYJA162XKPY4gu2TSGo5wHX2//9LecxgIo0vw1JoahsSoGWfz83WrDdk1RGukirXYrv0KGpUhWdhNZfi9ca5c1vOQiQNrq0OQyjIR4WWg4BUfHLv74IbDB54TXdkgq1TscbTAIavvElwsGCZvLZ+EIG4+IPn0ch6NOwOpC0Onjze/sUDnG/Mm3DWcrd+MufSzy9kSdj2AqpHNt7ko0BiWhwfVp5OVGuZj1AL/h5yMoJCUQ76Ga4ialfhVv8E/hwYj48Cxcivedl9j43on9jUvR5XOhoD6T/juX6gObIwl6L//a2H/8TISOykn+bb//vG//+vnf/97gVIitinBDfdXSeDvjLtU8wgrZLSHuqneH3VVgVpVsqBfwjbdTNlPUuSGYfvkSy8ZNcr6T2oB2iOHhhcaNxr0CWz6NRgs1Qz8Wh0/5EZ+GJHH5rNZM5yHGCkO3tazqHNSxxfEfrzkyUq6Y0SvOQQGNglVTq7KjWQF2nClG+U/AZykQzl8vy94Aki6llJaffI3eV+mg3lRT3XxnR2MGuZ/Q5e8DBllsiJQ2ccfACdMhWBxAdwdRLiaK9Blp2wRLNbyIBsBgjQE2ZWt1WCoy5cZqr7zdzpnJUxc84am6tSnHmzKvKfLQV27pF4pi78Nw8MEnKLA2r5FoX+8C/j5Rln7bFC/MUcERlov8sFAiJZAV7H7l0L5JUL2e112CZpOX/WLeg73dNI1dvpUFf4IxgLR7BHs7jXekmrpLlK9Op+id1kP/CXyv9hOoM9bNJHuOeD6CJmQ2x8US3AFMfb/TmmgT/zgtEskYMiipfz7IklIGD/t/36NHr8OP7CdQZ62aSPcPY++a5ACDfNGX/8ve/y74/mU0kHjnZ/b/t2PFfv+8yegTguZxM/H/QZ/+JHuz2T1Dj3PP/7//eiPq+VC0PknhH6E09Y7yc1Hhvs0erol9PWtf82/wQw6Sey3OeuQWDdz8s/+lWa9yVsSEV3IPBqQZDMPa5BgWCfxH9eUI/whHqzjriTRrnTNlbmiT0WNua8RWJjShEqiAG4+sReRIzEquO++YzWfVnpV65aKDBkF3bYvT5815ADPZ1Ltw3VGyBbNUM7pVcxyZkxkSDJ9ChKnNsgp8YEkVzqO2+Obil2Na6LXSBOS9So14qp5N/+w/t0anBASC+dQ5P7j+n94dmZCXfu30PM+WVP8gU+83+GCNUkgvWj/m5vxSjUTlp0ZOwQkRDvcTPJzrNV4KlpU+9B/HWb601CHjQ9duNJZqE2RPeDO9q+D/63YCT6BkIx7zs0vXUtutx0QWgQd3Ov8/3TMBhRAAm6KmdzL7/H/Nqi0KZf123CjzZb5v8T//TuP/8uYklzF1+coz/9D4nefnFh3m7/m51q3ixqy/X/ApdrRzZie4pAGDeNvYEn9XZrkQz9GpIb1FLX96DuIxEb6aNRZmeBNwAAAAA=="},
  "sakura_tree": {"k": "st", "l": "벚나무", "w": 380, "h": 254, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "cherries": {"k": "st", "l": "체리", "w": 161, "h": 167, "g": "꽃·과일","d":"data:image/webp;base64,UklGRswZAABXRUJQVlA4WAoAAAAQAAAAoAAApgAAQUxQSJAIAAARf0CQbYuPsD4iYviLzoMv6v8XN65t7VtVAntelaHB7gkVBjtjKIzOUBjtKMyJuieT7TDH7snYknsyWQ5zNO1MnrOtkXYYWmNOU9Ca0GBS/a+SFtbvQqU/WWNeR/R/AvB/42VfshrM5hU2ajYUu0hEDzaUuEdEFGokE1Tb2UjmfLoaSGSl4STJt7OBzPiFG4dd9slajWMr+X4NDdNe8lnY0DgGPZ9Rs3FMkO8paJiRsl9wbbQccOCBBxoiL5DvNmMN2Gc98cGHH771jx+c0861uep3JLQ/4I6/ueTPdlzbWi9SIt+UqZt92/vEP3lNm48zT2y15lRofvQTHglPnmgAl71LtO0lImJBzS59nWSyH1358yrR8+tniChnaeXc8R5Jdj2izCEoEFHG1GqK5DPKrLdbSkQ0amg1L4+5v1sH26kQ0fVa3bqqIgRgmIjoAp1uWyUFowaAnUTEjjf1+UaeFLo9ALCfiHLHbNBmywop2QjAKRNR5oCLdImukEq2EAAQ8yhPGeNpU5PtpGbUAJAk9hpLm/s26WH/SdFNADBNmT+wtPlSQo9YRVFXzX4ammBpY8QNa/ECKWoC4FTo1IdYuiW2OqBDtKooawGIu2z9CEsbzjw7TIM5UjwAAONuqnWQpYyWh2nyUGUjniLWWTPrXmzH3bSBaIUmzzcULZLitFWz7G5ENJ8x0VIiYvdbSuKeqosAIJqftBBZzZpoKRIRPX+oijlSnAvWJN1+wC7nAnakXEO58+WNVFVtM2um3C4AJRa0o1UfoiOkveCp6kLtohsCUKCwHffq5A6TdauqXcEaZ2WXCWAvddi31CN2sqTtpJadhNphdwgA9tBp9ghxsiPkLCpKmT5TbnfNNN1kb+ehbEjGMCnug++iF6oZZ0MtfLTNELOLiljIJ/r+pFEzxhIidIRYrKroIviO5W9G7TClW0c8vmxQaIui31l+L3ubfGJepm2rAPUL/YGUptvhv+wFfSLVXPvmqkAuILJPTS/8Y/lJ08deWWi/tCJAnQJORcmoVechdwj+i+76M4QyJt8YqcysQ91Zt6fOnLsxUhahI/l2q8gejvrLXnOdKfdIuySUNnnskoLsYagfzbtWnYfcU7FXiMI8cU9e9jBwJt0E6g66vZgR6+dJknSvC7xTbk+9aL4f42Ipg+Ofspj7NYNr0Wuu56xsM4bFshbHR5LYPV+ywBtZXbDq4d1JM1YVoo56TkUO+12rAe6kmwDn/ELAKYv11RsmmV7uK+0QnHF7eGbdEPaJpY06+2R8mDvZgOiy18yz0+3EuBgF/aJVMfajy86HcDTvBnjG3F7EPbEOvxeJny24o+eakDhGafAOug/CLov1+BV93Lc+3PHDN5778jnnnN0GqTN0CVc0/7yBWbEBn1iecjt+cPXZxxzXZrS0Qn6JOrmc1V0BbBVL+0wt/PaEVgPKo1UKcGF5IQinKJSzADh/O68VOiYpbfDtc5uAh4UoDGD7ydBzivrAP+N2Ak5J6BMAtpiaLHrNAi+y0wBs9US6oa+zmrMEkm4vAMyLDGg07A5BMJ7vr9nqCSQ0Gne7RKL5bTX2vEDa0Gfuw6CIU8kYALC5wpc1tbHfe94UwVLOqsGjfDlLm1j+JggvekEfu8TFgtqMuZvE9nphH9y6wkMhbebcoNiM1+mHLUscTBt7ZdIQG3e76yBe1S+e74f4sNtXDy/Xo6AuD7ndEmL5AY7IO65us15YgrOS4sAZd7zhF9ZleZcpAUtZkwM4888+TZrE80OQuZcFuOA8VtOsyYR7mpQZCvPB/qNGi15Yyjh1CsApahNZXbCkDFOPCAa1SboJSI3TTUIo6DJNp8uJekNiI7RRj4LXIcepZgwhu9SkhVNhATko5ywhTOsxTBlDUoGCYmN6TNHNkPwxNYtFLS0K3lGydlO3mJ6RCjXJ2sl610bSI0tWkj24NqYpY8gadFPGmijSEGTH8hlzLUSr1Cctml8IaHPAFXfe9cVz2mrGiLqkOatuSBPn2296RMR23HMwsIeoQ5pd9jr0OOM1qr/ryweViK2XV/JO0yKyRNw7iLLt0lD0+nWw50k4YcgrsIShwcMk4WBD2l7KWAAOOPbYNgV2SQJNfvk4Q9IM5QJHf+67f3vrrWevsaQ9THJ3/bBdij1NdM3rHtWy3x4iyS5LInp+nQxMEblUP3uYnCTJzwTE7DPfIf5MQMrHCihhCBxzxS/eJ9EHZUSqKuhUrqO/8+YHJHGjhCQpzQU4zniX5KYMsf+poZ56kWWS3SFWVJQx/Ox5kp4QilQVUdjvEZLPQiKDpLrHJ1ZVQL0iv1eW8tlDKjOmwLQyCgCIeUooLLBXXROAKVLbLVBUdxRglxQN8NlldZcAMU9R2uCKVtUlgHFSnLO4Yp66jIE9qijENUjqmYmysmaupAZkRT1lm7gmdAgkSXkP15QOwX+pG9At9JG6hHYFdWmDZ6cWJXUZ3YJlDUyecQ1Ye0WvpAa5Ns0GNcgcoIPBE/PUpXRIc0Wq6oYczeyyuj4dEuAuquuyy+qG+ParC9sldTfzzSjLWSiqO51vXFkK2K+ui29QWR8wpa6JL1JV1Qwk1QX5UFSUs4C4sqwpsFvRAACnoioFwWFFmwCgoOpmEbuqhFk1u1V1iuAjJQOoHVPEAkJjSpp9op6atCHkVBVkDB8U1PRCfLeCT8J/Qk2ThJgnLWvWiXkqsqYE7JfWjfpFFQOQOSwra3JMqOiQgoKkTeCMVuVlTTkxT0rK4MGsvJsgeUJGNgDumCctLAvzYqwDgrOyEoY0512hGyAaqchhYch3XuNj95tCeFjORVDpPJ7nyFxjQuKijJSpBLj8dddn4dlDITVaFmMhKD/zO0/9/Zl7DjEg+dKKSO5krPnNZT52ARpg5F2eyUPREJ1vve+341oTjdI+6/N3ffGq4wwIAlZQOCAWEQAAMFEAnQEqoQCnAD6JOJdHpSOiITI07kigEQloJwLYKFHWcdWeIz/gAxixH/r3VhfQ83+RntwWl/F/i3nbUad0f7D7pPnH/svWH5hXjn+s/zE/rh+wHvS/7f9Zvdv/kfUA/tX+l6zP0Df2I9N/2Q/7t/y/3D9qf//+wB6AH//4kL+1fi1+o3mV/oPxc85fOSDmpc/jh+OXtrLwIOff8nQrQBNT8gP6T8IkUBhx4cbihpU93HZT/ovaDdF7012SXyEe6v/BAlCaoi/n2GnAtWSq3Ooe6cLigdL6yaZkVMrjPDNHBaQOEFRdVVH03798LrXE8BP+3z8FnyQYN1LcBC0e+1qR5QBpZqQHdP7McKPVgiVKcosyyIMl1LNOCceDZ6qQuq7wJNick9MnkHhG5y5d7gvnBVzw1mr39B/pbCHvZYke8y8YdCmWTITn8wVFUuTNf+in3K8PY54u+z7fDixzrKSQ+RGCst0aqRJlsqUyPEls3MH4GWfCuwI74UJCmAIYXn4j6qnhrbANZIDZtKNHjiCYv0GXDwAz2LWtYX96ahbwR6jYDeiE5T+rrMgFW1R0O2BZpzuQZdJw6EHzu387iJGA+0X8nB7ERIrXm62TJwpexQsTVJyT2GVgH/j1ysZ5LhETO3YkfhBplJAg9Bj55YhFgOUpbizvo/CwfV6nfOi6F1nGnGF51CQPVuVcsJDvR76lyQsmcvG7hW+EG7PGoiMR7kk/LHmz8SqLYnzU8kK3ZFlooGradN25Jfh1U8VOo+MkMfb3p9Kcb99xdYjOeaUUt0VLn72GdDWyrZD6BT6L8XHMHuQihBcY6sf8k4ZHzfNKMVAgrVtpNxen2PnmzF21BIon9ECbAQwtBDVAdsaIzAD935wAAFlJxVPwMsR9Rr913Rn/D7JfoUxm8TT8kppvKBAMp8oKOpOny2xL/kkBQPVuOdajNgirzuF9VG47hTzQBKjqadwD4+v45PdpufuutuTxiPRPwuzNJAgQAOoiZB+0E+KoCkaMwmYadXdSZzGZnwyf/xYMTquyilciljWqDKUijrGcdBTh/YFNlqk+uPg6NcuhNKb6k7Il/Z2OklfvrERBTMyII+TaPxhov/tyoTRfaO0Xu/Xh2LWvdWZqlEf0BiPjICrDpxFfkMFKf1AnrQaauj+k6wfqx1Joroh67KE4yWUPolMdF4HFoQnCSDYjdSiUF2YK4wmWLOJoDZR/nejWAwFU7MyAZPzgcAGepSCLP1dPQa5U+KRouS3u9HugijL9Fq8Gx1Oys4EhRSfn1pyUeXdsFqbWUzb1p+uVhP5T3wemDT8qbsXK1mkSLPNfQpITcX5z51Ssjs6hzSCLQjQKckRuZ7mpXevwhGdvJfdSwhzYRSfqXY4eqC1vKJqZm0V5/zfgDtfdQbxU29fOXIC265zaHCA5RJofBm9hGRCc95YYhL8k2c7dogobiMFd83E2GZP8/++zfyQnL/WNg8ebpU39tmbdox2r6nWr0fHEDCIEjhDsTFaETtfv23c0u8ldP8e1xwsuiX9Di/juGjdvcxzzqNbQqTfpBnM98Qxl1HlXCAJiIap+1UkbtA6sYbnZMikCRq6+Bb294Nit4hquUZdTMQCX6nC9H6/5XWSWVr2a8Xdz9ZFI4X1Yx3nkDZBIJlWjAuXoKiYoCi4wIRZ84LgcCZf+4ZoUxCHDcv1i+N9UsX6+R4hAuEnS6zJ17JPMjhYkG7ZSs4ffp0hOlr/37aCm3mt0/tpMYNHIfT3ko9QQr1/5kt4o2Lt6Y9XHJEE/B5ut0KMqjnqJpiOVTyM+Iyh2yXZNatRon4JhRX0YwYCnZ2JJGLaiI1xFyTRGEWy5UY18jATS4DrGCZUX7TYDnk7+vPQROof0pCQhdeVNRkS2NvAOAI0TX7Hp9Vdh5TvxROMc90c9k/7WeO4Odgp8FAKIBO/nS9kAdRMPbcEkwJdNqvKfwllhi2md58k2TOab7pkXl/DpS1f5uFq4duhJ8KrTEOSV5u6JSBcIdsmKziWrCuf6p1J7Kwb1i5znU55VYmQ4ENyGRikyQ/rTUkZPhtH4zk8yrqYJW7sghKt0RmiK2UcYI7qZ77kQ1hkixoEQHvWS77imi7d6VL57jWxEg49vB8quxHJK3n8KTZPrURaLhHFQOAjc87N8OifiMwCq/YmbipYp1hDPKY3YwfyEfXGZ5wshb+VmthkMK8HQSY+5IDJpX1e++DcCYZvE6h7TybH5uG59+ojLZWNJlTYTLk75lBUIM3y2Y2osMXoTKqWonFMdAlI4qLFirZBxt45AjiVs3AD0UVbHilFLpzP7hxN65mkh8CW43skfTb0acrntbifTqaXqXKD7BpXCbqOB4JSx5vB4Ja+/1TmIfffZ/GuHs6NP8xSJRrLOPjWF+6NpPpizQOLXj8P0EaE1sCHG+OjIByg8vph8vn3joWRX3vGHoJrisBPKcyySyXq9XcJBNhYKpExoqsQKYitC0wdANBKAeXzFze1HvRT4wO0VrlTWyM9v2zdXbclXY3f4mgX//5qO5Fbf9LdrxP2CTWygEGrUyynEoIPFy7hBPMq/oqKXut6OGkCZznMEJ+TjNpo1F20TL49TXnZcRCThx2l2TY88DkjsinvU6RZ7IJy3P9hod5UwshSPaA//Gv/9P+P/+mQs7Dvz4neHrn/+ygHMCK+duC3eonM5TxXbMQ4zqJVQXVjz6mR5+VAIivIq7b8ESF2/0snw1Ajw9bWncRR7XLsffQSAiyQwfgcfLOCOCPDP2ImsokUAxwd32NaDt/HHj23epFxEIqIk/eGZSb5lAFjzA7PRa8nNSCBk09htB9Mmoozt0H62bZg6KOX3dO9bbngkDKhYMM6C3bdEgLUv1r9XH8x0GW13UVjd+5XXxxqGqUJzGnAL9gxWi5oVlo5LI25f2Ftr+wik5916OvoS4lzu++G+q4OpZjQCH8u98yJS0hI8BWJkT9YxO4g8EH55z/JfVXrZoO45/Q44g6T4eG7htrhZDbDdjGjKJkz4G3vByk/u353NXBWPzq1x2Xv8GQWmvfDcjZq0MVAP9cczkjHUqi1+9Df3llipvsQ1dpRfn//7XY//vZEYLZxH6XOd0xjqBqronUgKL3RjSgXILisDm08Nmxoi8BsN9CeiVIQnnBSB9ExnsyimQ1dNTZjqmTMxKbQmzl4LDCFPxenZowQQo4RW7bol2b7uTNfQmJfxLM/QlpX838BW9TR/4CFQGQWKG3J4CBrzWESD8uHxElCoSE1D0w+iv8m5IjkSjdmDstgf1YAHU176voQIFZxWY/Cfj+rotNrqxWTcTbEV6fpSPxmM5ilXkhFxihyoAYGSW/qc3d6gv00k14+mkcTit/i10KQ76GdAQbjq9WRLDtucd0+2W1q81l+fVJKjH/d288u2i9YsYrlrzpU3oCPxVlTQZGarp1WfsOSl0ps01/6xdC7AFdky9SWDCGcNtHa8HCCod9G7lY+mwLPP2hNwEejpe5ElSea6R9xwOwAFOOH8FEUxRVwBjvukvffaH6bCvOM20i2YhXXkc+4qXt1e1zIuaPlRNJ+m2lCbeOc3ELr4DI5zoVqfkCMHmr5fs7DUbjOBOm0aI+Yib6IJGQmIezL65N25m6ebKSBMrHadw+mf7qoA0lML+HGPcnkY1jF+u7lp2+LxgHP82knMDNoYEA6pAFwIam3+0MEJVD0arTHh2+z+cidIUDpGSkNXp/m4w+j/EeHt2t4uS1mH907ke5Md0RExLoqrxFXSVcRLg4nqY9L+J+iGRGX69K71mVhZgLC+mtfEPeE/5H9tQNbLwmmPC4YubCRPmlG4veBhJzUiOpoWRKg3S0Y6QCreU9CfisnKtkX79qRPT6flT/5qv9S/f4DYo3R0O2W3hErqMO56vzYsyw2AeMhg+C1qWhOV2BFKUxGlXRr25TqDgAo2LBMqiVbK6yacAIjPFfrcrL4PcJOeKhxk2xeo4cSQnHMktXdOjFyga52vq07DJa1wPlgqv8nm9AmS8D+FQJT3q4eDB/stiHXBsZ2l9a+fHCdtwIUVKV55hGmi0wdz8iL6tnrefg7BZUFDcdyf4nSPH8Sz/bndS2OR7+GDHy1BhIarhSJgd9JTXtW+ULfDfRQY00NwePEX6FwyzwBkm9W3kDHS4Qmykf9YfhHw2vXphoKaXxVAl4a2fYAcNpbJTQI5fmhi09albdVuAbKeXCmiEKb/IQwJaZggseDTvKhOp+1h6ivuY7Cb2Nf8mm+Q/kAivq/6nVn1BLFPoY+PoDHZoNBF2Y4CgU0M0WtpKFRgTbYBLLM5Q3lLxiYZGAnmdrZh6QWs+e2b9/7ROF0kE9/C+KVJIDC7+e8IWo2ZUDT3HdC/XtGwORJtq6Hw4xWZhxo51EjTPNErsUtseDqx+eQUQ2B07u37baEbZBa2OmK+isHmGwY22KFd0AV3GtC5nN5QaQFHZds4dddTFGYkg5hgJPxw3Pi0EFNGj8bN9LhQPIRHS9lXCn0bsGs52cDa0TzFp8JImZQQJJ1zbyZoUvouMG3/TTCINjU4ByJ3aIk6PrDi9iA8p39BGoO3W6ZWEOoi9NGiGaWlKI3d6SlWHrjR7I/cmR5kbPTpm6P+/7gjyONkm3DYd5aR81r2Nfntf9hnElhwdQS1W21f40KUDH5Fa3KAP1FIr3R9/kyNW4iw1W76QENq61/lNVqyfK2HGF4fnW2e16ogYZTdUSy/QdlVIyDlGElth3Qk6TpIpu/4SHRJYbX4izaKR0x0w4FnQTD0NZ0IyeCruuSGP17yItDkzLolpULl9yGkEx4sHrHDyQLtXkYA4zfHr98yFgWnANjzkccdx5J44NvR+og6aVeDgKE6bpf4sB3TtpYHQTmZnEQIMJ98sKADhrqE6iQolJsC+z5u12sED5aNGcUruo2l8UWDJqVfJkIi/fLtiE6qpRBEPqY2enHmEaNnAPXrdLqrKC5OBJgVmQ0+ezY0dM6p7vCi5fJ8/WaUbp3/+NXF22yeC7/4QogeAEnNc686ROyh9iXgb6cNE/wQ2/gjc8oJ2WAt81D0awFuNxLkRazYAs8qfiot6dHqX7r9sPcCKc37GoNdount/04J/ee4L1gR4JH7wpdPANc0pHZs7GLC/No6C+XlU6z18b4YuVTSTQO7/lH4L7qwNbP2fpPl+B6i+50oMqfO/kmec+eGdpiddt2Fau3S/SH86sK4HX6Zs1CZssy4ePC5NSKgjt46PpUVD1i32N9MptQeU/JKRsNljeJ2r28n6gtgwZY3CxMzfxvuzugiWnSyd2lnYlozyGAa9M8vlCSBmGeNEzWsf/T5YSoT717j6KimAfj64xrhEwLrKA7i6sFf7NjE+dxPdGqX8RjGqp6wPMHU1n011wDi3Sr5352uMJJ/Qq0ugzihxniN6fRhzYm/SGkLb5DQv1mrSSVq9FuOoZoB+TCPK9FOhF487feTXZeeHpYRpFgga+DvTdrPX8DTw6yd/OOjUcnmG1ni+El3D0/L+MN9zjuhMGY+yBn99k0fgepvUrhKyYp27QAnOeS59RJ29tX8nqxz73FEeplKqbOlawGeFlrd+fqL9U3SYaW/wleLwsgenwa2IzZ/21OKVYfpID2WQv409W27/v0Rkrq4HkZa+uPHP8wImR8hcxSwGiswbIYY5AVaDlOS1sMjKctHYwaI57Q+wWhx7QKjr3x8XisItlZO1z8Meb2pYEhCMuKcpwHZ+f8BgDCPl7T2TYGZkHU3ooXTy+NoBNS3s8Yyib9zw/o48Y2bYfTUhctEy7P465n/+3vITrDI9ORTfKxY/znIW8m/8ZQxz5St05Pn98ga2lAA"},
  "tulips": {"k": "st", "l": "튤립 세 송이", "w": 380, "h": 122, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "violet": {"k": "st", "l": "보라 들꽃", "w": 140, "h": 181, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "flower_sprig": {"k": "st", "l": "꽃 가지", "w": 354, "h": 102, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "cat_sleep": {"k": "st", "l": "자는 고양이", "w": 303, "h": 164, "g": "동물","d":"data:image/webp;base64,UklGRhgkAABXRUJQVlA4WAoAAAAQAAAALgEAowAAQUxQSPsFAAARf2AgbdvYHbQdj4g414eVazIUtG0jJfxh3x8dgIiYAHblquudpdsVJ55W1AgNPse4RZsStv9pG+kvl292hnmSzDIHhnmmsIzJMM+ks4yF4VNxmctdptIyFZapNHQMXZcs3ZbX/0McW5bcLpwi+j8Bkqptc6zol1A4KAl1HVQ7oFHAdZAOAsKMAZKAKCDDOjYC8j6DgLld4Z+wnP/71hH9nwAQX9U0X9ADk8uFgaDfd39TS/1rDdXFDxws9ns0MvFpvmCwoumN/v4RHRlNJpOjeqr/cDQ6BYhzxNUW1jQlaEqnzEDLbKClpbjYQ5xR39+quJfq2/9swkC+NNl1WzFxQv3GYMtdK1Dx0aiODrLx1qmE31eI+IniTldUDFN0fLws4OG0bCAiFrnSfcMGisgOl2iER0iYudOFfIEPdBR0vDTM4ws0/URxnXX1r/+MwqYbFmu2Fv5lxgrcRr35tb9R4PGeg37NxvOY9WKXWfds3EChGRs8l1j7LdujLvN0wkDhe8PEyg2Y/SQxZf0PKOORzVbOWmB5hqgPDBtSsO7zVGKm/m4B59ihvqKjpKw9mGN2A1o9YYavGDZkQWwrVUzespRWXMItfKSjvGxss5LxiyUsdIl4a6DUqdK6fLj8L2tz3cEdq+w09RB5HK2fcIeV8t8hsi3f2/jEFcKjWsjQJst1AX+jJhfJ5/aLTavli7dqc6d8TTIqrcgWOrU6X7L2vJo1V7JxUbN3SXaodn8iV5MNw/M1idpntbyvfIpHFjctpmHqtiWyNKdqPLt9gyTTbB2e7MqT41jtZ1t8MjQJALZvJBLsKMJ0Y1gVrukhIBuoJoK5Y0V5slQRyz/CwJ5ziFDDgoMdXkRE2lGgJzeXe8Rpn5BgT9cicSYZChssIcJsVCjIjuSK4jswePIqUWJStL0bFSEGx4p3YKkQ7RcgdhURYbEAwvbzBHDHipitECA8QMKOKc75d0y41blxBfXJOY5dKOp2xSE/g4WzHBpVXMf8mkYIvzXFzQZa6surqmKxSCRyyy0HYrFiH7FyDAwRGaUGzUzqlCbHuhpKpmTx79g40u6Dikn7RQYibjdZLXykc0TE71c+WK6IxEfl8yQRkbkXQh6Ff38RcklGKIQUZIyUz07IvCRkTob75COdkzH65uMuyFwvfMw2mWY60jkmk0rH3WB6qXTOMnHvdHyimMwnOlaA6XJl45Mcs3Fh4yIwX69k9ClZrtiYBVn3ChePQla3V7kozCaHSuWjYPGAi0IL7p6KPmLBv1MxB6zMmPgkx4qjYhlY9T0RHcRSzEQUguVx4eEksdZmHo6D9UhEkQ3/SUMfsRG/aLgIJimf5NgJnyysgEnKJzm23AcJd4L9dxKW23MzDtJ5HHpaHjnozLEne5WCHcSe2y8UrAQOWxzM5CA/KTg5lccwM/AJ8IwUdPBJDFzFpyeALePiPwj4ZDoXeSOgI4fPPQHbFD67FR5bCnzHGd7QOZxiQsduI5zkHl16CfA+QHdyGrdRBdeRwy1mcL0ebqEHl87hJvfgWD6/7YoN5/CbT+BW8XN3tKyBu4ufDAu24w7ED2w7HZDrCu1aJ1Y+oV3kRLhGli5wQnaQdRJHQgK2HBx1V7iGFGdkucC6CBz2HaqTuU7JegG1AhwPj5g6FedkPSMaygMBwwke1noOCNl2aD4p1UDQ4ReY4wREdesVy0oQ119hmSmQxLMK5GSOSNKcAbmDCCWDrqIYmgqCD7oKgd22CIQfLD2bQimnIwrIGHj1Z7dgY4cikcq6jxLU1kMKyKnuf1V3g1T3phABAFCv2FjZ9PGIkYWOH1ZAWnX/6/0/S0Npcqy//43NIQ9Y9gZuqX1tJDnQGA35QOpAaN1rI7oU483V0bDXpxHgqHoDfgIu6N0QezZOdZHo2BsN9SV+DSZANVBR2Tys26OGPZoa62qoiganaDBhqpp3Q6Suqb+/ayRp0ExEpJTSFKUGIktVNzXXN5RHQn6PBhOxpvkCwf31VbHK8gOVdfXVVXWbIpHIgVgs6tFgEujVNE1TQcuE/0cCAFZQOCD2HQAA0IsAnQEqLwGkAD6JOJVHpSOiITHXfrCgEQlBDoCwAEeAaf+Q6q2SfhP8P0A+T/KII97M+l6evKN6Vfmb84X0wf5nfevQr86H1Xv8Z52Oay/238OP2O+Rvjt+18J+2HJ0+f8M/pN/ErtL/Z8z8iM+B+eF9xY135VfO3iQxsf2L8iv8l9N/3vfcz8W9Q7+Z/0z/LfmX+///2+6rzmfYO/R1jJLzbnLQ4nCVfAuOIqCLFk00m6ONTqfHHp291a7XioS5VuNnz92bmuDufmi4olsrjLNOfU+gnD8qmY4F5FEQBQdAD2MX3dvWQ76dhPRiqpErzugaqlUihMM8uoj1iPssqO6x4Y1mK5KSpV7c29nHTEFKxnxnDGTO4gGqqz7oeNokerMVRmmoJzpnfqVIogWWc0uwtnu/sO+XvLDT/hENlEF0N4f9+UvgpkZNoMB2manUWhbeNE1x38QUicR4rvxbz16/FHO5oDyUVvbN9J63vBZKgfC8FH7+TKBygW717fooCnbB0VE22yprkhQwZE+7LpSdWkwN55Y4gGqjZ7VYIB5fR/jrulI5QoyRFpsUJKzxGjbCAdN1KKqGzOOWGLiw3ZkZfXdfZWuAFwsVRFpqpKq4EvXOIa7ssaPbqUr9p6HypXQEOAflEPuNgcgk6ZoYSTPZC/QHHsWH3YboS0yaPYGL02f3Ts233g2qddbP4TsyhxBdWU4R4QSDJwCsraCVWhZG7oMexQK+OaLDrbqX4S4Rzqmhckt0l3ylIRpdB//749NF5xu/q+jK0rGdG5y7Ko6HVTzDA0ZT0a+4YRiwNfVpoMy3M+1bUDkoKsTBcGE6JxwOLpBWxpBH+xu0nMuMXfyi4c3qCVgEZ+K/kaygSXNkM97kEDMzxzIrzfyRulL0CNi2BrfyJSbenm5/rd/fd/icnObm5lfA+75hTfQ7RB/xWRdcFIMaY9eIZF7XcuFBi2zetghKtGcveivsNIkjqUKsf+HgNU8gYGZnVU8Up0myIhhJ5f6sAEDe74VhmcCjNVddiSDsACEYUbd28UhGzWznklSquFfUAU0lHWJn39ZF+Cn+S+w9tP6PWZkHmP526TxQnHziwNRzVmf//glCoaYmGIkAdjD57tee1MmnrroRuB+DgM8JespkiyO4wrgyRht73GxUL34il6m8LhJwYQWG/Ukr26IXDyBHjQOMXY0x4fX8FJibSCAOrcs/Cln1U5z5gLc3/XYVT92/9A7jlodCC/4BXTnLjikE7m1erqu1vl5q7FVDlXrMPQdqFbSllmNJCXjWwgHhOjLTk6MAHnX9AP9hQN9q7jzqSx8AYkY6ja1dd+E0GnKP3FzwXmjpNSvyGsj+j9nOcB6DcRcsT7pHOtz1te1ByAP9MARHs8hvGjaPIA0mEio3FmE37/20p/jhDreqzHoN8QQwKImE9w4aY9O42FJ1D9INb+4GfQIcnfvbZL52vE1k7ThW6KN/UxXo8Uu/idHrNMH9p9sv/U3uqXiTkAA/t7qgA5Vplu+4YovIDn2GgK/QueWCHsS0PxB4j3qzaDidSInpRbWf9t/Wm/5F+6pjEYPi1CQpiaA0nohUaIisfnIjpHd2fO4chY6IZI+cUFjzRMk3VtnKS6Je0DkeXLogCGthICx5KcFfLckLOgnNCGqc749L+bvM2blOvlT/hl1Do3xlJ04v0oayVRnRq2UGz84/jZVw69fWOtZqPJ1SQGuDigsmO5xvQYcRp/Ofo3aGEVh00TNMHUKEhLf3lOpuHzG1Qu+Gm5kQZZJmabEyPdHeMMXn0EKiqD+7WmC1/za5mAgzq/9pYA4TSja9rIjHWjqJ1dManhkCNVzotGLr0f2VqAT3c2T91IuzBPpeHMlBjIkPSBGScR7IOUpLohFfI+BRyNoS+Rfc9K3wcVR2TXhgZLsvEyyAQJBkELZ+rdsoxKFOag29UnVY8jVNRZw3ly1nzY1RLkcw1f/dhyExsAY02KExtFqiq+526xZymPmbJaQ8DJ3yDbiWab/kLBlGo/E7IZLFJCC+TndwkBePW2Y9lcwk1g7qZIQyYDOh04HrWGsuM+3twPl37oiCrEqI1qyptLY8EQbsRPGD387gEjUveGRk9rfkgjcND4Klnyy67/tBnIgD/wZK/t7ZCwAVP//9HwAD/fAqZM53xCWKSZ21X20Qv3N7wqNgXei/kG8VysX7gGGxYrSTbvDzmM+W8I2R/lHM0s3F2piauqMRAF6SHM6mCagwFIioU4h6V0w1M9hMN5DjZsIIvztzLfjCLkSKlWOPmZJ6X3jl1imAJ0jcLhMwsZlL/6iWauKCUs/Z7VDdqhjbU6MwzS/hHI4Z9DatpyoC54mjXld/uj5i9kOXBI3lyK2soTWLWIEbTnCNlLSyHOWyHNjUF3cOHz7u2FaZ54H+5VqH3XQ+XTbQnwAb0Gd/LjNcESceqc7iUUdWxxlJvSuSuoGeYePVOTDTzK6bqpnufYO6WanQHRHN9JVvtH9g0X4SK+rsaDLJLEhkED09p+NasIzVX7LHqoLE3wEK3vEDmwvwNMdVF66p1cvocoBRD6ZBDcabpw/vDS8fonohjrMUy1LwF8amvvDPAGVLerzydm+OIq1R4yJu1tTnBnU2jOb0qO+GEnZdFd8aNtQVQsc/Xf3ZITgz0ApDtV83QlcN9gQx/87jMe7kaA9WiC8PMjP4yblq2DLlWhH//0xsDw8r674RKEpRIC34sbvmtQv1TOP03Kf6S9AjoAe8FtStuet/7dehuT2//pEoQsAGkev/K0pPlluU9mj+wilXD3qmjRj//Oif4fXb4IZ270Lh3a8XN2DgCTCI1L1a/9Xaof/4NfnFkNYn4FS5Jyv/Wf3fpyeSsPJwNIN43W6XJludHze56eWJD6A/bkxp7eGuBekViAY1E6WlA0Ld2bXzHppo8ltGnhknY9+lW15ouxL2F9kHIM2OpVXP7OQPvGgkIXnjvZFLKx9hGZvorvX6Dq+PTO+WpuhaQZZpRJXVACvC5R+s7IDhDZdwoV/+IWkJt+jragpHur3HAJ82DjxurcgWstzFeYPYINrrbl57TmqfmMUqftmZd196sq2+uMXP5xJHyjN25xqa4DDr78YCnVTZeqZgDzdS5NVzIrzkcroc1QczPe7wU7WH7GW2B1HHwU405s3Q64t40SvFAtIVc+Te4H/TSBjjw73upnmxZu8ce49vPbQj+76jRL9gM9Ie74ggmJHb7aUVhfNxIjlEZ5HuEaXOw6NzuUPucdGNoaQuixspIQSaYaQikJ7TVn7ldDsAz89EFA12PWZYJMcA4W0WnSc9odXedjbdULWCpjW2qt7H0JX4tfuR56dc73sTg29PzCBtW80JUqgjbgsS3J6dhUBxh7BUwUebAvmpy16NMVKR1juz+62Cjp2J7TFpgMz8sf9t3j0dOVW/qlEDwdDAcOVRUiqwDmxjWsAJ/0mPieixmzRTVR3gsxOjvFt03bfEwLA3uLejwqnoHt+jiQ9o+w5RFG9n6/7mbr7A2P5/xHFnaFcTPFbZbeO4tH/ekIGN6BuLuRUT9snIr2fUQ++7/lMFi6l8oZjtP6bSKPY1oj++xb8zuNdqEIVrs7TtwKiSVro7y3lmWdi6lxrOT2MTq35X7dg7uLQuhDHlNXI3UiAu4BKbRvWnbBMrvN1xqhV3sM+NLoRDGBD4JO2KCO/REbt1TJiwXJCHsL/Q99HkoABGho2f082OK1Dag+FJLmAgwTpuf/BrfgfrR7K6RwSUC4bICPJcde11TMH0s3EDDf3BnI9KXvOYs+wktOy2PyTmD1N3hyH4OmOY52SWeSrIFTm+t7j/QZXam+MDz3r0zeczlluzYsgWWvxm7yzusH8evNsywuipO9PaGuMpayiHb3ahWRb+ocEvNwHPfJjHC3OArDOQq2MBF8VVPvqRDL7f8OVqWDTmbU61VMFq7XV6FbwXON+O7c2n6CMpXNf7Rju6CyYbJlVfWbnbkOtInXIGpJWlsloW3t4WgyPC58MmyXl1lf1MW5k9aRzMHItEtMdOOSlcPz+SwNVXWSSpcBJFVPP1H8qNNHIK/FswcDkMIUP3ssBb1b7LCsmBvnnrgLgsN8DylRfQAeSyU2OOW6ox81vv3T1C8+TSOp3eeJXwi/gBXjo5Qnd6HixRAMZHLJsW8/o/ydFxqtXLJOnjele5o76yUlRaKMQVxBk1AFiB1vUZiSMKSl/tPN3kMNq+6Qsv9wLwwu7GNOrgrK1YEYSVOAqJBfMYA+xjyqwT+EhVy8poNVKffIl78z3VO+ZGSi4ePNPhenNAykwGhz3OF6Cdl3JUw0S5pgawau8+xQNVfinA2NAfcbvLyZwk7Eba4BqUrnskO+moPZDXLHduTuQgbGNYrfrlQve5ninVuiKDte4zw8sr/OVPC5iNLU4nQRxzghOvfHQLJfqIl2aMMhLEZWlN0iDcQubmv+ZGPDetLr8t0KJbPNqlv51QcHimpy3bkrOLSYQIJkVUzJ+jrTPGd/Ibj06ugXAdBzuFTkJoD1q8OggcgXiPHNyhBKoMWzYvLc7UXf/HSc9LXfj/PeJ1myXIXUxpbawBUtqe3F7JlAbI3l65ovwg/9fWAH3zcQf22YCMCkz8sU3ZkMe1Hx+acULbOuLZfKAWAPkhXzWkr/DnOIo7I+J6CnGeWaJOAHbZWZEHVOHXCiUPxTFiXhWPbRZ8QL3QBJJ+7AHPAsVNy8g7mbkR5TFlOyvV0tGcZv915KIOa3d+qTGR4HpWg1b373ignpAjIrncGxSxPPqo4loEIFSJlkbLajMp4jfQxteys/9W4DyVO0MtjWLyTapme7MbC94e1p5/ASb61jq0ZqkS1wk/QjtEHFAwdVQ8cGi5YZSiEfboVk01K7DCJD1PZRZUejRmP+KEsag07sleyI2+WtktLDGjDI0VMDcXNjVcqn6P8osMHM2RAov2w644xFCDwDydE7Ok+o/5ISd1CZRJTobhaURq5MLemHzPM/zQShjP0IXSgytgxI9vV9SupJgvM/Chq/dKUSs4cMTewo3nQ9+2g8PwLdnywigNTCsIHtt2eTxB5fvUulPaX0RD87IDXleCTw0ZReHVve/nR54Nq1xjuJbgwHV4nO4TKohi/54o85Eyj6gh31HtkJzoXnwPkcxgsv/9csFTBh6/LytfyrBuxz77T5yXevi4guYy+Zae19bnPa58BGoxSyQXNnJxiN7Z1LO6adYFXfcuZ96vZBz0N/E5IZC9xvZ04VjgfWJZW7xYjB27YqEr9/MAeDD40YzRk7xzTZixfNC1ooPiEMZR+6PdqfqNiB729PGmAPH9tp3y+REEHWWCLDIxnWii4m/sglLpfRn8moA6PdncGf9RpyjMafxP6aJyztlRaQaVQp47WaQwAwnb1fyj1fTbiP+H1/azTADXN2MmRUvYCJYMLwFHSac7yuWL9qrb6OGmr7xssxbGVn8lLVeAWAlp50HqqcqSkE3X7b+tBCzksDTwgc+GVUtsuAn3DfFPPAl0QBav+aGZ/fDT39y7n8izmPEBunDlcyTR7iQdB+1f9mg09+oYtvhgM8Zr/yjSx6Wu/jqil3slMueseB15/xgtfZR3mW9A1s3n7wttx6FWSLHMinF93Wg4/kueCpXrAQs+WVlsG1JKDiirx7TGMAtP2OoHMhC0rtDn/1rMM/zP4HiS1xPexmWvWgQNWaTlBvL7os3nOtjnnun9l6qoZZlxO00ke+eEdE+s5/pqydBEwDIN3T7HbCnM1PnGJEzF+DaD86ke12sUKLCQzC4VE11wOwN31HxXN2lQDyDchXAKCOdFL3/kIVXNtfbTUoNUrfvXKQs0QMWXJENR+e/BKHNlVa9lEk78dELZ/Mp5Ae0fSUh27DSxeYBQSGkGbJkdUMWKDkRbutnwyQwWG5NJGRZfHbCpAYGVqzKe1Mj8/PcZtWUt1VZ72LZY9BuGcIyMg12FQ2hSYJCYWqwylzZI1gAFjASGkGjcF+78k8aaz996z+4Bbf3VJdpt+be3I44A35brgLQ8fFmHRyPu8aPFC/aFa7h9PH+Ia/73YXpvUdb1a5UmWkh38n8i4FT9Jv8u5djopms68WjgwpH3P2zEMfq4/TxlNcsJTE9oNF+dn7Vx/fAxwtbps8EOe9wwV7++KiQmfR98+wF9SLajZZBTC9DcMeak4WRLrayRXHGXWq+qvcXZqLAM7NhEushPwsGMhEpAo8joVTiXz2lrg5ABOGMJCLqY+w1ODu9WOlaX5IWVHpa8KSqWs66FXeuCVPhPm1W82tReTKnEvKvM8ZiBiwQEEk1Mp5NI1+l/DuUq2OUzvmYM0tEQ2UiN3wnh2cXvAb/WXaZhxWUUwhtRH1KnROwzPDFOhyIAgyS/BGRdgULQb4PVW0ME4i92XmrroyGdril4tbsvm6YTvt+T6XGc92SeQDGXR2zWfMFiD+kym29+8rV3mYnXkTdQO0EJmsyeWRPG0rMd8pVfZrIZutqLDsVdnmmMlB7ZF62Jh4c5+OKXJZ+a+jNTk3oqVQSlmr/x4ieEJfRuNqbE+CQjJYIue3D4KI7/M6PlkdbVS/9uijgSS7bDis/CHL3ZmZgreApr848s+4985ZVqV8fog1W/yPD3tvshK9lQuGZbt7RxSilsIMPMmbJhYaSfcgF7Id+ui77B4yM5RvyUBBREJt174mfShp3FmOIhhyNGijPolenglUdlxuFukw12ogRMXj1jDnZ8drkytEEJ+aHbQsLVzJFckp6FpOQY5XkhJfPVTa7rQybiU3QoTx/b3A08XibTYmfMITT30iB+5Djj+dRsdm1jOIz5R2DrxchV1d28ASCFo70R4XKID3R59mYrWJb/6b/+GE//q9S7Vk0R6iFXc8/n9MUbR27RRNfvDGaD2WY+zsSoB68bW5pXv52uW86l/cqrfjeSnETrkh7WP90vPte0E1fsd9i010BSoGGOHh+rRgdkP+bfzXc2g9v/7Oep/3XQ9jPRPyrJIYQstXTQI1P/5I3aKOq/+bardZF/WZi+6e22HLrp39nJok97Bo++O9cyU4CpP5kTj50TSJ+EToy+nDMGIEdTDM4pbe+rwAB3rMPpWXSfzl3geMSN5DwkBCEH+xvm3jtRGVX7WT5U5ut/rAzKDZ1rWQP1jntNYkhwFUUS6JMkkI2W/SFajj8Q7aORLXOWX4GLV9/imrref4B7XLRmd16XVdfWW7/suwp727H+9X5rPgZddiXauPL4PraiWhOGdJslswJDBHQ4S1PERzZxMylxNPzaA6DB1OJSnEdREd/aKKn9Ae0ZCiZKJdRWpM9yV+KSVGf0GB5YwOcoqv+OLTRGy2+QCoHkAMTjxaQObuOQKAmGJfwaAZXxtB/EjMgZIHuNjnAivSvaj4R+v6d+8g1AkO0j+CvsWUhMhEY37ml8imugMQjO2Yw+papRWSuneF2ce2rFaFd6B9nMzjs/uzWKmIQWwS9JbmPf8Qth/X5oQTYwyvKCGyUzVlp6QscZq0fnAWBQcXE5eHVI13//U+kLpyCDBx9oJhwbXRMVJ89Ox4dDFGCxVZg1eeQVehKRRiM7mDBX0FGVYk7+QhvFpU1iKbO4NJ+TMFQeJ/MWIAz1e9nSlI3Ar64f/zZuF1ulPUAx5tKGKxVBBI65uctyuQTgTufmvP52u8QuOrT5tcrAHzaKLjk+1W37KsYcsgiVtc6jrPXh234E3qI/Px0lSoxXCLcZRhN2b3A/3QL9t+fMjQDU3/K7eeXAXHrt6c2J+ZhLw/i34Pr0dh9v+6xBHzuK4F9jfkftSu8+MhrUg83GtMTt2H+fg3zT1+JlfN+lcagPPyn8ffjx43DDXl6ZdY1b8d5QSddmeeVMfB1wgmFwpu9182V2cHZFcYHjPfLlgO2qNXcZ3iOi7c4B4gaZtlsFAHzek0k7Lywp9UZOac/erBk2XAvhzSwOk4YUDtvq5vhhFtVCwsWDWjeu66JASlHqDZ3qg4A5U9IDLoTlxVvROu/lWfJ8ud2sLX2sUYdOuPEschjuuB+lUhCzw+odX68OU45xPskPxAm/tBOZ2XjeTMEZKVY818daoTaH2wCPmFNO+15eScdxgYUMq505UGT/75k7NrQCE/bl4fNJ8P0ccz9lRgQS+Wglb1B24Qud1C3laOweCXSW42keuZ1tUVpZRIoBD54oKk2xMy7waoDzi9X9r0IGDQMJD2RCnzAWGCiixCUK9h3E0dmSU6idxZhOUgkfnwcgG7S3cs6FLzUn0iREbY4pp+YKYUW2qt7yzwnvNCPWzSX6hc7as9TLhdjDw7FVFTSF0ZNCoxZAgabiDGqLYiPnyJ2USGcPcRBqrMcZSfQzOFLYCEyqO3a3GZHS/Wf8SHkSCzq/eIVZ3SZa8TOcXBcpaZKVab4oIzSGVTxnPpxkYdAriurPW23DOoXRnZtcmQwjfj3OzhXabLrznWu8FrQHnD2ZYjtjPAoxrZAodsFpUR5PfZp/Lnz5WbzbHl6215QzBCMJifx52Iyd1+O4Cyak1eBgk54efLzqYlQjA5sypV3l1oLp+hvL9oVrhc/hGADnZlEvr/4lus0hOI2/nF/VLQCaCPDtSbwSRCTSL4WQmyyu8KJSH2tZJabAvZHQincdOnr1X/h/kbqnBZOrlP2WOeM3WGPhJ6dpdUvDtouLLJ//MCcDriu4QsRpoYhv7jdmiwan6mbrDOuZ7Oi+/0uVa8mDhZQ8VlooPAICUMvdy6r81EKD2j5KkHuA9leWlkH4CDmlyGpKjpDJ1WCzbeUi+RmitKyz0M27kjCz9R/QxQYddOvCfV208XtLzidSUiUhNjuVDsx54W1YUDaoNQaIM51UP4l3FFH0nDNPVwvBbFjlgZU2yVmPwONl8O29awHQchgndcGHnjjtEkO0zAVSjjOK6HhxF8DgfQ6eRpOIdsItlJ21xNBj4D7/6X2e7+v1FWXfKGjwaGSvmgv8HQini+zrG5iX0T1o5Km2mVwL9vPbUkYiC886ZpBqgwblAIv5kP0tojG/pxcT7thAS5p0cGpSKhKklUcp//QxLraQwnLmkhHYcB72QbEOCuE5JC9kfaYMZLMTfhXbe6H+xvTU9ATIoLPE+/dqgTkGvWc7AtPWYxQQBfmZPAXJrHaEm+fL6nfmg+66sIq/64VDpsfWFmctssb2DQ/B948M4cwcxuauyq4qokSk97ufCQAdyUw6kC+ucmfHgr5z9M8QwTXFSErvL4mPEAYTKfnAQS/SE0ihMWt4zVw+8imaa89rhDeAEx0GhfEQ0zKCQehj0VEklX3JrrIyzASCX1Ixc92OolSa5PUqeOqft8gGSsmsLxDR+rGwEeOAH/sdHi3n3oGrtvLG/9ONHox4NAmSamYBp0yUmYoxOXB9yq+6yYBWgRhIR8E61ziiS4Eku+/aTt6jdbbOi+OcgrkFbZJgyKZj6Nxi41i/eYfmL/2VEEXkIhwF+HyCWvv0Aj8YvTNhL0lUXMtBumACEHDNvGR7q8+VJa/Vb4ewo7Ikvvb2qEEiMqVUmLMIpYvH/6YshtXxRxBbPIGaVd8WK04A/UjUTeUeqTc2jFm9PBwX6EE8v/pb5+t/+Xj8cyAet7bXmRdD4R+arljAlJY4AOk4B9lYViZ+/9kuYvbKNoyTuaO5I6R+SwlfQpdTY9ujKsVpou9oUcTSjqgCEh9tGMKEEdDggDtk1Dw2li8oe2nhqeRQgc9hn+kJupV3GtAjes5SwNk5dG1rSh4gZiEg38H2Z2RcbFLjg6pN71jn7Que0qGqrZE8fCrU0JjUNBQHgbR0n76OSxEkJdGSs5amRlM7ViSUb4xFX27YZ33Zf/xZguy2dJt3a/NFlq2D3TRZHS3HF3Sz8C+z+/sx6GtONjlF9z0b2LYH1XNk8Ye8Pe3wEYoKxlP9lh1xj1PGcrp/pAe3CtOit/2mwOvGcHkJZYTJ2FiNKqxva6fTNQlcMkrU2rlo4oqUzEANANDT9DyyO4swoNnW5OPwD0bZ7R8vF01aP6Di/ocaH9asdHdJ/HblvY6S1sI9vNeBkpvXmENwtCeUhAJCsE6AFQYLHcRlyBVOohaDd2k3rn7CubmRXn2YwCalbI7KhYdab39w4pL2bj49KW2stEWt15PGE/BCZf8X2fkKFWuf7gyFiS4JUAAoNigfd4YAbxZE02sOPuuAJW97HO6g8XqGayJ3fxooCNfn/L//c9Y1vnVf/wARmMcgDwTqozpynw30cUVoAwAAAA="},
  "cat_peek": {"k": "st", "l": "빼꼼 고양이", "w": 298, "h": 147, "g": "동물","d":"data:image/webp;base64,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"},
  "heart_big": {"k": "st", "l": "하트", "w": 167, "h": 141, "g": "리본·하트","d":"data:image/webp;base64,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"},
  "berry_corner": {"k": "corner", "l": "딸기 덩굴 모서리", "w": 297, "h": 226, "g": "모서리", "o": "tr","d":"data:image/webp;base64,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"},
  "div_sakura_dot": {"k": "dc", "l": "벚꽃 가운데", "w": 760, "h": 61, "g": "", "cp": 29.9,"d":"data:image/webp;base64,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"},
  "row_sakura_vine": {"k": "dr", "l": "벚꽃 덩굴", "w": 211, "h": 41, "g": "", "c": 1,"d":"data:image/webp;base64,UklGRoYPAABXRUJQVlA4WAoAAAAQAAAA0gAAKAAAQUxQSAMFAAARf6CgbRs2VQI7SSMiMl89KrwAWtj/n42s/79YXSVde7S2bdu2OnPMwdq2bczM2hiumVl728yxm1yNdrf5Paf5K+3OfUT/IbhtI0lSMH0frlQ5XbtPQMEKyYYKS0iXVqHE6oWD/QDJ8MheKNbvwYx6QdIoh5aBQLA2KEy6opQLKWdIsu1BoOHfAJm2UJJDAkWDwAEDAGqHknyK4kHgT6J3cQgpoKgQBP4ietcRGsJi3fb/CfYCyhODv3SQ6XjPgBPOXMZh2TK/E9Qh2OESNJ+MBXkKAHDyTxK92daU6aUscp2gLtnXu5qLeGJ7yrHtMVFWnk/xFgAynBYd7yegNGf3EoCoPektRZruB4GYa3H10qQEQS6AXouvaz2Zq3IspsSXMlNjiPDIZnH1AUB3EvwGIFKjG34kxJ+yMYT+R3TPd2ILHCDCglU3+rRM5lipy7/kL659ngHAeITOGSKccgS4sCOhu03UjkPdb4oQrDPZy0/FIYNgPAXh3OxS+AYIRTsyT/ou4eEvHehHOtMAAN3BFTX4Pafvw4hebC2vF2NCgHmE6+xiyHL4OweZJrEq03gTuSpP8cHkS1fHj0K0Z5hhnOBCdh3sK35CGup2/60Tu5j5yT1ZUs4TogQjTzpnFd5lWny8e3hTlywlliF2/WY+mMKGLE1WFMUPAKxvWi6QJxaIoNvpoQpQiaV+SqLHqwVC9R7fPmLq9lIB8O8BBtB0XpqipB7bvmxZcqrHBwC9yNV+3aQ0ki4afL5BiD4B31A0ir2vqccTot3uuKXbUjya+uBEc4zQRD8Tz/Hp3SJdsiSHN+7qjrvsediCMrYBoJbBKCz2LXddhDmCTpEaFj/4T1/ZDDPetOSe13gU061JxKJ/4ZGTSMHiEiMYhV4O9G9coudhTULFQR/oWhlZoD7pvSmZB4HyjjT4sm/G+zGYM4vZrvg0NUvZccVjZCQMj0t6kMV+7eZ3hur1Go9qmEiLPJo2CyMU9gpYZC4bienK8BoA4KuIxpv/U3svXMUpH4PuZWUZJ7enKF5NNQBATYuJRCw2GAD67uGxbzJqkCMn7p63VXiXO8Ak245ZlXPrOw3geIrveI/G/xbhbP8LAGtKIim8cddhZjSlvpBM6xrFEApblNoCIyQj1GhR2n0f73w/ienJxkMTFe1ETOSUt19zWvDe6qzqOutZg5NHuTAh4N+sGD+H7FKsH0Zhi7cnNMULP0JFzryMEIitTo+/ocyydXlC9LD4JM/KqIbcB80qyZI65crK5i75+4+g9RdowVzL0+M6dOK7Lrnvy17Rw4b28evFrmqUh6YmKTOi5PCIvwxGe5gOr8SDr0t30h3Saeu79J4YIfSUy4p3J+K7RTbuEpuirGyOJVke5OPyjLQdD76usYiKTm80tSVmTX1Av0tRc+i2ZEXx+NTjPVwIyViebwCPfOKzZ3Eirq+y08a56/OOxsw+gEcLKFo2mZpw3wcZIynDyOcgAPOw5DdlWlmHfVCzPrcjivOqQpeAjgbBV9QL9JRUz0Pt4fLmCFEQya7DYiIAqDWRFYY3jcSMdCxOGFGK1vCPBgB6GZQHADrx9U7f0cOFGTw3KcZi3c6E6CgUvJBlxIhOQ43AGqFvAWBNdOKx5dFNXGwv3eTOvCQc2r9w9pgtuA0wziYyTTcP90OfSkwaQaQqbMuDskKqBvn1DAf65EIWVHN4ZqnC858LGwoOCABWUDggXAoAAHApAJ0BKtMAKQA+kTaUR6WioiEyWA1QsBIJbAyysP97QdEd6xFzUoOzBzsx/5T1O7bzzEfsZ6vXox813qHP3K9gD9mfTa/cz4Jv3J/db2pv//1gHCbf0TtB/w/44+dvlZBfXr73ZXfrnc/78rVNvTuKgoAfyL+tf87+0e65/feOv6e/9XuCfyv+sf9f1s/Yv+0PsR/r8rt/CTKcZarzducG+pS/bEOhqSPG7YAoSGRnlI8UTmjAS67QioQAtCSZESvhz/kDmsD2teUqU6eH/Yg/DNtS2YACzLEs13HVlVgo31Jtq4srsvolYiLHRmibGr6IZ4TuUgdh0vhEXfGvxMDf3junEtuJ/D/FfNzTm1TRx/IA6mW4peC4JFI8/lfc4a0owb4KypykIK1PH/aXr2k9xmC/Sj0meOgzukTfUVxMpnmQvInk4VyGdaCvbAhahOR70gAA/tyGP+muW/8nM3U7WA0xOIVer1kB/2PMTf3PGaC5GGoP8YjW4qJ/E8f3GMKgA8IoTrOvX4sABNIsrOftwsDg1A87+8onsdJ870M1vOZ9acjObTmA8GoGEdzWyC9sm55qjbgctWLed/4/cHujj//uH//9wgf/+3Tk/9Qf3v+Tr+//IMmefwW3trl3is+A7qXlUE+bmJdigU0Ch8LxQlXQfFLvex7JG0WzdHWAp3o/nQ8qAVej6WMOvxkIWLgzF7CLS+qdHhN7yp4o2b6ruiOeDPnvULHh+i8hKltM+zbGGtyqU7e4+0lVv7w+ZpzUIXK2AR4UrqCYh+DRFXGNwQwyUwC8ivjAqo25hEY85XwOJlspxpqEW5F14Wgn2v+oc+1T4aUqukCpXeBOyeVhrg65ZP7XmZDzfr/sGE1aMpfkgx59IfC/f/myVQgTNSsDzT+xHmSqWHvNuev7Grls60mknBUg3dUSY4G47HDOUZ/f5cV6KG10DvBIdlcva9hK11GVw2GoBEXWZvVLUypwsmOUFw/4fW0wjiYbTzIampnZmFHNYYxWdaqlsHGrQHjrMdeK4Dv8L+M6MDT8bZXhdES53GJrdhpv4D7UHS6Utwd2rd3WVnex/VH5QiwZytk0XpVKfb4XgojQ+/Kvt/GmtK2w1s8ncEwEFVKk1zkGp+fxj0Dfvx1tDDGeInQ2ozpSKNWxnHsXc03cZ+WcRN6GsSAqi5wFp4rsU96gLiIRTsJOdrBJhSvow9cYWbL4zxkRU6NvNPpM7Mpo+o2VGlaUp/q6JJHkprn1t9pQOQtCApHuSAdfofLamLmCSqClpY46P+kA1eXrRYLMrae2MXm/qIZl1vauCAOHuirElTqpqt6aRJZkW3HrqopIqSxBpT1nWEmN9yztNHPGuLUcZmjI6Y4HkiFzbgw33cTMWHRh+rq4Bq/FhzZurtryqOxisj0lF0XTlhoprcuINYFGCd/d+LFlXd+JQcVrKJR2r4ZV1EUbvzgYd1UnbGhu13U5k8yKzl6nNiS6jKG9smcjkKqIYsqw5Thp/PCV88GsqmxLYW3S0KY2vnTaFu7L9K6OnW1tW32xtqrabU8tadk2owAZPVy35CbXhYvVFqWz54QY6aqifdTKvf0jUOTxOgDNu/TsxcBpgmEKnxN+xHpDXvROAywE54Fi/fNKmE4p/uWvpkOcMNdzNPHf+E+Vgg4xV3mj7SxtB+uIGAx0NhaqLg9l+aGJZ4NoA6AMEYb5HqhYgG5BkbCB0JQF0E0tmz9c8Bt7fVvPd7TTYDxQEI7/zgjTlyZBsv7nST0IlWl54kwpGrBg7Sg/2jtECJ0tBwIce32fut/aR6GmpIOZWiXY4QrfZfApQE5l28iqw5IgHPCzDU6LthnEtBqdObPMmKVNw7vCm7dks8qc/SY85RuxrOtWyqexT4evO0HxOubt/saGDafWIuk7XIiYv4KUJsNhav69f5/hBjHRCrMDxkI37vZLaGSH5p4wdZcdlZ82doZuKJ+nDWh72fumiSui8iZyY8w2ED/cYJS8j4qVW2+38M1vPSQBDyLTDPkc0sPeMfJakR9blKzhlVoQSF3oTljROZRbRZ86DgQ97thY5gBQ7NjJ6slJZW9WnRAG4MRadKoeqTn2V8xKwQBUGIacZEoDzODm7Q6PDmRkkUuc5MiCAhEDi3xhCQCMcm23fbSma2UIWPfgdHj6yWXzc5RV3Son5NAuL+QOgYaBOADnmNgVKuACc/1Qrw3vxuupdrl0mBgxfue4ftIsvVwun/7mnyMi0dmsr0giBHKO/vf389ssUeopdLVLe4ZiYiftOHlpMVlO8EFSEvXXb/wTl8Avxpfztz3x3s3Gt2GkqwpSS7xbEwqyYCGfLFa/9f3FittiNYbz11pRs1pDt2DalHFoGTLI4TUd+i0FBX9Ehx67yytyzvugMw+kP4wXXVDsK4y7KIRP2mMhRHDPrXiWoekGvWNS+Ibqn85TxibgNx+q2LB4oWvumqhlyt2NR+oh5c1dIwJvdY4Xd/zcgzYcFy7TWt2p3LR3ugXr4OwLc2k9sWePbH3YthWAMJcaWjepSRtQvFWoei6Uag8TCZ2+YjuT5u/8BCFR5+FPmZabYBPeCKs8Vh9PGU+uDTOJ/kM4ErEcTiW4YA8VEDFPoc6iP3NSg9/lrJ6Yq/4nZ3X3UGnutOtfOrcCk9o/LIFMe3VV07hc+6PPsoW/UvxLf3PYL9sbMezSstq1/2AVLPTgtkn4lbn3yFtGVcUf3wEX8Nr//00//+lgP//S7nov793m2Of7Vd//CM3fPKiuYChXRtdo737Olei+ab4XwxwwICG/nMJoE4bczpwIX7Ezc2mNLPz3b+LyFUSmEv+0E1gtI+HzKfEW0SSRW+4vTrjCTAlRi1UYpX5cx5W1/aOCNd+vt+wo0WNEC4ciYaXy7NxM0Heohr4uilkp3WCSWmuU/lxHQnT+8jZvgMX7rAo28WpIr+mOlKLMFRwjsCdYwf3YkdcHK98xo3LOxCGZDw5odvx2yFvYygHZfcvQfoWYitl9UsUQcPLydjfsLwRW3mfS8hEz86a81J0rQQ8kmakdE656s/dUsRDPlHjLcozX8o/41HsM6/5gSWFYml4insNUfRQgxUQJh8QChBkC8+wWXutBvPqUzgOjUqn8JQSmd8cADqE9LMlUPYK7zRo8Sl5+9k+ahLPXnVaPRcmwnmdfQLheFfmO/lHeDwnk4bvjpYV2X4gsflmUknwsVYn+CCEet6kvy7a6LZUGyfSj43CFiDJNsI5NGofYjaNiyAKr1AY7ktSZ8TmVNcWRK4IW49HwC6gEUgxvNPcXkK1mnXu65bZD3pvzYSKW0j/KAmAieoNPvcyAQjMpvAGqnXRe/eDSAUMaEaQ79XyYbnZsP9GriH+FpuFyDQ1HgpzlUzr4NhZQ07wOyn7KlovQ3UNuE41o2WW/DjZhh//PH//92xYciCxxXp4/TYNLaCccmDCyHvimj3rwBHqdwxun54jie+AY56cxzC6mHXdSQd5Fw8u9vZXJj+DbM99REz7dcrV6jf8umi2Tf/SEJAKHdOz0ZIAAAAAAAA=="},
  "row_bear_sprig": {"k": "dr", "l": "곰돌이", "w": 53, "h": 33, "g": "", "c": 0,"d":"data:image/webp;base64,UklGRrIEAABXRUJQVlA4WAoAAAAQAAAANAAAIAAAQUxQSOsAAAABgBQAbNxGBARBGITBJIwhFIzBEELBHERBGERBAHr5VLu9I2ICYExECCcRYSNXEZGaaRPl2lotaQEvffQlAwAiEaeUmLCT1R+fdtMMVn+M7UrlFlH71FYzY7bHWGiiPKbdH/Nuoo/ZhoNkc8fz4H6EbtghiaXUSR7LucMWy3rYYil1IHuoCsMSSWiExcIIw2yyGF4IpkljGMF8siC8kP3fQQvJYugKBxFcwBbjhtUrhKcl0gg3rGc/p7wByjFLsLUeUobNWQ94JdhORTe5ZDhKpakv2Z0RTiOlqzYxczdTbSUTREUkYmZCRNgLAFZQOCCgAwAA8BEAnQEqNQAhAD4pEIZCIaELVZtsDAFCWIAtRtHO1+68fJtb4Syi/olCAcyf+qvuA3hD0APKk9kv9wPSAu63FfzC8NfuAzLcanZA6Z+hOlBtAPgP0JvUuomhOeMvZLVwGL/cV+Yfs6sUGqxhQbbxoYlBAoDhyQ6PQJnd8fOHl2M0f0tVDXx2pMj+cPFrctPK955Dec4k8hgA/v0u7Vuoiq4SYqiEXpX8FOWYI2TW8Mlqq8Psu5uRsAukncg5tZhqWBjL4hhHg+nWyxIqD+YCwLK+sqkyojd+HR/L7BKNxHpxLyzYFf/sS0/EffS71l4jOqkV1/2ppFxRj4ausj5KV9bq+R34843AT9AwFkJsbUCgAgXYbFJoMf+q3lTnfU44rN1VHSxt4g27gZcaUJioL8PyCnUyh4iWWropTzyBHwkpXiZOP8DPJZepBxIXVS4uLqhYYEOE+rqHT7yNn5+k102baTFijLDcGdJKbRk143UBjI+oMLibC82Nd0o5uvq+5D4C1xVP1/7VNwcDb88AJnuVaBNBltGGaomoqlFAy7rOboJgraClqkiyBh6R9+lOHCO0OxzmjK4f0PRa8vsqFjlSV3nhKUAbgYkDgDPWqPXcLGX/DX93Iz5/8cUuxmsRK8HUH/v/0cmdG4ZdfzJWNu1whLlFdNPOHvcof6AovZvlQMplXhd3PH1uE/2f8KIxi+Ft3A7zLdJ/VaqohOQqb+JDW7W/hIS7sOi1Vs8mW5r48hYHk6z5F4/+KthtEr2RvFFDswpQvxatvxeqsa/xqf/zRW8NTI85FHkKYY0KD5vZyXuqUlrzJuUFkS5VW/r57F/FVuqPct2y9eE7Q0Y8pPtYfEiqoY+G/g2ucMRSc6WDPbGwvtSwYQc/r7zv3/+I9flE39nrZ1z545SUqPAFOntpVevuL+NrP+QJ4aSG7QSXn0TzMfsJomyv+W/9/ub/drhH+Tbyb1TOk3rNy4ck47TWel/ffTfUclWtqEV4dnh7/kRK7y4v7PZXAZ2slOf/yIK/xKCMbfHgjZh4j4eQ41pN9O8F7A5PQy7MG2Z+8K//3hUvroPjaVAKrwfRgweVePcwyacofRv//75dn//9lh/8xL9ZIKnOCXZz/kgp7bOf8kFPOEMvUedEQkqTlr1jqaW4UBoANuoq9ti6h05TNWadYki1GilezFgaZH11X/uFS+w6+NgnkE2Y1ldbASJ4Hj8bx2DRlwhfLTAAAAAAAA=="},
  "row_flower_trio": {"k": "dr", "l": "꽃 셋", "w": 235, "h": 63, "g": "", "c": 0,"d":"data:image/webp;base64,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"},
  "quatrefoil_red": {"k": "st", "l": "네잎 문양", "w": 197, "h": 198, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "quatrefoil_pearl": {"k": "st", "l": "진주 네잎", "w": 195, "h": 179, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "quatrefoil_star": {"k": "st", "l": "별 네잎", "w": 209, "h": 204, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "medallion_round": {"k": "st", "l": "둥근 문양", "w": 169, "h": 166, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "fan_pearl": {"k": "st", "l": "진주 부채", "w": 238, "h": 162, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "cloud_pearl": {"k": "st", "l": "진주 구름", "w": 248, "h": 162, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "peony_scroll": {"k": "st", "l": "모란 장식", "w": 380, "h": 86, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "cloud_scroll": {"k": "st", "l": "구름 덩굴", "w": 380, "h": 83, "g": "문양·부채·구름","d":"data:image/webp;base64,UklGRvw0AABXRUJQVlA4WAoAAAAQAAAAewEAUgAAQUxQSE8SAAARf6CgbRs2NQJ90SIizuXZBrAK3rDtd6W0/7+9QdIezR4s7/5miiXlAcyQXg4FLOkWsKcozZoeAcu72JWQTpBifDcNTdMjMAO+S4rCzPj+fD5J3iKzNp8ehdmv9SxNZr2OY++11157PPRxRP8hSJIktakBJMDCe8zOsewLlKufLJ6+83bl6i2zx0+N0Wszjae4rDDrKsE/EAF/m2EW9RpIj+dcFcj7AS25JqOsmeCK+u6kon3VuVc6v2Mcj2e0nX9EXgbSiImpVzh/R46zakZVXCxnc65s/o+HTsocz0w4gE8rSqjkyrUd3yEvOZksqBM02JgEaMu+Ep9QGlRFcJfys12zljmCOve7l9XL3QTezOP5AhIrv7cxr6nldrPww5sqb3dX1N0plJa75Yva2LU8KwN8Ht2QaeacZIjUNnpoCpGuVD+gOrjrvTfSKM/oJNm96BLqd7msv2nuPT8yKnYWvt0LVLc6MozOykdnfo8IJ7Ld/S83crMsbyYB3lZdqdFn+iatYBxAWO78Lee7p7rDLChDZzZYGpCY5IJn0RVPy/KRiauq5FdNAJ21Bhg+LHQGMapvUiXxFVfW7N+/v3kcJSTOTOAaF3zojrPh4qBU7/wlZoDupioLDUbhSPkIEzpqz5gBkJCyvp4lTX1J4GoJMgDHT1wo1wV3YNKIb8iSKOtOE/iJm8MlRKqXHbORp1otSRgi3CTzrcegAAAM3cjojTKhbElAtc7TLkEKdLXqzJwRk7vd3PkekcKCygn2CGeO7jB5zWCI9CHnDKLHQG4HdMdG51D2jIGJDbnKnDFE9xtMcyZ00gD9TsWFfIkUYHXpBfZTq5RfDUw1BwZYbHbC9BEACNDf0tw5lJS7SLm/658kF8q2bRnHjPCY4iihPUPRDdlu+D0DIC+VfcIxewwaVOVTrlcdyPsEAEHvrp0X0DRfqPQdKfXjdSFxrZjZl5AXhpnhhOOpL1xZc5vXneM9GYsOtdY2pX9uNaEB+hTtz9zhMfGoHAYC8YPzAl5FM8XvXzImg24w63SamP/HTAoA6JMEaJrfq/lKqwpdO7w9LbXNzX2pe01eB9B/qq2xqg/3CHtumBLSeqvfb1ZE81gfS04zCQ4PAiCemizkSZZp4FrbMHuxoy8S6ardUrs0qLnOslqqm1rOk5d54Geq6QIB6LXCXY/FtgX9JuFAuKTMlKp2Q+L5dT1JYNTBP/0vZhRqcr31rbw9yWytGG+9zfHg8asOzK6trC5rTJJZPDepvnPAcIcqUIpzejy6NegvLt3bGYkkAUDvj8XAmRM1PfFIsnumuIaXMOMHc9gUnbTbVB0AoH95rpiivZ0znVox7PNr2pKm6O3a6wbVp2m+4XisPltQrM+pHj+49MX2oZjB7A8FYBLnNcPHq2uWBYQsxMwfbs57M4WU9waUcZ53tFt4cc2ITLylqVbXNkbrdhPoD2hzhlcGRCX7kILe1TzIEHjhaoMy6F3J7WUlhblCXr0MbDvDKKepEVNiDJEhZYn77RR8DohUJgfjtthBQk4FtMW9wtDw2bRVhxRfKRKPxeKxFJMDwWhb6pRd/j3zUAMpYOLgvLDflFBp0winyQmb/fSUcyb2ppCc8fY1dg4SmGEySTQYxyglMQMQR6MttVVVZXNLSkr39iaZBADUVGyHw/9mGOTUFPX66SKFK9iTQgA4PoUvRY9h8faB/bdKuZyCin19xt3+xV2CP8q7SJHqAKi3mk5Gs4RT8aLGtJzCkdZlYr7FyyEv3eo0nOacBgAYsPrR81yK2eoYl4p3NX9oT7L71vKogE9t3qv+Vq/i4Xa7IUij3Ab9K9VMQwHAAEGEsz1LIn49SQiwt7MVz+J3RO7hYanbYW+oJ7KxdMg+Htekub1/fUDTNKcpFakTMADY6J0Z9vCgE7K9UZBnN2TJ2QEDdNieW9A+AgJ+K3Ny9OCt/j3NQ3WDD9qvMW5fHvB7+a7U3HhvAL1tEICdmprRy6B3dW7N9e3pi8TSlrWXTN88HwMhsGF3ElDAuxIsSutttYci4zQWq+ba/s+Ua4xtc+1oXtXFCQCsKu4BS7ky9jNugM4tydU0X7EZb1L29mTpIOoLc9MHAV2x8Ixl0Prqa84DMVb5w4XlE8yCtK6bG/Z7tSU1wcVVQUE2JTVwVgeKxijDzap9etXtFZ3Eu+ab31RFC70wAjAwQ9Okc7fzOjj5hlOqRIaBSPVtuVpR04gB0RhJ2U1AvKvTlBFS3xNrDdqYkGgHE7//uQmG9E57Zd2kcVQnJB5tWVfo1VTF5DRAYnnAiuDC4YBXYnvWAIYOZDlykVlYz/C9MMiZHzugE8IoADGlfjLvr9I8oxNCnvJ6/B8joiAX/97NJyExc5/LBROa75hh6CtKyrYc6ksSiHfXzQsoTvIpdYuHqz+fvGpL2iOGQxWJAcD3/wMWu/pslRgYE5wjPeJXtKKLiOypDNzQ47FY9OAyzqlq2lHDgOP7Bgkg2norXhdUHf7mInWa+3AkP8UsbrZ5nPKUzR91Haguq2waAcYrgL4ty/T8KeCh8TO2nQDD0Rmqoj3HAOm1rk+pHjOle11hluLRfG8aAHrMPtVgiw711tsUoTyZZu4m/TxfWLDr+UL43mIW5v9SuXKs5dqUmrxkdtM/wK4N0dYRhqhHW/eNAOLLXisnB8RX7GNY3jWaEEJaC/2a12/tQLgRpUeGYsTuM0e3igOGDx0+6E+dM2sDkY5m21wO95v6oHAWiAe2B9W8i2inv3VfXxIOm7b8Tatdf8JPTSH+1G4S5f9rLGkAid/uN8OKFADoBmJ/y7JCKygsqTw0mEYAoG2ThZfGmJgbHXkmiWifTdiZBEDcPllYZlt99ZVebdGEgHhLTc2hiBUDhM4xW+Dw/8KPNWkJGHAQAIBthUvesXZgenR9rlABywcZ6gTEbvNPYvRrHZndbuDhHL4I5w0AdmKyJuKSXdXu8GrPpUXjprW2akvVrV7No+0yOaJa81CUIc1xnLAeTaOT9eSsaaJ10AAAoMdvy3L0jC9wJWrIFrDQEDIgMT0z58LAFL7F/8UFelM0TRV0wo+MP5A7tFAjQ9FpV93SwnCWFRn/iEhzOB/EhOFbea8B1tD/VghD4M0NZciFruuzpFxjo7WtEpVjXMgORUJ2TuVb6BMKCP0zPEKU78BGa82hERFUj3cvC3NuzfcRQ/wZFxU6mFJPUeXSW7NM3RXhOPjapstOEh0FAH2WQAsuCO886GJmyXJ0mLhD0QoqarMF2g4A1jlJEsIQxduKsNdq37zyCcRHuDKiKdc71+fPtuI6QhPWP5He0pSemCKIsoTcJM8bDLlXMIpnZyQpGK75/KgmhABz9NbbLAtlhXgXzRuC0PERiTb4xg4Tc3aBV1FcbIxCQ5a9N5nwl9Ls4gzZEbOo2pe6wVaJpjIHk/HIUNKQ8Blt88Jhc/MXf25T1Dxr5NljZ/dJ0g6Xb+o/RYC7PCrfnQY3QjmNnKlKtvJf0sBMplkD6CukkLjGhtmnlVXtMdFd4QNr9jcfqJ5bchSR5vA3AGCSMz/gaF3HiIHMKQXNcUfeBQoDh9YFOQvcmwQ9MmQAg4HbNakt7wtGwZYyeeZcQBTO2mtawTGiy4AABKge76ptSttik/9A3WA3ONfpEr7s9RVv6TUc6J/mdvVLCkCPbVA5tas4s6G0ydxA3zpdAs/iYaRowr36y2+aQATymGqn4CSjbT1yAIIej0WbRxCvs/gjTSTB+cZshg9ZOXlRygH9LsWlfGgSb7WFHkuCvvIzxACA/gWq85vBlM0JPMjFY0m0WG0nrz1NN+Z+iBIwPk+IRbsGGW/ifkcTI3DEkYWIsxQrGBx2UvjDWS7JP29AvDXX1jSq4ns+SQwDkNZPd3qhxBBodwrp2ypX3DEL/SW7qXmDkPtV5VPpxJgLte08A4k+GFUdofATLov4nDlw3PWb/Z0G6PXi6GXPICFcgLB1ri12De3tS1OGtP4dwdS/53PGORa+FOUdKWKpwpdMlnh0KBrpS+MNnLpAotNgOY6dx/iwXzuadvIzOW7JHwfYlqsKB655E2xljrQc2L+/I8mQAdPrt0wg2t93PJdmJsnD082nHzN00p9j8oHkCYXu5s5IpM9g3OWFQJr5IjjMZNOHOZ4fdyDuEi7Uh+1irBmlCeFLLtu87vF1ZecQz2YLXjMxiJMYiXdFkoSQ/m1ZXHfK/CVD0A/uP9QX6TUwhz/Ea1MSP/wUj3hVa2gMMzEn3K8JWTgOA1NUJ7vJtzzYhFE93rq07CQgCtynJ/TOUCQSSxqJSGdzH1kR5Mo77nwKXChZW7WvL9IBo1k8J6ovsV848iSjd2iKx1feI0Z/QHEvr1NYpTnb/Qr7pBjVoy3LSsKB4rdSgA+JJyT39kWGuurmBvwv9DaotjDJGd0A0NvMtLWjs5ceUfifHS77gd3iXPuvaUPQfJA5tEWMrhd/FpTOlXP53/NBovMFfr1ANfd4j//5cWBHVBG+UGOk68CtXk3TdvX+VBDzGMyBxAhAfOvSstK9zWfgXr6TYFPJBXavM7PPx9eHi/d2DAl5N0vcDqcN2CHFMwaccL3uS/N9ASBcorL2tvDzQ5EN3GzD4qZOUYFCRx3Gy4ZPDOiuW1pSWrl/HHJsnu2B8AWUQFl0um3/vt6hiDxrxhm+Ihc5faYbm1S32y6DsAeF3ine2RuJzOLKcGYoniMx9Us5Dgf/DNBWs6ystKrd4DXG8zWZFZJDWXvgUEdnZ4cwRnF4NfyXpPT6rPxLAHe6ZO24Dg2qQHk+tkbRi1FOUT4C0K8X8STPjtO6ge9O1nYCbKts76xtGoSb+DqOkemhC+wWuWVoW5qXVe5NSaSWPpXLJVOIA5JLUf5EYWCGy108cau8lmJId5Qs41phwuQe5/VJdJqvdIzdbOqZAdtLzsUiScMWbPweEsHQD+znUj6jeG9dILREaC9he64VtRTnWvU5bzAKsguc/kVJfHmWm7VqOhOPyP8ARLrZ5+VNFwjWLggifLpR0wouQY41fwYN4TcJgTabVv+//nI4/CO7QepQcWhdwB86J4ABHq9aFiheFjQ/Fo4Y/LtiuUsXdTa6UXbLO5oGw2FJ7DeAiA97FC5UBZPHxW38Qmdsa7biWWToWVwZBwpDL+6vnWwzaQY8GC6eYFKq93xHx/qAqr3B3Tg+gUwHkiYDB2qW5VpWNGaeyDvN2Zco0FVy25zTSJmDPnuGTdhNNmU3GHUMtH1+lYtETll8AHCn3yvIU/4B+m2h54FmS7BmhETrJ1sWmSG+Gyzv6Fz24kgsaejxluqS0n0t80p7ulyMqifTFFBm4qCoaRwBT0xxUJBhRLSb7WeBUanRYz1nwCLfgBNBr31/bgIaAqE/01OqBJ8C8EliwV84q+BRzbLEl7UnGdWT8a7b3Brj5yYQcLR+nldEnjmJhsiwwamHPMdGRItrFsYAIEdO0cd4U/UlxYag7bBowpop83/FXpEZ1OeAIf0ZV+J9kxWbQpHNWvGWfef76+f5XbuSxWNIGdL41rn8e+SKfb1JLgfd5KzIvqJxgeZ79qSYZObluaBP4sZCGvClXJULO8cobA9ooYvsPhkV4SIiRwP+ehLussrU01IYcI2SfxopN0mcJPFoZIiPDDGxQpVqYZEK551ZL1uhb4BX6q8o0O5lheHit0YAzk7X8taaoa0M55nJPU78gwCn9rOHW1rmZ2DlbyO/WoDZolIDMLF1svvSlktb+C/hZzY7SoEBiRNIpPQ7NcX3EUgtSM87jzKHb+zLgV4noF+ruJeCvYMM+ekQYEj7t+Yql1E+gKfsKxEQABgAHL9dUz0FY+xdueyMITrrwg+AeLPNm7HfZqSuvop2Ls+JR7sOzA8ol1WegVGbXi8aJAAM6fEZqqZor6fZfdLQHEfsU8XPUEQ+LcnAY3z8S0Ht8i+fT6N9riNUuq+js6U2qFmJz0WGUj7Sc2wCSYPqxHd28tPcqpkrS77Fs5OFXeHXNFXxaG8Ae0V2PfOOQt53OoVCvA/7f5NJVxjPULZZFbUKv68dZ3idrI5kybjuFGXX2Jz4aCLrCkP5hoLTPLKmLR42zGGfQdmVsueRb9bPV640nkyDU2CmLTkDkOFxs0vQ7F7lypMPqTEwQ3haPkgMdrdy1RTPF2AMcPmKbYoLCOxQr0q4WPcC0FZd6NUKzJQ6BQCHs5WrqeSfZsBQj3YOEkBgdCO3X02/NqYROEHE0Q1ZylVX1vbGDOBi5tbpytVYPL4lWw411y4VpwYKAFZQOCCGIgAA8GsAnQEqfAFTAD6NNpRHpSMiITQ5e3igEYlsRHhQANfz1XcnTsgP+B/ZPS45D78vV/G+T2+V/w/Uv5hPjd/rp7sP7D6Bv2K/bD3lvRd/cPUA/oX+x9bX1Ev7p/yv//7gH7AenH+8fwS/2D/nfuv8An7Lf/z2APQA/6nqAdhP/Sfwn/VryG/wX44eavjp+VaHOKPsVw88YO9X486hHt/zSPpOyv2D/T+gR7nfZPAn1MvC/sAeY3/Q8LX7r/sv2l+AD+h/3L/x/4b3Zv7v/6/63z1/oH+i/bX4Bf5n/aP2O9tX2QftB/2fdN/Y3/rK9IkyzmFOH0dR0xRwNd51VkR5dGKPicrS1vV0F4kGMCVRqwf637L7fc/F5126m5TynzLoPV2r+Idc37JVGoLvE5E9sBEOYTu9FcN9gk4JTWLkHeb5h5NErno12lrc/eufF8nBHlgaJozO/WcXN/s07O3TtzfH4DPEe9JyU+7knfm/FlaccdFGSV0ScBlj92mOiR5o10c5oI/HCPUHA4bl0FHRYjFHj9+lbw9hjOv5omv2l0FqcvrP0tNSYgaioRtmO4hPw6Ovvj3QXDv/86j8cL/gn3bcpFCQqMkGqD2hE1IzK4pRFTGLHjowVfeiiIuuUD4/dENn2J/Wv/4x44VCYBpVY+s+dHjb0Sr0/bxJE+B+ICEHzQUguzw630Hk7FbHGytMmdjTv3vyLvyiFA3kmQLhOsuOdSyYqPmx8vsLtXYSogbpcothtmhE2gBn65UoqoY4vKiFP9wHJGbVEppa6Ia5bo14ySnbI8ooFtTuzGEuiA7lU6v83KUx+ERIwdL2Dayeq7LNK68CtsXXWRKLGXHzuUfiIoKwI0mWqXLDhqLzojgW8CC6h/NVeKsKOtxBCTyKxNUXBfJr7F3Q09LsBhnZrXbsb/yExzVCnmnB3IMet3+XTYFTS/5H24jqXZzpCgRqJCloY7YrcuH0MdxkA1NanzICH6BiBnir4DSeXhwoGPPT/2X8CKA2tMIKH7aR4yF/htH5o23J7+sNppP7N8UGUyb7Xb789Ho7rMu87Va6Nc/Rmzi4HWLCxmKUzQovf4tJybik7usHvhFT7dgDG57Ee4UfItwEvpOx1rjNixnmwQM1MhfFMWMN2EwLmfpUxdkDNW/fkPE2WnAA9hKN55QXUQpE2ejvP1UEEpugeiCzhoAJrANyaNXfGfFnFpi4DC2js2F6RqUpOSv3BBr/2Iz6m8xnML2pnWvQwyVDTbOv9T1eFAvI6f3aERVuA2D8YA+l+UNC7QYLCdvM46a4z1PihFIqgv/zfsZ8V0PSSD4gKKmqvFdsie4q3k4DJ7FYYThatWf6BzmzTjjDUYSZSZl8R1hVviDavAuohmaX2hjvCJEFpR/Kb1h0lGI15Cnss4RZ8fFZw1fiY7fHv+ZOhlODS3knvx4iNQ48PVqRTgUv3IJV3VnSBidOIwyIJVczQaSnujpjYDIU1A/cE6YPjA2VL2qX++8Q/oG1wJrQc8u09AIGd6+ipRQ03gakHsV7gEK+S90xSHTKnuqO9dyj8XKAdegJfUuIb2Tk4oYyNp9ucJ2DpJ4tafeTTQbgWsGFk0coFc9cmb7eZmvXLXiySJU8sH7IEezr28hXSyJlJU85cs5uGezh7rbF2s71Qti1blRVVH07PIdpp9oc58UJArXahAfxyr5IYrOPWb7jZDgTVNsbY+EZF6oMy+qtlwlNkWc3nljo0f3agCRHs5yHQIq/tdu9BjCoLDiDGIicfoIpzK8ye6+EOjVdmSJ8RjEEZ4CG4UWjxbLUzSgTG2HOyNnRJNIAmp+XGRh6xnXbcsGGzJRqtPXZBRdX/0+5Jd4UNiHSYvo7pjIP94q61P5HjHEfLOKdKn17VQ9m9Zm4HB+uVy9KpORvcuS7MYJ65s4+Qwytny9VP0dDx6P93iE8HyBLutHn6kmY/LnLAVC205/QWiWH28WQOsF3bDbfSQi6kWbTf3NW7z23r9QDLwvLMoJ8usTyKB3eZXJPVyaDi4ClxSe60qc0Yw39mJ0AP/Eks68O+NZ3yS5S+w0m2pn31hZXuXNbSU35FNBoPE1sDBxd/LGytokcwFcyuaVJRSPXK/XTUGMPdsq9XtqQqt3Dsf0ZS18ApJUDY3tMrksl+I5+YY28lBMQSM3DxrteH1WfzUC13skl0Kr2Ll0MlFKhGmmyvGZhyyJ214z5J8+WK9SIigtNMOzm0/Cz7JTqb5/tUrYvcftYQ6Uf6jdiFS+8BDLL2SC24y9oE24Zif+pbuW3UlPvty8GDYHQUmTSmvxPHwzwBYPrQOKf8oeer8lWP97IiPfSQnFyYbFrgjzMv6qYvudvqNIQ1Om4U4YLfwnUxrOsncVF5aCygXoEATOmlAxstvpQyxD2Swa43ZfZZq24Od3VqmslOdgzZ9mN4POsHtwOPCyYYSuD/2UzFjVnT94kETXymGl1MNfZbObn87v254abfdsS+HcJziPPf/XnuYA1snCEuA8hUiISyFkdnPCDxitv6s0OG4VlI2TDSDmOJl6tYRR0paztzi/b6mRxGnL6/ojAbXVc5hz78lBd+QcdWv9sr7zZhEUIPhxkuZQJTNH4TJuXh2FhCLwClgAOW8ZlD1kMc+61LPpyKusyVFq/6f2RCQKzUFHuDyfz8sdq26J/Q7Z0+KdpJOa7VegH5pWETkXatC7kFR3VNGXPG2RdeYw24Cq6EDpsJbYLzAmCxkSFYZ/mzIX9+LLWZFQjpna43lt4rn8weG8epUKfxaLJ6Sh5gIqGWYbaE3ItE6l/+x9H6h+dCUNBgMfrja/9jcHN8vT3xNKgTunPo+yLDQWm4T8JJ9awFfy1qha5Dy86tdwNnew0StF2k7sPvaOTTl4eRDrubDBi+KVIEZ5HpUmLHDb8FFfeW5gA6ObtwTijAXUa1EoKHKLNH7073eo8Dlo47oGIAcjvVufaUXRtTCbu3of1pI10/n1hBR2eEjpzYaAcEOwyeGZXousZ5XPGuzCQ548N3JO2FT11xaseXpwobf0ZiLmqpvE9QuGK3LNi8J1yt4HBvxjXQ8ZYDLwB1JXGG6sVUYPwsPmZBcBxnuvmuvfL+rIDQSQr1SSZos6Jt5cKLLT9FpvbOUsu8svjj8KUDQQS6dMDwwJGsVXz7LvyGgX8w0i6DqWc6URQ4OSKkW5NlC69WgiR643jla/+e4gp0CFziw2F7fAUd/pfPd9Qrljm2W43h6ljit/Iq4PTzkxE8qFlv1ORL7m0Xs9IvqQaPsqGyDnzEMgNbzWu1f+d3Tm1h2lf12kjyi58WLh+c2tpvEpAHBZEDLBfwgC7ZF5axJEfI9ZbIePOSRwLT7vnW6zL1qn5Q7Bl2cKp5oTt2YPPBCuxl2nhHFXwgoKVNCYqFncv8XlruER4fW1SzioB7yjOicZKVjmQgJQvGlqlp+wfC139mvFlfDPNM9St/vJ3qC0JwqZ9FpXmU6S//qBv/aURzQYyKsbjQR7uPRxhFnkpFindqsuUNFQJMVhAZhTuNMYsDkFFTFtq3dF+x88zYu2o0Hmlf7bA5Gq7Se3EOmxsIQRCL3mYoUsd/qIyG4m6NyV8e/kf0qNACWd8Cn0sn+gpVdbgeLinLj6q1BHpdOsjfBeY8Vz+UBg9UZ1SsjpCF0lYyOb+S/OfsXxsa5Q/rQvHgIYjyfj5k/rKJwvG80rbUpr0krYWmTOvBo0mzS2trtzuxCdHYXerW3CM56L5QaI/GALaKohKES3QyDkytZLJaBd0/b85175IjnhIj3Gxi2rsWokQlkex5k6wkMcDuqbggqTgl1mN7K9sczJRJeePLCz/EBkYRF1Flf/57t3teP1Qe/NbswyXX0ZTzA6VFYD7N+SalaWZjh7TrBXvHCbWYQfrSfNzT16RCVb+fEFpb3yPKW3keZCNDhr1NCjxndNuhEUCPTifzehy9wRxpWa0cVblB2gvILvEOpCO+70NIAkx+tfoEDNVp49bP8uPIG90MfgdAhF+ejGD1higqzDrvNvz5x5QkUxGzheICAsznFrmuzBRthQsIb+lVn2pX1YJ3RlWKrzH/nqTSzFvgxz2oo6GRZl5j6DiknPmyfxz1mQqXlVdaq5pNISYs5fV4rXNnO90cAPaxjUgajSfSoFed91eSLul9EQiJ5X1uOCK+LbaJNk/786Hsq0qsj/F+mBsVqBFsyPIxFK2HBq0NUcD8VHirRGYKO+5W3qQ7Cn23NprYHpau+p+yBsdk0olGC+x8BQY1tMhX+NpJfhP2N8IX49Ngcahbvpz7BaRc6pvv61nX4uT4L5vJzTM0pyPJ7qPd6LYMSa3mpeRXVwGZt2/qtdz5mZ5CV67/0JgmpQfpOlA4n9UkZtN26T3sr+QjBpv6awgTe5PYBHOCzBGUQ2yK54Z5P1MdpxAY7o9exwPjxLDoTiiEePDOC2fMCE+Fm02sx0VJvFNrvru95GoEmKnZ0STNkzdGMcYBrAlxFu99HR3rYJAcMKl8RleLMbNnyPe9MUR2ZFxuKmmQzdZIquwO9QEErURng+FeV8eN/0NbOxh3tqAuC3aaWpZJe5tY5in++XZjSCfSv5+A4/Q6ux1tJ44kJc/jPf2NIFX7/TNa8uxj8X2LBhgaFRRk0uTdxit3xYSHNO1+U27nk+yO5YYQl7yESUSs5qVwJB0ptfdhhwkNFfZntFwLQvNMi65WvsOx0p7NTMQcDKgVjNgwqPujVfXJ6H4HFFKUGRQmj5wmST3VQx3Roy4+zWhMWCLvKWj2GHxtbr9I/L/lhaYhX3a9fmi2V4KcXbdpLVwU5Guf+lx43vaVhXAJvMQRBG8FojLuytnNjuxPmsL+19MNLZn23e2HxMw2fKFfdPuBi/VgciRrHI7/et0id0qPKuftw9dwzaT2vDn40BuAEQtIUWlTGK2VDZDrTwMSg1yutEm8vYWtq2CZ8sNl3w0l/JCr5+L7ZYbbeiApHxowD5WHx2MYLwTmbLXc78ldcMD5066atkcGlLmJ5RjdhvOUdsCTsAModTsog3t7nRaWZ1Dd9TYYwuWKNd4rFdkbgFahCqHz7GewDO2BWPej50v4omoqe9Aekc6m7w+rZHemKm+gKyh9MjTyucJ148+joQtc/Xnh4sM1168ygUgqd68k+/GraQfNZyyCUSqryptrpNBLcbLzyWfBV7TQU3BCCPDRwVM9meNWwtkLLfoewThN8UitF3uxrAfUj0IZf+5AEQMBfN7HYx6Yu/zehRDw56LIX9+24Ccn61sy1+1pca+djbkCUCb/mCpYlYhKy5hmIdihrlKirulk7NeemFUqwJjApe3C13tNSsO/vE3eVoirXetIGkbmduC61A0uZG+tf5bFzKYyjp74y01H60Q4bs68U2MIXpx9eLWAeXUn4OL7+g/5K2HXd+qwakWFBMOYWEuikif2t0PEtIdOansy+F6YscMrPp0r03kSKgMSpQPgs7wSle1pjbZmMSMi16QkpXVEWwUlA1FyjOSE8oYsQHBZWP5BogYTiEaszN6mYWjTGf2bNKHD8hia6nb+x2AwXtMG2tajvbIZMIv9cWQn32SawzoNhm/EX6TGz96VuRLgL/YAnm8q86XLfOaGQkJICu7LUP5nGNtdQwGHZwNolk04Gje5MV2i/xQGcKZ/PWYB3RmgxRpN1fnVdrQS9oVa3f3fZG6XOlzGb3haWFvmfQhU9Xkh9A4K/jnRIbRWqrhFgSWfnlJYlIDATcqkc7Hc8G2VnlaLR4Wk/5fOAbKBaoZekQNZEc3mAIDul+MvN5xoK4Z6x49BrUjcIuyPKoKOuDG4GXKY1kt4y5/Sc2FLSvOEDLKYmGG9OHb7po/vdeY4EDHKFo4Vd+Ydas9Ol3D93AOuq9gZssQPJNa4VsFiLaU2ld5JgVxHk8Nz3RF64SfJL58BE2vl9YP2RAnEYeysx+suerABFFiivPXdQnmh2jCX/Xjgqy7DDdlEox/j1esBMcTG+PIi5R+S7K9K2VR/StJy3+i/+9gs8730ldG/OmZzSezJikBYXlRaoiT9d37jXOojNmbT/jQTggn09jkfmu4jqgI0aOAzQcZeRKuwyuxPOtA6SNadlTeK3iY2g6UeLqFvQCdb/n386cjt3TnTbnKUyKYtxyIhbDu1CZtL3JrVo8YeRbHecuagx87pG8GhtD18rhXI9IwF6ImBKubVhkhdH9fM5ST2oWpalIiZ/XbE+l3Hg5fbw3xcaBPoS3flEBlOeJJ0Rv+cB4LiXZkye9gv+wVznwbf9jWgdToojWa8znZuetdXWK9xV8ImVtkjDmNS8Eh/eDo3XBXWYZgZrcPXficqiCxwFJfP1uPmZqCvWd9r28RX5F9U+WnUscXSjvHmlKeREZMGXWshxKo0nW6x1cwJV5mwIAjN2y3xFcD48CCoggBE6WhfA99kUpvOAyEpB4V+AzlTmzlOs31dqo21Y7bBlcqNxnFmF4HX6O1rPGuxRvTeFOPHTIRoluAqlsgFgB6T51TzyvEe3/LTXakppqwycyC3uWLI86l5c84ae74W1px8l8xO7rMCEKVJERzzjWj1yQgYTvyDS9QQCBJGxChMaML+w74WWuOC+gus8OX2Z4adqw03KYY3CswDKrXzNqNkcwBMZ5PBi0NOddzvgPVo3UJDTXjIvIs7ojllAa7Ppbq1hyAt4KvQTDQGijF8A2meuLRTOYCZjE3GLHe+QIq64tMt4qHmHNyerOTL5Y0TyYoEN0Ae+fbRFMIU/sWhk6rTMdy0No4aZ24qks/VkRtHzsL6HruZUlWnzHNofP7MYn0ila7g1IHPk7h0v4xBbxmTdwPid6shQICQYu7SVUoz2a8GeP4VS5RK2pdu0KwdBLC9/UY3ZxS7Z/nSKX/9jNwkRX1jMkDJJeZZU7FFrMPqfzHsTMSonCzsu2OwNgan/G2d17RwiRadrvuEkZ62Dbr8kx4mk9NC9vDlhe6+syR3tCDY7ex3mpkYp489CFh1aagFVGZnY7L5xb5mJU0C4DGdqHa1Hps8EvXlhslGEEWqhtFhPUxWpbsFCVCN3SnCVLZ6gOyLBmSQcbR8EKleXej0+G+NR3nehxlhbWh/AYzhnqwrZKE2xjCgA9csNiAyze3GH5ITgUrDStWJJhljfBsg9DzXXIfdCTbBtkWfdHfQ+pdxa8XGoj3EEZzQ3deV+U60CNEf4ByFSaMvAEanuUICktvBGhakVh/j1ONXI7YH1unOFDIWdL2i2/8U+OCrE8rd5bSqPCe6KwYCM7H1UOOiTDJW9cMAn3JpLu154Are/Cou5dxJUYWJkrAYacUXvKv65WCIGCP36QEn9YYGKawRq0HFfGtaqG6lYuvSDtZtdpFtxPxqjE1Rfy/+/2s/iipZJKFAUH4rYMDxTEvOZyEZ5k4c91OQZCy3Am8s39pTW915hs91JnEyX/9QzuPDikeXbRKzn18Wy8Lhv4vGvUuEbBZB3Cu3EJAqR/59SY4g/2YPaovO7/TckonfUuR5smAE7Bl6lKhzRTbS2vG6HVz3Uri8rQqD09Gjki7BegEa3RNsaunebO97DEakez5TaTVodrH9iSqtZtCqMt9Nd4dcnFsa/oj0pmOtLvWp57FumkFblVvGtiLdLszQh0Pnnro9gZ6jVQhT3Glr/8XzseL0ehQ1yjVo2ZQtwc27iYQ7sxrpi49WgNKUcVBw4wKfYuDIxOxMNNg85vnmV5Cheq2FqS1iD6rOo2eYdx9R8+uQGDfcByLo3cNb7PQNgaIMwD6G8WeqXTVaQu+whzESjMuD1/04pezwxClcH9NNstPcGd3/DtmiljZOL/rdAMRe7mglmeHhcbMwMj4ESDUfxzAz5tbe0fvdf486XkDgh4d6Y6B/2QDRqqKpdMSuJ0AQQghQXNX4BPiaqncI+/RJv7f/9J9GX4WkVhbjmte+XhudfixP/4x6ZkizvOtSyWIdjIFg1lVlVIUh7DpCLB3m63UUoGBooRLyEKk29SNTOmTsDT/3v3aRgvWRyu8nDTixn9q+gAGlOdd7ZWycf1Qq75bix3NQ2ujsFUwBuLNrHeGcUeNwMrZgyiZwg7vF7Ca5HI8maCNvnUkCz9ABfXpurGkuyRiWOO2lnGx8QzerNAUT7s6pyvsq/ZdpVd9SftcRTjqQq9Kh1M1KVUfelOI1tvXjph0hKD2FsgHg/AAwcntdMTUPwhFSyvlwHuxgKmwlneCp2zciDFJut05POz7AJzvLGhMviHd9dkJrATLYIem7hqzuhca2/H/hHxeLcdj/oJNJDVnqRnCdI+b7+/2CoE4VFmUHkAEg+jgUseQDaZ9+ZX1KiNTzLQ/4psA5Ms/T/sUbvLpNgQTqRTOyGtK1zj97FU4oq5FZVZ4Qq8mZ7kmjyWZoxUSPXdxm6ACWnKqer7ZUHQ4h0Ib91H3vASrnjlzVOFPBJjMOn31nWLyFiY8TTlMRbUFyUV9WROz5zLogF3QDkg1Ql/ieoYrrLXKZkRCc3tfHH0tS1rt8us4ZsPVDF5Ndai8ie3gdTQTncKR1laTsSvZhR8Sio5XJktjl8gE995PTu9jEv62aRd/jcenimnd70/sCdg0oECOB8w2qDSHRzZjJMQGauR8kMZatT1TpH6nvRuWKX+LhfOZShTe7qgj7UmiwgzKk5kZdlUgQE1arA+Jd3OVnrRJJWWKlRv3isN0HRh8/YW6WC73U09CrGBeUS/AWWwFXwkz4OJDhUtKfs/xeudqDcr8n5ztH5aKRivjhxL3hx9ACSMlkX36PWfb7qAUiWP7t+P4GOwOWE8+iQmmONENrCDTpObViZ6hbYiTK6mWyR7gmnIFvzSuFyO4vOQ2XJ2yjwK2na3Cryptv18zQaGDGlrnaCtEn4ultdp1GQ5VEGc23uwoAw/0HuYEpPMBu7+mmJMUv+Z2e3vmBZr9z4PQMzIKTrkDwC9iqKTgVfyuxCxPYJLBpqnMZf25pzvgu8tAHz6HEbqx2Ab8kZzS56NUhyB5SwnWZPZMIdB5G7KQkH/H79Nes701rU5vpVYMM+KZOhuOn3HXSlClw/y44nJBIQK7Te57HEC6FbFBHoHgMaOiv5JPvWOmkREJw3fLlraf0gSNRvIf8LLiyoKNioGhpC0ZJ4bSxBtFEKNKWSxzHfNZ+cZ4tk7nqBuP98CHikBjRuiycoqwoSXW1qIa1ys8S9NE7cqh8uJmPKnSp+ct6SzuyFyz8A6TUjGY5+UxY8WhtgNOTy5z+KVSLoT1h0O2wgq32eAxe5kozdstL59u++PU10OVe3deQ/rpoR2NvjKayuo/psB6fWCmn4InJMMz9PoGGN0jBoGIaPcSwvRS2w+8nMJ4mmvTCb6bzvxsesLrt/goEeD16xQUKBlAUeZXdT0IybsSQHQ7z7R5GUbcD21tldPRYGWdo3tO/PMhv8PvgaCX/DRffsy7Uw8q+mYJb3WI3KV1f7urHKbf5F5p9QTy4PI6QHUak2v/JP5oGwAcT9cNfWZgyd7avfiXlKFAglWFV/a4LealTEYaxHjqBzkETf8P/q3DlsHa5NJCGCwsrM4Y4SJ3i4BcA6V2fQTdfA0MIy7zyKPQtkcx2RMD/W/jG59kzJgd/Xdn49gzNwt8TR22o6+72nFyjX5x7So+tZU4dYzgCj4dCBwBFx+2NyiwiTDiv/HPT8aSB1GDIQUqjdA1yQaZ9eCj0+NvsZpmFk6u3tR2ZYtvN036NhTDycSUTPGMCyAt4oGktkRl2Pq3lHms0RLo0CXIgGhS0kzUzYSNpPN0JqUCVwo7AmnjdMWWGotmlVXa+TF1Zb0TbRRm90aYz1cmlTJ10t3AHiu+0IZGecE23BX7Y4TCU1wJdJm3EWAKiT4z6xmhszpFmjplpyt+GKy6toMYi36t9O/rgE7Uzdhs9f/804klrMYTqxue309gKqIHuYjBxGfXT/ygQOXvA9gxrqMir3mexWTVun4gIuPBnrpoZsopVEKjUkvie8Y2UQOFxFb6sIPyVQQ8M3t+f8QU9K2mtBeUPnt8zN4JsqCLzlgjuVEd4F1i4mXvuEINBVxrjYSS++68P+qn32anaw/L3DAIXE6AbINjVD6xPDLfNXFMaBpS6gCTQMRldKKjOq6MD4nwVxBgOcB+xMvyQ3baEy07p58cF5dndgup2peE4cZ+5U0bnExzvI2pa7IRLhpbtJgs7sZwLjn9NDxBqYHyrC+JQeROxoS2EopuQuZZ01+1EMCMXzx4m3OsfiU3q9fQknJV2AMpuw1v0ffBCmNHQQUggWYTxAcqnPgqwskvqoz53vE7MizCmOdHudg1r6faWeSMpr78rPyEUswpjlHcmPUBPEAgVkyjHFaBeUSiKZ1ScYTy8RlIEDG4w54v5WoUSgP5V0p+zm8gEmYV5+yBda+IeOQwxEhXJUc3FOLRiaIcWKy3FtMb3QPOalczpv/876wsEZBIgS9nxMlU6Eyp3T7D7bog2D7kCHOVgnHBAB4hZQKuAii/DSlDV6PMGHOvB3RnXs/+z6/8XUTv3s6plJMzSWlsVnfU/QCQVcmZJSnx6zwTnkF+AM5pyK2KzmJBewjyz8cly6I7bD2OkFn2UO88dTADQ1QYbHKYMIEAe6jMW0Wn4kIapgTMCNMCVHbzNPwasPkXhPu8AZfjCnizzPmKdzHw9uVzSAaCPQjCHasSl5jQYn2yuvX2OuHiZWzSRXxApngDbRoMWSyNV3vFO/jhYgGIv6seQISdjmgX+ZylBvT/QAlaznLZprwHKriW7dfgSdnJMy5nUEV+F+61F8sUs0iX5y1f557iwboCnZuvDCJGB7vTYIvUONI+4efI8+5I/uH8qqK9sMBdtfUebptm/IUd7M/SGvlaxe0Pb9h9aD/ClVONOxz8xK15Ketg6slQvf80HPZQ0mQFwlvLYCg11KFcDpB/raIxZ7C6LNiu2gxVtz2YkaWBLiJ2Yf2XPzYv0a17plVPzblB/eki/QxSqbFZX19EBhzKWhSTKYjMuF4hpMyf+lwc8J39GIZHcZjN6RhAkHTvsJO8Ht5A33qGB4r2yb9WZoEt8HBhwKxZs8l/sU/73bqWPO0Jj70ZjzP5LigcOaX4WfR0VBYnbME11K2uoP7oZvwjjhjrU71vBUVE9DspIHT01gh/+4Wp5rvrKU+6EfyA3thuicDEWO5JZ6zMjgTLgy3XQip5jXRrk0GCoRRzv44kMnUGY144sQTFbSxf5MgGLc33guK020mdEClyC30p28vEEMT11TG68weMMR792PQAsNJLNaFp8j8hiYmBMDfbDSJaHbVG5FO33Me1cUdsKP7dVUhh8dbBCUP6/EUU3cohbetJF4nGhYq4q+6IuR9/punaRenCzzf4um3ptz8gJMrSbWwufcr8AAKob+QZ5UtmkxozBr90uDNG4aRcT39Py49A4SOfOpkxX/ZFPCjdsFeT4uJEtkcj5tk9DAdVTdRChnvODpPxmEjFfwrusRUYfronvkV9cAWCEFcgyiqtqh1wMxY0rKFArcBo3lxPUT7Zg4/dD8DCYqPREiU7HyXLuEOVHEx9l7HyzPeX2arbz3jKcFs1rFEoF4GXRk3k/+/YiB8lFdUvpWQ28dIAAAAAAAAAAAAAAAAAAAR5BE4ATwm/dTtX90GKZfBjYf4kqvC704LBYVpa07AwHifCG/pWg5J7IezWo7oyDz3ky0a+pjlQTY1/zUBDbm2gxe6CEl0EqXlvJxvRc3eqfReLR8MJgy0AJIM43fTsUQ73S4ccewR6dMA5O4NZq//Cc/BG+bdmdTf4zV+OUySwgs5cbhgPH4v79eGepmqq8AAA"},
  "shell_fan": {"k": "st", "l": "조개 부채", "w": 189, "h": 123, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "cloud_flowers": {"k": "st", "l": "꽃구름", "w": 216, "h": 120, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "peony_fan": {"k": "st", "l": "모란 부채", "w": 380, "h": 160, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "quatrefoil_lotus": {"k": "st", "l": "연꽃 네잎", "w": 223, "h": 228, "g": "문양·부채·구름","d":"data:image/webp;base64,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"},
  "k_berry_flower": {"k": "st", "l": "딸기꽃", "w": 192, "h": 184, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_leaf": {"k": "st", "l": "딸기잎", "w": 146, "h": 146, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_berry": {"k": "st", "l": "딸기", "w": 266, "h": 294, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_berry_small": {"k": "st", "l": "작은 딸기", "w": 180, "h": 203, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_maple_green": {"k": "st", "l": "초록 단풍", "w": 307, "h": 304, "g": "꽃·과일","d":"data:image/webp;base64,UklGRngmAABXRUJQVlA4WAoAAAAQAAAAMgEALwEAQUxQSPYPAAARf0AgabMI3/u3Pe8QEYlrPODCtu1101jfkmSYwyVjU3aVDcSB7AOZ3g5kOvYU0/tcNnEqOBc1pNl7aKnAXENJI5irl0lwGh0sndCLtRvNYK2zxLZsrdPBlv53F2mtv2nt04j+O3DbNoyo9nJdfkJ50TwfeVXhW0s9y9bMQa8a5o3UQb9HiXQi6lW2ZRDzqEfoFkOjR83aNDDFm5hnAQzxJuHngNXPm6xPA7GANznHgIM+b3p3Aqg3PMnaDIDfetP7LACM9CSh5wDi/TzJ+gyAJp8XMY8BwBpvej8EgCpPEukFYA/2rk28wJs2DMD3Pi9S/ggA/mx40azrA4C3vGiuuswAYKUXzUfIarIHqclke0lHkXGKHWHIMkRHez/wqXUN2f1GRzeiL6jd/JrNKtDRQ6wxVAr3ZTvk19HZVOtAhYK1OZt6n47W9qQqFf6fcTRn0xTQUSSNJp8ye64m/xe0/Rzugz1YmQfILa7lZ7MDWKmK2engkKEj+hmI+lVt0g5266k6DbtKkRrmoF5PoU7ge0VjDxxaU6glug7YI1QoLzzrZPVQPZ0F0GjIZ24a+9DJB6/6tHSEAdYg+SKXF3c6OXNATzUZAA3yx56e9/qc2E2GlkKdAOIF0j1EC3OCBj0/mzcA2BNlC/XBpZV6om1MxbOWwaUpmqpJA7BelOwI3BqiqdBzAGjyyfXAjd1fU/RfAGANkrt57sYq0NUeALArpa7DvW7iAV1tQdZznMxZl3YTG6artSxrnPFLE1x1CW7FZhiaqs4AAOx+spRP//yZq/hrfk2Zf8uCkbLs/6QNrtkHynR9PszWMMOQItTWkgFHU3T9uZktfneiFJE0uPoXXd3KhlSzX4Z1jM9Luj5uIif7RRn2giOd3ciFehmb8/nlmgMZz+okp5G6+tlBvFjcXxj4GqKrvzjAnMKpPkFn88xa5iA682SZoEfgbLCuImmncSa5xhBidvLqryuz1wlY9AUhc9O8BumKHjqCtVNkbW5g4GxQqEhTPztDYrCAyOe81x6/aY6m9rjALoH10bvcvrq8WlfMhS0wfuF+o7t9l6bWuUEj9zA7wB1j3xt6qs24sco4jRrVC4FiejLnpd1gl9/k+Ri59GlaxCE9VexwfcCaM284hy3MZhBot572PoV7TRvf87k7ArEa9dzsYXAvfql9hLtr+agmDY5sttt9/Yugt/QU7gVXVj9XHYJ+pyezgw+Wuw3zuaC/19RDTrEyF+E+Qf0VMKWcs5xwMOAskhZjB+QrfyUgw2Fe9nJn65ggv/R/my7dmyjDWsZ7Ys7jiODb8klWcaqb2bt8EkT6eGGko2uC4ufnSBW6wQA0yWD+yq3RcPKL6A9rkHr3ZQCkKklGD7jFBzow/wbRGmXez7sBoCkgxc/csHyUL0eoV9ifJd79WdeeSFLayrjFPpqdI9ynjfIdSQDATh9JaV4f/2hvyVlG0sL+VZaKk90AgOhAKTcYnPacH1IrstVkhP1RjmD5hexrLzOkqFv0eUYAmrPX65iwlTKEF87Yl33RHJDz7cSVpxDJ7p9lC4T7nQTmvm8/7sq+rXNITvsyKSFYQaSHYHBV0u4BIPEb0boMxPreR0S0R9wUUVM3vd2W/UXiN6LqpCCrnyRDBJiFRLWX7j5zuHYlySrcKQiTiIiOCrMCAnfeLKPiCRyLSptkPhTV4COi68Ji3MzyukurR51njqxlJK9romLFRPRQmD2J99+mL9tSB09mnOc38ibRFibIriQyH4l//iOf8gs9KcBmcMyeSBKLdImOg34yO8St5BK+yMBRs8xJ5jlRVn8pfueu1KBzXNeaQ1LbKvrEZApJMMWNueHrom0Z8HTQL1eNsAZDhpEu5l3siX+VzLnq9kQU7hUVG1DeKW6wsw1JAAxcNUmeRNeEF2UVfcKsAgemuT4J7uxKkt064WfVqoywmN/hbny9E/zFCqSL9InavUFck5F7tycTEGi1Id3cLuHFDiasPneuT0Kk2Auyr7nxdLfw4ktxVTkqHkOoxgGyhZ6kUqLsy8LssmxzLzAxa6QzHzMIlxCe3xdlCd/KQKyWSumbowzKixUTEZnnGASzq6SrSatnDSIiWp+GaLEi6UJd6kULiCjSCeFWkPTMm+od9BOFzovfWLF8dEz9ot4g2pYRV0kK2qLeJKKwhG/NARXCfarZZWTuY8LsSkMFOqdavMiY1ys+42WkpLlpxQ4NKL8J8Xb61Qh1KlY/dF9Gwr6Y1BTqUGx5XZeEWaXkavBjL7nAxEUHqkKP1Ip9lBa/9oFxyhxT6/vbEr7Zz75TNmrTSsXTkJE1QtmiQ+1nSCmubnEM2tfkV6Y2o71KQ5lQp+7iBaQs86zudvvUodq05qpIYaGbmr8HqkTbMlprMJSq6NR6vkBKM2/obLVBaluv7VP9JAo/1ldTkWq0l2mrwa9cuFNX1gTuW755bGlhUArzrK4afbzMEz0t3378zqIxhRLO3D492YO4Z3V3CnZ7KnH1vbG+HKHpowsNotArYw0iKhlamDvO6amJe9LaHhtZ2S1vDAuWDi00qPru1U8W+6i2Ozq+tLDk+LefzBxaaug77Kogt8idVM5B4pvXNp/+asnQqV124v7qAXuA7995bWEv7NZPv1pSaOg67PdnGNyn7tRdhpwS7SlYBz5OArA/uwDAun+FAUCqdcnCYUS1aR21LiPuzFGbknDJZuApeuXT4RS+qeOwXiSBzH3PGGSUOjOudIOOo9kvgkKbLmUgpejrC25p+KgkwUbtT8o51oGP9Rs7/SRaaFs35BTVjlVG4oU23k0hH/vAkIDMjU9ZHkqMICmFTibz79jfBeSg8hPdead1Kcmq/MSzPGPtLJKGwh+m80t0liEPhTrya/+ZxElk3mD5pHmsQTJb35ZP+6VyL5nzL/bkjdWFJLuKLzJ5YtcAkp65neWH1jKSX7grP270DZ8CW/Ljbb1ZSAqqPtWTB+zPBpCSSjbd0X5t7RxAqpp3SfPT/r66S1T+ebfOoq8XksrM7U+1lTgw0yC1hU/oquWNoaS6ebf0ZH+3uFD5DZ3Uc2FffX2YQaqLdOk5rW8/eXXM6ELFH8wbTM+fVHv71b9+snnxmNKgwjP3Ygr6lkq1XvlkpqHulJ+8x6BzdssSn8Lzdhv0LvHGMHWnZOMdBq2zD4wzlB1z/qmM5h/PzFJ3qPzEM70/WgeK1aHQxkvdWp/W2T6Fx1zwWPdPhQrHy116Q+LTsYYqFTsy0L3WpT5F7/kn9YfE0gFqbH/K9IfWN9ScVZfygX1mtppRdzsfTuJ9HympIh/W2FmkBpWcyIMT/WSYohO60K3/SX1XrOrvjjam/bGXGYqOufGO/qdlnLLz8u1Uu+4fWpYUKvpjzv/o9J32lN7H+na8qo/BUdPePnWvvYfZ3BLqj31mPCkrOGr6K29v3nyScbqiw9+dRaQuM1haOvUC5/3+ghbLTxWf4xlOVeeYDsf+ZqyhTsnxHs4bG36OWXe0+PhZkao/oe1pcFZlXmdN09LQoW9eK1Kj4jHvtQbSjVRD8LkWkNo5ZqihwPZuXk0+uplaEfxFD7DvX13ik/++yHgtN8wnqSrjvzQBO3V/tnTruKdVRqFkahIdgT41+yUzz3PPJj9FulND6E9q2Pfv9STa21NZMdg9DClYBZKtT4O3KqKa9sRvqDqjRHzWtAWLXt20+dXNmzd//OXpAx+fvnuv5T3Ji7lt3NcqIPpTe2t/CncqES0mIjKDwWAwWFI6emjptIWvji2U/O0mA2+HDKIt7WcCZF6Xybpy5cqVK/fu3T9QRMqrfcpvMhHt6dnlI/rZXaqHcYu//uqihQsXLpwxxlBv/Z0Mr2gBER1JNBhEW9y1/PWu6x8792dOMEi6VHGB8e5nG0R0NlVPRNVpV/HFdSe7e5zF0jkmkj6FO3jnBz4iokeJFURkPncfy4Pl+585/42dutOTYoy1TtBIbZpTczERUag3VUVE9MBdLEDlO9ocT3zWgrc//vKrL98p1shRzmtPICKiSDo1kYhoD3NljyAqqbvYnepJpbKVEZnBIOlU+DGn3UaWdSw1goioNuM+dhtEZnndqctX7l698qwnZQ0m7VrP+b5XRVntQWIQEVG4y128mIiIzJJpC2aOqvvi8tVB2jHPMy6xVwuynYU1kIiIzrmzKw1yyiwpNbRzLMM3q7K/kdmBWEGWPRx2+Ujvqjm/xQOUXagP3/uz1KTdjzXQRT7sW9pgV1JO4T7s9mUJ97rDZM1te+rKmn0jsdOfqyaDeiOL+SuHQwZp3dRbbuwPBhz/dDjltoVhBWV3jUPcr7fyDjfRCTRvmOFgD1CV4wjj0E9vq9w+t8w2yLmfgZE5qtMcirRmHne49tU0orN85NJDYHAO8xGHgNYiXQ6aFz1pmWWQS6FO2P1y0NaM+6nS2jaWw0rMKdk4zvVSJI14IFf4tjurTGOhJ7nb797zEU+1DId8uWgbx7pRY1tzZusnMwcQV0eBRnIo3Onue0Pf2ZH99ZtxhcTZdWClE9rnvv7ep611DIB95WAR8WY+B37nKPLEVUxb5iMAWDNtOHEX7gNeckTbXEfMr6vaNIBDfhKoOgP8nbPwRcejM/M8A+wRJNJaBrufM9r2zEU8oOvsBuwPDCF7gLjfRfhCO3NWoKlzDPY3RSTUNWA3uVV76Z7jafRp+n4M+0yx2DUfAlWuzA2nk07e0nRGkmgeT2KFumAPdkXmy7ecRszQU3XSWuYTVJ1GvJ87Mrdfdhr99BS6cKCIBNvKEPVzoFDdHYe/kzV9zh9rCDLPAU0+HlRS15VrJeVnoVsMDcRXyf5Mjt0G5WWRNoYVnGhul5W9/N6fn6q7GX7Ly9z+dW9eW5eBPYQXmaPO5bWjDK0FxF9tOksgL5mPgGafAPNXALAG5qVwF1BPIq3PGpVGXm7SsKuEmPszAHb58nSTGCyEQk8YcNCfj5uHQLRADB3rBpoD+bjpBA76BM29zRAryEM1GaDeEGRuT8IqzkN7GPBbEi38hNmD8tB1ACOF0XWGkfkn1AHY/cWt68bK/FOdBqyAuFAnmo28s4UBTYY4Ooe4P++cBbCCJFTdtsuXb8wOAENkoPnj8m5G0oDVjzypvwBo9nuT6wAaDE8SegzYld40a5NAYpA3OZoCzhR4EvMRYL/p8yTVfYA90fAkexlglXnWG7GAJ4mkATR40/sIA+wR3vT+FUC8wJOE+wA0+TxJTQZAFXlSexlgD/KmzQ0A33vTe24SwEpveh9jgD3Yk0Q6ATR503svA+yJnnRDjwHECzzJ+oxnvc1HDMAKT5q1GQD2YE9yAwBiAS9SnQaAesOLXAcAjPSk2QcA8QIPYp4HADR60bu2GwDsSV70Psc8612dBAA0eM7bYWKkB91IFwAgFvAgW7PnCvKgjmWxBnmReW09AJp8XsR8+cskMIk8KbPkRCZeQB5V+a3VhlehiuH0/3pWUDggXBYAANCPAJ0BKjMBMAE+kUCbSCW/oqEpk9zz8BIJYm7ha54A/l6zm/yX8K/0z7wBUZ1L/ifxx8IMjvjfyV/M7s4+dvEPTv4j8zPzA/bf2q/pz9VfgA5937Z+or9gP3M94T0X/5L1Cf8B/u/S99iz0AP2q9OD91fg2/vn/X/dT4CP2m/+3sAf/b1AP/nxOn91/BT8NvobZc37ZTZafDe15cmX3/vVP/7NeWBrYGtgaSRfYYJHzMRkNDPOnJTnbj8P/nXIK1OduPkwTu90d9ckAWWB8CTyO6QmBdroAFLwkdcX6534aIKs9znfUW3IkpwcrrgTCfdijoxZ1ldbbPmKqqMjqPIRc29IZxqVYdNeaHDMa79kJZAgdwuT6ADSgg5oZmzXxGcblFiOVwGUeeab29AApeEjuhHTOi7DP0WVCald/CwdtPD6AknOdgCX2EP2bcE+RAQt5lOlFu9PYGBB369Xw+L6Tn/uUXzqJjxLEL63a0jq+uFvbRddiKe5jn4m8nqtUCclgbn8bjz0uwBqTP13/J0COyVtwW9IjB3Us40Yqba8zMAEY/ktpXkb4ssrYMl4L/nN5EMRdWZAxpbT0+ejItvt5YlnyKa7TJaT2OJmHXrHsDev7H59/q8CIc33atiIE8AbSnN3MOENp2wrDPCR3tCSIQWPEXoR6e095NeSDnmMIUm6RjvOqGcAxTV+Lv5+soPWINkdkWE0nUU179fNLuOWcOhzSFK+9LjiLARjsMzoXwT2yEZP85IhS870tf5yfEZ6XUBufcQg0ctZ+N3BzR+s8zI5kgTeS9ZZxxyG98vbN61tFhNyRoIWZlT8dnjjTSr96KhFkxtvltRTCvOvHotvZqUovQ6Y89/3ekhPSMkyKvNwuA7fPsowflD63k4IpN1YseknX5PBXcFlIclY+0VjziW9w5R3FzjV0/joOKI6drCVQ0F1YOEj1Xe3+v9YURN7XqCt18tw7JNyCbkm4HFR9wHQFz4KAooL3Mjox9x1w5sZMu2QLwYSDGca3XUq13yBqo6wW36FitLAaC0493ey+E+5pn8sK6+B+hLPwNWqD8DT52xo98Y1JhrV8xxZkZmCMbgrKvarDtEoDPIZvd1sMZ78PJAM6DwUW5B6C76ORzva+br8a29qZnKk/bWbkYnv1U9AIxJn4GX94hlcap6B3pxYdAgXzpP+IcGLxYLfYGH9r0dY6YGyceqSaSbBz9ftMl1HxbZbqNr4ob+9zcmqxdaYlw2jv0QUeH5BrX7NzQ4S6CvdotmWYtpwg4wVjyjqxvUsYbAD9RGcrqWJTFb7i6mbarHy24MMQD0LJT+eLvjK8tSMKCQIR8zuPHQhbcyjoXZKq7x+GY8AdKYeB+TSbSKtdmM8al1Iye0+Dxd/S1M8t8+fPmtwU72PdOq3jHUKoSFmVrunsdEwTBbqT9nJLcMZlgeqepxVga0Jif343ZF7bJNtXiGhi0lGWnMOhN55IFq/LA1pfsio5kKuxFbdtNoFNDeIubfkFhRAh+hqaRz0hlte2BPZ4q+/PSmhvEXWUSyqtAAA/oSYAAAdpg0mLYEFg6u65d89Eq5QGSrxXChiFxdewgRHYCvQaf/AGoxItarv22CnET5vw3Tf9GxlytQ8MOpPAAA14U++Uw8AqgMTZALUIGO08AJTrvzGAw4ALKkEwMxIOpGWKDsiEC+00cevrdQ1CXFLgyxsH9SrSu1D3RrLrLD6V/b8PMZlJzy+CMp/DlMEK0w685sm3G7qnXZGvyYWgAFcWE0RpGy/hfez8bgL22/k6pTzpUHAAqMtMAdP3Q4QC7ahABHG3P28PheBsf19d6nCOl+rWQttbTwzQVxK+hPsQv0ojtPSbjAF80o9MR/NoDLQHadofFV8olWzp+h1Z4/d6nBA+9370fZfrrX837lRW1QrRz3ze5/CjNZzn1cGLGyUeaRt/iHAsfvDTB32hHYx2BS75dQ6zLu9ybm4EhDg8LYj454A8eSThosEZIUqMpux5bFdDJPf4dpmvlc9BcBxzUUNM0gr9hxD3TSl5Csgv2dSFh4Axnq1azDJuEmio7hvB1+J8U4IiJFltpOb4xXWKRpGjEucXf6J7WYM825tTfxkXe3r1Mud7SYsGSH8z2otZbOv43xrG41bXq3eNdokiNiBrJfLoRsBZgPSE/XV9iaIZ4vOgH/c0WwVkrlfrREDcICRbO5Nwkra65phnnZ4HixS0YgTQKgTM7iy7ueUIq+e89oLO/AxwYgjI0/0M4pGyVFkgctDH2tlPcOHrWaroaZR/LIlWj05bcu10K/D6WwbFmZXcRwdwvIhe+T1TVXl6cqEv0O7DdkbUogsX2xVKjXp+Zlk9cx5CubkQAYQJoKG55dBkSfyVSQCUFlTyvsaJSW4Gm9b1ox26hyFYkiZOCpE/FXHhSENeZthwj0uf1As+bv98AW7j2XccDF1ohCSXihPbu/Zz7pxEA27D03B1xAAU14vV4KVtNuxMsWtNg/WiV5WfiRGgB2WBnNx5wfV+IDlPGsd0B05PdzBZRqltH5xkHrCcFMq8d70x2fOW0pgDikxe372x+tGYMfYx7kItiBfVQaLsHCdXDQHdY9GwP2gRO7u1KzeO/VZw5jHmN2p44g9FCBMjRTzbvZRdbpEH1vQqrDFFHJJrkh6PXCUVNnHjmcX+v2D6rT7N7CN0i3MXSqvOei0aFtHAlj+SdJ1LOBbcblpxJDOtymb5A0lYJmR1Z/mJ54pd4LQsUBqjfez59pio8fFP/9YuJpeHRhdMHvTeaSs8+PQ2svHoCDrYQ+SXHXrZTjFi4AlPwkhHSvwznsdeFVbqAWdUk4w+f2eVtnLy3eNkV8lbz+wND0U2HnUDRecDhMF5adzll4bcqAMYceaKvuD0dD5sfcM2p/fCXwkoXNJkeSo04BKJRDOB3tPGvDM7uVeujKZLJ4SougRKfHKLaPAb+QcseXz354bWh1SPWb9f+HTwRlQP0/1zcQaIBPStO9sOk2CF7XzS58n2n67QRw7Bbr/s8Z+iiyGmHB9cRmb7PojzjZ2gEM0kDKOlDqhZ7FI4fARk8ePy6QfKQhOqynj6xC1lZDSEIGwVja1/8sMnvE2ydXto9GTJjdnAiL0LyOCJ5kuEOy9XMUmCrzeH1Q9zQgHYTVHIA1CdzJSIngSHGDEATcIvs3MqsuYVlzVBe6/VLhUnAqYllbHpehWe5ugw6kM5ZL8Q8hhLOeLSalu8OfdWXkZAR3FKovYPwsmlclcQDQzikxzHndtKzNOD6gW764dlgya0KfVKbhsDGbHC9dMGd0LwkcvGvX5eWtL7oyEet/pkSpSg63eTkua159zd5V3VJifBp4HSbGu306YvnsLuaC2yA9sVd+YAup95GcU0KWbiac9z9+iLm/Q5sRwj/qOezOqQV8oTUvF4MxXNF1TRn1nPgEHOP3UOQLvY3Xl11CIP+Dbn//cePbNRyEeBcMixy2MPqjILX/hrh1SbOKGibyZp0q48JwRpZV8gw+gJ6LEiXOtHS0YYeELSSkmIdiFnY3/INBuQOrIoFjBw/vt+XQg+MU3qJt9Up6ZrO2FkfEhCl/6gn1zQb3aLC51IwOau9r2k1H6GJBc5T1fWQE9ZrqZu2TmCg4NJUKTwPNgc1LhXElzFjgJasQgovicPKLYtbN6Zw3aGmvl748pX2twqmWtZO0C2MR6gp+oFeEdC4qfG51/dYJqT9S7HsoI6q2W3WpKIUFE20noUUDda+Wj+F4V7pWXNzav2ehZEg5QPHFScRhgyDbzO3HwEdVl2eHbF0aEzknRIh6YXjHobEHCo6W+Q+ETpIExM6nZDDnxqxPFJa/gKQSL93NaCv1aERzz8/cVcs059AINY6QHiWRP+SSYsXB5oTgRsmtzswtoQ+iVv6zCRfoELm5LBCs+XrXWbnV/OpKV8JrnkqSAkZReCA0B2Kx6qDbwTjAKNHZPA7d6yRyUu7VIqd4L9/xArUZ7si1w828kMWL/t3Suz7UvP8rCVvTgFxjnP6OzGwYF5zvnRyWxfMAIcmpVdmmkW+B6HKM/MkG/kw+IVW6SQ7A4/D2BTySIWDLrFfoGtWGA0+g54ZVIppLthrMADYIst+V//FUbjaY5WYb4eSEXRQfDcQ01tGc/+hKakQ2Yt4QaVyvW2WTgVnR1N19Nnj47T4WeTqeoXyOGkW+orkHuXnA54JBjA/5assZ6zH8/IlGcGipH0hEdLGvDOWNXjKNmD7EEd2COeK/j3Q7gm292+tfkvKaB2I8qNbInykvroeSQal/wztkH1ce+LzUcCaPjyK5nqP1zzlR6FnJ8TlR7Eop5vNvjsSxGi33bYbGnXvkvO0814EdJPJjYNszLqDqlXl58lRjV/6B+FFb3VM3kqzfqEBjHy3g0ofKscBfBzNRV9JY8HXxW9D3FOttWNrgO7xojo36WOt23XreUuYhY8KYnNIYZXzS+qwgRzV6ixLCzRGX9ZstJuOPkXjfA3T91IPTJK6zp7lnsVuM6zwzcSTjFQR5R13MoH4kiJa+YY8YwQLIWiDgFkuEHifqdDgxCiLCzaNKKq4OnDx+vsTljOIS9v3OigrnMvFaFfrL34uEB75lGNSlcu8Qb2ifcxhtikwjKPMlLn1HoifiXa12klMzGPPsy1RTel/y1AvHr1PfSQ6xt6Fd7cmdG7afuMsCMijM0mNoMy6Fofj0hUEM1Kb3OnwmY/fduyif3Ow1qcaZ4RXkkKiHz8fDoCSm5Dpx6Ou8av3ui/AsEVQzqxkLiE55u9wo2Ve1jdp9J94ZzCRjrZYSYFBjoL4qGQB94PDJK3VS40w3fmmTGlmP7ApdPehiYkM7eF56qpxliwY/D65vNMHDLbcwWs99U6erLxhIF0VxCg5DxcnmpH0TiFdnma6owDGcscFhs9sueQiRA6qOL1qB4WXMhp/vBRc0nD84UzP02sg4TpU1QTmBQwkGhybXd3Y+c9+HPh7ASpMfVuKbWR0ejb2hgM8CN9JzoTdKtFRHgSMbNK15doiy1O1pMUhpqGfClQTmvNXlYGsb3DoQot8qOKlN6/4ySIG738VUfRg8ytW2PS0F6SNhyDhG1G/XZekwTe9qC+rmYjuYxjd90FfH8zlt8ECUzXbmlaiCDm70EdgIXaG+Oq8SnuB2uOzKOXDL6vs0FpHtiZXYjnfPwMnXHvbkivaVtKyJNu5i4Hs5JwWkw2bXcvFtwC+/cPHm6MZZXU8cIuHgobKeUPoc0N3/oUGDQhAa45I19TESDSn1ysqOTSrCUoo2cIpEkOmnOHXyGIX7K+CawV8xdQPnfPNJVguMFh/DMSU1pxFvAP6bFcK2tW6XstSySSmNRNr8gRYUK4BQBqCohtNz/HdjAUbzifJkolPOTmP13Cg8m4wXHfIfGfWKqEeu7ooa2ESORnG/gGighJluepdzQvn1CiPHuv7pKU0ZxF/OLZlPJbrp8DQbHZA6M/9S4erEP4aXhkEiHv1wgmmXiSr4xBcElqf3DQFn+LIZjKeMQEmuXGQmztnEtBWu05wFC9qlduXcEvh0tLCFWbu/OSvg7MA3Sn3ooBezS3m111nBJGHc/AjRaJaN3E+tu3OWsygbWuqTDWRYuh338ReZSDl0KBRjHYGMJ41yLty+iFNvCr7H5H8UUboVtHFw9IEaisJDaNksac1WDWQncx1lYzJqk3/jB0PPmmsg5Bm75FQXhDAjbIFhkyjuqkKObsPrCgDQBjWS1+0QX1EVA3s1WMQZ+9d737sBwb/E28vqkHoM4ONQmNBOAAACCAAUaIHzDhGmTTrbWg6Sgz3Fmrns0kU6xM+gEPebXIgTaVZrU9nVd2xethFiK3Aj63Vqb9uIfsmHpT4bzLCPmzGOwPSTxnzBO9c6qUR9TzmY/QgI7/RDfKkZdR8EDHH1sabruXecjC0BGjVpQkik7XnU6BMfeNRi894Y5w27KS8q1Jy1+etOF0M3z7nCfxqV61yg8zBwRO9rVpmhQNlZ3p2pbeUPMbilmk1uTofa+O2NtaMvqAgi3DE1WxwO+Bz52UqtAsuPxUam5zpOs8kLbZOO5jJqq/lVAQu5qOS9pqTHCuvw2wiAVBdj3jDxdWHbBzh30qFXKe0RRP7WelbJALzXfBK1octWYxOLYEryJAzlF6qbOKhhLgZuBnz2EcrXBuRBBXQjoaPnxSSQ7BX+PaazSNTT57g+v/DsXl1Yy746Y/5jsb+03+rU1YrYZJONwzG3hKRDS4imj+zoWyxGEunuS2GJTm83p5R6jwgBHQv0xHk7sGaZBTPFmTRS+R0m22PR5k+CZL7BAff3rjKCHSFvtumrKVoD7eqISHoMxOwyqUGzNcHAAo5w6uVJL8s0ql/UdZxPvIJm9PGNTxf/3mbbVOgTskQ4CdkXnKUd7oXDkBmpcmMzFjHiSlkffg1jFYah/4w4kruZkVkLvvrnJdNN2/KXKj5nkvs/KEcUo8TbUmMaGBdR10nFV29gQ3nTZHz8MWdLyANRHpVbQ3MI83yDyHbvWgYbDWgzB8lHFGPD2KZrbZtms1eENHsYjSI8docqTWfT59ifnmOqY+d68P3xLC1ZZ+5cd7bV8KnaGNnpSZEYbW19BDL9eftw2lx7nw6I/5tQ9Zo0cMqqVv3+dgDIs/T9sR+DnL2A8xwLUdT0z/DjZn8FdCx4h8+eAAnm4qGufB6U3H4hoiRiHay1cJnvMORi1mwWLsM/vMoOsKxJ8HiAkxemjgCoUfKfjOiKJoSvL6RNdddcmTPConhQuxI8RrFurSHBH9i/TgTVG2+AJd219hvHbxu3wWGebxuXnrRSWEYnSvzylv2DlxVD7DL22Hy3wcA/LpM2m/Ujiov/33nBsl35J3VAYHpEGPd/j8D8K+m54jCKGWev2ePA2ax9/ze38ED00TdSrpNfqbNypAl4Y38AEDgRKd3U6USPWBOLrf4NXy+aMhDyWl+CqPQmCJ/vQcukN9q+8HO72Rc8L//I4YS0O1eDVc6CnOGEgE2fEGwipvEylhGCJLaGF0y1pILQ4H1JieoNNBVG6FDwyQn67B8y+0qMUpM+ed/dtsBDMdHczCE9jeb3oL846iA63vA5U/4AA2PgVcnS7fQhFcbhViXr8bN7jMm8pPwRDHUdm8CV57zYonu3RF71A33rjcsed6rGEbx3eLw8LLUgHRNBx8OqBrDZDfHHZD0V1z3/+38SehdEP8lDc+CvgRIEjZg0Fv02wL8vanUQj6EAAQ1STCl47RIF85sOgmCZrV/j0ndx86hdDjGcKsLFz4gTJLsUxkOQpiTD1+U5l9tqqBycQUyGw3cVJjR37ccOtCJhFB3H8R1cjFLhJ/EgX6n/Vh2MZd0wxGpuowU2ypwADnA0ov2OHL4MrAOB6pmwL+bIq6fcFPkXTfZZ49ziX3VQenGBL/1QRGb2GirRHozauv8fuabJDTud5+j/0lnt7/kd1p7uPFna/cPB8jmss0uN4rsKHWnRKcEVOeJKaAV5WNj0AEjEJmy2dLumw8QmyHClpCnHr8mkUs19BUUKKI55m2jr0ZnoyTYXT4p6ySNC4H2dz2qDf98P+tCoDlTRTI6B/AVOXtLP0CgqeTrIWexihwOyYJLivxvgZruz9cVr+WOL0DFKDlQeJcM/eYe407QAAAA=="},
  "k_leaf_red": {"k": "st", "l": "붉은 잎", "w": 170, "h": 296, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_maple": {"k": "st", "l": "단풍", "w": 322, "h": 306, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_ginkgo": {"k": "st", "l": "은행잎", "w": 285, "h": 260, "g": "꽃·과일","d":"data:image/webp;base64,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"},
  "k_oak": {"k": "st", "l": "떡갈잎", "w": 198, "h": 281, "g": "꽃·과일","d":"data:image/webp;base64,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"},
};

// ───────────────────────── 종이 템플릿 ─────────────────────────
// 그림 파일이 아니라 카드 크기에 맞춰 다시 그려지는 종이. 줄은 글 줄 간격에 맞춰진다.
const svgWrap = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="100%" style="display:block;overflow:visible">${inner}</svg>`;

const M = {};
// 0.12.0 떡메 장식: 리본 낙서(선) · 밤하늘(구름 낙서 둘 + 점 별)
M.ribbon = (tpl) => svgWrap("0 0 92 40", `<path d="M46 18C36 4 18 4 18 15C18 26 36 24 46 18ZM46 18C56 4 74 4 74 15C74 26 56 24 46 18ZM46 18L36 38M46 18L57 37" fill="none" stroke="${tpl.ribbon || "#E07A66"}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="18" r="3.4" fill="none" stroke="${tpl.ribbon || "#E07A66"}" stroke-width="1.6"/>`);
M.nightSky = () => svgWrap("0 0 170 80", `<g fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.6" stroke-linecap="round"><path d="M22 52h40a12 12 0 0 0 1-24 16 16 0 0 0-31 4 10 10 0 0 0-10 20Z"/><path d="M92 34h30a9 9 0 0 0 1-18 12 12 0 0 0-23 3 7.5 7.5 0 0 0-8 15Z"/></g><g fill="rgba(255,255,255,.75)"><circle cx="140" cy="54" r="1.6"/><circle cx="154" cy="22" r="1.1"/><circle cx="78" cy="10" r="1.3"/><circle cx="8" cy="20" r="1"/><circle cx="118" cy="66" r="1.2"/><circle cx="162" cy="44" r=".9"/></g>`);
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
  { id: "cream-ruled", name: "크림 편지지", outer: "#fdf6ee", paper: "#fdf6ee", frame: { type: "line", inset: 14, w: 1.5, color: "#eadccd", r: 2 },
    rule: ["lines", "#e2c4bd"], pad: [72, 60, 72], colors: { text: "#4a3b36", nameColor: "#9e4a4a", dialogue: "#9a4545", italic: "#8e817b" } },
  { id: "berry", name: "딸기 편지", outer: "#fdf8f3", paper: "#fdf8f3", frame: { type: "line", inset: 14, w: 1.5, color: "#efe2d7", r: 2 },
    rule: ["lines", "#efd0d4"], pad: [72, 60, 72],
    colors: { text: "#4a3a3a", nameColor: "#c9555b", dialogue: "#bd474f", italic: "#8e7f7f" } },
  { id: "plain-cream", name: "크림 줄노트", outer: "#faf6ec", paper: "#faf6ec", rule: ["lines", "#e6dcc8"], pad: [72, 60, 72],
    colors: { text: "#45403a", nameColor: "#7a6a52", dialogue: "#76603f", italic: "#8b847b" } },
  { id: "pink-label", name: "분홍 이름표", outer: "#fdecef", paper: "#fdecef", pill: [26, 34, 190, "#f6c3cf", "#a3475f"], flank: "#f2bccb",
    rule: ["lines", "#f2c4cf"], pad: [96, 60, 72], colors: PINK },
  { id: "sky-label", name: "하늘 이름표", outer: "#f5f9fd", paper: "#f5f9fd", band: [64, "#e4eff8"], pill: [16, 32, 180, "#bcdaf0", "#3d6f97"],
    rule: ["lines", "#c9e0ef"], pad: [100, 60, 72], colors: { text: "#36414d", nameColor: "#3d6f97", dialogue: "#3a6d96", italic: "#8a95a0" } },
  { id: "pink-grid", name: "분홍 모눈", outer: "#fff8fa", inset: 16, paper: "#fffbfc", border: "2px solid #f6cad6", band: [54, "#fbdbe3"],
    titleMode: "band", titleColor: "#b2557a", rule: ["grid", "#f6d6df"], pad: [80, 46, 54], colors: PINK },
  { id: "spring-torn", name: "스프링 노트", outer: "#ebe4df", inset: [40, 30, 44], paper: "#fffdf8", rings: "#ebe4df", torn: true,
    rule: ["lines", "#e7ddd0"], pad: [56, 54, 44], colors: { text: "#45403a", nameColor: "#8a6a58", dialogue: "#86604c", italic: "#8b847b" } },
  { id: "tape-grid", name: "테이프 모눈", outer: "#e3dff2", inset: 24, paper: "#fdfafd", rule: ["grid", "#f0dfe7"], pad: [66, 48, 56],
    tape: [150, 30, "rgba(185,180,230,.78)"], colors: { text: "#3f3a4a", nameColor: "#7d64ad", dialogue: "#6c55a0", italic: "#8c8696" } },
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
  { id: "folder-memo", name: "폴더", outer: "#eef0fb", inset: [108, 30, 30], paper: "#f1eafc", border: "2px solid #b9a6e6", radius: 16, tabColor: "#b9a6e6",
    folder: { back: "#dccdf7", line: "#b9a6e6", sheets: ["#ffffff", "#fff3c9"], sheetLine: "#e2d8f2" },
    rule: ["lines", "#e2d7f6"], pad: [60, 56, 60], decos: [["folderTab2", "tl", 26, -31, 230]],
    colors: { text: "#3b3550", nameColor: "#7458b8", dialogue: "#6a4fb0", italic: "#857c99" } },
  { id: "spring-title", name: "스프링 무지 노트", outer: "#f1ede4", inset: [44, 26, 26], paper: "#ffffff", border: "1px solid #ddd5c4", radius: 3,
    rings: "#f1ede4", pad: [80, 34, 34], padNT: 52,
    titleBox: [24, 36, "#46518a", "#2f3870"], colors: { text: "#2f3346", nameColor: "#46518a", dialogue: "#3d4a8a", italic: "#7d7f8f" } },
  { id: "legal-pad", name: "리갈 패드", outer: "#ffffff", paper: "#ffffff", rule: ["lines", "#bfd5ea", "full"], margin: [88, "#e88a8a"], margin2: [94, "#e88a8a"],
    pad: [72, 52, 64, 118], colors: { text: "#2f3440", nameColor: "#b84848", dialogue: "#2f5f95", italic: "#7d838c" } },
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
// 0.11.0 그림 장식 배경 11가지를 뺌(사용자 11-28) → 고른 채였으면 비슷한 남은 배경으로 · [새 배경, 옛 이름]
const TPL_GONE = {"sakura-letter":["pink-label","벚꽃 편지"],"sakura-hill":["pink-label","벚꽃 동산"],"pink-tree":["pink-grid","분홍 벚꽃 모눈"],"nap-cat":["simple-grid","모눈 고양이"],"bubble-cat":["cream-ruled","고양이 말풍선"],"gingham-berry":["berry","깅엄 딸기"],"cherry-gingham":["cherry-memo","체리 깅엄"],"autumn":["cream-ruled","단풍"],"tulip":["rose-double","튤립 카드"],"violet":["gingham-lilac","보라꽃"],"vintage-frame":["sparkle-frame","빈티지 액자"]};
const TPL_RENAMED = { "wine-note": "navy-note", "g-box": "g-side", "g-angle": "g-corner", "g-underline": "g-orn", "g-bar": "g-bracket", ...Object.fromEntries(Object.entries(TPL_GONE).map(([k, v]) => [k, v[0]])) };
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

// ───────────────────────── 0.12.0 떡메모지 7장 (디자이너 BU · 사용자 11-28 고름) ─────────────────────────
// 시안은 폰 393폭 → 템플릿 단위(720폭)로 약 1.83배. 색은 정리표 그대로.
//  새 칸: rule ["dots"] 점선 줄 · stack 떡 옆면 · bandText 띠 안 양쪽 글씨 · plate 안쪽 판(점선 테두리) · toFrom 받는 · 보내는 사람
//         cloudTop 구름 윗변 · today 요일 · 날씨 머리 · photoTop 맨 위 사진 칸 · glue 풀칠 띠 · tornTop 찢긴 윗변 · headText 머리 글씨
//  dyn: 고른 메시지의 §RP 날짜 · 날씨 · 이름을 읽음(tplCtx)
TEMPLATES.push(
  { id: "bu-memo", name: "MEMO 색띠", foot: { left: "NO. 214", right: "{Y}.{M}.{D}", color: "#808894", y: 26 }, dyn: true, outer: "#E6E8EB", inset: [40, 36, 64], paper: "#FFFFFF", radius: 22,
    band: [84, "#F9F0C8"], bandKeep: true, bandText: { left: "MEMO", right: "DATE {Y} . {M} . {D}", color: "#3E6FA6" },
    rule: ["dots", "#C6D9EF"], stack: "#F1E6B1", pad: [132, 60, 72], dyn: true,
    colors: { text: "#262B33", nameColor: "#262B33", dialogue: "#3E6FA6", italic: "#808894" } },
  { id: "bu-tofrom", name: "To. From. 편지", outer: "#F7F5F0", inset: [48, 44, 60], paper: "#FFE6DE", scallop: 13,
    shadow: [0, 9, "#F6C6B9"], plate: { inset: 22, color: "#FFFFFF", radius: 11, dash: [2.2, "#EE9F8E", 5.5, 7.3] },
    rule: ["dots", "#F8D7CE"], ribbon: "#E07A66", decos: [["ribbon", "tc", 0, 4, 92]],
    toFrom: { color: "#D46A57", line: "#EE9F8E" }, pad: [150, 70, 128], dyn: true,
    colors: { text: "#33292A", nameColor: "#D46A57", dialogue: "#D46A57", italic: "#9A8885" } },
  { id: "bu-cloud", name: "구름 다이컷", foot: { left: "NO. 214", right: "{Y}.{M}.{D}", color: "#7D8898", y: 26 }, dyn: true, outer: "#D3E5F7", inset: [96, 40, 60], paper: "#FFFFFF", radiusCss: [0, 0, 26, 26],
    border: "2.2px solid #8DB5E0", shadow: [0, 11, "#A9C8EA"], cloudTop: { stroke: "#8DB5E0", fill: "#FFFFFF" },
    rule: ["grid", "#E6EEF8"], cls: "tpl-namepill", pad: [64, 58, 64],
    colors: { text: "#232B36", nameColor: "#3E6FA6", dialogue: "#3E6FA6", italic: "#7D8898" } },
  { id: "bu-today", name: "TODAY", foot: { left: "NO. 214", right: "{Y}.{M}.{D}", color: "#808894", y: 26 }, dyn: true, outer: "#EEF2F7", inset: [40, 36, 64], paper: "#FCFBF7", radius: 18, border: "1.6px solid #C6D9EF",
    stack: "#E3EBF5", today: { color: "#3E6FA6", ring: "#C6D9EF", fill: "#F2988A", icon: "#6E9CCB" },
    rule: ["dots", "#CFDDED"], pad: [222, 60, 72], dyn: true,
    colors: { text: "#262B33", nameColor: "#262B33", dialogue: "#3E6FA6", italic: "#808894" } },
  { id: "bu-photo", name: "사진 떡메", foot: { left: "PHOTO MEMO", right: "{Y}.{M}.{D}", color: "#7D8898", y: 26 }, dyn: true, outer: "#F6F4EE", inset: [40, 36, 64], paper: "#EEF5FB", radius: 15, stack: "#CFE2F3",
    photoTop: { frame: "#FFFFFF", border: "#CFE0F0", radius: 7, color: "#7D8898", foot: "PHOTO MEMO" },
    rule: ["lines", "#CFE0F0"], pad: [72, 60, 104], dyn: true,
    colors: { text: "#232B36", nameColor: "#232B36", dialogue: "#3E6FA6", italic: "#7D8898" } },
  { id: "bu-tear", name: "찢어 쓰는 떡메", foot: { left: "NO. 214", right: "{Y}.{M}.{D}", color: "#958A88", y: 26 }, dyn: true, outer: "#F7F3EE", inset: [40, 36, 56], paper: "#FDFEFF",
    glue: { h: 56, top: "#F2A090", bottom: "#F7BCAF", left: "NOTE PAD", right: "No.214", color: "#FFFFFF" }, tornTop: true,
    shadow: [0, 7, "#F1E4DF"], rule: ["dots", "#F3CFC6"], pad: [112, 60, 72],
    colors: { text: "#2D2A2B", nameColor: "#2D2A2B", dialogue: "#3E6FA6", italic: "#958A88" } },
  { id: "bu-night", name: "밤 떡메", foot: { left: "NO. 214", right: "{Y}.{M}.{D}", color: "#9399A1", y: 26 }, dyn: true, outer: "#1F2124", inset: [40, 36, 64], paper: "#34373C", radius: 22, stack: "#2A2C30",
    headText: { text: "NIGHT MEMO", color: "#F5EBBC" }, rule: ["dots", "rgba(255,255,255,.28)"], decos: [["nightSky", "tr", 34, 22, 170]],
    pad: [118, 60, 72],
    colors: { text: "#ECEDEF", nameColor: "#ECEDEF", dialogue: "#F5EBBC", italic: "#9399A1" } },
);

// ───────────────────────── 0.12.0 문구 5장 (디자이너 BR · 사용자 11-28 고름) ─────────────────────────
//  새 칸: foot 아래 한 줄 · topText 위 한 줄(종이 밖이면 y<0) · hrules 가로줄 [y(음수면 아래에서), 두께, 색, "dash"] · zigzag 위아래 톱니
//         barcode 바코드 · win 창 제목 막대 · progress 아래 진행 막대
TEMPLATES.push(
  { id: "br-magazine", name: "매거진", outer: "#FFFFFF", paper: "#FFFFFF", pad: [150, 56, 120], dyn: true, cls: "tpl-mag",
    hrules: [[34, 9, "#1B1B1B"], [104, 2, "#1B1B1B"], [-60, 9, "#1B1B1B"]],
    topText: { y: 52, left: "ISSUE 214", mid: "EXCERPT", right: "{MON}. {D} · {Y}", color: "#1B1B1B" },
    foot: { left: "NORTH OBSERVATORY", right: "— 03 —", color: "#1B1B1B", y: 26 },
    colors: { text: "#1B1B1B", nameColor: "#1B1B1B", dialogue: "#1B1B1B", italic: "#777777" } },
  { id: "br-window", name: "레트로 창 (문구)", outer: "#EBECFB", inset: [80, 40, 56], paper: "#F5F5FD", border: "2.6px solid #2B2D4A", radius: 15,
    shadow: [15, 15, "#B9BEEE"], band: [62, "#DCDDF8", "#2B2D4A"], bandKeep: true, dyn: true,
    win: { file: "excerpt_214.txt", line: "#2B2D4A", dot: "#2B2D4A" }, progress: { line: "#2B2D4A", fill: "#4B55A8", page: "p.03" },
    topText: { y: -46, left: "C:\\NOTES\\NORTH · {Y}.{M}.{D}", color: "#6E7194" }, pad: [104, 52, 104],
    colors: { text: "#2B2D4A", nameColor: "#2B2D4A", dialogue: "#4B55A8", italic: "#6E7194" } },
  { id: "br-index", name: "색인 카드", outer: "#DCE5DA", inset: [40, 36, 56], paper: "#FFFFFF", shadowCss: "0 2px 10px rgba(60,70,60,.12)",
    hrules: [[117, 2.6, "#D2574F"]], rule: ["lines", "#BFD6E6"], topText: { y: 70, right: "No. 214", color: "#D2574F" },
    foot: { left: "NORTH OBSERVATORY", right: "{Y}.{M}.{D}", color: "#7E8680", y: 26 }, pad: [150, 52, 96], dyn: true,
    colors: { text: "#2A2E2B", nameColor: "#2A2E2B", dialogue: "#2F6E8F", italic: "#7E8680" } },
  { id: "br-receipt", name: "영수증", outer: "#E4E4E1", inset: [56, 64, 56], paper: "#FFFFFF", shadowCss: "0 2px 10px rgba(0,0,0,.10)", zigzag: [18, 9],
    topText: { y: 42, mid: "NORTH OBSERVATORY", color: "#262626" }, cls: "tpl-receipt", dyn: true,
    hrules: [[96, 2.6, "#9A9A9A", "dash"], [-300, 2.6, "#9A9A9A", "dash"]],
    rows: [{ y: 112, left: "DATE", right: "{Y}.{M}.{D}" }, { y: 140, left: "RECEIPT", right: "#000214" }, { y: -284, left: "ITEMS", right: "1" }, { y: -256, left: "TOTAL", right: "1 SCENE" }],
    barcode: { text: "THANK YOU · COME AGAIN" }, pad: [188, 52, 320],
    colors: { text: "#262626", nameColor: "#262626", dialogue: "#262626", italic: "#8A8A8A" } },
  { id: "br-spring", name: "스프링 노트 (모눈)", outer: "#E9EBF2", inset: [56, 30, 30], paper: "#FFFFFF", border: "1.6px solid #D8DBE6", radius: 7,
    rings: "#E9EBF2", rule: ["grid", "#EEF0F6"], pad: [96, 40, 72], padNT: 60, titleBox: [24, 40, "#3D4A8A", "#2F3870"], dyn: true,
    foot: { left: "{Y}.{M}.{D}", right: "p. 03", color: "#7C8096", y: 22 },
    colors: { text: "#2A2F45", nameColor: "#2A2F45", dialogue: "#3D4A8A", italic: "#7C8096" } },
);

// 0.12.0 고른 메시지에서 읽는 것: 마지막 §RP 날짜 · 날씨 · 이름(받는 사람 = 내 이름 · 보내는 사람 = 캐릭터)
const WEEK = ["M", "T", "W", "T", "F", "S", "S"];
/** 날씨 말 → 해 · 구름 · 비 · 눈 (여러 말이면 앞에서 처음 맞는 말 · 없으면 "") */
function weatherKind(text) {
  const t = String(text || "").toLowerCase();
  const table = [["sun", ["맑음", "맑", "화창", "쾌청", "clear", "sunny"]], ["cloud", ["흐림", "흐리", "구름", "cloudy", "overcast"]], ["rain", ["비", "소나기", "장마", "rain", "shower"]], ["snow", ["눈", "진눈깨비", "snow", "sleet"]]];
  let best = null;
  for (const [kind, words] of table) for (const w of words) {
    const i = t.indexOf(w);
    if (i >= 0 && (!best || i < best.i || (i === best.i && w.length > best.len))) best = { i, kind, len: w.length };
  }
  return best ? best.kind : "";
}
/** 글에서 마지막 §RP 태그 → { y, m, d, wd(0=월), weather } · 날짜가 이상하면 null */
function rpTagOf(text) {
  const all = [...String(text || "").matchAll(/§\s*RP\s*[|｜]([^§\n]*)§/gi)];
  if (!all.length) return null;
  const parts = all[all.length - 1][1].split(/[|｜]/).map((x) => x.trim());
  const dm = /^(\d{4}|\d{2})\s*(?:년|[.\-/])?\s*(\d{1,2})\s*(?:월|[.\-/])?\s*(\d{1,2})/.exec(parts[0] || "");
  let date = null;
  if (dm) {
    const y = dm[1].length === 2 ? 2000 + Number(dm[1]) : Number(dm[1]);
    const dt = new Date(y, Number(dm[2]) - 1, Number(dm[3]));
    if (dt.getMonth() === Number(dm[2]) - 1) date = dt;
  }
  return { date, weather: parts.length >= 4 ? parts[parts.length - 1] : "" };
}
function tplCtx(card) {
  const live = UI && card === UI.card;
  const tag = live ? rpTagOf(UI.doc?.textContent || "") : null;
  const d = tag?.date || new Date();
  const two = (n) => String(n).padStart(2, "0");
  const secs = live ? [...UI.doc.querySelectorAll("section.mxs")] : [];
  const nm = (s) => (s?.querySelector(".mxh .mxn")?.textContent || "").trim();
  const me = nm(secs.find((s) => s.dataset.role === "user"));
  const them = nm(secs.find((s) => s.dataset.role !== "user"));
  return { Y: String(d.getFullYear()), M: two(d.getMonth() + 1), D: two(d.getDate()), MON: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][d.getMonth()], wd: (d.getDay() + 6) % 7,
    weather: live && S.style.tplWeather !== false ? weatherKind(tag?.weather || "") : "", me: live ? me : "나", them: live ? them : "캐릭터",
    ill: live ? ([...UI.doc.querySelectorAll('figure.mxfig[data-kind="ill"]')].find((x) => !x.hidden)?.querySelector(".mxfig-img")?.getAttribute("src") || "") : "" };
}
const fillCtx = (s, c) => String(s || "").replace(/\{(Y|M|D|MON)\}/g, (_, k) => c[k] ?? "");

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
// plus: 숨긴 시공간 태그 줄(p.mxrp) · 그림 칸(figure.mxfig) 안 글 · 빈 문단은 건너뛰고 첫 글 문단에 넣음
function addDropcap(page) {
  const p = [...page.querySelectorAll(".mx-doc section.mxs p:not(.mxrp)")].find((x) => !x.hidden && !x.closest("figure") && x.textContent.trim());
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
  ["줄노트 · 편지지", ["plain-cream", "cream-ruled", "berry", "pink-label", "sky-label", "pink-grid", "rose-double", "gingham-lilac", "tape-grid", "spring-torn", "spring-grid", "spring-title"]],
  ["여백선 노트", ["margin-note", "yellow-margin", "legal-pad"]],
  ["떡메모지", ["bu-memo", "bu-tofrom", "bu-cloud", "bu-today", "bu-photo", "bu-tear", "bu-night"]],
  ["문구", ["br-magazine", "br-window", "br-index", "br-receipt", "br-spring"]],
  ["소설 · 책", ["editorial", "novel-cream", "novel-dark", "novel-blue", "novel-rose", "book-page", "mono-band"]],
  ["인용 프레임", ["q-octa", "q-lines", "q-blue", "q-label", "g-bold", "g-side", "g-corner", "g-brace", "g-dotband", "g-orn", "g-dotbox", "g-bracket"]],
  ["카드 · 슬라이드", ["s-gradient", "s-panel", "c-band", "c-ring", "c-dark", "c-mustard", "c-fabric"]],
  ["도형 장식", ["heart-note", "mint-ornament", "sparkle-frame", "retro-window", "retro-dot", "folder-memo", "berry-field", "cherry-memo", "cherry-frame"]],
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
  const tctx = tpl?.dyn ? tplCtx(card) : null; // 0.12.0
  const memo = tpl ? JSON.stringify([tctx, tpl.id, st.tplTheme, st.width, st.fontSize, st.lineHeight, hasTitle, !!st.hideTplDecos,
    (st.tplPick || {})[tpl.id], st.tplPickSide, st.tplPickCorners]) : "none";
  if (card._tplMemo === memo) return;
  card._tplMemo = memo;
  // 장식(그림·틀)은 글자 크기와 무관 → 장식 조건이 같으면 그대로 두고 줄·여백만 다시 계산
  const decoKey = tpl ? JSON.stringify([tctx, tpl.id, st.tplTheme, st.width, hasTitle, !!st.hideTplDecos, (st.tplPick || {})[tpl.id], st.tplPickSide, st.tplPickCorners]) : "none";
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
  card.classList.toggle("lined", tpl.rule?.[0] === "lines" || tpl.rule?.[0] === "dots");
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
  let photo = null;
  if (UI && card === UI.card) {
    UI.doc?.querySelectorAll("figure.mxfig[data-phototop]").forEach((f) => f.removeAttribute("data-phototop"));
    if (tpl.photoTop && tctx?.ill) {
      const f = [...UI.doc.querySelectorAll('figure.mxfig[data-kind="ill"]')].find((x) => !x.hidden);
      if (f) { f.dataset.phototop = "1"; photo = { src: tctx.ill, h: 300 }; pad[0] = Math.max(pad[0], 44 + 14 + 300 + 10 + 34 + 10 + 40); }
    }
  } else if (tpl.photoTop && !card.closest?.(".mxc-host, .mxc-pagelist")) photo = { src: "", h: 300 };
  if (photo && !photo.src) photo = null;
  card.classList.toggle("phototop", !!photo);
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
  if (tpl.rule?.[0] === "dots") {
    // 0.12.0 점선 줄(점 1.2 · 틈 3.4 @393): 줄마다 아래쪽에 동그란 점
    const c = tpl.rule[1];
    const shift = Math.max(0, Math.round((L - st.fontSize) / 2) - 3);
    card.style.setProperty("--mx-rs", shift + "px");
    const r = Math.max(0.8, 1.1 * k * 1.83 / 2);
    layers.push({ img: `radial-gradient(circle at 50% ${(L - r - 0.5).toFixed(1)}px, ${c} ${r.toFixed(2)}px, transparent ${(r + 0.6).toFixed(2)}px)`, size: `${P(8.4)} ${L}px`, pos: `0 ${-shift}px`, rep: "repeat", org: "content-box", clip: "content-box" });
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
    `border-radius:${tpl.radiusCss ? tpl.radiusCss.map(P).join(" ") : tpl.radius ? P(tpl.radius) : "0"}`,
    tpl.plate ? "isolation:isolate" : "",
    tpl.border ? `border:${tpl.border}` : "border:0",
    (() => { const sh = []; if (tpl.shadow) sh.push(`${P(tpl.shadow[0])} ${P(tpl.shadow[1])} 0 ${tpl.shadow[2]}`); else if (tpl.shadowCss) sh.push(tpl.shadowCss);
      // 0.12.0 떡 옆면: 종이 아래로 3겹(3px씩 @393)
      if (tpl.stack) sh.push(`0 ${P(5.5)} 0 -${P(1)} ${tpl.stack}`, `0 ${P(6.5)} 0 -${P(1.6)} color-mix(in srgb, ${tpl.stack} 88%, #000)`, `0 ${P(11)} 0 -${P(2.4)} ${tpl.stack}`, `0 ${P(12)} 0 -${P(3)} color-mix(in srgb, ${tpl.stack} 88%, #000)`, `0 ${P(16.5)} 0 -${P(3.8)} ${tpl.stack}`);
      return sh.length ? `box-shadow:${sh.join(",")}` : "box-shadow:none"; })(),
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
  // ── 0.12.0 떡메모지 · 문구 새 칸 ──
  const mono = `"Courier Prime", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  if (tpl.bandText && showBand) {
    const bt = tpl.bandText;
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};top:0;height:${P(tpl.band[0])};display:flex;align-items:center;justify-content:space-between;color:${bt.color};font-family:${mono};pointer-events:none`,
      `<b style="font-size:${P(30)};letter-spacing:.18em">${esc(bt.left)}</b><span style="font-size:${P(22)};letter-spacing:.08em">${esc(fillCtx(bt.right, tctx || {}))}</span>`);
  }
  if (tpl.plate) {
    const pl = tpl.plate, [dw, dc] = pl.dash;
    add(`position:absolute;inset:${P(pl.inset)};background:${pl.color};border:${dw}px dashed ${dc};border-radius:${P(pl.radius)};z-index:-1`);
  }
  if (tpl.toFrom) {
    const tf = tpl.toFrom;
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};top:${P(Math.max(40, pad[0] - 92))};min-width:45%;padding-bottom:${P(8)};border-bottom:1.6px solid ${tf.line};color:${tf.color};font-family:var(--mx-nfont);font-size:${P(30)};font-weight:700;pointer-events:none`,
      `To. ${esc(tctx?.me || "")}`);
    add(`position:absolute;right:${P(pad[1])};bottom:${P(48)};color:${tf.color};font-family:var(--mx-nfont);font-size:${P(30)};font-weight:700;pointer-events:none`,
      `From. ${esc(tctx?.them || "")}`);
  }
  if (tpl.cloudTop) {
    const ct = tpl.cloudTop, H = 74, bumps = [[0, 132, 46], [132, 162, 66], [294, 126, 40], [420, 168, 70], [588, 132, 50]];
    const arcs = bumps.map(([x, w, hh]) => `A ${w / 2} ${hh} 0 0 1 ${x + w} ${H}`).join(" ");
    const fill = `<path d="M0 ${H} ${arcs} Z" fill="${ct.fill}"/>`;
    const line = `<path d="M0 ${H} ${arcs}" fill="none" stroke="${ct.stroke}" stroke-width="${(2.2 / k).toFixed(2)}" stroke-linejoin="round"/>`;
    add(`position:absolute;left:-2.2px;right:-2.2px;top:calc(-${P(H)} + 1px);line-height:0;pointer-events:none`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${H}" preserveAspectRatio="none" style="display:block;overflow:visible;width:100%;height:${(H * k).toFixed(1)}px">${fill}${line}</svg>`);
  }
  if (tpl.today) {
    const td = tpl.today, c = tctx || { M: "--", D: "--", wd: -1, weather: "" };
    const days = WEEK.map((w, i) => `<span style="display:inline-grid;place-items:center;width:${P(38)};height:${P(38)};border-radius:50%;box-sizing:border-box;font-size:${P(18)};font-weight:700;${i === c.wd ? `background:${td.fill};color:#fff;border:1.5px solid ${td.fill}` : `border:1.5px solid ${td.ring};color:${td.color}`}">${w}</span>`).join("");
    const ic = {
      sun: `<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>`,
      cloud: `<path d="M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.6A3.3 3.3 0 0 0 7 18Z"/>`,
      rain: `<path d="M7 14h10a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4A3 3 0 0 0 7 14Z"/><path d="M8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3"/>`,
      snow: `<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.8 4.6L12 6.4l2.2-1.8M9.8 19.4L12 17.6l2.2 1.8"/>`,
    };
    const wx = ["sun", "cloud", "rain", "snow"].map((kd) => `<span style="display:inline-grid;place-items:center;width:${P(44)};height:${P(44)};border-radius:50%;box-sizing:border-box;${kd === c.weather ? `border:1.6px solid ${td.fill}` : "border:1.6px solid transparent"}"><svg viewBox="0 0 24 24" style="display:block;width:${P(28)};height:${P(28)}" fill="none" stroke="${td.icon}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ic[kd]}</svg></span>`).join("");
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};top:${P(40)};color:${td.color};font-family:${mono};pointer-events:none`,
      `<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:${P(46)};letter-spacing:.12em">TODAY</b><span style="font-size:${P(32)};letter-spacing:.06em">${esc(c.M)} / ${esc(c.D)}</span></div>` +
      `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:${P(20)};gap:${P(10)}"><span style="display:flex;gap:${P(6)}">${days}</span><span style="display:flex;gap:${P(4)}">${wx}</span></div>` +
      `<div style="margin-top:${P(18)};border-top:1.6px solid ${td.icon}"></div>`);
  }
  if (tpl.photoTop && photo) {
    const pt = tpl.photoTop;
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};top:${P(44)};padding:${P(14)} ${P(14)} ${P(10)};background:${pt.frame};border:1.5px solid ${pt.border};border-radius:${P(pt.radius)};box-sizing:border-box;pointer-events:none`,
      `<div style="height:${P(photo.h)};border-radius:${P(4)};background:url(&quot;${esc(photo.src)}&quot;) center / cover no-repeat"></div>` +
      `<div style="display:flex;justify-content:space-between;margin-top:${P(10)};color:${pt.color};font-family:${mono};font-size:${P(20)}"><span>${esc(tctx?.them || "")}</span><span>${esc(tctx ? `${tctx.Y}.${tctx.M}.${tctx.D}` : "")}</span></div>`);
  }
  if (tpl.glue) {
    const g = tpl.glue;
    add(`position:absolute;left:0;right:0;top:0;height:${P(g.h)};background:linear-gradient(${g.top}, ${g.bottom});display:flex;align-items:center;justify-content:space-between;padding:0 ${P(pad[1])};box-sizing:border-box;color:${g.color};font-family:${mono};font-size:${P(22)};letter-spacing:.14em;pointer-events:none`,
      `<b>${esc(g.left)}</b><span>${esc(g.right)}</span>`);
    if (tpl.tornTop) add(`position:absolute;left:0;right:0;top:${P(g.h)};height:${P(12)};background:${pat(96, 12, `<path d="M0 0H96V3L90 8L84 2L77 10L71 4L64 9L57 2L50 8L42 3L35 10L28 4L21 9L13 2L6 8L0 3Z" fill="${tpl.outer}"/>`)};background-size:${P(96)} ${P(12)};background-repeat:repeat-x;pointer-events:none`);
  }
  if (tpl.headText) add(`position:absolute;left:${P(pad[3] ?? pad[1])};top:${P(48)};color:${tpl.headText.color};font-family:${mono};font-size:${P(30)};font-weight:700;letter-spacing:.2em;pointer-events:none`, esc(tpl.headText.text));
  // ── 0.12.0 문구 · 떡메 공통 새 칸 ──
  const ctxT = (s) => fillCtx(s, tctx || { Y: "", M: "", D: "", MON: "" });
  const yAt = (y) => (y < 0 ? `bottom:${P(-y)}` : `top:${P(y)}`);
  for (const [y, hh, c, dash] of tpl.hrules || [])
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};${yAt(y)};height:0;border-top:${(hh * k).toFixed(2)}px ${dash ? "dashed" : "solid"} ${c};pointer-events:none`);
  if (tpl.topText) {
    const tt = tpl.topText;
    add(`position:absolute;left:${tt.y < 0 ? "0" : P(pad[3] ?? pad[1])};right:${tt.y < 0 ? "0" : P(pad[1])};top:${P(tt.y)};display:flex;justify-content:${tt.mid && !tt.left && !tt.right ? "center" : tt.right && !tt.left && !tt.mid ? "flex-end" : "space-between"};color:${tt.color};font-family:${mono};font-size:${P(19)};letter-spacing:.16em;white-space:nowrap;pointer-events:none`,
      [tt.left, tt.mid, tt.right].filter((x) => x != null).map((x) => `<span>${esc(ctxT(x))}</span>`).join(""));
  }
  for (const r of tpl.rows || [])
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};${yAt(r.y)};display:flex;justify-content:space-between;color:${tpl.colors?.text || "#222"};font-family:${mono};font-size:${P(20)};letter-spacing:.1em;pointer-events:none`,
      `<span>${esc(ctxT(r.left))}</span><span>${esc(ctxT(r.right))}</span>`);
  if (tpl.foot) {
    const ft = tpl.foot;
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};bottom:${P(ft.y ?? 26)};display:flex;justify-content:space-between;color:${ft.color};font-family:${mono};font-size:${P(17)};letter-spacing:.16em;pointer-events:none`,
      `<span>${esc(ctxT(ft.left))}</span><span>${esc(ctxT(ft.right))}</span>`);
  }
  if (tpl.zigzag) {
    const [zw, zd] = tpl.zigzag;
    const tooth = (down) => pat(zw, zd, `<path d="${down ? `M0 0L${zw / 2} ${zd}L${zw} 0Z` : `M0 ${zd}L${zw / 2} 0L${zw} ${zd}Z`}" fill="${tpl.outer}"/>`);
    add(`position:absolute;left:0;right:0;top:0;height:${P(zd)};background:${tooth(true)};background-size:${P(zw)} ${P(zd)};background-repeat:repeat-x;pointer-events:none`);
    add(`position:absolute;left:0;right:0;bottom:0;height:${P(zd)};background:${tooth(false)};background-size:${P(zw)} ${P(zd)};background-repeat:repeat-x;pointer-events:none`);
  }
  if (tpl.barcode) {
    const bars = Array.from({ length: 46 }, (_, i) => { const w = [1, 2, 1, 3, 1, 1, 2][(i * 7 + 3) % 7]; return `<rect x="${i * 4}" y="0" width="${w}" height="40" fill="#262626"/>`; }).join("");
    add(`position:absolute;left:0;right:0;bottom:${P(56)};display:grid;justify-items:center;gap:${P(10)};pointer-events:none`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 40" preserveAspectRatio="none" style="display:block;width:${P(220)};height:${P(50)}">${bars}</svg><span style="font-family:${mono};font-size:${P(17)};letter-spacing:.24em;color:#8A8A8A">${esc(tpl.barcode.text)}</span>`);
  }
  if (tpl.win && showBand) {
    const w = tpl.win, d = P(18);
    const dot = (fill) => `<span style="display:inline-block;width:${d};height:${d};border-radius:50%;border:2px solid ${w.dot};box-sizing:border-box;background:${fill}"></span>`;
    add(`position:absolute;left:${P(18)};right:${P(18)};top:0;height:${P(tpl.band[0])};display:flex;align-items:center;gap:${P(8)};color:${w.line};font-family:${mono};font-size:${P(20)};pointer-events:none`,
      `${dot("#fff")}${dot("#fff")}${dot(w.dot)}<span style="flex:1;text-align:center;letter-spacing:.08em">${esc(w.file)}</span><span style="font-size:${P(26)}">×</span>`);
  }
  if (tpl.progress) {
    const pg = tpl.progress, cells = Array.from({ length: 14 }, () => `<span style="flex:none;width:${P(16)};height:100%;background:${pg.fill}"></span>`).join("");
    add(`position:absolute;left:${P(pad[3] ?? pad[1])};right:${P(pad[1])};bottom:${P(34)};height:${P(30)};border:1.8px solid ${pg.line};border-radius:${P(4)};box-sizing:border-box;padding:${P(4)};display:flex;gap:${P(3)};align-items:stretch;pointer-events:none`,
      `${cells}<span style="margin-left:auto;align-self:center;font-family:${mono};font-size:${P(17)};color:${pg.line}">${esc(pg.page)}</span>`);
  }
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
// 0.11.0 빠진 배경을 고른 채였으면 비슷한 배경으로 바꾸고, 발췌 창을 처음 열 때 한 번 알림
if (S.style.bgMode === "tpl" && TPL_GONE[S.style.tpl]) { S.retiredTpl = TPL_GONE[S.style.tpl][1]; S.style.tpl = TPL_GONE[S.style.tpl][0]; }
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
// <speaker="이름">…</speaker> 태그 글자 (그룹 대화에서 마리나라가 붙이는 표시). 태그 사이를 나누는 데 쓴다.
const SPEAKER_TAG_TEXT_RE = /(<\/?speaker\b[^<>]*>)/i;
// 0.12.1 시공간 태그 줄 한 줄 통째(§ … §) · 그 바로 아래 인물 줄(이름: … | …)
const RP_LINE_RE = /^\s*§[^§\n]+§\s*$/;
const RP_CAST_RE = /^\s*[^\s:：|｜][^:：|｜\n]{0,40}[:：][^\n]*[|｜]/;

function toParas(root) {
  const out = [];
  out.props = []; // 0.13.0 소품 자리 { at: 앞 문단 수, html }
  let cur = null;
  // <speaker> 태그 안이면 따옴표가 없어도 대사다. 태그를 만날 때마다 켜고 끈다(문단을 넘어서도 이어짐).
  let inSpeaker = false;
  const flush = () => { if (cur && cur.textContent.trim()) out.push(cur); cur = null; };
  const ensure = () => (cur ||= document.createElement("p"));
  // 0.12.1 시공간 태그 줄(§ … §)과 바로 아래 인물 줄(이름: 의상 | 자세 | 심리)은 숨긴 문단(p.mxrp)에 모음 · 글은 남아서 TODAY가 날짜 · 날씨를 읽음
  let rp = null, rpLine = false;
  const rpStart = (part) => {
    if (RP_LINE_RE.test(part) && (!cur || cur.lastChild?.nodeName === "BR" || !cur.textContent.trim())) {
      if (cur) while (cur.lastChild?.nodeName === "BR") cur.lastChild.remove();
      flush();
      rp = document.createElement("p"); rp.className = "mxrp"; rp.hidden = !S.style?.showRpTag; out.push(rp);
      rpLine = true; rp.append(part.trim());
      return true;
    }
    if (rp && !cur && RP_CAST_RE.test(part)) { rp.append(document.createElement("br"), part.trim()); rpLine = true; return true; }
    rp = null;
    return false;
  };
  const addText = (txt, m) => {
    if (!txt) return;
    let node = document.createTextNode(txt);
    if (m.i) { const e = document.createElement("em"); e.append(node); node = e; }
    if (m.b) { const s = document.createElement("strong"); s.append(node); node = s; }
    if (m.s) { const q = document.createElement("span"); q.className = "mxq"; q.append(node); node = q; }
    (rpLine && rp ? rp : ensure()).append(node);
  };
  const walk = (node, m) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) {
        // 글자 안의 <speaker> 태그를 만나면 대사 구간을 여닫고, 태그 글자는 발췌에 넣지 않는다
        n.nodeValue.split(SPEAKER_TAG_TEXT_RE).forEach((piece, idx) => {
          if (idx % 2 === 1) { inSpeaker = !piece.startsWith("</"); return; }
          for (const part of piece.split(/(\n+)/)) {
            if (!part) continue;
            if (part[0] === "\n") {
              if (rpLine || (rp && !cur)) { rpLine = false; if (part.length >= 2) rp = null; continue; }
              if (part.length >= 2) flush();
              else if (cur) cur.append(document.createElement("br"));
            } else if (!rpLine && rpStart(part)) continue;
            else addText(part, { ...m, s: m.s || inSpeaker });
          }
        });
        continue;
      }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName.toUpperCase();
      // 0.13.0 소품 코드 덩어리(```html · ```go)는 글에 넣지 않고 자리만(out.props) · 미리보기 확장이 숨긴 원본(pre.mhlp-source)도 · 그린 칸(.mhlp-preview)은 건너뜀
      if (tag === "PRE") {
        const html = propOfCode(n);
        if (html != null) { flush(); rp = null; rpLine = false; out.props.push({ at: out.length, html }); continue; }
      }
      if (n.classList?.contains("mhlp-preview")) continue;
      if (SKIP.has(tag) || n.hidden || n.getAttribute("aria-hidden") === "true") continue;
      if (tag === "BR") { if (rpLine || (rp && !cur)) { rpLine = false; continue; } if (cur) cur.append(document.createElement("br")); continue; }
      if (tag === "HR") { flush(); out.push(document.createElement("hr")); continue; }
      // 대사 색을 입힌 칸(data-spk)이나 <speaker> 요소 안도 대사로 본다
      const next = {
        i: m.i || tag === "EM" || tag === "I",
        b: m.b || tag === "STRONG" || tag === "B",
        s: m.s || tag === "SPEAKER" || n.hasAttribute("data-spk"),
      };
      if (BLOCK.test(tag)) { flush(); rp = null; rpLine = false; walk(n, next); flush(); rp = null; rpLine = false; } else walk(n, next);
    }
  };
  walk(root, { i: false, b: false, s: false });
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
  // 문단 번역 확장(ptx): 원래 본문은 숨기고 바로 뒤에 번역된 사본(.ptx-view)을 그린다.
  // 사본에서 원문 칸(.ptx-o)과 버튼 줄을 빼고 번역문(.ptx-t)만 읽는다.
  const ptx = tr ? [] : [...msgEl.querySelectorAll(".ptx-view:not(.ptx-pill-only)")]
    .filter((v) => v.closest("[data-message-id]") === msgEl && v.querySelector(".ptx-t"))
    .map((v) => { const c = v.cloneNode(true); c.querySelectorAll(".ptx-o, .ptx-bar, .ptx-pill").forEach((x) => x.remove()); return c; });
  // 단체 대화방은 본문 칸 이름이 달라서 말풍선·글 칸을 대신 읽는다
  const blocks = [...msgEl.querySelectorAll(".mari-message-bubble, .mari-chat-style-text")].filter((e) => !e.parentElement.closest(".mari-message-bubble, .mari-chat-style-text"));
  const content = tr || [...msgEl.querySelectorAll(".mari-message-content")].find((e) => !e.hasAttribute("data-ptx-hidden") && !e.closest(".ptx-view"))
    || msgEl.querySelector(".mari-message-content");
  // 0.13.0 소품 자리(paras.props)에 소품 그림 칸 · 여러 칸(문단 번역 사본 · 단체 대화 칸)을 이을 때도 자리를 잃지 않게(joinParas)
  const paras = placeProps(ptx.length ? joinParas(ptx.map((v) => toParas(v))) : content ? toParas(content) : joinParas(blocks.map((b) => toParas(b))));
  if (!paras.length) paras.push(h("p", null, ""));
  // 0.11.0 삽화: 메시지 안 갤러리 그림 → 메시지 끝 그림 칸(글 칸은 비움)
  const seen = new Set();
  const figs = [...msgEl.querySelectorAll('img[src*="/api/gallery/file/"]')].filter((im) => !im.closest(".mari-message-avatar") && !seen.has(im.src) && seen.add(im.src))
    .map((im, i) => makeFig({ kind: "ill", src: im.src, key: "ill:" + i }));
  sec.append(h("div", { class: "mx-body", contenteditable: "true", spellcheck: "false", "aria-label": "발췌 본문" }, ...paras, ...figs));
  if (tr || ptx.length) sec.dataset.tr = "dom";
  markDialogue(sec);
  return sec;
}

// ───────────────────────── 그림 칸 (0.11.0) ─────────────────────────
// 소품 · 삽화를 발췌 카드에 넣는 칸. 위에 이름 칸과 같은 모양의 글 칸(비우면 안 보임) · 그 아래 그림.
// 본문 글 칸이 아니라서 글자 편집은 안 됨 · 길게 누르면 위로 · 아래로 · 빼기 · 「메시지」 탭 「그림 넣기」에서 켜고 끄기 · 글 고치기
function makeFig({ kind = "ill", src = "", caption = "", key = "", suggest = "" } = {}) {
  const cap = h("div", { class: "mxh mxfig-cap", contenteditable: "false", hidden: !String(caption).trim() }, h("span", { class: "mxn" }, String(caption)));
  const img = h("img", { class: "mxfig-img", src, alt: "", draggable: "false" });
  const fig = h("figure", { class: "mxfig", contenteditable: "false", "data-kind": kind === "prop" ? "prop" : "ill", "data-key": key || kind, "data-suggest": String(suggest || "").slice(0, 60) || null }, cap, img);
  // 그림이 다 오면(소품은 뜬 뒤에 들어옴) 높이를 맞추고, 보이는 쪽 사본을 다시 그림
  img.addEventListener("load", () => figLoaded(fig));
  figHoldOnce();
  return fig;
}
function figLoaded(fig) {
  fitFig(fig);
  if (UI?.doc?.contains(fig)) { UI.pagesDirty = true; schedulePages(); }
}
// 길게 누르기: 보이는 카드는 쪽 사본(복제)이라 그림 칸마다 걸지 않고 문서에서 한 번 받음
let figHoldReady = false;
function figHoldOnce() {
  if (figHoldReady) return;
  figHoldReady = true;
  let hold = 0, at = null;
  const stop = () => { marinara.clearTimeout(hold); hold = 0; at = null; };
  document.addEventListener("pointerdown", (e) => {
    const fig = e.target?.closest?.("figure.mxfig");
    if (!fig || !UI || e.target.closest(".mxfig-tools")) return;
    stop();
    at = [e.clientX, e.clientY];
    hold = marinara.setTimeout(() => { at = null; figTools(fig); }, 450);
  }, true);
  document.addEventListener("pointermove", (e) => { if (at && Math.hypot(e.clientX - at[0], e.clientY - at[1]) > 8) stop(); }, true);
  for (const ev of ["pointerup", "pointercancel"]) document.addEventListener(ev, stop, true);
  document.addEventListener("contextmenu", (e) => { if (e.target?.closest?.("figure.mxfig") && UI) e.preventDefault(); }, true);
}
/** 그림 칸 높이를 줄 높이의 배수로(줄 노트 배경에서 다음 글이 줄에 맞게) */
function fitFig(fig) {
  if (!fig?.isConnected) return;
  fig.style.minHeight = "";
  const L = lineBoxPx(S.style);
  const hgt = fig.offsetHeight;
  if (L > 0 && hgt > 0) fig.style.minHeight = Math.ceil(hgt / L) * L + "px";
}
function figCaption(fig, text) {
  const cap = fig.querySelector(".mxfig-cap");
  if (!cap) return;
  cap.querySelector(".mxn").textContent = text;
  cap.hidden = !String(text).trim();
  fitFig(fig);
}
function figTools(fig) {
  document.querySelectorAll(".mxfig-tools").forEach((x) => x.remove());
  const go = (fn) => (e) => { e.preventDefault(); e.stopPropagation(); if (UI) snap(); fn(); bar.remove(); if (UI) { if (!UI.doc?.contains(fig)) UI.pageEdits = true; UI.dirty = true; UI.pagesDirty = true; schedulePages(); if (UI.tab === "msgs") renderTab(); } };
  const bar = h("div", { class: "mxfig-tools", contenteditable: "false" },
    h("button", { type: "button", onclick: go(() => { const p = fig.previousElementSibling; if (p) p.before(fig); }) }, "위로"),
    h("button", { type: "button", onclick: go(() => { const n = fig.nextElementSibling; if (n) n.after(fig); }) }, "아래로"),
    h("button", { type: "button", onclick: go(() => { fig.hidden = true; }) }, "빼기"),
    h("button", { type: "button", onclick: (e) => { e.preventDefault(); e.stopPropagation(); bar.remove(); } }, "닫기"));
  fig.append(bar);
}

// ───────────────────────── 저장된 번역문 ─────────────────────────
// 마리나라는 번역문을 메시지 extra.translation 에 저장해 둔다.
// '번역만 보기'처럼 화면에 번역문 칸이 따로 없을 때도 이걸 읽어 번역문으로 발췌한다.
function chatIdNow() {
  return document.querySelector("[data-chat-composer][data-chat-id]")?.getAttribute("data-chat-id")
    || document.querySelector("textarea[data-chat-id]")?.getAttribute("data-chat-id") || "";
}
function apiHeaders() {
  const headers = {};
  try { const sec = localStorage.getItem("marinara_admin_secret")?.trim(); if (sec) headers["X-Admin-Secret"] = sec; } catch {}
  return headers;
}
async function fetchMessages(ids) {
  const found = new Map();
  const chatId = chatIdNow();
  if (!chatId || !ids.length) return found;
  const headers = apiHeaders();
  const want = new Set(ids);
  let before = "";
  for (let i = 0; i < 12 && want.size; i++) {
    const url = `/api/chats/${encodeURIComponent(chatId)}/messages?limit=60` + (before ? `&before=${encodeURIComponent(before)}` : "");
    const r = await marinara.fetch(url, { headers });
    if (!r.ok) break;
    const rows = await r.json();
    if (!Array.isArray(rows) || !rows.length) break;
    for (const m of rows) if (want.delete(m.id)) found.set(m.id, m);
    if (rows.length < 60) break;
    const oldest = rows.reduce((a, b) => (String(a.createdAt) <= String(b.createdAt) ? a : b));
    before = `${oldest.createdAt}|${encodeURIComponent(oldest.id)}`;
  }
  return found;
}
function storedTranslation(row) {
  let ex = row?.extra;
  if (typeof ex === "string") { try { ex = JSON.parse(ex); } catch { ex = null; } }
  const t = typeof ex?.translation === "string" ? ex.translation.trim() : "";
  if (!t || ex.translationHidden) return "";
  // 원문을 다시 뽑았거나 고친 뒤라면 예전 번역이라 쓰지 않는다
  if (typeof ex.translationSource === "string" && ex.translationSource !== row.content) return "";
  return t;
}
// 번역문은 마크다운 글이라 **굵게**, *기울임* 만 살려서 문단으로 바꾼다
// ───────────────────────── 소품(HTML 코드 덩어리) · 0.13.0 ─────────────────────────
// 원래 화면에서 ```html · ```go(안에 ```html) 코드 덩어리가 발췌 글에 코드 글자로 찍히던 것을 막음
// (HTML 실시간 미리보기 같은 확장이 없을 때 · 저장된 번역문을 쓸 때). 글 문단에서는 빼고 자리와 HTML을 남김(paras.props)
const PROP_AT = "MXPROPAT";
const PROP_AT_RE = new RegExp(`^\\s*${PROP_AT}(\\d+)${PROP_AT}\\s*$`);
const propMark = (n) => `${PROP_AT}${n}${PROP_AT}`;
/** 저장된 글(번역문 등)에서 소품 코드 덩어리를 뽑음 → { text(그 자리는 자리표 문단), props: [html] } */
function pullPropFences(text) {
  const props = [];
  let t = String(text ?? "").replace(/```[ \t]*html[^\n]*\n([\s\S]*?)\n?[ \t]*```/gi, (_, body) => `\n\n${propMark(props.push(body.trim()) - 1)}\n\n`);
  // ```go 안에 ```html을 넣는 꼴: 안쪽을 뽑고 남은 바깥 껍데기는 지움
  t = t.replace(new RegExp("```[ \\t]*go[^\\n]*\\n\\s*((?:" + PROP_AT + "\\d+" + PROP_AT + "\\s*)+)```", "gi"), (_, marks) => `\n\n${marks.trim()}\n\n`);
  return { text: t, props };
}
/** 자리표 문단을 빼고 자리를 남김 → 새 배열(props: [{ at, html }]) · 이미 있던 자리(paras.props · 화면 코드 덩어리)도 같은 차례로 옮김 */
function takePropMarks(paras, props) {
  const out = [];
  out.props = [];
  const had = [...(paras?.props || [])].sort((a, b) => a.at - b.at);
  let k = 0;
  paras.forEach((p, i) => {
    while (k < had.length && had[k].at <= i) out.props.push({ at: out.length, html: had[k++].html });
    const m = PROP_AT_RE.exec(p?.textContent || "");
    if (m && props[Number(m[1])] != null) out.props.push({ at: out.length, html: props[Number(m[1])] });
    else out.push(p);
  });
  while (k < had.length) out.props.push({ at: out.length, html: had[k++].html });
  return out;
}
/** 여러 문단 배열을 하나로 · 소품 자리(props)도 이어 붙임 */
function joinParas(list) {
  const out = [];
  out.props = [];
  for (const ps of list) {
    for (const pr of ps.props || []) out.props.push({ at: out.length + pr.at, html: pr.html });
    out.push(...ps);
  }
  return out;
}
/** 화면의 코드 덩어리(마리나라 <pre class="mari-md-codeblock">)가 소품이면 HTML · 아니면 null */
function propOfCode(pre) {
  const code = pre.querySelector("code") || pre;
  const lang = (pre.querySelector(".mari-md-codeblock-lang")?.textContent || code.dataset?.language || pre.dataset?.language
    || (/(?:^|\s)(?:lang(?:uage)?-)(\w+)/.exec(code.className || "") || [])[1] || "").trim().toLowerCase();
  if (lang !== "html" && lang !== "go") return null;
  const c = code.cloneNode(true);
  c.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
  const text = c.textContent || "";
  if (lang === "html") return text.trim();
  const inner = /```[ \t]*html[^\n]*\n([\s\S]*?)\n?[ \t]*```/i.exec(text);
  return inner ? inner[1].trim() : null;
}
function textToParas(text) {
  // 0.13.0 소품 코드 덩어리는 글에서 빼고 자리만(paras.props)
  const pulled = pullPropFences(text);
  text = pulled.text;
  // 번역문에 <speaker> 태그가 &lt;…&gt; 로 적혀 있으면 원래 태그로 되돌린다
  const fixed = text.replace(/&lt;(\/?speaker\b.*?)&gt;/gi, (_, inner) => `<${inner.replace(/&quot;/g, '"')}>`);
  const esc = fixed.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const div = document.createElement("div");
  div.innerHTML = esc
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  return takePropMarks(toParas(div), pulled.props);
}
// ───────────────────────── 소품 그림 (0.13.0) ─────────────────────────
// 글에서 뺀 소품 코드 덩어리 자리(paras.props)에 그림 칸을 넣고, 소품 HTML을 스크립트를 끈 격리 칸에 그려 그림(PNG)으로 뜸
//  · 바깥 그림 · 배경은 막음(빈칸) · 스크립트로 채우는 소품은 처음 모양만 · 높이는 PROP_MAX_HEIGHT까지
//  · 움직이는 소품은 끝 모습으로 멈춰서 · 그림자 · 바깥 여백까지 재서 아래가 안 잘리게
//  · 소품 한글 글꼴: 구글 글꼴 중 한국어가 든 38개 · 소품에 든 한글이 있는 조각만 받아 data:로 넣음(글자 내용은 바깥에 안 보냄 · 받기 5초까지)
//  · 바깥 요청은 구글 글꼴(fonts.googleapis.com · fonts.gstatic.com)만 · 못 받으면 기본 글꼴로 그림
const PROP_W = 420; // 소품을 그리는 폭(폰 채팅 말풍선 정도) → 카드 글 폭에 맞춰 늘어남
const PROP_MAX_HEIGHT = 1200;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/** 소품 문서: 바깥 주소 · 저장소 · 폼 · 스크립트 없음 · fontCss = 소품 한글 글꼴(data: 주소 @font-face만 · font-src data:) */
function propDoc(html, fontCss = "") {
  const policy = "default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'none'; font-src data:; media-src data: blob:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
  const fonts = fontCss ? `<style>${String(fontCss).replace(/</g, "")}</style>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${policy}"><style>*,*::before,*::after{box-sizing:border-box}html,body{margin:0;padding:0;background:transparent!important;touch-action:pan-y}body{overflow-x:auto;overflow-y:hidden;color:#222;font:14px/1.45 system-ui,sans-serif}img,svg,video,canvas{max-width:100%;height:auto}pre{max-width:100%;overflow:auto}</style>${fonts}</head><body>${html}</body></html>`;
}

// 재기 · 뜨기 정리
//  ① 움직임 끝 상태: 문서의 CSS 애니메이션 · 트랜지션을 다 끝냄(무한 반복은 첫 바퀴 끝) → 「차례로 나타나는 메시지」가 다 보인 모습
//  ② 높이: 문서 맨 위(html)부터 잼 · 맨 위 요소의 바깥 여백이 body 위치로 빠져나가도(여백 겹침) 아래가 안 잘림
//         요소의 그림자 · 회전(transform) · 맨 바깥 요소의 아래 여백까지 넣음 · overflow로 잘리는 안쪽은 뺌
//  ③ 뜨기 정리(stillSvg): 그리는 도구가 복사한 animation · transition을 지움(그림 속에서 처음 프레임으로 되돌아가 빈 말풍선이 되던 것)
//         웹킷이 둥근 모서리를 「corner: … superellipse(1)」로 적어 그림에서 네모가 되던 것을 border-radius로
const { propHeight, settleAnimations, stillSvg } = (() => {
  /** 문서의 움직임을 끝 상태로 멈춤 · 멈춘 수 */
  function settleAnimations(doc) {
    let n = 0;
    let list = [];
    try { list = doc?.getAnimations?.() || []; } catch { list = []; }
    for (const a of list) {
      try {
        const t = a.effect?.getComputedTiming?.() || {};
        const lap = Number(t.duration) || 0;
        if (Number.isFinite(t.endTime) && Number.isFinite(t.activeDuration)) a.finish();
        else a.currentTime = Math.max(0, (Number(t.delay) || 0) + Math.max(0, lap - 1)); // 무한 반복: 첫 바퀴 끝
        a.pause();
        n++;
      } catch { /* 못 멈추면 그대로 */ }
    }
    return n;
  }
  const SHADOW = /(inset\s+)?(?:rgba?\([^)]*\)\s+|#[0-9a-f]+\s+|[a-z]+\s+)?(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+(-?[\d.]+)px)?(?:\s+(-?[\d.]+)px)?/gi;
  /** 그림자가 아래로 나가는 길이(px) · 안쪽 그림자는 0 */
  function shadowBelow(value) {
    const v = String(value || "");
    if (!v || v === "none") return 0;
    let most = 0;
    for (const m of v.matchAll(SHADOW)) {
      if (m[1] || /\binset\b/i.test(m[0])) continue;
      const y = Number(m[3]) || 0, blur = Math.max(0, Number(m[4]) || 0), spread = Number(m[5]) || 0;
      most = Math.max(most, y + blur + spread);
    }
    return Math.max(0, most);
  }
  const dropBelow = (filter) => {
    let most = 0;
    for (const m of String(filter || "").matchAll(/drop-shadow\(([^()]*(?:\([^()]*\)[^()]*)*)\)/gi)) most = Math.max(most, shadowBelow(m[1]));
    return most;
  };
  /** 지금 모습 그대로의 소품 높이(px · 정수) */
  function measureProp(doc) {
    const body = doc?.body;
    if (!body) return 0;
    const win = doc.defaultView || window;
    const origin = doc.documentElement.getBoundingClientRect().top;
    let bottom = 0;
    const walk = (el, clip, top) => {
      let cs;
      try { cs = win.getComputedStyle(el); } catch { return; }
      if (cs.display === "none") return;
      const r = el.getBoundingClientRect();
      if (r.width || r.height) {
        let b = r.bottom + Math.max(shadowBelow(cs.boxShadow), dropBelow(cs.filter));
        if (top) b = Math.max(b, r.bottom + Math.max(0, parseFloat(cs.marginBottom) || 0));
        bottom = Math.max(bottom, Math.min(b, clip) - origin);
      }
      const cut = /(hidden|clip|scroll|auto)/.test(cs.overflowY || cs.overflow) && el !== body ? Math.min(clip, r.bottom) : clip;
      for (const c of el.children) if (!/^(SCRIPT|STYLE|LINK|META|TITLE|TEMPLATE)$/.test(c.tagName)) walk(c, cut, el === body);
    };
    walk(body, Infinity, false);
    try {
      const range = doc.createRange();
      range.selectNodeContents(body);
      bottom = Math.max(bottom, range.getBoundingClientRect().bottom - origin);
    } catch { /* 요소로 잰 높이로 */ }
    return Math.ceil(bottom);
  }
  /** 글꼴이 다 온 뒤 움직임을 끝내고 잰 높이 */
  async function propHeight(doc) {
    settleAnimations(doc);
    // 바깥 창의 rAF(웹킷은 스크립트를 끈 칸 안의 rAF를 돌리지 않음)
    await new Promise((r) => requestAnimationFrame(() => r()));
    return measureProp(doc);
  }
  /** 뜬 SVG(data: 주소) 정리: 움직임 지우기 · 웹킷 둥근 모서리 적는 법 고치기 */
  function stillSvg(url) {
    const at = String(url).indexOf(",");
    const head = String(url).slice(0, at + 1);
    const fix = (css) => css
      .replace(/(^|[;{\s])(?:-webkit-)?(?:animation|transition)(?:-[a-z-]+)?\s*:[^;}]*(;|(?=}|$))/gi, "$1")
      .replace(/(^|[;{\s])corner\s*:\s*([^;}]*?)\s*(;|(?=}|$))/gi, (all, a, v, end) => {
        if (/^normal$/i.test(v)) return `${a}border-radius: 0px${end}`;
        const radius = v.replace(/\s+(?:superellipse\(1\)|round)$/i, "");
        return /^[\d.\spx%/-]+$/i.test(radius) ? `${a}border-radius: ${radius}${end}` : all; // 둥근 모양이 아닌 모서리(superellipse(2) 등)는 그대로
      });
    // 글 안은 건드리지 않고 style 속성 · <style> 칸만
    const svg = decodeURIComponent(String(url).slice(at + 1))
      .replace(/(\sstyle=")([^"]*)"/g, (_, a, css) => `${a}${fix(css)}"`)
      .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, a, css, b) => a + fix(css) + b);
    return head + encodeURIComponent(svg);
  }
  return { propHeight, settleAnimations, stillSvg };
})();

// 소품 한글 글꼴
//  ① 모델이 고른 글꼴: 소품 font-family에 아래 38개(구글 글꼴 중 한국어가 든 것 전부) 이름이 있으면 그 글꼴
//  ② 짝 맞추기: 목록 글꼴이 없는 글꼴 목록은 종류(명조 · 고딕 · 고정폭 · 손글씨 · 굵은 제목)를 보고 짝 글꼴
//  - 한 글꼴로 통일: 정해진 한글 글꼴을 그 목록 맨 앞에 두고 영어 · 숫자 조각까지 받음 → 한 요소의 한글 · 영어 · 숫자가 같은 글꼴 · 기기 글꼴에 기대지 않음
//    예외 고정폭(목록이 monospace 종류이거나 나눔고딕코딩): 한글 조각만 · 자리 그대로(generic 바로 앞) → 영어 · 숫자는 원래 고정폭
//  - 받기: 구글 글꼴 css2를 읽고, 소품 글에 든 한글이 들어 있는 조각(unicode-range)만 받아 data:로 소품 문서에 넣음
//    소품 칸 CSP(font-src data:만)는 그대로 · 글자를 바깥에 보내지 않음(조각 파일 주소만 요청) · 목록 밖 이름으로는 바깥 요청을 만들지 않음
const { prepareProp } = (() => {
  const KO_FONTS = [
    ["Asta Sans", "sans", [300, 400, 500, 600, 700, 800]],
    ["Bagel Fat One", "display", [400]],
    ["Black And White Picture", "display", [400]],
    ["Black Han Sans", "display", [400]],
    ["Cute Font", "hand", [400]],
    ["Diphylleia", "serif", [400]],
    ["Do Hyeon", "display", [400]],
    ["Dokdo", "hand", [400]],
    ["Dongle", "sans", [300, 400, 700]],
    ["East Sea Dokdo", "hand", [400]],
    ["Gaegu", "hand", [300, 400, 700]],
    ["Gamja Flower", "hand", [400]],
    ["Gasoek One", "display", [400]],
    ["Gothic A1", "sans", [100, 200, 300, 400, 500, 600, 700, 800, 900]],
    ["Gowun Batang", "serif", [400, 700]],
    ["Gowun Dodum", "sans", [400]],
    ["Grandiflora One", "serif", [400]],
    ["Gugi", "display", [400]],
    ["Hahmlet", "serif", [100, 200, 300, 400, 500, 600, 700, 800, 900]],
    ["Hi Melody", "hand", [400]],
    ["IBM Plex Sans KR", "sans", [100, 200, 300, 400, 500, 600, 700]],
    ["Jua", "display", [400]],
    ["Kirang Haerang", "display", [400]],
    ["Moirai One", "display", [400]],
    ["Nanum Brush Script", "hand", [400]],
    ["Nanum Gothic", "sans", [400, 700, 800]],
    ["Nanum Gothic Coding", "mono", [400, 700]],
    ["Nanum Myeongjo", "serif", [400, 700, 800]],
    ["Nanum Pen Script", "hand", [400]],
    ["Noto Sans KR", "sans", [100, 200, 300, 400, 500, 600, 700, 800, 900]],
    ["Noto Serif KR", "serif", [200, 300, 400, 500, 600, 700, 800, 900]],
    ["Orbit", "sans", [400]],
    ["Poor Story", "hand", [400]],
    ["Single Day", "hand", [400]],
    ["Song Myung", "serif", [400]],
    ["Stylish", "hand", [400]],
    ["Sunflower", "sans", [300, 500, 700]],
    ["Yeon Sung", "hand", [400]],
  ];
  // 작게 생긴 글꼴 크기 맞추기 → @font-face size-adjust(%)
  //  잰 법: 100px에서 한글 18자 글자마다 잉크 높이 × 폭 평균 → Noto Sans KR 대비 √(넓이 비) · 0.9 아래인 것만 1/비율로 키움 · 150% 넘지 않음
  //  사파리 17+(iOS 17+) · 크롬 92+ 지원 · 안 되는 브라우저는 예전 크기 그대로(칸 높이는 글꼴이 다 온 뒤 잼)
  const SIZE_ADJUST = {
    "Black And White Picture": 121, "Black Han Sans": 113, "Cute Font": 150, "Do Hyeon": 118, "Dokdo": 150, "Dongle": 150,
    "East Sea Dokdo": 150, "Gaegu": 135, "Gamja Flower": 132, "Hi Melody": 138, "Kirang Haerang": 122, "Nanum Brush Script": 138,
    "Nanum Pen Script": 146, "Poor Story": 118, "Single Day": 118, "Stylish": 123,
  };
  // 짝 맞추기 기본값
  const PAIR = { serif: "Gowun Batang", sans: "Noto Sans KR", mono: "Nanum Gothic Coding", hand: "Nanum Pen Script", display: "Black Han Sans" };

  const BY_LOWER = new Map(KO_FONTS.map(([n, kind, w]) => [n.toLowerCase(), { name: n, kind, weights: w }]));
  const strip = (s) => String(s).trim().replace(/^["']|["']$/g, "").trim();
  /** 목록 이름이면 바른 이름 · 아니면 null (대소문자 · 따옴표 무시) */
  const knownFont = (name) => BY_LOWER.get(strip(name).toLowerCase())?.name || null;

  const GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|math|emoji|fangsong)$/i;
  // 이름 → 종류 (먼저 맞는 것) · 모르는 이름이면 generic 끝값 · 그것도 없으면 고딕
  const KINDS = [
    ["mono", /courier|mono|consol|menlo|typewriter|special elite|lucida console|ocr|source code|fira code|jetbrains|inconsolata|vt323|press start/i],
    ["hand", /caveat|dancing|pacifico|indie flower|homemade|shadows into|kalam|patrick hand|satisfy|great vibes|brush|script|comic|marker|bradley|snell|chalk|noteworthy|gloria|architects|reenie|handwrit|^cursive$|kristen|sacramento|amatic/i],
    ["display", /impact|bebas|oswald|anton|league gothic|alfa slab|abril|archivo black|black ops|bungee|arial black|haettenschweiler|poster|stencil|^fantasy$|rockwell extra/i],
    ["serif", /georgia|times|garamond|baskerville|playfair|merriweather|old standard|crimson|lora|pt serif|noto serif|didot|bodoni|cormorant|im fell|cheltenham|palatino|cambria|book antiqua|minion|myeongjo|batang|^serif$|ui-serif|unifraktur|old english|libre caslon|spectral/i],
    ["sans", /helvetica|arial|system-ui|apple-system|segoe ui|roboto|inter\b|sf pro|verdana|tahoma|open sans|lato|montserrat|noto sans|gothic|dotum|gulim|sans-serif|ui-sans|trebuchet|futura|avenir/i],
  ];
  const kindOf = (names) => {
    for (const n of names) for (const [k, re] of KINDS) if (re.test(n)) return k;
    return "sans";
  };

  /**
   * 글꼴 목록 하나 → { value(바꾼 목록), fonts(쓰는 목록 글꼴 이름들), whole(영어 · 숫자까지 그 글꼴로 쓰는 이름들) }
   *  고정폭이 아니면: 한글 글꼴(모델이 고른 첫 이름 · 없으면 짝)을 맨 앞에 → 글 전체가 그 글꼴
   *  고정폭이면: 모델이 고른 이름은 그대로 · 짝은 generic 바로 앞 → 한글만 그 글꼴
   */
  function pairList(value, q = "'") {
    let v = String(value), imp = "";
    const m = /\s*!important\s*$/i.exec(v);
    if (m) { imp = m[0]; v = v.slice(0, m.index); }
    const parts = v.split(",").map((s) => s.trim()).filter(Boolean);
    const known = parts.map(knownFont).filter(Boolean);
    const kind = kindOf(parts.filter((p) => !knownFont(p)).map(strip));
    if (known.length) {
      const lead = known[0];
      if (kind === "mono" || BY_LOWER.get(lead.toLowerCase()).kind === "mono") return { value, fonts: known, whole: [] };
      const at = parts.findIndex((p) => knownFont(p) === lead);
      if (at === 0) return { value, fonts: known, whole: [lead] };
      parts.unshift(...parts.splice(at, 1));
      return { value: parts.join(", ") + imp, fonts: known, whole: [lead] };
    }
    const pair = PAIR[kind];
    if (kind === "mono") {
      const at = parts.findIndex((p) => GENERIC.test(strip(p)));
      parts.splice(at < 0 ? parts.length : at, 0, `${q}${pair}${q}`);
      return { value: parts.join(", ") + imp, fonts: [pair], whole: [] };
    }
    parts.unshift(`${q}${pair}${q}`);
    return { value: parts.join(", ") + imp, fonts: [pair], whole: [pair] };
  }

  const HANGUL = /[ᄀ-ᇿ　-〿㄰-㆏ꥠ-꥿가-퟿]/;
  const BOLD = /font-weight\s*:\s*(bold|bolder|[6-9]00)|<(b|strong|h[1-6]|th)[\s>]|\bfont\s*:[^;"}]*\b(bold|[6-9]00)\b/i;
  const MAX_FAMILIES = 4;
  // 소품에 보이는 글자(태그 · <style> · <script> 빼고 · 흔한 엔티티 풂)
  const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  const entity = (all, e) => {
    if (e[0] !== "#") return ENT[e.toLowerCase()] ?? all;
    const hexy = /^#x/i.test(e);
    const n = parseInt(e.slice(hexy ? 2 : 1), hexy ? 16 : 10);
    return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all;
  };
  const textOf = (src) => src
    .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, entity);

  /**
   * 소품 HTML → { html(짝 글꼴을 끼운 것), fonts: [{ name, weights, single, latin }], chars(소품에 보이는 글자들) }
   *  latin = 그 글꼴로 영어 · 숫자까지 그림(조각을 한글 범위로 자르지 않음)
   *  <style> 안과 style="" 안의 font-family · font 줄임말만 바꿈 · 한글이 없으면 아무것도 안 함
   */
  function propFontPlan(html) {
    const src = String(html ?? "");
    if (![...src].some((c) => HANGUL.test(c))) return { html: src, fonts: [], chars: "" };
    const chars = [...new Set([...textOf(src)].filter((c) => c === " " || !/\s/.test(c)))].join("");
    const used = new Map(); // 이름 → 영어 · 숫자까지 그 글꼴로?
    const fixList = (v, q) => { const r = pairList(v, q); r.fonts.forEach((f) => used.set(f, used.get(f) || r.whole.includes(f))); return r.value; };
    // q = 끼울 이름의 따옴표(style='…' 안에서는 ")
    const fix = (css, q = "'") =>
      css
        .replace(/(font-family\s*:\s*)((?:[^;}"]|"[^"]*")+)/gi, (_, a, v) => a + fixList(v, q))
        .replace(/(\bfont\s*:\s*)([^;}]+)/gi, (all, a, v) => {
          const m = /^(.*?\d[\d.]*(?:px|em|rem|pt|%|vw|vh|ex|ch)(?:\s*\/\s*[\d.]+[a-z%]*)?\s+)(.+)$/i.exec(v.trim());
          return m ? a + m[1] + fixList(m[2], q) : all;
        });
    const out = src
      .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, a, css, c) => a + fix(css) + c)
      // style="…" 안의 &quot;(이름 따옴표)는 '로 풀어서 봄(;가 든 &quot;에서 목록이 끊기지 않게)
      .replace(/(\sstyle\s*=\s*")([^"]*)(")/gi, (_, a, css, c) => a + fix(css.replace(/&quot;/g, "'")) + c)
      .replace(/(\sstyle\s*=\s*')([^']*)(')/gi, (_, a, css, c) => a + fix(css, '"') + c);
    const bold = BOLD.test(src);
    const fonts = [...used].slice(0, MAX_FAMILIES).map(([name, latin]) => {
      const w = BY_LOWER.get(name.toLowerCase()).weights;
      const near = (t) => w.reduce((b, x) => (Math.abs(x - t) < Math.abs(b - t) ? x : b), w[0]);
      const want = new Set([near(400)]);
      if (bold && near(700) >= 600) want.add(near(700));
      return { name, weights: [...want].sort((a, b) => a - b), single: w.length === 1, latin };
    });
    return { html: out, fonts, chars };
  }

  /** 구글 css2 주소 (목록 이름만) */
  function css2Url(font) {
    const name = knownFont(font.name);
    if (!name) return null;
    return `https://fonts.googleapis.com/css2?family=${name.replace(/ /g, "+")}:wght@${font.weights.join(";")}&display=swap`;
  }

  // 한글 · 한글 문장 부호만 남김
  const KEEP = [[0x1100, 0x11ff], [0x3000, 0x303f], [0x3130, 0x318f], [0xa960, 0xa97f], [0xac00, 0xd7af], [0xd7b0, 0xd7ff]];
  const parseRange = (s) => String(s).split(",").map((x) => x.trim().replace(/^U\+/i, "")).filter(Boolean).map((x) => { const [a, b] = x.split("-").map((hx) => parseInt(hx, 16)); return [a, Number.isFinite(b) ? b : a]; }).filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
  const cutKo = (ranges) => {
    const out = [];
    for (const [a, b] of ranges) for (const [k0, k1] of KEEP) { const lo = Math.max(a, k0), hi = Math.min(b, k1); if (lo <= hi) out.push([lo, hi]); }
    return out;
  };
  const hex = (n) => n.toString(16);
  /** css2 글 → [{ weight, url, ranges(한글만), full(조각 범위 그대로) }] · 구글 파일 주소만 */
  function parseCss2(text) {
    const out = [];
    for (const block of String(text).match(/@font-face\s*{[^}]*}/g) || []) {
      const url = /src:\s*url\((["']?)(https:\/\/fonts\.gstatic\.com\/[^)"']+)\1\)/.exec(block)?.[2];
      if (!url) continue;
      const weight = Number(/font-weight:\s*(\d+)/.exec(block)?.[1] || 400);
      const ur = /unicode-range:\s*([^;}]+)/.exec(block)?.[1];
      const full = ur ? parseRange(ur) : [[0, 0x10ffff]];
      if (full.length) out.push({ weight, url, ranges: cutKo(full), full });
    }
    return out;
  }

  const b64 = (buf) => {
    const u8 = new Uint8Array(buf);
    let s = "";
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const cssMemo = new Map(); // css2 주소 → Promise<조각들>
  const fileMemo = new Map(); // 조각 주소 → Promise<data: 주소>
  const MAX_SLICES = 60;
  // 바깥 요청은 마리나라 확장 fetch로(발췌 글꼴 받기와 같은 길) · 쿠키 · 보낸 곳 주소 안 붙임
  const getUrl = (u, o) => marinara.fetch(u, o);

  /** 계획 → @font-face 글(data: 주소 · 한글 범위만, latin이면 조각 범위 그대로) · 실패한 글꼴은 빠짐(소품은 기본 글꼴) */
  async function propFontCss(plan, get = getUrl) {
    if (!plan?.fonts?.length || !plan.chars) return "";
    const cps = [...plan.chars].map((c) => c.codePointAt(0));
    const rules = [];
    await Promise.all(plan.fonts.map(async (font) => {
      const url = css2Url(font);
      if (!url) return;
      try {
        if (!cssMemo.has(url)) {
          const job = get(url, { credentials: "omit", referrerPolicy: "no-referrer" }).then((r) => { if (!r.ok) throw new Error(`css2 ${r.status}`); return r.text(); }).then(parseCss2);
          cssMemo.set(url, job);
          job.catch(() => cssMemo.delete(url));
        }
        const pick = (b) => (font.latin ? b.full : b.ranges);
        const has = (rs, cp) => rs.some(([lo, hi]) => cp >= lo && cp <= hi);
        const all = await cssMemo.get(url);
        // 한글 글자가 든 조각은 다 · 영어 · 숫자 · 부호는 남은 글자를 가장 많이 덮는 조각부터(구글 한글 조각마다 부호가 몇 개씩 흩어져 있어 다 받으면 커짐)
        const blocks = all.filter((b) => cps.some((cp) => has(b.ranges, cp)));
        // 굵기마다 따로(굵은 글의 영어는 굵은 조각에서)
        if (font.latin) for (const w of new Set(all.map((b) => b.weight))) {
          let left = cps.filter((cp) => !blocks.some((b) => b.weight === w && has(b.full, cp)));
          while (left.length && blocks.length < MAX_SLICES) {
            let best = null, n = 0;
            for (const b of all) {
              if (b.weight !== w || blocks.includes(b)) continue;
              const k = left.filter((cp) => has(b.full, cp)).length;
              if (k > n) { best = b; n = k; }
            }
            if (!best) break;
            blocks.push(best);
            left = left.filter((cp) => !has(best.full, cp));
          }
        }
        blocks.splice(MAX_SLICES);
        await Promise.all(blocks.map(async (b) => {
          if (!fileMemo.has(b.url)) {
            const job = get(b.url, { credentials: "omit", referrerPolicy: "no-referrer" }).then((r) => { if (!r.ok) throw new Error(`글꼴 ${r.status}`); return r.arrayBuffer(); }).then((buf) => `data:font/woff2;base64,${b64(buf)}`);
            fileMemo.set(b.url, job);
            job.catch(() => fileMemo.delete(b.url));
          }
          const data = await fileMemo.get(b.url);
          // 굵기가 하나뿐인 글꼴은 100~900 전부로 둠(가짜 굵게 막기)
          const weight = font.single ? "100 900" : String(b.weight);
          const range = pick(b).map(([lo, hi]) => (lo === hi ? `U+${hex(lo)}` : `U+${hex(lo)}-${hex(hi)}`)).join(",");
          const adj = SIZE_ADJUST[font.name] ? `size-adjust:${SIZE_ADJUST[font.name]}%;` : "";
          rules.push(`@font-face{font-family:"${font.name}";font-weight:${weight};font-style:normal;font-display:block;${adj}src:url(${data}) format("woff2");unicode-range:${range}}`);
        }));
      } catch (err) {
        marinara.log.warn("소품 글꼴을 못 받음", font.name, err?.message || err);
      }
    }));
    return rules.sort().join("\n");
  }

  const ready = new Map(); // 소품 HTML → Promise<{ html, css }>
  /** 소품 HTML → { html(짝 글꼴 끼움), css(넣을 @font-face) } · 같은 소품은 한 번만 · 오래 걸리면 글꼴 없이 */
  function prepareProp(html, { timeoutMs = 6000, fonts = true } = {}) {
    const key = String(html ?? "");
    // 0.13.0 「소품 한글 글꼴 받기」를 끄면 바깥 요청 없이 기기 글꼴로(소품 HTML 그대로)
    if (!fonts) return Promise.resolve({ html: key, css: "" });
    if (!ready.has(key)) {
      const plan = propFontPlan(key);
      const job = !plan.fonts.length
        ? Promise.resolve({ html: plan.html, css: "" })
        : Promise.race([
            propFontCss(plan).then((css) => ({ html: plan.html, css })),
            new Promise((res) => setTimeout(() => res({ html: plan.html, css: "", late: true }), timeoutMs)),
          ]);
      ready.set(key, job);
      job.then((r) => { if (r.late) ready.delete(key); });
      while (ready.size > 200) ready.delete(ready.keys().next().value);
    }
    return ready.get(key);
  }
  return { prepareProp };
})();

/** 소품 글 칸 기본값: 소품의 제목(<title> · 첫 제목 칸 · 굵은 글) · 없으면 비움 */
function propTitle(html) {
  try {
    const d = new DOMParser().parseFromString(String(html || ""), "text/html");
    const el = d.querySelector("title, h1, h2, h3, h4, header, strong, b");
    const t = (el?.textContent || "").replace(/\s+/g, " ").trim();
    return t.length > 30 ? t.slice(0, 29) + "…" : t;
  } catch {
    return "";
  }
}
/** 바깥 주소 그림 · 배경은 미리 뺌(빈칸) — 뜨는 도구가 바깥에 요청하지 않게 */
function propLocal(html) {
  const d = new DOMParser().parseFromString(String(html || ""), "text/html");
  const ok = (u) => /^(data|blob):/i.test(String(u || "").trim());
  d.querySelectorAll("img, source, image, video, audio, iframe, link, script").forEach((el) => {
    // 막힌 바깥 그림은 자리도 안 남김(빈 상자처럼 보여서) · src는 빈 그림(지우면 뜨는 도구가 그림 load를 끝없이 기다림)
    for (const a of ["src", "href", "xlink:href", "poster"]) if (el.hasAttribute(a) && !ok(el.getAttribute(a))) { if (a === "src" && el.tagName === "IMG") { el.setAttribute(a, BLANK); el.setAttribute("style", (el.getAttribute("style") || "") + ";display:none"); } else el.removeAttribute(a); }
    if (el.hasAttribute("srcset")) el.removeAttribute("srcset");
    if (el.tagName === "IMG" && !el.hasAttribute("src")) el.setAttribute("src", BLANK);
  });
  d.querySelectorAll("[style]").forEach((el) => el.setAttribute("style", el.getAttribute("style").replace(/url\(\s*(['"]?)(?!data:|blob:)[^)]*\1\s*\)/gi, "none")));
  d.querySelectorAll("style").forEach((el) => { el.textContent = el.textContent.replace(/url\(\s*(['"]?)(?!data:|blob:)[^)]*\1\s*\)/gi, "none").replace(/@import[^;]*;/gi, ""); });
  return d.body.innerHTML;
}
/** 소품 HTML → 그림 주소(data:image/png) · 스크립트 끈 같은 주소 격리 칸에서 그림 · 12초 넘으면 실패(글꼴 받기 5초 포함) */
function rasterProp(html, opts = {}) {
  const f = document.createElement("iframe");
  const job = prepareProp(html, { timeoutMs: 5000, fonts: S.style.propFonts !== false }).catch(() => ({ html, css: "" })).then((p) => rasterPropNow(propLocal(p.html), f, p.css, opts));
  return Promise.race([job, new Promise((_, no) => setTimeout(() => { f.remove(); no(new Error("소품 뜨기 12초 넘음")); }, 12000))]);
}
async function rasterPropNow(html, f, fontCss = "", opts = {}) {
  f.setAttribute("sandbox", "allow-same-origin");
  f.setAttribute("aria-hidden", "true");
  f.style.cssText = `position:fixed;left:-10000px;top:0;width:${PROP_W}px;height:200px;border:0;visibility:hidden`;
  f.srcdoc = propDoc(String(html || ""), fontCss);
  document.body.append(f);
  try {
    await new Promise((res) => { f.addEventListener("load", res, { once: true }); setTimeout(res, 3000); });
    const doc = f.contentDocument;
    if (!doc?.documentElement) throw new Error("소품 칸을 못 열었어요");
    await doc.fonts?.ready?.catch?.(() => {});
    // 칸 높이를 1px로 줄인 채 재야 실제 소품 높이(칸 높이만큼 빈 아래쪽이 안 생김)
    // 움직임을 끝 상태로 멈추고 · 문서 맨 위부터 · 그림자 · 바깥 여백까지
    f.style.height = "1px";
    const H = Math.min(PROP_MAX_HEIGHT, Math.max(20, await propHeight(doc)));
    f.style.height = H + "px";
    await new Promise((r) => requestAnimationFrame(() => r()));
    settleAnimations(doc); // 칸 높이를 바꾸며 새로 생긴 트랜지션까지
    // 그리는 도구의 복사본에서는 body가 맨 바깥이 아니라서 overflow:hidden이 그대로 먹어 아래(바깥 여백만큼 · 그림자)가 잘림 → 뜨기 칸에서만 풂
    doc.head.append(Object.assign(doc.createElement("style"), { textContent: "html,body{overflow:visible!important}" }));
    // 글꼴은 직접 넣음(fontEmbedCSS = 소품 한글 글꼴 data:): 그리는 도구가 스스로 찾게 하면 발췌 창 글꼴(CDN)까지 받으려다 멈춤
    // SVG로 받아 움직임을 지우고(그림 속에서 처음 프레임으로 돌아가 빈 말풍선이 되던 것) 직접 PNG로
    // 아이폰 회색 덩어리: 웹킷은 1배 SVG를 캔버스에서 늘려 그릴 때 그림자 층을 옆으로 밀어 각진 회색 네모를 남김
    //  → SVG 안에서 zoom으로 처음부터 2배로 그리고 캔버스에는 늘리지 않고 옮김
    const K = 2;
    const svg = await H2I.toSvg(doc.documentElement, { width: PROP_W * K, height: H * K, style: { zoom: String(K) }, cacheBust: false, skipFonts: true, fontEmbedCSS: String(fontCss || "") });
    if (opts.svg) return { svg: stillSvg(svg), raw: svg, H }; // 시험용
    return await svgPng(stillSvg(svg), PROP_W * K, H * K);
  } finally {
    f.remove();
  }
}
/** SVG(data:) → PNG(data:) · 배경 투명 · SVG 크기 그대로 옮김(이미 2배 · 늘리면 웹킷이 그림자를 밀어 그림) */
async function svgPng(url, w, hgt) {
  const img = new Image();
  img.src = url;
  await img.decode().catch(() => (img.complete ? null : new Promise((res, no) => { img.onload = res; img.onerror = () => no(new Error("소품 그림을 못 읽었어요")); })));
  await new Promise((r) => setTimeout(r, 30)); // 웹킷: 디코드 직후 첫 그리기가 비는 일
  const c = document.createElement("canvas");
  c.width = Math.round(w);
  c.height = Math.round(hgt);
  const x = c.getContext("2d");
  x.drawImage(img, 0, 0, w, hgt);
  return c.toDataURL("image/png");
}
/** 문단 배열의 소품 자리(paras.props)에 소품 그림 칸을 끼운 새 배열 · 빈 소품(안 닫힌 덩어리 등)은 뺌 */
function placeProps(paras) {
  const props = paras?.props || [];
  if (!props.length) return [...paras];
  const out = [];
  const figsAt = (i) => props.forEach((pr, n) => {
    if (!pr?.html || (i < 0 ? pr.at < paras.length : pr.at !== i)) return;
    // 글 칸은 비움 · 제목은 안내 글
    const fig = makeFig({ kind: "prop", src: BLANK, caption: "", suggest: propTitle(pr.html), key: "prop:" + n });
    drawProp(fig, pr.html);
    out.push(fig);
  });
  paras.forEach((p, i) => { figsAt(i); out.push(p); });
  figsAt(-1);
  return out;
}
/** 소품 그림 칸에 HTML을 뜸 · 원래 HTML은 칸에 적어 둠(이름 바꾸기 · 되돌리기용) · 늦게 끝난 지난 뜨기는 버림 */
function drawProp(fig, html) {
  const img = fig.querySelector(".mxfig-img");
  const gen = String((Number(fig.dataset.propGen) || 0) + 1);
  fig.dataset.propGen = gen;
  fig.dataset.propHtml = html;
  fig.dataset.loading = "1";
  rasterProp(html).then((url) => {
    if (fig.dataset.propGen !== gen) return;
    if (img) img.src = url;
    delete fig.dataset.loading;
  }).catch((err) => {
    if (fig.dataset.propGen !== gen) return;
    marinara.log.warn("소품 뜨기 실패", err);
    fig.dataset.loading = "fail";
    fig.hidden = true;
  });
}
/** 글을 통째로 다시 넣으면(되돌리기 · 원문으로 되돌리기 · 쪽 사본 글 옮기기) 뜨는 중이던 소품 칸은 빈 그림으로 남음 → 다시 뜸 */
function redrawProps(root) {
  for (const fig of root?.querySelectorAll?.('figure.mxfig[data-kind="prop"]') || []) {
    if (!fig.dataset.propHtml || fig.dataset.loading !== "1") continue;
    fig.querySelector(".mxfig-img")?.addEventListener("load", () => figLoaded(fig));
    drawProp(fig, fig.dataset.propHtml);
  }
}
/**
 * 이름 바꾸기 · 조사 맞춤을 소품 글에도(이름이 소품 안에만 있을 때)
 *  replaceText = 본문과 같은 글 마디 바꾸기(replaceInText) · 소품 HTML의 글 마디에만(style · script 글은 그대로)
 *  발췌 복사본의 그림 칸에만 · 채팅 원문은 그대로 · 바뀐 소품은 다시 뜸 · 제목 안내 글(data-suggest)도
 */
function renamePropHtml(html, replaceText) {
  const t = document.createElement("template");
  t.innerHTML = String(html || "");
  const code = [...t.content.querySelectorAll("style, script, textarea, title")].map((el) => [el, el.textContent]);
  for (const [el] of code) el.textContent = "";
  const count = replaceText(t.content) || 0;
  for (const [el, text] of code) el.textContent = text;
  return { count, html: count ? t.innerHTML : String(html || "") };
}
function renameFigs(root, rules, josa) {
  let total = 0;
  const figs = root?.querySelectorAll ? [...root.querySelectorAll("figure.mxfig")] : [];
  for (const fig of figs) {
    if (fig.dataset.suggest) {
      const box = document.createElement("div");
      box.textContent = fig.dataset.suggest;
      if (replaceInText(box, rules, josa)) fig.dataset.suggest = box.textContent;
    }
    if (fig.dataset.kind !== "prop" || !fig.dataset.propHtml) continue;
    const out = renamePropHtml(fig.dataset.propHtml, (node) => replaceInText(node, rules, josa));
    if (!out.count) continue;
    total += out.count;
    drawProp(fig, out.html);
  }
  return total;
}
async function useStoredTranslations(secs) {
  const owner = UI;
  const want = secs.filter((s) => s.dataset.tr !== "dom");
  if (!owner || !want.length) return;
  const before = new Map(want.map((s) => [s, s.querySelector(".mx-body")?.textContent]));
  const rows = await fetchMessages(want.map((s) => s.dataset.mid));
  if (UI !== owner) return;
  syncPageEdits();
  let changed = 0;
  for (const s of want) {
    const body = s.querySelector(".mx-body");
    // 불러오는 사이에 손댄 본문은 건드리지 않는다
    if (!s.isConnected || !body || body.textContent !== before.get(s)) continue;
    const t = storedTranslation(rows.get(s.dataset.mid));
    if (!t) continue;
    const paras = placeProps(textToParas(t)); // 0.13.0 소품 자리에 그림 칸
    if (!paras.length) continue;
    // 0.13.0 메시지 끝 삽화 칸은 남김(번역문으로 바꿀 때 같이 지워지던 것)
    body.replaceChildren(...paras, ...body.querySelectorAll(':scope > figure.mxfig[data-kind="ill"]'));
    markDialogue(body);
    s.dataset.tr = "saved";
    owner.originals.set(s.dataset.mid, s.innerHTML);
    if (S.autoRules) replaceIn(s, S.rules, S.josa);
    changed++;
  }
  if (!changed) return;
  normalizeBlankLines(owner.doc);
  markEmpty();
  owner.pagesDirty = true;
  refreshPages();
  if (owner.tab === "msgs" || owner.tab === "layout") renderTab();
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
// 0.13.0 이름 바꾸기 · 조사 맞춤을 소품 글에도: 본문 글 마디 + 소품 HTML 글 마디(바뀐 소품은 다시 뜸) · 「찾지 못했어요」도 둘을 합쳐 셈
function replaceIn(root, rules, josa) {
  return replaceInText(root, rules, josa) + renameFigs(root, rules, josa);
}
function replaceInText(root, rules, josa) {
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
  closed.offVV?.();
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
  redrawProps(UI.doc);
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
  redrawProps(UI.doc);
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
  marinara.setTimeout(() => UI?.doc?.querySelectorAll("figure.mxfig").forEach(fitFig), 0); // 0.11.0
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
  UI.doc.querySelectorAll("p.mxrp").forEach((p) => { p.hidden = !st.showRpTag; }); // 0.12.1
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
// 0.11.0 「메시지」 탭 「그림 넣기」: 발췌에 든 그림 칸마다 켜고 끄기 · 위에 붙는 글 칸 · 긴 소품 줄여 맞춤
function figGroup(owner) {
  const figs = [...(owner?.doc?.querySelectorAll("figure.mxfig") || [])];
  if (!figs.length) return null;
  const n = { prop: 0, ill: 0 };
  const rows = figs.map((f) => {
    const kind = f.dataset.kind === "prop" ? "prop" : "ill";
    const label = `${kind === "prop" ? "소품" : "삽화"} ${++n[kind]}`;
    const where = kind === "prop" ? "글 사이 · 그림으로 넣음" : "메시지 끝";
    const on = h("input", { type: "checkbox", checked: !f.hidden, "aria-label": label + " 넣기" });
    on.addEventListener("change", () => { if (UI !== owner) return; snap(); f.hidden = !on.checked; UI.dirty = true; schedulePages(); });
    // 소품은 뽑은 제목을 안내 글로만 보여 주고(기본 비움 · 소품 안 제목과 겹쳐 보여서) 누르면 채움
    const sug = f.dataset.suggest || "";
    const cap = h("input", { type: "text", class: "mxc-txt mxc-figcap", value: f.querySelector(".mxfig-cap .mxn")?.textContent || "", placeholder: sug || "제목(비우면 안 보여요)", "aria-label": label + " 제목" });
    cap.addEventListener("input", () => { if (UI !== owner) return; figCaption(f, cap.value); UI.dirty = true; schedulePages(); });
    if (sug) cap.addEventListener("focus", () => { if (UI !== owner || cap.value) return; cap.value = sug; figCaption(f, sug); UI.dirty = true; schedulePages(); });
    const src = f.querySelector(".mxfig-img")?.getAttribute("src") || "";
    return h("div", { class: "mxc-fig" },
      h("span", { class: "mxc-figth", style: src ? `background-image:url("${src.replace(/"/g, "%22")}")` : "" }),
      h("span", { class: "mxc-figtx" }, h("b", null, label), h("small", null, where)),
      on, cap);
  });
  // 0.13.0 「소품 한글 글꼴 받기」(기본 켬) · 바꾸면 이 카드의 소품을 다시 뜸
  const fontsRow = n.prop ? (() => {
    const c = ctlToggle("propFonts");
    c.addEventListener("change", () => {
      if (UI !== owner) return;
      for (const f of figs) if (f.dataset.kind === "prop" && f.dataset.propHtml) { drawProp(f, f.dataset.propHtml); f.querySelector(".mxfig-img")?.addEventListener("load", () => figLoaded(f), { once: true }); }
    });
    return [row("소품 한글 글꼴 받기", c),
      h("p", { class: "mxc-note" }, "소품이 고른 한글 글꼴을 구글 글꼴(fonts.googleapis.com)에서 받아 그려요. 끄면 바깥 요청 없이 기기 글꼴로 그려요.")];
  })() : [];
  return group("그림 넣기 (이 메시지)", ...rows, row("긴 소품 줄여 맞춤", ctlToggle("figFit")), ...fontsRow,
    h("p", { class: "mxc-note" }, "카드에서 그림을 길게 누르면 위로 · 아래로 · 빼기를 할 수 있어요."));
}
// 0.12.1 시공간 태그 줄이 든 메시지일 때만
function rpGroup() {
  if (!UI?.doc?.querySelector("p.mxrp")) return null;
  return group("시공간 태그", row("시공간 태그 줄 보이기", ctlToggle("showRpTag")),
    h("p", { class: "mxc-note" }, "§ … § 태그 줄과 바로 아래 인물 줄이에요. 꺼 두어도 TODAY 날짜 · 날씨는 이 줄에서 읽어요."));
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
      h("button", { type: "button", class: "mxc-bgadd", onclick: () => upInput.click() }, "이미지 추가 (여러 장)"), upInput);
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
      // 0.12.0 TODAY: 날씨 · 날짜를 고른 메시지의 시공간 카드 태그(§RP)에서 가져오기(기본 켬 · 끄면 동그라미 없이 그림만)
      mode === "tpl" && TPL[st.tpl]?.today ? group("TODAY", row("날씨를 시공간 카드에서", ctlToggle("tplWeather")), h("p", { class: "mxc-note" }, "고른 메시지의 마지막 시공간 태그에서 날짜 · 날씨를 읽어요. 날씨 말이 없으면 동그라미를 치지 않아요.")) : null,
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
      h("div", { class: "mxc-inline" }, btn("줄 추가", () => { S.rules.push({ from: "", to: "" }); persist(); drawRules(); })),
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
        h("span", { class: "mxc-msgtext" }, [...s.querySelectorAll("p:not(.mxrp)")].map((p) => p.textContent).join(" ").slice(0, 60)),
        h("button", { type: "button", class: "mxc-x", title: "이 메시지 빼기", onclick: () => {
          if (UI.doc.querySelectorAll("section.mxs").length <= 1) return toast("메시지가 하나는 있어야 해요.");
          snap(); s.remove(); renderTab();
        } }, "×")))),
      h("div", { class: "mxc-inline" },
        btn("앞 메시지 더하기", () => addAdjacent(-1)),
        btn("뒤 메시지 더하기", () => addAdjacent(1))),
      h("p", { class: "mxc-note" }, "앞뒤 메시지는 채팅 화면에 불러와져 있어야 추가돼요."),
      figGroup(owner),
      rpGroup(),
      h("div", { class: "mxc-inline" }, btn("원문으로 되돌리기", () => {
        if (!confirm("꾸미기와 수정한 내용을 모두 지우고 원문으로 되돌릴까요?")) return;
        snap();
        for (const s of [...UI.doc.querySelectorAll("section.mxs")]) {
          const html = UI.originals.get(s.dataset.mid);
          if (html != null) { s.innerHTML = html; redrawProps(s); }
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
    h("div", { class: "mxc-inline" }, btn("구분선 이미지 추가", () => up.click()), up),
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
          h("div", { class: "mxc-inline" }, btn("템플릿 추가 (JSON)", () => tplUp.click()), tplUp),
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
  useStoredTranslations([sec]).catch((e) => marinara.log.warn("번역문 불러오기 실패", e));
}

// ───────────────────────── 이미지 만들기 ─────────────────────────
function prepClone(node, { keepBody = false, forExport = false } = {}) {
  const c = node.cloneNode(true);
  c.classList.remove("mx-editing");
  if (!keepBody) c.querySelectorAll(".mx-body").forEach((body) => body.replaceWith(...body.childNodes));
  c.querySelectorAll(".mx-hrsel").forEach((x) => x.classList.remove("mx-hrsel"));
  // 0.11.0 그림 칸: 저장용 복제에서는 <img> 대신 같은 크기 배경 칸(복제한 그림이 덜 풀린 채 찍히는 일 없게) · 도구 줄 · 뺀 칸은 안 찍음
  const figSrc = forExport ? [...node.querySelectorAll("img.mxfig-img")] : [];
  // 주소로 받은 그림(삽화)은 저장 그림에서 빈칸이 됨(복제 · 바깥 주소 그림을 다시 받다 놓침) → 이미 받아 둔 그림을 캔버스로 옮겨 data 주소로
  if (forExport) c.querySelectorAll("img.mxfig-img").forEach((im, i) => {
    const o = figSrc[i];
    const src = im.getAttribute("src") || "";
    if (!o || !src || !o.complete || !o.naturalWidth || !o.offsetWidth) return;
    try {
      const cv = document.createElement("canvas");
      cv.width = o.naturalWidth; cv.height = o.naturalHeight;
      const x = cv.getContext("2d");
      const r = (parseFloat(getComputedStyle(o).borderTopLeftRadius) || 0) * (o.naturalWidth / o.offsetWidth);
      if (r > 0) { x.beginPath(); x.roundRect ? x.roundRect(0, 0, cv.width, cv.height, r) : x.rect(0, 0, cv.width, cv.height); x.clip(); }
      x.drawImage(o, 0, 0);
      im.setAttribute("src", cv.toDataURL("image/png"));
      im.style.borderRadius = "0";
    } catch { /* 다른 주소 그림이면 그대로 */ }
  });
  c.querySelectorAll(".mxfig-tools, figure.mxfig[hidden]").forEach((x) => x.remove());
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

/** 0.11.0 한 장보다 큰 그림 칸을 「긴 소품 줄여 맞춤」이면 그림만 줄여 맞춤 · 맞췄으면 true */
function shrinkFig(page, b, H) {
  if (!S.style.figFit || b?.el?.tagName !== "FIGURE") return false;
  const img = b.el.querySelector(".mxfig-img");
  if (!img) return false;
  b.el.style.minHeight = "";
  const extra = page.pg.scrollHeight - H;
  if (extra <= 0) return true;
  const nh = Math.floor(img.offsetHeight - extra - 2);
  if (nh < 80) return false;
  Object.assign(img.style, { height: nh + "px", width: "auto", maxWidth: "100%", marginInline: "auto" });
  return page.pg.scrollHeight <= H + 0.5;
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
    if (cur.items.length === 1) { if (!shrinkFig(cur, b, H)) cur.pg.style.height = "auto"; cur.full = true; continue; }
    unplace(cur, b);
    const carry = [];
    const last = cur.items[cur.items.length - 1];
    if (last?.head && cur.items.length > 1) { unplace(cur, last); carry.push(last); }
    cur = newPage(false);
    for (const c of carry) place(cur, c);
    place(cur, b);
    if (over(cur)) { if (!shrinkFig(cur, b, H)) cur.pg.style.height = "auto"; cur.full = true; }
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
  redrawProps(owner.doc);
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
    const snapshots = selected.map(item => ({ index: item.index, page: prepClone(item.page, { keepBody: true, forExport: true }) }));
    for (const item of snapshots) { item.page.style.transform = ""; host.append(item.page); }
    // 0.11.0 그림 칸: 복제한 그림이 다 풀린 뒤에 찍고, 웹킷(사파리)은 첫 번에 그림을 빠뜨려서 그림 칸이 있는 장은 같은 설정으로 한 번 먼저 찍어 데움
    const figImgs = snapshots.flatMap((it) => [...it.page.querySelectorAll("img.mxfig-img")]);
    if (figImgs.length) {
      await Promise.all(figImgs.map((im) => (im.complete && im.naturalWidth ? null : new Promise((r) => { im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); marinara.setTimeout(r, 4000); }))));
      await Promise.all(figImgs.map((im) => im.decode?.().catch(() => {})));
    }
    const shareFiles = isIOS() ? [] : null;
    for (let i = 0; i < snapshots.length; i++) {
      if (UI !== owner) return;
      toast(`저장 중… ${i + 1} / ${snapshots.length}장`, 0);
      const item = snapshots[i];
      if (item.page.querySelector("img.mxfig-img")) await H2I.toBlob(item.page, { pixelRatio: scale, fontEmbedCSS: css, cacheBust: false }).catch(() => {});
      const blob = await H2I.toBlob(item.page, { pixelRatio: scale, fontEmbedCSS: css, cacheBust: false });
      if (UI !== owner) return;
      if (!blob) throw new Error("이미지 생성 결과가 비어 있어요.");
      if (shareFiles) shareFiles.push(new File([blob], `${prefix}_${item.index}.png`, { type: "image/png" }));
      else download(blob, `${prefix}_${item.index}.png`);
      item.page.remove();
      if (!shareFiles && i < snapshots.length - 1) await new Promise(r => marinara.setTimeout(r, 300));
    }
    if (shareFiles) {
      if (UI !== owner) return;
      const how = await saveOnIOS(shareFiles);
      if (how === "cancel") { toast("저장을 취소했어요."); return; }
      if (how === "shared") { toast(`${shareFiles.length}장을 공유 시트로 보냈어요.${fontFailed ? " 일부 글꼴은 기본 글꼴로 저장됐어요." : ""}`, 4000); return; }
      for (let i = 0; i < shareFiles.length; i++) {
        download(shareFiles[i], shareFiles[i].name);
        if (i < shareFiles.length - 1) await new Promise(r => marinara.setTimeout(r, 300));
      }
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

// 아이폰·아이패드 (아이패드는 맥처럼 보고해서 터치 지점 수로 가른다)
function isIOS() {
  const ua = navigator.userAgent || "";
  return /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}
// iOS는 <a download>로 여러 장을 받으면 막히거나 파일 앱으로만 가서,
// 공유 시트를 띄워 '이미지 저장'으로 사진 앱에 바로 넣을 수 있게 한다.
// 이미지 만드는 사이 터치 허용 시간이 지나 공유가 막히면, 버튼을 한 번 더 누르게 한다.
async function saveOnIOS(files) {
  if (!navigator.canShare?.({ files })) return "download";
  const share = async () => {
    try { await navigator.share({ files }); return "shared"; }
    catch (e) { return e?.name === "AbortError" ? "cancel" : e?.name === "NotAllowedError" ? "retry" : "download"; }
  };
  const first = await share();
  if (first !== "retry") return first;
  return new Promise((resolve) => {
    const done = (how) => { sheet.remove(); resolve(how); };
    const sheet = h("div", { class: "mxc-share", onclick: (e) => { if (e.target === sheet) done("cancel"); } },
      h("div", { class: "mxc-sharecard", role: "dialog", "aria-label": "이미지 저장" },
        h("b", null, `이미지 ${files.length}장이 준비됐어요`),
        h("p", null, "아래 버튼을 누르고 공유 시트에서 '이미지 저장'을 고르면 사진 앱에 들어가요."),
        h("button", { type: "button", class: "mxc-btn primary", onclick: async () => done(await share()) }, "사진에 저장 / 공유"),
        h("button", { type: "button", class: "mxc-btn", onclick: () => done("download") }, "파일로 받기"),
        h("button", { type: "button", class: "mxc-btn", onclick: () => done("cancel") }, "닫기")));
    document.body.append(sheet);
  });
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
const LOAD_ICONS = ["data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,UklGRpowAABXRUJQVlA4WAoAAAAQAAAAsQAAswAAQUxQSFUUAAABDAZtG0mK+cOe/XRHICImoIk+zwNaUsoyVXT9LCkpZ2nSOW3NF52Yu1LYONg6Mi/I+mq/Wr5xu/GqLrpUi45pSf/0hm3bYcvZtu3HedTsThrpDq+OrSu2bdvJZdu2fV1xLtu+ruhCciG20WHHZs/OrPM8j6P2H6NGjRo1xsVfETEBdCPbdm0rJIxHRISHr865Y07EWXup89BOREwAuimC/zGL/Pv1f5FSFIUCCIUGGUD+PdEioHkRGv1bGgTAvFef/MXTr7j0ynPeecAaAqj8W6PAHp87+3E2nLzi4xsA8m9MwOo/JslYxphzTjFX5Aufmw35t0Vx0NNMMWUz72s5Gq9dHuHflIAtX2B0dzfvX7nbFM8r/k0RmX4Zo1pLvgb6b4liVyZvrNxTdQnkX51IUC0KDUGkQYF3V7ENdzfeOwvST4KqFrUa5F+DBEVjLUK/L7aWuWB2H1HFgKoy7kQDgBlLb73/wS979QGbbTQnAJAi1LyUrZh7rP4SAgDRAEBW2e7wo95/8ofe/9YTdlp/FgCVsaYAlt7oM/c+VrG3sodu+tWr1wQghQSsutAsAw8zsym+FgVEAczY/XvXPM+GecF3d14MUBlbEjBx+O8eziQtp1gmc5J87sI3rQdAFWdyKsFTMrcpzp8lQYG5J/zmroqsckplb8xO+h1fWBEIY0qBY64j6TFlq3W3nGJFlhe+dkVgYu6VvC8igSRyjJy/GSaAZd6xgGQuk5m7mZm751xm8qnPz4KOpQIrfp+8bySQAMU5Ricf+8BMYMlTSeYaq6vIX82DYuabF5AxZhRHklsqyau3ho4hxW4LGJNCVDRLkbz97TOBXX6wgNl63N3NF/5kJwB46XwyZm+Mjma55KJjoWNH8eoXWHrfUm8uyWs3BbDEh5i83rzcFQjY8GyyTD5Ei86TUAwmo6V4By17PajVUsln3hEUa5RudZkPzJjAxLueZsw+XEuJx6IYaLQDDmLOXg9qj86fz8WSj7PB/GlY4S+skg/dkj23OUJLMhIhrPakZ+8PLZW7Wy55w9p7THofq55ZZ7N7WJp30EpeMyNIO6Op+DlL7w/Q0WtmkU+9wNwv87FnGb2jkV+AtifbAl7jyZpowj2z8qZGZm8OtFmefDFCl2B5wFbmqNusUS2kZObNLaeUYkrZWvCSPx8bih+wVN7M3VKMKVnlKaWUrUnd+pjlmJz9c0w2SK4enQVpQ9B5wfS7mSs5RWdtNvZ6SjYkS2VFMj518+VX//GyW+9eSDKlATzy9dA2RlCxVTIrJCOnLvv2m486ZpcNN3n5a9/y0xunSKbUkpu7RyMXXn3ayzecNwEAEzNWP/Tzl5IpN0u8oRAZBwE/ZfR0TrR/vHQ9NC7WO/HsJ8nozoGUpczqH+9eC30D6g++gEyNzKfWQRgDgpUXVtYP81Txp5sDgBaqGkJRFAoA895yM91FAHDyTP56BwDQIohAAJGghQDH3M3UxDN3gY4BxXY07wuW+dQJgGhAYwkagBmfmDLFgM7m8/cBRAMG1oBVrmcytz6Jh46JI5nqALI9tjk0oE1ZDPpYBcGRR+L+WCyg3Qms+IhnN6uLPHUsFHgLyyaRb8I0tCoFlj6vymqpLlgKhbSDCXyU0b1P4tkIY+H9je7qrtlB2pAC2PFGJu80y7xxb6CQVlR2rrL3T/w2dCx8uA/AxXMQMHhQYN7pJZP3UvPE6ovLAiotBGxWWYPIz6IYOzdvKYIMIBqAee94mJa9l5q7p8wFb5wBaBioCAcyuVu/N42JVzD2gCSSH4RpKnUiWgQAa33iYTKa1+kJOfdI3v7OZYBQBGkSJvDznlqzzL2hYyBgS7dG1V2bAAiqhQb0LnPEb54nY/Z6HjR4juT9X1wfALTQEESCFsDLcvaxI5i7gNkFelrm5Dd2m43asNw+H/vdw2QVzeuNQ6flSE7+5R2bz0DDZb9SmfXz7M+uiDAGoPhhFR10zBV573nfOe1L3zn/+sdJMkXzeqt9gCi5ey4rMt/57Xfss/E6S8ze4piT72c2b1jyXASMwwLHMHpjrs+v53RdH+XrelvEJ5aZJO2FBx5wklFZS3FP6FgQmXmv50aSPncsy5iyed3M+9MhmVmOZfKK9BSzpxPPRsB4VLyCcRDJzbzlJkerI+prZtkHtZx2ER0TCPgt42CtG5sQVHXzFvkFKMalyNzbWLp71QHjnXUo/FSXPO3WnjVKvAgqA4nIiCBgrdtYmncw8g+nMPUcb/7y3UztNTd7+C0I0igUACCFjAQCVvsnq2htkMvVgyv/dQD40FJXMPVjwo08BUH6BQGw1FIzAISRgGL6x5+nx1TL5xR3m7mQ1kiZO6y3MFsNaDaX/JpoHwW2+eKVjzxy98WfmAcZCQRgo2+VJFuxOov8EHZh9uYlP4O3MrmE5i3yYGiPBOxwfsX6H68zEqIBAFZ72++faARR38gfILyFsc6sJvGiQv/BpM6cB/JsC1YQAUTwCWeO2Synssw/WVykY6IAZq6x3oobbf66K90aVEv+WRU/ZaqxyqzHqhfWxkaTmYgHBORgHvklKCTo12jJ6y1XXCeEbgmw3Jv+ctfzCx8nSfN2zSIfWAlh9j3MPVY9WlY9HvkSwVd5RenJf/7TbSDzJ+YhKL7D0rzW3HP15EqQTgnmnPw4SXfmHLO3Fav71sYE9qB5b+IpD9DqfgGdc6M/Jcu3X+p5II98BabjnSy9eV5wRiHSHZE5F5MpWa+3a24euWhbqOKzjH0OOZ+5J/P+JQS7/HqTIHDSfGCL1Y+Bgz3aIORx0O4E+QWnsg/ZSj6xF1Qw8w7mHvPnZr+dsccTT8J0fPvrlTha9hYz7woverjKPuiU/0S6o9iKyXzYJR/dGgrFzszem3gntvVcE/kLqH7z/a9XqV2ryiU/x+iDWuIfEDpT4PNV6UO2khdvjAIo5J2MPWbpDZh9B3OPVc+sCg1L3sbUBen+7geRoMcsccFcSFcUv2Rs4Jbs/NEMKICAs5nc3aqHNkKB7zLWlHwDioBV7mMcmi3dPxpVzcy4FUJ3ft0O1i9y6qOAAghY49nK3N1TfI9Mw+HMNZF/CwGKXaaYhhWjulniXtCuFDi5KhskMeuxlHnn9ggCAIpPMbq7W8lbEbDcUzR3dzPfHgrFvk97tD50WUKdZtXWCF1R7Mho1gAePN3NyTOWRoFa0WuYa8hPQwN+x9jjkT9BAAocVDI1osHqNk6u3h0E+SFfyA2KtvBnuwOKWsXWydzdU/X3XSeAQo5jqjF/bnUEoMBu9zDWbc+8dRqkMyJz/kFahoT5gnUxIej3FZY92W9fCQGCOQ9V5ubuJd+KAoBipcuZc7esxyIvhqCLIgJAMPMrT2VOZDzzuaOhdYLF72Tu8ZIfRAEovsHovZk3TYgAKDD3W2RMNWwq+Q0Uw9NCAKgKgmLHJCTxUDox7wStUezH7LVmO0F7to1W45l7QwEgAPtdQ+aYzXqquVqLPGp4AQCmTwMABfA+3mo1K3nrbJG6H7CsyZy/OASAhGusrIk8W0IPRDFx0uUkqxSjeVMmLHtcF2FICuz6lQvn33btN4+Yi2lH/3GR0+NuJT8LBRCw2kK3mlh9BQUAFHg/WeOZ+0J7AAWwxxmXP0uSjWZjdW4IGK5g+wvYd8EXryAr70/VzQECFHgjo9cmHgDtEcx86x+r3BP5Vwl1EAWAVfY+/LWPVvnEEF+CYiii+JAzlSmnFCPJlGwIVk2tjQBIuIqpJlf3zIH09H6RqceybydaB4gqej/CeBq1VF01Q2Qoiq8yJzOvzTH7kLkNAhQ7WPZeK/lFKGoDNmGZe7zkN9CgN0yDvKdKzEDEPaEYpuJYluZdtB6zavOa01jWmW3fT2TZu8gas4VbS2gigp0vZLYGUnHkmVAMU2Tu/Z69u+bl+giCuQ9VVpN4cSHoK1j7gzdX2d098XdoEiDvj8zeCbNyTQlDKfB6Rh+qC5n3LAZRvILJayNfh6IfBLiIqcdj2hPaJ2DxHzBH72bJT0MxKRKuqdJwqpFfgELCVcw15s+tiNBAw17MXscL+gkWP59T2VulFnnNRJChBKzxvFuXcrUnVGVHy14b+TMoGgas+ZxbjWfbDtojYfpfWLpZO/CgX+SDGyJgqIrtmb3LqbpydijwPcYay3mXZlCcyViX+M+JIAAUJ3PKvHVAZ5viPWshYFjbVd2yyI9A5j1dWU3i3yFoHPDiZFbjia+GAooDGc07aZHzN0KBIQdsnM265NmeWQcfYvLazGNRNEPATxnrsj+0TAgiM26vkncz8R8rQTFswdKPVg3Y4JFf0/urXJOre2aLDKDYOJrVeORp0AJvZ/RupurCAorhK37AOBQo5er2jzB7bclPQTGo4vuMdTlPbQGZeXeVO3PPciodCLLBopz7tAIV6b4UZ39iBQkDBVnzebMai7xyQvZnso5Yyfei6AAUb6LZQCdwiDwNisEVZzJajUe+AWdWpXfTLFU3zhLpgEzgLdkY4OCTdMj5mdUktBBklScs97jnPLnRH5g64maJ+0GHJaoAsL/DXKORv0NAm4r3MtV55kU30LriFqszh6YA5m657yFvrtB+8/m/30DakTDzqirVubHyDideKRiqCMKx37ufJP2Nia9A64rd2M/Nu5x5zwzIEAJw4hUkc05pNKqLQmgLitOY+nQ781YdRsC8n5MxZnO3RrAl8tvQ1kRm3ua5puqW8emVEFpTrHcXY1KYa6eUbWp9hNag2IvJepZbZRu3F7DavZzyvsAIj7JFfgHTNEhLIhM4nakTVPjUspCWJMy6itEbwQFK9OTqqaXRG1RlANEioPcipu4l/goBLSs+xdKbaLbrA7M22GHXDacDgEqDoABQLLnmhuscPGnWgWrJ96JoKWCthdn6wQxqxdN1D06R8dYLvrbzNEDrQgCm7/OZs29+cLKcenSRdz9zV2hLitMY3d0t0itJz8lI8ub3LIMggCiw7em3stfd6dYeXbG6tAhoVzDzAVoDvSRbb04xk/cfD4QA7PT7TOaYsvX6ELss8hBoSwGbJq81oS8wleRZs4FlTs3MMfvoJp6CgJYLfIKxZlxy37xxne3upEX04swfS5C2FD8ZMxIln5xkaZ52CjGXeDFU0LbgQqZxQEae6MmHCAssT74NYQh/Hx47yJjlbMMQmrXcPXu1P7Qtxc8Zx4LyZsNpJ4ojL1Vpq8DXWDajYSupEYWUeVwXobXXsLQ6kAh4Q7+9DWoSd4G2FLBZ8lH2gp2gulXbtAYJl1dpEITEkq/b/NllIG0VeDXjQKA//cjTENC2yBL3Mw2gvwCJVywh0hoUB1m0AdTg99g+eVGqLlsOAUNUfI7lIGKFd8iWd9nuiZcgYJii+iuW2fZ9rU6EiUdAhwGRiW/RYq4+ZEcE0OaD3XG25Jo/IgwFAnyoJBcDS2EoOXK06tGlIUOBBGz024rsiAt24uV2yiPfjWI4gALbnfGwWyeqJeAt1cgLIcNCCMDHGEegChr1wbancvXUCgjDAgr5zdg7b/DEvaBDEyz7RJVHbqut+ciXoxiaYidm76pPfsnKkm/rxOGM1pXFLHIl8mOd2I9p/NTtgke+0Il9mL2Dfpkq6YYvd2IHWheOznjXYKnkyZ3YaVS+SrsQ+T1oB7arutTPe8qRp6MYWsCqz1XWIXuPT/aut3VAMPNe5g690lpsudoO2oFwPVMjJHnClp8Pe0fWHsteroswNCh+zNho3OeH1o9Z9rx+Fwq8vkO2Qiv2DntR4l0zIcNT7Mbch7GzHQ3bgVPzkd+GYviCJe6j1bBnqW0raXlD4qGdgOJrjDVFS7Iffosq3mDV1OoI3dgmWkvW0y8gqlpJuyvxXA3opOASpoFsy5ZsJe0muzZoO3LGTmQ7ENqNAu9n2YBAVmObXlBNZN6/OKQbAWtNup3eDQXXpJZkqs6VgI4qfsA4HlRpzVh2JfKNKLqzecrWmv0FOJO1VMl+x9IiXYHidMYheFN3yonGxOOg6GyQ5Z/x3NZmaEtPRF49LUh3oHgT0+hpRd5OWeLeUHRYglzKNHqDbipG/hGKTgdsGrO1YLvBkXe5YDfkPLmOhG5B8W7GFv48reRboeh6gTMYR8xsaB6I/EZQ6ZyEaVczjrnBxHNEBN1XbPIk80iNcLanX4SAUVTs+GyVRsLM3EbJIl+PAqNZYN9FVeoOuVxZE5ZZ5NegGNUC2z1dpRFwS1zo2foJ2txhiZ9EkJFBgd0mmTpCKvLp7T/G0vqpr9MSPwEVjLBiy1tZdiNpVvLe9YDTWDboBhKuy5EfggpGWrHKNYzWIbNc8tp1UAR8ncnaIlKqPjnfBxWMeIGlf01LHYrOH8yGQgI+S09DKlvJRa+ACkY+AG/OjNaCa+aeIp99OxAASMDrJxnb6U6Zl24CxTiUgJ2vIePwcopT5N83QxD0imKb62m5KxZZnTwLBcakYvrHHqflQfLZLJPkvS8HCvRXzPg0Ga0LFp13HQAEjE0FVvkmmXJrFcspvvOl571vaUhAUwUOuJNM5pZsKNG56NSloIIxKgrsdy2ZIi1p0cPko3MBQDGgKOa89wEyVWQLBOYpcdE3NwIUYzYoiqOuIrk+kLM4xU8t9+VTN0IRVDC4Aku/5wFO/uiJnHOyRkiCWBp50baACsavAhOH/9LJHGPKZpZTSjGSvGktABC0LArM3WNrfJKRpDUwc4ulkfkPBwuKgLEsCmC7d1zD3sqdtU//5oDFEFQD2hcFoKtcZ7cdNZ8vxJSzmeUYY0Wm335gCwABY1s0ABM7vPasCx54PpVP3HDr3z915MoABMMWDYLpGy2NN7K+qkhy4Tnf2h5AUMFYDwV6Z6+64frzZAIAggo6KQAKbPPeM/+84P5nF07ed9FZL18PQCgCxr9ooYJ6KTSgsxIEAgCz5qyy2qpzASBowL9OCSGICLofChXUihYB/zaLhBAE/0WWf8P+ZwsAVlA4IB4cAAAQXwCdASqyALQAPmEokEWkIqGhLZfa+IAMCWREdyEPMrr0vffD/rfo5cl9onwD7lv11c+Xy+t/rfUx+mfYS52XmL8570Uf3X1AP7X1G/7t+wB5efsb/3P/z+wX+y3//9gD/yeoB/3uJa8zPiN+O8KfGp6v9zOUL1p4svxR/F/w3pT/yvBX5O6hH5N/R/856M31HZi7P/wfQF9ofsX/D8Ov+69D/sv7AP62/9T13/4/gp+YewB/TP776sn9x/9f9357v0f/Vf/P3B/55/cv+766f//91v7w+0J+0X/zbCdsoCZ7QgpM+uJETWj1L6RJXIUwuMFJemjJUUnf8fCJkrsEeka5FIjZGDodbg5i3h1NajBZi0mjv+b/wpoT+UX+RR6xz3Ik7F/T4Z1gJEx70bJ+QCCXZs2ei9rdTNQF3KK7+Y5wHnZhvA+Pc2V4VY9BF0bekSJnTdN6ysIutvRNlSveSXxsMJllnuN1+IqWQTDBci+yvlGsvevvZFH+VirJaFvX/5Yqt++LyIw1X5ic/EDn5XJ0vROiTSh1NQNenfXsUIsJhfT2lTHab9eJGDTIkrFbtN5DOXCgoh7MZRl6aSbUUcBgRt6+HnAmu3HuiVD6bRROTfzmyn85ToA3Y6BJ6QE5g2mya6mbRtMmaz+CVtW+hLOLrBj7SK2PvUKivRtMGjR11uN4yPOlcYnurQD9uGeuMIKXyyX93xzkjUbC63tqLfOLws2sqvXwcNgd0bRe9Q3a76I8PlCN92uFPxjT6Pfum+qjEoazkZ5fMMQp8Bd90Gilc0WBMOWUDJJJEtfDWBeZoA+oDeCdx0Y/R0mCApIAfK7tPB8/FqdJ7GW83L290aaUQo+/Cpt0Rc6VU+lK1kQaSP2vrF7DghISlZtZLRNyN0f/+RK/zYbPwaZ8IE1sNQxnwJKvgnE9Y4NUlsJ4aG+MT8lrZ6t1sfK5FGpprspd6S4LVjEmewDb4o3Ds2YpBXvdtkMw9cjy0iHOQ7/6V0JZfFcJE5Cm1PJ7BV2Vm2PQAP7+pTYFzv2m8/Hl8Ji7BF+S8VP58cqwq4+9kHGk6XYJ4BbGqgBHRqofvSRmtcBR8G9ORjhAzuVjCUdzO1KcnDc30v7/keNaDjWSIjs2c1msVi19072EOSmJecVBn7wp8ua4DpnFUofiY8BuphYCWTjCkOHUxpa0OJre6gAANHJGRIeE4rtr/oqWn6wx9NxRiKKIVXQGFdq317WjuiMvZKNbfZljslFkOOoMKYCjVGAeKeDZ7B4/eCM1iQP06IrJzD3kFmEv8WBUfcw7JAiQUiNCYVS01iMnyKB4W/zCtfS/QjkYQIJDIrheDIiGQ2sj2Z7zYLYaQJZ6Yx+ygmNl8SQRSVxeVpqVn01Z84IifAsMHExqctusk4oymEw3EugLQxqCkQy+f/vxxp2BSO+QzYLcwK4M0ZLNAPpOO7eRE15Z7fV0IKXDZ2TDdvbcre86N4XWg+MYDG7+ZeRhwnCfrWXnWvF8ws5eXR2Fwpe3dLc+Xmqg1od85DVY0o1qcIM97bQPOJlEvpSOUKhXCuUE6ZltoSw/3xxXdlXYCmi/NJ6mecLQ7A/12mf1T747l4QPwf3xWbbbJO6X8n7jAlsJAr6r7iXg6ADF9O+5J4Gf2Zub13Rdg2YWD6oO+jeRVeTHA9Z5ju6g2eTzgOGNF1bXBuiD7vU1uFjAWY4yiqFZz4fdvqIanGOvaqFMlBDqj9FcljgCtvc+5PvD+M9lmwDI8xkbV6Yo5T3BkPuCBkPyGVrk/rs5LCRWDvHWOFijMPBW6/nWJELUn4QE7ClG1mVqkFvKUi0l/nmLdbeGdd1Mu+0yveP/jbwbfIqWwh/iXJTDUmZB829I4FN+eqsvgo0MM1cbu85b/AY5jYZr0E7i5p583YPnXGTHseUFDlQo0gPf2lvLIsexAaK9rKxWsBJ4rgGyLy4uUklb4fFHuN9ZNYNxtANwW8eD5d1u/Hg9egHHApMVlw1sm2zF/AfZ/OcgbJ2l1PEIXAawWbpNKfqufwYXP9BeJl3L91W4nRU3UoAP+MkdrJ6LBBvBTIMS0BLyQoMsGwN1mmeFZWs8esHFBwJKNCqoG+cE3K0IxB//SsUk2qyeu1GImmz+54NaR8PIfvk9230qgAi1qOaSsCgZt3e8JVzOH1/66AfUmcuqEEjMFg/OsodZlSfG9zykXYOLUhGijU2BPT5szD8pzjBbZDFkSuoSGGV5ZOziW9FrO/sgcTiPKkR9Wgx3iJ4mU3GLxhzSsEIaDwvrSxz7gBlRJxOM2flEQIjpsaDkTJpCF/+FzecfGol5Ca5Ms3IyLuhwE47HKg1yIdhUhwypSTHC5Gz40Gph6AGLe6WH2Hr25DX8YvlmwaUNp+NatrB190L59Fg4x3W8JnQKmbI7+BOUJIhdgNaQfoHz823ftZFba/kmm/WjZMcHvX+LaXtwYzvCqZnvJ/bexyPCytC2rB6PsQKHCz8HJbncfEydCyFSrTOSf0h8G7yXVkJ96pDvutzLw9gSTlekfjZBMmf3GsD1dvDQpoOrNgB4lzDsd4A8aCFPOB2WAjHolSy+x+zLAKkStfzLfQfwzaG3QO8bWqONtupcauNvHxsqnr1Dp4XQ6EbOUeInFWHUjGt4i0VUZvLKFZMEgOHcqOAH5/vLSoaRwJpriJJPMTIqDpY/JTbQGZS3zJguL4SLVCiWFISD0p1JCIZ5frFqRIJjh0e779hhN7ZJXAFDCIAjr0+/QNxkUtSuNsNAMdsF/t4OmoEWBBD6MALIClVyS80xlRB/N7qyl1FG6Cat+M56qD0HGjh6ni3sGkltvep55HNUekfLd4XlL9nuawBOD6W9C68Rfco39TlZcDfMBC9xf1ZXAkSigWE6Zpo9lA05LykkonAM6MEQxJxQ+4k2eHNRkZukNOu+IUr4VlyUiEKhl5qeEye/WYwOJalpVXq3QULSfk9bLOwCY9ZdJdliQLgXyOpard8Qar4ACsZS9ZojgLnd/SiOQn/ZM9F7EhEap2eUXz0qWOXkTCVLYI8yKbVGbc3dcON8xy9OM4K77IJiCpzhE8vd47rxV6e2KT4W0UAW240f9pqzsh6JCQZCXYh9vsYc+I1Wc3PfoATxN2eGtsDuAln5jNvsczGgNP+NWnLTTU4YL5qBQiFU44nlaAyq4W/YY0oDiS3PbPbeVqPwU45uf0jBmz4P+yD6WkU+eOMTXVsuif4fWwqAIE/fwgpg43+fjhmZt4HE3WmZ3DurT+JhUnx0utfGSwQfE8teXNrhS3VDaspZeytY8sgMA3J84R+C2eOEb5NSxM0ElSfAlZ1w3maDdV1iM66RTMXsBWVyt8GR0b1pNCd4aezO/KmyK6Ap4Pzr9seMclTL3ClYgmj14ZrBV4FB/lPAFezV0fYPpODd3jZDIfPVJ0j1Q9jgLMrTuWqzIvGRXJ46SQZ1uT5ATDT87p+xRJgHaUyKad8hI5ao979JUoTrYPJyRO0JQlDR0rH+bqeUsDbluc92bPTaMlMd4+uAAbeeqSmcze4OyBEt2IHokd//jXphtD/bIumQbhMPSzxmup5Hd+oGZ15AdjYCxgElJHiACnT4oG4K0mwRREIG/0fFR/AetQrlO+F8fTYuGvgJk/xq2g36CWngVThSU7RijnlR1nmM+j0J31ejbLli2s4xC1IDfS7yr7ZNJQ6pqtEYcd/G/MC31lnHSvr1IhBRnBber5hc71sE8sO7gs9TKlW0aNh19FRT4ckR/HX2sHYta8XObzTF/nM8QCyU24eRnha7Dl0CVi6eESH/GNHBKfBVDopYNi1XbD2w217KoHrlxAcUCp6opqKixCQurYlkW+ym2fuK6xr6v1Q7n8xdz2FImCnNCO/PhcxMsrxQbNSf+tDVj7qQHfstJwrn8MqfjCKV7GbBVEvUi+ee98N/UT13QX38OEYU4EN1O+GuDH0X7bMOFHG1hFUpgR9I0EXmwTfrTr+aHqXfFCLvjPuy9Nfa2sGtuS7iaV7WZVxg+LV0PkhlPl8Jcqk5j7n7VA3d2tKaHpQh47EV/DUdiygYNrh/7PvN6TQaVIuPI41UqSlgiBg3O1KSg/nIu+1zLlVVBOREGzb+OdVf7lFkwDLR9yRJjgkvW9C26GemNvgVhjXKIiOHYpOBmFEvxmKE3gro0eByf5QMaFUMrl3qWH6uDOsev1Wqn1qWUIrjgOSW+lvtUMn2VF+HtVIXrS/dVt660a9lWboZIMNXhnmuFWhiajrMG4ww3aj+Vh+SPpC+Wfxmbcn+CBVc+MI7S7ApfTo86bJE/56FTdQtQaFmIEAo8lVwQ0Wns+kP/B9RrRyTbgPJpxSNvhhHYpY2o+WnzWKKI0wuGFGEJEWvKc9NhxYZ/BbsDYRQf/3q87J594z+d23paUv7rA3ocDfUFmHl2+9sWcQU95eYFu7UsY5azR+x9eNjLs76/9ryjEyF0K8/SYSb4i/EwNQe9KXj5+/Pd+BDnjs0OTuq25mmWZXSuJCXOITF3ND1gYfD0LboV8jt7MysfHJQA82P55r/Ui4Q0jaqdOJbwpES/K5f+AvqU0plY88EN3VYyqqM7qMAN3BgZt6ZNH5wHvAt3A5UQNLkUkFnFS45MBQ8vkk7WfEoGMxGnNweC5L+Rj3aOcg5H9GKzWPnRxp/hGAOjEuTZsRzmk/w33jmxeQoJCK8r3IoP1xd1QDXNy1fU2kO+JJL8Xi5WphbpJn2LP7YcGRYmnroWKNeMiNTpHY7P3dDADjsChCHkB+9+IsMSVBZjSGpOTIEvKgGaP113w7HwhuFoHypZkYvO98LZZttHWsVMGVRJLdDWZixQauvkBkBjGePwhmc1f9sZNhf1iQ3lFiCOaEzdEk9HRk47sk37ViMkK7LkM28NBfiE7GcBKLBc8Chtvj2Vg4Tv6+/lzZnvH8mSI9GLCqVy44FjkkivEs7kgktx5BiF5eWzyjr4EMvcA6xehD6Q7RbHtoFGIabOt47tw00g9mryw6xVgTOsJOw8XGYOg6OH9v7Ar+efnHZFmeZ69ZTT2viPv5gxd8DNabUIOKDJksK2Bj221jMZvMp4A6XtYXi703C0V5neS4KBxz2DmSphkXciC1SUDu/A6vB1rsD1OalACYxlml+FBPPJ1b0mlBMDtQNh7vg3tp83QLE+3V48zyW2XyXpzcYE7vGWKQXZwzpP6Dnb+yXtr++pvZeOHw02Ieo4lSUOjvMGSiKAadchJknH6cjfgLwlr9SXmvt4zb7ii4CeZsMen7CNFcq6zyufApAFcoZvuVHm1W6N+TCxYGJx5uJiva2NysxoaYleE/gGOygQsHf3wBCdolrL62UbA157++98Jz9MR+HpcJY+FBO6fXcANatP4+O78fOR5Vbh01ssJ4vlUTFGu0FWnuFOXq92gpl/0QyTRLN4a4cIImdqu5Pap8dYovJpX2djEDse9Bam//OeNSeIgbrZSfm9M2suNiSufBqbnnHUAgwWFAVEIx1Pylra4q4FoJftoGSQcUC/S63It1yFbrSEQCo2m9NZTvRLEQ/SthsbcVTuMgCeQnGTTrSqBB+jTNn1xEVezh3NibbVLhI24nmCBwhAyXnD1mGQhRPxbBb7EgP/YEO5SSH1SsFR+/Cc7b0AfQS+f/Kwzb+7IwCDWTZY6uwWBJTK4Rjc/VF1HPW1VMHlXRt1Cy3LnWH0zeizJvSfiyjsAdgT5HawE3yOe4CCHBmRM7EscH1FUjTs1vLN6AyVI7XWqxWJNlMWTnVexA/3hcRZBKDjfUFg4NPOVJ18hpqv8wTp4n70OgcFjTeJPDELzTRiRlgnYj6f7ZER4ZVx9dm+/YG/KtQM8TDlfNVO8AIlfTDdWtqS2i/xxaDyhCkVX9ZsFJBFsZK7lQ9vIAnQ7mWGiMDUb+CbgOXnaRXVm0g65mhAPFimP4Xr0TkWMkMGPPCE0IOTKRubJT+yOOOU6SmBDR44wT2r48qSfVg0UffWfJ0wn/gcm8MnRSFLNfJVv/4IXVtp2+6f2NZ+qHn/fR0T+yofpWCX5LDxqn8j/gasOKoSbju7TsSvyrzhYae114U//r5hbdJYtAICgw0QdcsSfvZ6vkRVu9U3WwON89GT49icITkpFT0OaNI32uA4ILavPbqCBQGVVe7TRni7vvr5kIBs1RLLTMU4CqTT/ji44XEid7UFqIkpAS81snnsLCQWiZ3eq4OI5mwhMMPoM5I5hbHHifWC4b+D4y4FpH40Dgw65L1kgLp8t+b5mqCxK31ksJHqgDqgC2JgaRw51931eQFhXDsbuOGbA7pg6bfZh+HKKAzLrh5IuLWNZL41/Uqmv3YvL3DkcTEWquS8XyBTXH9yoSrpFH6CFRli2GHTNv+V27uLz1d3ZqsRYHucAXQwB+CKNh92frogyIac0kFYlF1O6L85Ek0poW5W4Wdyal6TVe2JKrhPQSWFv7VBnbF2EyoTXqlWuN9xylE35n2FcUnrYm4csAS7W15RGbeoMwkqe8tJ+r0zrXl/GEZKjEv4QMRXIt38KBVoH4V1RS/hdPZ6/3zcQocsMbdwHh3Dat35i8Iz194KFGdBMWakJnuhXCc/mgfzs3H9r0loWX/0zBMO++bplUIRJa8kLa+ciGWoZv6LFL3MHJCDbYLm8gn/FthgJz0cwkS4hft+9i72XcPB8jYu8i64uoW0Luf7dfPVySGfO1ISW+r1QYvNwGqhA87kUVagrwH5gxKjsSVRjFcp/To/JDh3QC0ZcGcXMZAVwv+bCrtLdKGm9vZSbFlLIvuyk5IR8W7DdMY9eYfrLkRB3alEiwJn10NxT4rnTiZo/jyPCGXKiTqpOjPBEpuil5iayglLnHW2v4UXa6m8LECM1+CGjpG2AljZA2+ZISuici55Upkiu30DJS6Wtu7sZa574Syr8j8Je0no5AsE1Gql3ak7gpir9u8tzlByEEaRvJdY+L6mk052xBO2wLpPuqYtHyj9Xmgrk2q0N04IxnJtPdtqrIXwjIM2D9MI3hOd1+Hx99YsyHRHMjg0h01cTX9i2RNe+vJ/ttYxW32bsmMHxR7RzSXYbZZxjbXayA6uLieRz0CkxeRffT/DwIhFEGYf5rAETi4+ZOLVc/OaRGLaeZK75Qr0QABL1Zp8Pa9JIMHtphzTEHb729YAXKlhrqmpz3GsoG0bYuhSKodlLg3xCdjr8JE8hdy3mJEUweUsc3x1Z9J5sCf9GVTnuD0IxL9Qh5Pq29ADbEAYpgSDC8BBrZpTqz7jy6Rbfsn7eXGmyRjcGYMiGIM/+tleomnP3Ld2klcYZP0SNomD2h1aJBwPLwfR12/l2/LOmoc/8OsZ9bCxuAm7VY8tkDyLuNdHXMeF7H+n9TtxVMuCUPTqS+mJmT3xqpClfCrWyTQnvWiBWVuRVBM516yzSzKrQsYKBtgBgw23yHgXMoQQSr0SeIQba5bpO/Ugm792pzTJTX20GhvgAMvVlRVM3HEhJ90/7Tv4T1Z/L+Qx/OL3IS4+iSL2OcGxJ0vdKdLUm6gSpYTSSB2g8haZG4dmaxLfFpxOjVTPFAum6gielmGODhHoC/iOcSwmrI8BMlVBEmegERh8HtwTo0Yt49R77Vdo5XFF0HHvIzgJ4Bd9Pgm5/ZNO1zszd4tAzfxXzCl40vwCx+umXPNbt1ugT6hg1dNcp06TSPH8gbweaVUivvUSiqy014BoZG57nit5frmGUV3dCT7Edt4+RnfdPoF0+dVXsdAkh0bkApq2rkUAIVZcSpoeiPPVuy7iLXvxbEbT8HBhMRITP6bVv08j6udq1CvJeZCmxOc37AF1kdp2J1XJI3OE7BGSmHt5d0fE9lIwTKgSVwHLqr96niaY15PIX/Hyt//MGj3hCFwSHWyihQgk1oG1WA9p+IMnNaaR14aJR5rpAe4QYBz2u5/ovviDj48W6gdgYqPjd8lr7n0cVTSFJDdsBs9ExpsBWbkk4Qc0MlSXJLcPlvFEJbmOZGOeWHlzk5592cvnA/1oZtGrgyNtHkMuYSD19pVeH7vC7Ta/hY0+igDOQ+rW2TdxATx1LFDj4UY5dmcOEYp6lgAWF8jeccPtTmcG+J2XECgwO6R3TJbwmvONS4UMw8Lmb2dd44K5eF9Lu3y84nFVnX6fH+OqQUvdukUEShN9saY4x6hznHfKoSWDq29HWg6JPs+kPjUX1MtLw3WwipHK0gTQ+jqNrlSOIRQTrCCTd8qHhLyZHRD6f9s5N7GGNl0OIBOYwRur5wqZ963luQyJEkP7qqr2ob/I6LbUoiUA9AADE7QQwMCemkbcjydAYEbfslpQq9AzeK0B5jg/l7O4U04skeNZ43c745MdJu6jByauginkNTMazhxcXbW6LH9HffpfCKQZERQd2OYmrkOhAENqe+A+zcRFdbiB1I/QfVKY016yHH4CjLwtwxP8MjG7OQNvrqFDkUUZ+n1jeLg4YmtoGBFopNTBiUlxZ0/62rrOx8pbD3ZnLmEDSSoyHI0sX/fdVP1FSHuqByCAcXNQmdaVK9UXN/kB+TGzd4PAZ4bjeOMQbQsinN4ukjJ5ZDcO3can4KMOB9zhFnor99j+MciwtgrJUXyPi0yd90h5BwTdOt49BF0CLxHa/vpBGspr23lA1jMkBLls3yQ6B5y9G3A4RoIzcubVrqJP6eZ4A8EUf/kEGjHLvaH2wfycdSeF/cR6uGP6iGW92EhwnNj3LpeDGRvbb9+GQPu9KyNMEaRDaSHNR4uHJrjJ5BeZkdREAVeTqC+XU6TiG1W9tLZvJ59ED53sFUGkEskTWJ3Axz0J9afPveiGSTCuTz3eOOOyE0NPzsOHPWybo0DZC5pnj9ftCFHoo3MiS1VCqhAxvTtxT2r/Efr9vYTb8bC5/YH1+eG/chnIA6HeeP+BRt0f8c1rDl6HuRy8g1G5HXhWExdUgFfTCuk53Xgt7pSHvziX1mcILE5q/9Jy9HCJhPi0i+0SrVWNl8ubl8g3n5TIihTzYa/NskVcUUA9r4bf+Ph+MQ7N7xioSMnVDPUoCTgOwLOEH/RHTg5dm2jZoYlOGYGfYO5ISNyOcpTA9zWF5KkNO1MU1mGpO7CF9C1W9yes6OgpBWvHT2FwdQz0sYGBJOlqU6ttEq80IGQFTDg1WvaTLJPnjuAFeYkIMTcdbpUM/L2a5djE4xKHs6w9/lL24+gwsnNVYuBCAFimx/BY5pJxjRq0oCBlOPKA8I1xeqA/vhiq+BATaPlnqrqDxVv34ors7BcZP9ZaJQIHsTsoKcbwMKHw9dVVtgA7U/QDTx1bbVeGSVCRwvvkuNCzDAjf5pwTqJCFP+erWtFq404znkx/PwgGCT6tEPbwpK0y6Qr0nmQ6yc/JSHu7Mgz5uaF8wnXxz2za+XLLDaSie3MikAczsG8ExgGMa62aPUexcbjcs8XScN557yjByNGASq7YX/mSvNfNwtmv62EG9Q0eVU3ybxYMboN93pFfURS9t/xor21sq+Kf7lzDCWsQo71/dTyp9b2DZZRLEN1yJ9gV/g+ma7MvIUFzXpKmQhxb4/ulSnhIljpHWFG+He/3a+lP//GRwjb1Blqu+jm7gHk0lnjg3SC/xKngzkv9lgAAAAAAAAAAAAA", "data:image/webp;base64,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"];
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
  if (S.retiredTpl) {
    const was = S.retiredTpl;
    S.retiredTpl = "";
    persist();
    marinara.setTimeout(() => toast(`고른 배경 「${was}」이 빠져서 「${TPL[S.style.tpl]?.name || "비슷한 배경"}」로 바꿨어요`, 4200), 700);
  }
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
  useStoredTranslations([sec]).catch((e) => marinara.log.warn("번역문 불러오기 실패", e));
  UI.offVV = followViewport(root);
}

// iOS는 키보드가 떠도 100dvh가 줄지 않아서, 보이는 영역(visualViewport)에 창을 맞춘다
function followViewport(root) {
  const vv = window.visualViewport;
  if (!vv) return null;
  const fit = () => {
    const kb = vv.height < window.innerHeight * 0.8;
    root.classList.add("mxc-vv");
    root.classList.toggle("mxc-kb", kb);
    root.style.setProperty("--mxc-vh", `${Math.round(vv.height)}px`);
    root.style.setProperty("--mxc-vtop", `${Math.round(vv.offsetTop)}px`);
  };
  fit();
  vv.addEventListener("resize", fit);
  vv.addEventListener("scroll", fit);
  return () => { vv.removeEventListener("resize", fit); vv.removeEventListener("scroll", fit); };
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
marinara.log.info("발췌기 plus 0.13.0 준비됨");
// 처음 열 때 글꼴을 받느라 몇 초씩 걸리지 않게, 마리나라가 뜬 뒤 쉬는 틈에 미리 받아 둔다
marinara.setTimeout(() => idle(() => {
  const ids = new Set([S.style.font, S.style.nameFont, ...(S.style.stickers || []).filter((x) => x.type === "text").map((x) => x.font)]);
  for (const id of ids) ensureFont(id).catch(() => {});
}), 2000);
