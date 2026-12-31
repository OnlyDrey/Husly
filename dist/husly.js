// Husly 1.1.0 | MIT | https://github.com/OnlyDrey/husly
var Q=(v,t,i)=>()=>{if(i)throw i[0];try{return v&&(t=v(v=0)),t}catch(s){throw i=[s],s}};var Oi=(v,t)=>()=>{try{return t||v((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var It,Bt,de,Pe,Dt,Re,he,Ue,pe,me=Q(()=>{It=globalThis,Bt=It.ShadowRoot&&(It.ShadyCSS===void 0||It.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,de=Symbol(),Pe=new WeakMap,Dt=class{constructor(t,i,s){if(this._$cssResult$=!0,s!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=i}get styleSheet(){let t=this.o,i=this.t;if(Bt&&t===void 0){let s=i!==void 0&&i.length===1;s&&(t=Pe.get(i)),t===
void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Pe.set(i,t))}return t}toString(){return this.cssText}},Re=v=>new Dt(typeof v=="string"?v:v+"",void 0,de),he=(v,...t)=>{let i=v.length===1?v[0]:t.reduce((s,a,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+v[r+1],v[0]);return new Dt(
i,v,de)},Ue=(v,t)=>{if(Bt)v.adoptedStyleSheets=t.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let s=document.createElement("style"),a=It.litNonce;a!==void 0&&s.setAttribute("nonce",a),s.textContent=i.cssText,v.appendChild(s)}},pe=Bt?v=>v:v=>v instanceof CSSStyleSheet?(t=>{let i="";for(let s of t.cssRules)i+=s.cssText;return Re(i)})(v):v});var Ei,Mi,Di,Li,Hi,ji,Ft,We,Pi,Ri,Lt,ue,Be,Ie,lt,Vt=Q(()=>{me();me();({is:Ei,defineProperty:Mi,getOwnPropertyDescriptor:Di,getOwnPropertyNames:Li,getOwnPropertySymbols:Hi,getPrototypeOf:ji}=Object),Ft=globalThis,We=Ft.trustedTypes,Pi=We?We.emptyScript:"",Ri=Ft.reactiveElementPolyfillSupport,Lt=(v,t)=>v,ue={toAttribute(v,t){switch(t){case Boolean:v=v?Pi:null;break;case Object:case Array:v=v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){let i=v;switch(t){case Boolean:i=v!==null;break;case Number:
i=v===null?null:Number(v);break;case Object:case Array:try{i=JSON.parse(v)}catch{i=null}}return i}},Be=(v,t)=>!Ei(v,t),Ie={attribute:!0,type:String,converter:ue,reflect:!1,useDefault:!1,hasChanged:Be};Symbol.metadata??=Symbol("metadata"),Ft.litPropertyMetadata??=new WeakMap;lt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,i=Ie){if(i.state&&(i.attribute=
!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(t,i),!i.noAccessor){let s=Symbol(),a=this.getPropertyDescriptor(t,s,i);a!==void 0&&Mi(this.prototype,t,a)}}static getPropertyDescriptor(t,i,s){let{get:a,set:r}=Di(this.prototype,t)??{get(){return this[i]},set(o){this[i]=o}};return{get:a,set(o){let n=a?.call(this);r?.call(this,o),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.
get(t)??Ie}static _$Ei(){if(this.hasOwnProperty(Lt("elementProperties")))return;let t=ji(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Lt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Lt("properties"))){let i=this.properties,s=[...Li(i),...Hi(i)];for(let a of s)this.createProperty(a,i[a])}let t=this[Symbol.metadata];if(t!==null){let i=litPropertyMetadata.get(t);if(i!==void 0)
for(let[s,a]of i)this.elementProperties.set(s,a)}this._$Eh=new Map;for(let[i,s]of this.elementProperties){let a=this._$Eu(i,s);a!==void 0&&this._$Eh.set(a,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let i=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let a of s)i.unshift(pe(a))}else t!==void 0&&i.push(pe(t));return i}static _$Eu(t,i){let s=i.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){
super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,i=this.constructor.elementProperties;for(let s of i.keys())this.hasOwnProperty(s)&&(t.set(
s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ue(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,i,s){this._$AK(t,s)}_$ET(t,i){let s=this.constructor.elementProperties.
get(t),a=this.constructor._$Eu(t,s);if(a!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:ue).toAttribute(i,s.type);this._$Em=t,r==null?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(t,i){let s=this.constructor,a=s._$Eh.get(t);if(a!==void 0&&this._$Em!==a){let r=s.getPropertyOptions(a),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ue;this._$Em=a;let n=o.fromAttribute(i,r.type);this[a]=
n??this._$Ej?.get(a)??n,this._$Em=null}}requestUpdate(t,i,s,a=!1,r){if(t!==void 0){let o=this.constructor;if(a===!1&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??Be)(r,i)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,i,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,i,{useDefault:s,reflect:a,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??i??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||
s||(i=void 0),this._$AL.set(t,i)),a===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,r]of this._$Ep)this[a]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;
if(s.size>0)for(let[a,r]of s){let{wrapped:o}=r,n=this[a];o!==!0||this._$AL.has(a)||n===void 0||this.C(a,void 0,r,n)}}let t=!1,i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(i)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(i)}willUpdate(t){}_$AE(t){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){
return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(i=>this._$ET(i,this[i])),this._$EM()}updated(t){}firstUpdated(t){}};lt.elementStyles=[],lt.shadowRootOptions={mode:"open"},lt[Lt("elementProperties")]=new Map,lt[Lt("finalized")]=new Map,Ri?.({ReactiveElement:lt}),(Ft.reactiveElementVersions??=[]).push("2.1.2")});function Qe(v,t){if(!$e(v)||!v.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ve!==void 0?Ve.createHTML(t):t}function _t(v,t,i=v,s){if(t===it)return t;let a=s!==void 0?i._$Co?.[s]:i._$Cl,r=Pt(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),r===void 0?a=void 0:(a=new r(v),a._$AT(v,i,s)),s!==void 0?(i._$Co??=[])[s]=a:i._$Cl=a),a!==void 0&&(t=_t(v,a._$AS(v,t.values),a,s)),t}var fe,Fe,Kt,Ve,be,ct,ve,Ui,$t,jt,Pt,$e,Je,ge,Ht,Ke,Ge,bt,Ye,qe,Ze,_e,l,xe,es,
it,b,Xe,vt,ti,Rt,Gt,zt,xt,Yt,qt,Xt,Jt,ei,Wi,ii,wt=Q(()=>{fe=globalThis,Fe=v=>v,Kt=fe.trustedTypes,Ve=Kt?Kt.createPolicy("lit-html",{createHTML:v=>v}):void 0,be="$lit$",ct=`lit$${Math.random().toFixed(9).slice(2)}$`,ve="?"+ct,Ui=`<${ve}>`,$t=document,jt=()=>$t.createComment(""),Pt=v=>v===null||typeof v!="object"&&typeof v!="function",$e=Array.isArray,Je=v=>$e(v)||typeof v?.[Symbol.iterator]=="function",ge=`[ 	
\f\r]`,Ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ke=/-->/g,Ge=/>/g,bt=RegExp(`>|${ge}(?:([^\\s"'>=/]+)(${ge}*=${ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ye=/'/g,qe=/"/g,Ze=/^(?:script|style|textarea|title)$/i,_e=v=>(t,...i)=>({_$litType$:v,strings:t,values:i}),l=_e(1),xe=_e(2),es=_e(3),it=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Xe=new WeakMap,vt=$t.createTreeWalker($t,129);ti=(v,t)=>{let i=v.length-1,s=[],a,r=t===2?"<svg>":t===3?"<math>":"",o=Ht;for(let n=0;n<i;n++){let p=v[n],c,d,h=-1,g=0;for(;g<p.length&&(o.lastIndex=g,d=o.exec(p),d!==null);)g=o.lastIndex,o===Ht?d[1]==="!--"?o=Ke:d[1]!==void 0?o=Ge:
d[2]!==void 0?(Ze.test(d[2])&&(a=RegExp("</"+d[2],"g")),o=bt):d[3]!==void 0&&(o=bt):o===bt?d[0]===">"?(o=a??Ht,h=-1):d[1]===void 0?h=-2:(h=o.lastIndex-d[2].length,c=d[1],o=d[3]===void 0?bt:d[3]==='"'?qe:Ye):o===qe||o===Ye?o=bt:o===Ke||o===Ge?o=Ht:(o=bt,a=void 0);let m=o===bt&&v[n+1].startsWith("/>")?" ":"";r+=o===Ht?p+Ui:h>=0?(s.push(c),p.slice(0,h)+be+p.slice(h)+ct+m):p+ct+(h===-2?n:m)}return[Qe(v,r+(v[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},Rt=class v{constructor({strings:t,_$litType$:i},s){
let a;this.parts=[];let r=0,o=0,n=t.length-1,p=this.parts,[c,d]=ti(t,i);if(this.el=v.createElement(c,s),vt.currentNode=this.el.content,i===2||i===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(a=vt.nextNode())!==null&&p.length<n;){if(a.nodeType===1){if(a.hasAttributes())for(let h of a.getAttributeNames())if(h.endsWith(be)){let g=d[o++],m=a.getAttribute(h).split(ct),w=/([.?@])?(.*)/.exec(g);p.push({type:1,index:r,name:w[2],strings:m,ctor:w[1]==="."?Yt:w[1]==="?"?qt:w[1]===
"@"?Xt:xt}),a.removeAttribute(h)}else h.startsWith(ct)&&(p.push({type:6,index:r}),a.removeAttribute(h));if(Ze.test(a.tagName)){let h=a.textContent.split(ct),g=h.length-1;if(g>0){a.textContent=Kt?Kt.emptyScript:"";for(let m=0;m<g;m++)a.append(h[m],jt()),vt.nextNode(),p.push({type:2,index:++r});a.append(h[g],jt())}}}else if(a.nodeType===8)if(a.data===ve)p.push({type:2,index:r});else{let h=-1;for(;(h=a.data.indexOf(ct,h+1))!==-1;)p.push({type:7,index:r}),h+=ct.length-1}r++}}static createElement(t,i){
let s=$t.createElement("template");return s.innerHTML=t,s}};Gt=class{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:i},parts:s}=this._$AD,a=(t?.creationScope??$t).importNode(i,!0);vt.currentNode=a;let r=vt.nextNode(),o=0,n=0,p=s[0];for(;p!==void 0;){if(o===p.index){let c;p.type===2?c=new zt(r,r.nextSibling,this,t):p.type===1?c=new p.ctor(r,p.name,p.strings,this,t):p.type===6&&
(c=new Jt(r,this,t)),this._$AV.push(c),p=s[++n]}o!==p?.index&&(r=vt.nextNode(),o++)}return vt.currentNode=$t,a}p(t){let i=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++}},zt=class v{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,a){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,i=this._$AM;return i!==
void 0&&t?.nodeType===11&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=_t(this,t,i),Pt(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==it&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Je(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&Pt(this._$AH)?this._$AA.nextSibling.data=
t:this.T($t.createTextNode(t)),this._$AH=t}$(t){let{values:i,_$litType$:s}=t,a=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=Rt.createElement(Qe(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===a)this._$AH.p(i);else{let r=new Gt(a,this),o=r.u(this.options);r.p(i),this.T(o),this._$AH=r}}_$AC(t){let i=Xe.get(t.strings);return i===void 0&&Xe.set(t.strings,i=new Rt(t)),i}k(t){$e(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,s,a=0;for(let r of t)a===i.length?i.push(s=new v(this.O(jt()),
this.O(jt()),this,this.options)):s=i[a],s._$AI(r),a++;a<i.length&&(this._$AR(s&&s._$AB.nextSibling,a),i.length=a)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){let s=Fe(t).nextSibling;Fe(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},xt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,a,r){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=i,this._$AM=a,this.options=r,
s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=b}_$AI(t,i=this,s,a){let r=this.strings,o=!1;if(r===void 0)t=_t(this,t,i,0),o=!Pt(t)||t!==this._$AH&&t!==it,o&&(this._$AH=t);else{let n=t,p,c;for(t=r[0],p=0;p<r.length-1;p++)c=_t(this,n[s+p],i,p),c===it&&(c=this._$AH[p]),o||=!Pt(c)||c!==this._$AH[p],c===b?t=b:t!==b&&(t+=(c??"")+r[p+1]),this._$AH[p]=c}o&&!a&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(
this.name,t??"")}},Yt=class extends xt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},qt=class extends xt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},Xt=class extends xt{constructor(t,i,s,a,r){super(t,i,s,a,r),this.type=5}_$AI(t,i=this){if((t=_t(this,t,i,0)??b)===it)return;let s=this._$AH,a=t===b&&s!==b||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==b&&(s===b||a);a&&this.
element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Jt=class{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){_t(this,t)}},ei={M:be,P:ct,A:ve,C:1,L:ti,R:Gt,D:Je,V:_t,I:zt,H:xt,N:qt,U:Xt,B:Yt,F:Jt},Wi=fe.litHtmlPolyfillSupport;Wi?.(Rt,zt),(fe.
litHtmlVersions??=[]).push("3.3.3");ii=(v,t,i)=>{let s=i?.renderBefore??t,a=s._$litPart$;if(a===void 0){let r=i?.renderBefore??null;s._$litPart$=a=new zt(t.insertBefore(jt(),r),r,void 0,i??{})}return a._$AI(v),a}});var we,pt,Ii,si=Q(()=>{Vt();Vt();wt();wt();we=globalThis,pt=class extends lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ii(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){
super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return it}};pt._$litElement$=!0,pt.finalized=!0,we.litElementHydrateSupport?.({LitElement:pt});Ii=we.litElementPolyfillSupport;Ii?.({LitElement:pt});(we.litElementVersions??=[]).push("4.2.2")});var ai=Q(()=>{});var Zt=Q(()=>{Vt();wt();si();ai()});var dt,Qt,Ct,ye=Q(()=>{dt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Qt=v=>(...t)=>({_$litDirective$:v,values:t}),Ct=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,i,s){this._$Ct=t,this._$AM=i,this._$Ci=s}_$AS(t,i){return this.update(t,i)}update(t,i){return this.render(...i)}}});var Bi,ri,ni,oi,Tt,mt,Fi,te,li,ee,ke=Q(()=>{wt();({I:Bi}=ei),ri=v=>v,ni=v=>v.strings===void 0,oi=()=>document.createComment(""),Tt=(v,t,i)=>{let s=v._$AA.parentNode,a=t===void 0?v._$AB:t._$AA;if(i===void 0){let r=s.insertBefore(oi(),a),o=s.insertBefore(oi(),a);i=new Bi(r,o,v,v.options)}else{let r=i._$AB.nextSibling,o=i._$AM,n=o!==v;if(n){let p;i._$AQ?.(v),i._$AM=v,i._$AP!==void 0&&(p=v._$AU)!==o._$AU&&i._$AP(p)}if(r!==a||n){let p=i._$AA;for(;p!==r;){let c=ri(p).nextSibling;ri(s).insertBefore(p,a),
p=c}}}return i},mt=(v,t,i=v)=>(v._$AI(t,i),v),Fi={},te=(v,t=Fi)=>v._$AH=t,li=v=>v._$AH,ee=v=>{v._$AR(),v._$AA.remove()}});var Se,ci=Q(()=>{wt();ye();ke();Se=Qt(class extends Ct{constructor(v){if(super(v),v.type!==dt.PROPERTY&&v.type!==dt.ATTRIBUTE&&v.type!==dt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ni(v))throw Error("`live` bindings can only contain a single expression")}render(v){return v}update(v,[t]){if(t===it||t===b)return t;let i=v.element,s=v.name;if(v.type===dt.PROPERTY){if(t===i[s])return it}else if(v.type===dt.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(
s))return it}else if(v.type===dt.ATTRIBUTE&&i.getAttribute(s)===t+"")return it;return te(v),t}})});var di=Q(()=>{ci()});var hi,st,pi=Q(()=>{wt();ye();ke();hi=(v,t,i)=>{let s=new Map;for(let a=t;a<=i;a++)s.set(v[a],a);return s},st=Qt(class extends Ct{constructor(v){if(super(v),v.type!==dt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(v,t,i){let s;i===void 0?i=t:t!==void 0&&(s=t);let a=[],r=[],o=0;for(let n of v)a[o]=s?s(n,o):o,r[o]=i(n,o),o++;return{values:r,keys:a}}render(v,t,i){return this.dt(v,t,i).values}update(v,[t,i,s]){let a=li(v),{values:r,keys:o}=this.dt(t,i,s);if(!Array.isArray(a))
return this.ut=o,r;let n=this.ut??=[],p=[],c,d,h=0,g=a.length-1,m=0,w=r.length-1;for(;h<=g&&m<=w;)if(a[h]===null)h++;else if(a[g]===null)g--;else if(n[h]===o[m])p[m]=mt(a[h],r[m]),h++,m++;else if(n[g]===o[w])p[w]=mt(a[g],r[w]),g--,w--;else if(n[h]===o[w])p[w]=mt(a[h],r[w]),Tt(v,p[w+1],a[h]),h++,w--;else if(n[g]===o[m])p[m]=mt(a[g],r[m]),Tt(v,a[h],a[g]),g--,m++;else if(c===void 0&&(c=hi(o,m,w),d=hi(n,h,g)),c.has(n[h]))if(c.has(n[g])){let k=d.get(o[m]),$=k!==void 0?a[k]:null;if($===null){let u=Tt(
v,a[h]);mt(u,r[m]),p[m]=u}else p[m]=mt($,r[m]),Tt(v,a[h],$),a[k]=null;m++}else ee(a[g]),g--;else ee(a[h]),h++;for(;m<=w;){let k=Tt(v,p[w+1]);mt(k,r[m]),p[m++]=k}for(;h<=g;){let k=a[h++];k!==null&&ee(k)}return this.ut=o,te(v,p),it}})});var mi=Q(()=>{pi()});var gi,ui=Q(()=>{gi="data:font/woff2;base64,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"});var fi,bi=Q(()=>{Zt();fi=he`
  :host {
    --bg: #f4f5f7;
    --card: #fff;
    --ink: #1d2025;
    --mut: #5d6470;
    --line: #dfe2e7;
    --soft: #f0f2f4;
    --acc: #006fff;
    --accbg: #e6f0ff;
    --amb: #b86a00;
    --ambbg: #fff3df;
    --ambbar: #f5a623;
    --bad: #c9252d;
    --badbg: #fdebec;
    --good: #1b8a3d;
    --goodbar: #34b75c;
    --hum: #0d8296;
    display: block;
    background: var(--bg);
    color: var(--ink);
    font-family: "Husly Inter", system-ui, sans-serif;
    font-size: 14px;
    line-height: 1.4;
    font-feature-settings: "tnum", "cv11";
    min-height: calc(100vh - var(--header-height, 0px));
    -webkit-tap-highlight-color: transparent;
  }
  :host([dark]) {
    --bg: #111214;
    --card: #1a1c1f;
    --ink: #f4f5f6;
    --mut: #a0a5ad;
    --line: #2c2f34;
    --soft: #24272b;
    --acc: #4797ff;
    --accbg: #16293f;
    --amb: #ffb84d;
    --ambbg: #33270f;
    --ambbar: #f5a623;
    --bad: #ff7a80;
    --badbg: #3a1c1f;
    --good: #4cd07d;
    --goodbar: #38cc65;
    --hum: #4fc3d4;
  }
  * {
    box-sizing: border-box;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  button,
  select {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    cursor: pointer;
    text-align: left;
  }
  :focus-visible {
    outline: 2px solid var(--acc);
    outline-offset: 1px;
  }
  button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  ha-icon {
    --mdc-icon-size: 20px;
    display: inline-flex;
    width: 20px;
    height: 20px;
    flex: none;
  }
  .app {
    max-width: 1520px;
    margin: 0 auto;
  }
  main {
    padding: 18px 14px calc(92px + env(safe-area-inset-bottom));
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    min-height: 40px;
  }
  h1 {
    font-size: 22px;
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }
  header p {
    color: var(--mut);
    margin-top: 2px;
    font-size: 13px;
  }
  header p::first-letter {
    text-transform: uppercase;
  }
  h2 {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  h2 ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    color: var(--mut);
  }
  .head {
    gap: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 44px;
    margin-top: 10px;
  }
  nav {
    position: fixed;
    z-index: 5;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    background: var(--card);
    border-top: 1px solid var(--line);
    padding: 4px 6px calc(4px + env(safe-area-inset-bottom) * 0.6);
    box-shadow: 0 -8px 24px rgb(0 0 0/0.18);
  }
  nav button {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    height: 52px;
    border-radius: 8px;
    color: var(--mut);
    font-size: 11px;
    font-weight: 500;
  }
  nav button ha-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
  }
  nav button[aria-current] {
    color: var(--acc);
    font-weight: 600;
  }
  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
  }
  .stack {
    display: grid;
    gap: 8px;
    align-content: start;
  }
  .chips {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    margin: 0 -14px;
    padding: 2px 14px;
    scrollbar-width: none;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
  .chip {
    display: flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
    height: 40px;
    padding: 0 12px 0 10px;
    border-radius: 8px;
    background: var(--card);
    border: 1px solid var(--line);
    font-weight: 500;
    font-size: 13px;
  }
  .chip ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    color: var(--mut);
  }
  .chip.warm ha-icon,
  .chip.warn ha-icon {
    color: var(--amb);
  }
  .chip.warn {
    border-color: color-mix(in srgb, var(--ambbar) 55%, var(--line));
  }
  .chip.bad {
    background: var(--badbg);
    border-color: color-mix(in srgb, var(--bad) 45%, transparent);
    color: var(--bad);
  }
  .chip.bad ha-icon {
    color: inherit;
  }
  .chips.quick {
    margin-top: 6px;
  }
  .quick .chip {
    color: var(--acc);
  }
  .quick .chip ha-icon {
    color: inherit;
  }
  .quick .chip.ran {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--card);
  }
  .cols {
    display: flex;
    flex-direction: column;
  }
  .cols > div > .head:first-child,
  .cols > aside > .head:first-child {
    margin-top: 4px;
  }
  .cols > aside > .hero:first-child {
    margin-top: 8px;
  }
  :host([size="s"]) aside:not(:empty),
  :host([size="m"]) aside:not(:empty) {
    margin-top: 14px;
  }
  .tools {
    display: flex;
    gap: 6px;
  }
  .tb {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 10px;
    border-radius: 8px;
    color: var(--mut);
    font-size: 13px;
    font-weight: 500;
  }
  .tb ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .tb[aria-pressed="true"] {
    color: var(--acc);
    background: var(--accbg);
  }
  .floor {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 36px;
    margin-top: 8px;
  }
  .floor:first-of-type {
    margin-top: 0;
  }
  h3 {
    font-size: 13px;
    font-weight: 500;
    color: var(--mut);
  }
  .rooms {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .room {
    position: relative;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 8px 10px 11px 12px;
    display: flex;
    flex-direction: column;
  }
  .room .open {
    position: absolute;
    inset: 0;
    border-radius: 10px;
  }
  .rt {
    min-height: 44px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .rt .tog {
    position: relative;
    z-index: 1;
  }
  .rt .ri {
    width: 26px;
    height: 40px;
    background: none;
    border: 0;
    justify-content: start;
  }
  .room.on .rt .ri {
    color: var(--amb);
  }
  .rn {
    font-weight: 600;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rm {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 5px;
    min-height: 20px;
    font-size: 13px;
    color: var(--mut);
  }
  .rm span {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    white-space: nowrap;
  }
  .rm ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .rm .big-t {
    color: var(--ink);
    font-weight: 600;
  }
  .rm .big-t ha-icon {
    color: var(--acc);
  }
  .rm .hu ha-icon {
    color: var(--hum);
  }
  .rm span + .li {
    margin-left: auto;
  }
  .rm .li {
    color: var(--amb);
    font-weight: 600;
  }
  .ri {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--soft);
    color: var(--mut);
    flex: none;
  }
  .ri.act {
    color: var(--acc);
  }
  .ri.hot {
    color: var(--amb);
    background: var(--ambbg);
  }
  .tog {
    width: 42px;
    height: 44px;
    flex: none;
    display: grid;
    place-items: center;
  }
  .tog i {
    width: 40px;
    height: 24px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--mut) 45%, var(--card));
    position: relative;
    transition: background 0.15s;
  }
  .tog i::after {
    content: "";
    position: absolute;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    top: 3px;
    left: 3px;
    transition: transform 0.15s;
  }
  .tog[aria-checked="true"] i {
    background: var(--acc);
  }
  .tog[aria-checked="true"] i::after {
    transform: translateX(16px);
  }
  .tog ha-icon {
    position: absolute;
    z-index: 1;
    top: 6px;
    --mdc-icon-size: 12px;
    width: 12px;
    height: 12px;
    color: #5d6470;
  }
  .tog .off {
    left: 6px;
  }
  .tog .on {
    right: 6px;
    color: #0058cc;
    opacity: 0;
  }
  .tog[aria-checked="true"] .on {
    opacity: 1;
  }
  .tog[aria-checked="true"] .off {
    opacity: 0;
  }
  .hero {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 14px;
    margin-top: 8px;
    position: relative;
  }
  .heroTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--mut);
    font-weight: 500;
    min-height: 22px;
    font-size: 13px;
  }
  .link {
    display: inline-flex;
    align-items: center;
    font-weight: 500;
    font-size: 13px;
    color: var(--acc);
    min-height: 44px;
    margin: -10px 0;
  }
  .link ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .nums {
    display: flex;
    gap: 26px;
    margin-top: 2px;
  }
  .nums strong {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.25;
  }
  .nums strong ha-icon {
    color: var(--mut);
    margin-right: 5px;
    vertical-align: -1px;
  }
  .nums span {
    color: var(--mut);
    margin-left: 5px;
    font-weight: 500;
    font-size: 13px;
  }
  .read {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-top: 12px;
    color: var(--mut);
    font-weight: 500;
    font-size: 13px;
  }
  .read b {
    font-size: 17px;
    font-weight: 600;
    color: var(--ink);
  }
  .plot {
    position: relative;
    height: 136px;
    margin: 12px 0 0 32px;
  }
  .grid span {
    position: absolute;
    left: 0;
    right: 0;
    border-top: 1px dashed var(--line);
  }
  .grid span:first-child {
    border-top-style: solid;
  }
  .grid em {
    position: absolute;
    right: calc(100% + 8px);
    top: -9px;
    font-style: normal;
    font-size: 11px;
    color: var(--mut);
  }
  .bars {
    position: absolute;
    inset: 0;
    display: flex;
    touch-action: pan-y;
    cursor: pointer;
  }
  .bars i {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0 1px;
  }
  .bars s {
    display: block;
    width: 100%;
    border-radius: 2px 2px 0 0;
    background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--mut) 45%, transparent) 0 2px, transparent 2px 5px);
  }
  .bars s + u {
    border-radius: 0;
  }
  .bars u {
    display: block;
    width: 100%;
    border-radius: 2px 2px 0 0;
    background: var(--acc);
  }
  .bars .past u {
    opacity: 0.35;
  }
  .bars .cheap u {
    background: var(--goodbar);
  }
  .bars .sel u {
    background: var(--ink);
    opacity: 1;
  }
  .axis {
    display: flex;
    margin: 6px 0 0 32px;
    font-size: 11px;
    color: var(--mut);
  }
  .axis span {
    flex: 1;
    width: 0;
    white-space: nowrap;
  }
  .facts {
    display: flex;
    gap: 10px;
    margin-top: 12px;
  }
  .facts div {
    flex: 1;
  }
  .facts span,
  .facts em {
    display: block;
    font-size: 12px;
    color: var(--mut);
    font-style: normal;
  }
  .facts b {
    font-weight: 600;
    font-size: 14px;
  }
  .note {
    font-size: 13px;
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--goodbar);
    flex: none;
  }
  .tm {
    padding: 2px 14px 14px;
  }
  .tm + .card,
  .hero + .card {
    margin-top: 8px;
  }
  .meterbox {
    padding: 14px;
  }
  .meterbox .facts {
    margin: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .meterbox .facts b {
    font-size: 19px;
    letter-spacing: -0.02em;
  }
  .filter {
    display: flex;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 3px;
  }
  .filter button {
    flex: 1;
    min-width: 0;
    height: 40px;
    border-radius: 7px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-weight: 500;
    font-size: 13px;
    color: var(--mut);
  }
  .filter em {
    font-style: normal;
    font-size: 12px;
    opacity: 0.85;
  }
  .filter [aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
    font-weight: 600;
  }
  .subs {
    margin-bottom: 12px;
  }
  .subpage > :first-child {
    margin-top: 0;
  }
  .filter.mini {
    margin: 0 0 6px;
  }
  .filter.mini button {
    white-space: nowrap;
    flex: none;
    height: 34px;
    padding: 0 12px;
  }
  .lights {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .light {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    height: 66px;
    padding: 0 0 4px 6px;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .light::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 4px;
    background: var(--soft);
  }
  .light::before {
    content: "";
    position: absolute;
    z-index: 1;
    left: 0;
    bottom: 0;
    height: 4px;
    width: var(--v);
    background: var(--ambbar);
    transition: width 0.2s;
  }
  .light.drag::before {
    transition: none;
    height: 100%;
    opacity: 0.25;
  }
  .light > * {
    position: relative;
  }
  .ico {
    width: 42px;
    height: 44px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    color: var(--mut);
    flex: none;
  }
  .light.on .ico {
    color: var(--amb);
  }
  .txt {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0 10px 0 4px;
  }
  .txt b,
  .grow b {
    display: block;
    font-weight: 600;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .txt b {
    font-size: 13px;
  }
  .txt span,
  .grow span {
    font-size: 12.5px;
    color: var(--mut);
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .list {
    padding: 0 12px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 11px;
    min-height: 58px;
    padding: 7px 0;
  }
  .row + .row {
    border-top: 1px solid var(--line);
  }
  .grow {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    align-content: center;
  }
  .grow .hot {
    color: var(--amb);
  }
  .seg,
  .step {
    display: flex;
    align-items: center;
    border: 1px solid var(--line);
    background: var(--soft);
    border-radius: 8px;
    flex: none;
  }
  .seg button,
  .step button {
    width: 40px;
    height: 42px;
    display: grid;
    place-items: center;
  }
  .seg button + button {
    border-left: 1px solid var(--line);
  }
  .step b {
    min-width: 44px;
    text-align: center;
    font-weight: 600;
    white-space: nowrap;
  }
  .step small {
    font-weight: 500;
    color: var(--mut);
  }
  .pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 42px;
    padding: 0 13px;
    border-radius: 8px;
    background: var(--soft);
    border: 1px solid var(--line);
    font-weight: 500;
    font-size: 13px;
    flex: none;
  }
  .pill ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  header .pill {
    background: var(--card);
  }
  .pill.pri {
    background: var(--acc);
    border-color: var(--acc);
    color: #fff;
  }
  :host([dark]) .pill.pri {
    color: #06182e;
  }
  .both {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }
  .both .pill {
    flex: 1;
    background: var(--card);
  }
  .meter {
    display: block;
    height: 4px;
    border-radius: 2px;
    background: var(--soft);
    margin-top: 7px;
    position: relative;
    overflow: hidden;
  }
  .meter::after {
    content: "";
    position: absolute;
    inset: 0;
    width: var(--w);
    background: var(--acc);
    border-radius: 2px;
  }
  .tag {
    font-size: 13px;
    font-weight: 600;
    color: var(--mut);
  }
  .tag.bad {
    color: var(--bad);
  }
  .good .meter::after {
    background: var(--goodbar);
  }
  .good .ri {
    color: var(--good);
  }
  .warn .meter::after {
    background: var(--ambbar);
  }
  .warn .ri,
  .warn .tag {
    color: var(--amb);
  }
  .crit .meter::after {
    background: var(--bad);
  }
  .crit .ri {
    background: var(--badbg);
  }
  .crit .ri,
  .crit .tag {
    color: var(--bad);
  }
  .dial .ring {
    position: relative;
    max-width: 230px;
    margin: 4px auto 0;
  }
  .ring > svg {
    display: block;
    width: 100%;
  }
  .ring > svg path {
    fill: none;
    stroke-width: 8;
    stroke-linecap: round;
  }
  .ring > svg .trk {
    stroke: var(--soft);
  }
  .ring > svg .val {
    stroke: var(--acc);
  }
  .ring > svg circle {
    fill: var(--card);
    stroke: var(--acc);
    stroke-width: 4;
  }
  .mid {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
    padding-top: 4px;
  }
  .mid strong {
    font-size: 42px;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1;
  }
  .mid span {
    color: var(--mut);
    margin-top: 6px;
    font-size: 13px;
  }
  .pm {
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 8px;
  }
  .pm button {
    width: 44px;
    height: 42px;
    border-radius: 8px;
    background: var(--soft);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
  }
  .modes {
    display: flex;
    gap: 6px;
    margin-top: 16px;
  }
  .modes button {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 8px 0;
    border-radius: 8px;
    border: 1px solid var(--line);
    color: var(--mut);
    font-size: 11.5px;
    font-weight: 500;
  }
  .modes [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
  }
  .temps {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .temp {
    padding: 11px 12px;
    display: block;
  }
  .temp > span {
    color: var(--mut);
    font-weight: 500;
    font-size: 13px;
  }
  .temp div {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .temp strong {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .temp em {
    font-style: normal;
    color: var(--mut);
    font-size: 13px;
  }
  .spark {
    display: block;
    width: 100%;
    height: 28px;
    margin-top: 6px;
  }
  .spark polyline {
    fill: none;
    stroke: var(--acc);
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .spark.hum polyline {
    stroke: var(--hum);
  }
  .charts {
    display: grid;
    gap: 8px;
  }
  :host([size="m"]) .charts,
  :host([size="l"]) .charts {
    grid-template-columns: 1fr 1fr;
  }
  .chart {
    --c: var(--acc);
    padding: 10px 14px 14px;
    min-width: 0;
  }
  .chart.hum {
    --c: var(--hum);
  }
  .ct {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .ct b {
    font-weight: 600;
  }
  .chart .read {
    margin-top: 2px;
  }
  .chart .read b {
    font-size: 20px;
  }
  .line {
    position: absolute;
    inset: 0;
    touch-action: pan-y;
    cursor: crosshair;
  }
  .line svg {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }
  .line polyline {
    fill: none;
    stroke: var(--c);
    stroke-width: 1.75;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .line polygon {
    fill: var(--c);
    opacity: 0.13;
  }
  .cur {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--mut);
  }
  .pt {
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px 0 0 -5px;
    border-radius: 50%;
    background: var(--c);
    border: 2px solid var(--card);
  }
  .marks {
    position: relative;
    height: 16px;
    margin: 6px 0 0 32px;
    font-size: 11px;
    color: var(--mut);
  }
  .marks span {
    position: absolute;
    transform: translateX(-50%);
  }
  .wait {
    color: var(--mut);
    padding: 24px 0;
    text-align: center;
  }
  .media {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px;
  }
  .media img,
  .art {
    width: 46px;
    height: 46px;
    border-radius: 6px;
    object-fit: cover;
    flex: none;
    background: var(--soft);
    display: grid;
    place-items: center;
  }
  .rnd {
    width: 42px;
    height: 42px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    flex: none;
  }
  .rnd.pri {
    background: var(--accbg);
    color: var(--acc);
  }
  .back {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .back .rnd {
    background: var(--card);
    border: 1px solid var(--line);
  }
  .cams {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px;
  }
  @media (max-width: 699px) {
    .cams.large {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .cam {
    position: relative;
    aspect-ratio: 16/10;
    border: 1px solid var(--line);
    border-radius: 10px;
    overflow: hidden;
    background: #000;
  }
  .cam img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cam span {
    position: absolute;
    left: 6px;
    bottom: 6px;
    background: rgb(0 0 0/0.7);
    color: #fff;
    border-radius: 5px;
    padding: 3px 8px;
    font-size: 12px;
    font-weight: 500;
  }
  .big {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 11px 12px;
  }
  .big .ri {
    color: var(--good);
  }
  .big.bad .ri,
  .isopen .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .big.bad .grow span {
    color: var(--bad);
  }
  .field {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 42px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--soft);
    flex: none;
  }
  .field:focus-within {
    outline: 2px solid var(--acc);
  }
  .field input {
    width: 84px;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    text-align: right;
    padding: 0;
  }
  .field span {
    color: var(--mut);
  }
  select {
    font-size: 16px;
    height: 42px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--soft);
    padding: 0 10px;
    font-weight: 500;
    max-width: 170px;
  }
  option {
    color: #1d2025;
    background: #fff;
  }
  .empty {
    color: var(--mut);
    padding: 44px 0;
    text-align: center;
  }
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 9;
    background: rgb(0 0 0/0.6);
    display: grid;
    place-items: end center;
    padding: 14px 14px calc(20px + env(safe-area-inset-bottom));
  }
  .dlg {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 18px;
    width: 100%;
    max-width: 400px;
  }
  .dlg p {
    font-size: 16px;
    font-weight: 600;
  }
  .dlg div {
    display: flex;
    gap: 8px;
    margin-top: 18px;
  }
  .dlg .pill {
    flex: 1;
    height: 46px;
    font-size: 14px;
  }
  :host([size="s"]) .hide-s {
    display: none;
  }
  :host([size="m"]) main,
  :host([size="l"]) main {
    padding: 22px 24px 36px;
  }
  :host([size="m"]) .app,
  :host([size="l"]) .app {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
  }
  :host([size="m"]) nav,
  :host([size="l"]) nav {
    position: sticky;
    top: var(--top, var(--header-height, 0px));
    inset-inline: 0;
    bottom: auto;
    height: calc(100vh - var(--top, var(--header-height, 0px)));
    flex-direction: column;
    justify-content: flex-start;
    gap: 4px;
    padding: 14px 6px;
    border-top: 0;
    border-right: 1px solid var(--line);
    box-shadow: none;
  }
  :host([size="m"]) nav button,
  :host([size="l"]) nav button {
    flex: none;
    height: 56px;
  }
  :host([size="m"]) nav button[aria-current],
  :host([size="l"]) nav button[aria-current] {
    background: var(--accbg);
  }
  :host([size="m"]) .chips,
  :host([size="l"]) .chips {
    flex-wrap: wrap;
    margin-inline: 0;
    padding-inline: 0;
  }
  :host([size="m"]) .rooms,
  :host([size="l"]) .rooms,
  :host([size="m"]) .temps,
  :host([size="l"]) .temps {
    grid-template-columns: repeat(auto-fill, minmax(172px, 1fr));
  }
  :host([size="m"]) .lights,
  :host([size="l"]) .lights {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  :host([size="m"]) .filter,
  :host([size="l"]) .filter {
    max-width: 480px;
  }
  :host([size="m"]) .narrow,
  :host([size="l"]) .narrow {
    max-width: 680px;
  }
  :host([size="l"]) .cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 370px;
    gap: 0 20px;
    align-items: start;
  }
  :host([size="l"]) .duo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: start;
  }
  .duo .hero {
    margin-top: 0;
  }
  :host([size="l"]) .duo > div > .head:first-child {
    margin-top: -6px;
  }
  .narrow > .head:first-child {
    margin-top: 0;
  }
  :host([size="m"]) .scrim,
  :host([size="l"]) .scrim {
    place-items: center;
  }
  .u {
    display: contents;
  }
  .narrow > .u:first-child > .head:first-child {
    margin-top: 0;
  }
  /* Tablet width and up */
  :host([size="m"]),
  :host([size="l"]) {
    min-height: calc(100vh - var(--top, var(--header-height, 0px)));
  }
  :host([size="m"]) .app,
  :host([size="l"]) .app {
    max-width: none;
    margin: 0;
  }
  :host([size="m"]) main,
  :host([size="l"]) main {
    width: 100%;
    max-width: 1640px;
    margin: 0 auto;
    box-sizing: border-box;
  }
  /* Large screens only */
  :host([size="l"]) main {
    padding: 24px 32px 40px;
  }
  :host([size="l"]) .mas {
    max-width: none;
    columns: 2;
    column-gap: 24px;
  }
  :host([size="l"]) .mas > .u {
    display: block;
    break-inside: avoid;
    padding-bottom: 10px;
  }
  :host([size="l"]) .mas > .u > .head:first-child {
    margin-top: 0;
  }
  :host([size="l"]) .temps {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
  :host([size="l"]) .cols {
    grid-template-columns: minmax(0, 1fr) 390px;
    gap: 0 24px;
  }
  :host([size="l"]) aside {
    display: grid;
    gap: 12px;
  }
  :host([size="l"]) aside > div:not(:has(*)) {
    display: none;
  }
  :host([size="l"]) aside .hp,
  :host([size="l"]) aside .head {
    margin-top: 0;
  }
  :host([size="l"]) .hero {
    margin-top: 0;
  }
  :host([size="l"]) .duo > div > .head:first-child {
    min-height: 51px;
  }
  @media (max-width: 1320px) {
    :host([size="l"]) .wr .wi {
      --mdc-icon-size: 18px;
      width: 18px;
      height: 18px;
    }
    .wr span,
    .wp b,
    .regn em {
      font-size: 12px !important;
    }
    .tk {
      padding: 12px !important;
      gap: 11px !important;
    }
    .sf {
      grid-template-columns: 1fr 1fr !important;
    }
  }
  :host([size="l"]) header:has(.ava) {
    gap: 20px;
  }
  :host([size="l"]) header > .chips {
    flex: 1;
    justify-content: flex-end;
    padding: 0;
  }
  .tkk {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) repeat(auto-fit, minmax(0, 1fr));
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 12px;
    margin-bottom: 12px;
  }
  .tkk {
    grid-template-columns: none;
  }
  .tkk > .vr2 {
    grid-column: span 2;
  }
  .tk {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    min-height: 88px;
    text-align: left;
    min-width: 0;
  }
  .tki {
    display: flex;
    gap: 5px;
    color: var(--mut);
    flex: none;
  }
  .tki ha-icon {
    --mdc-icon-size: 28px;
    width: 28px;
    height: 28px;
  }
  .vr2 .tki ha-icon {
    --mdc-icon-size: 42px;
    width: 42px;
    height: 42px;
  }
  .tki .rd {
    width: 34px;
    height: 34px;
  }
  .tkt {
    display: grid;
    gap: 1px;
    min-width: 0;
  }
  .tkt > span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .tkt b {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .tkt em {
    font-style: normal;
    font-size: 13px;
    color: var(--mut);
  }
  .tkt b,
  .tkt > em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .vr2 .tkt em {
    color: var(--ink);
  }
  .tkt i {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-style: normal;
    color: var(--amb);
    font-weight: 550;
    margin-left: 14px;
    vertical-align: top;
  }
  .tkt i ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .tk.near:not(.waste) .tki {
    color: var(--acc);
  }
  .tk.p-low .tki {
    color: var(--good);
  }
  .tk.p-mid .tki,
  .tk:not([class*="p-"]) .none {
    color: var(--amb);
  }
  .tk.p-high .tki {
    color: var(--bad);
  }
  :host([size="l"]) main > .chips.quick {
    margin: 0 0 10px;
    padding: 0;
  }
  .vk {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 12px;
  }
  .vk.en {
    grid-template-columns: minmax(0, 1fr);
  }
  .vkk {
    padding: 4px 16px 10px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    container-type: inline-size;
  }
  .vg {
    flex: 1;
    display: grid;
  }
  .vkk .kg {
    grid-template-rows: minmax(84px, 1fr) 20px;
  }
  .vkk .row {
    border: 0;
    min-height: 58px;
    padding-bottom: 4px;
  }
  .vkk .ri.cold {
    color: var(--hum);
  }
  .vkk .grow .hot {
    color: var(--amb);
  }
  .kn {
    display: flex;
    gap: 22px;
    align-items: flex-start;
    margin: 10px 0 2px;
  }
  .kn div {
    display: grid;
  }
  .vkk .kn div {
    text-align: right;
  }
  .kn strong {
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin-right: auto;
  }
  .kn b {
    font-size: 14px;
    font-weight: 600;
  }
  .kn span {
    font-size: 12px;
    color: var(--mut);
  }
  .kp {
    cursor: crosshair;
    touch-action: pan-y;
  }
  .kp::after {
    content: "";
    position: absolute;
    inset: -6px 0 -22px;
  }
  .kv1 {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--ink);
    opacity: 0.5;
  }
  .kpt {
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px;
    border-radius: 50%;
    background: var(--tmp);
    border: 2px solid var(--card);
  }
  .kx p {
    position: absolute;
    top: 3px;
    margin: 0;
    display: flex;
    gap: 8px;
    white-space: nowrap;
    color: var(--mut);
    font-size: 12px;
  }
  .kx p span {
    position: static;
    transform: none;
  }
  .kx p .t {
    color: var(--ink);
    font-weight: 600;
  }
  .kd {
    display: flex;
    align-items: center;
    margin-left: auto;
  }
  .kl .kd em {
    margin: 0;
    min-width: 112px;
    text-align: center;
  }
  .kd button {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--mut);
  }
  .kd button:hover {
    background: var(--soft);
  }
  .kd button:disabled {
    opacity: 0.3;
    background: none;
  }
  .kd ha-icon {
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .kg {
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr);
    grid-template-rows: 76px 20px;
  }
  .ky {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 11.5px;
    color: var(--mut);
  }
  .ky em {
    font-style: normal;
    line-height: 1;
    margin: -5px 0;
  }
  .kp {
    position: relative;
    border-top: 1px dashed var(--line);
    border-bottom: 1px solid var(--line);
  }
  .kp svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .kp polyline {
    fill: none;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .kp .tp {
    stroke: var(--tmp);
    stroke-width: 2.25;
  }
  .kp .ml {
    stroke: var(--ink);
    stroke-width: 1.5;
    stroke-dasharray: 5 5;
    opacity: 0.65;
  }
  .kp i {
    position: absolute;
    bottom: 0;
    background: var(--ambbar);
    opacity: 0.4;
    border-radius: 2px 2px 0 0;
  }
  .kp s {
    position: absolute;
    top: 0;
    bottom: 0;
    background: var(--ambbar);
    opacity: 0.22;
  }
  .kp s.cooling {
    background: var(--hum);
  }
  .kx {
    grid-column: 2;
    position: relative;
    font-size: 11.5px;
    color: var(--mut);
  }
  .kx span {
    position: absolute;
    top: 6px;
    transform: translateX(-50%);
  }
  .kl {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 12px 2px 10px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .kl span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .kl i {
    width: 16px;
    border-top: 2.5px solid var(--tmp);
  }
  .kl .ml i {
    border-top: 2px dashed var(--ink);
    opacity: 0.65;
  }
  .kl .wt2 i {
    height: 10px;
    width: 10px;
    border: 0;
    border-radius: 2px;
    background: var(--ambbar);
    opacity: 0.55;
  }
  .kl em {
    margin-left: auto;
    font-style: normal;
  }
  .vkk .wait {
    padding: 28px 0;
  }
  .kv {
    display: flex;
    gap: 8px;
    margin: 4px 0 0;
  }
  .km {
    display: flex;
    flex: 1;
    border: 1px solid var(--line);
    background: var(--soft);
    border-radius: 11px;
    padding: 2px;
  }
  .km button {
    flex: 1;
    min-width: 34px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 9px;
    color: var(--mut);
  }
  .km ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .km [aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
    box-shadow: inset 0 0 0 1px var(--acc);
  }
  .kv label {
    position: relative;
    color: var(--mut);
  }
  .kv label ha-icon {
    position: absolute;
    left: 9px;
    top: 12px;
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
    pointer-events: none;
  }
  .kv select {
    height: 42px;
    width: 104px;
    max-width: none;
    padding: 0 2px 0 30px;
    border-radius: 11px;
    font-size: 13px;
    color: var(--ink);
  }

  .mt {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 8px 24px;
  }
  .mini .nums {
    margin: 0;
  }
  .mf {
    display: flex;
    gap: 26px;
  }
  .mf div {
    display: grid;
    gap: 1px;
  }
  .mf span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .mf b {
    font-size: 15px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  :host([size="l"]) .mf div {
    text-align: right;
  }
  .mb {
    margin-top: 14px;
  }
  .mb .bars {
    position: static;
    height: 84px;
  }
  :host([size="l"]) .mb .bars {
    height: 116px;
  }
  .mb .axis {
    margin: 5px 0 0;
  }
  .mn {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin-top: 10px;
  }
  .mn p {
    margin: 0;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  button.ri {
    position: relative;
    border: 0;
    padding: 0;
  }
  button.ri::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  button.fi {
    border: 0;
    padding: 0;
  }
  .sorter .grow b ha-icon {
    --mdc-icon-size: 14px;
    width: 14px;
    height: 14px;
    margin-left: 6px;
    color: var(--mut);
    vertical-align: -1px;
  }
  .sorter button.grow {
    text-align: left;
  }
  .sheet {
    background: var(--card);
    border: 1px solid var(--line);
    width: 100%;
  }
  .sheet.broad {
    max-width: 620px;
  }
  .sheet header .filter {
    margin: 0;
  }
  .fe {
    display: grid;
    gap: 6px;
    margin-bottom: 14px;
  }
  .fe span {
    font-size: 13px;
    color: var(--mut);
  }
  .fe input,
  .fe select {
    height: 48px;
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    border-radius: 12px;
    border: 1px solid var(--mut);
    background: var(--soft);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    padding: 0 12px;
  }
  .fe input::placeholder {
    color: var(--mut);
  }
  .kn2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .sheet .card {
    border: 0;
    padding: 0;
    background: none;
  }
  .sheet dl {
    margin-top: 14px;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  .appv {
    max-width: 460px;
    max-height: min(86vh, 760px);
    display: flex;
    flex-direction: column;
    padding: 16px 0 0;
    border-radius: 20px;
    overflow: hidden;
  }
  .appv header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    padding: 0 16px 14px;
  }
  .appv .fi.lit {
    background: var(--accbg);
    color: var(--acc);
  }
  .an {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 1px;
  }
  .an b {
    font-size: 17px;
    font-weight: 600;
  }
  .an span {
    font-size: 13.5px;
    color: var(--mut);
  }
  .appv .ar {
    overflow-y: auto;
    padding: 0 16px 14px;
    display: grid;
    gap: 0;
    align-content: start;
  }
  .appv p {
    margin: 0;
    font-size: 14px;
    font-weight: 400;
  }
  .appv h3 {
    margin: 20px 0 4px;
    font-size: 13px;
    font-weight: 600;
    color: var(--mut);
  }
  .ag {
    background: var(--accbg);
    border-radius: 14px;
    padding: 14px;
    margin-bottom: 12px;
  }
  .appv .ag p {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }
  .ag strong {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .ag .prog {
    height: 6px;
    margin-top: 10px;
    background: color-mix(in srgb, var(--acc) 22%, transparent);
  }
  .appv dl {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(125px, 1fr));
    gap: 8px;
  }
  .appv dl span {
    background: var(--soft);
    border-radius: 12px;
    padding: 10px 12px;
  }
  .appv dt {
    font-size: 12.5px;
    color: var(--mut);
  }
  .appv dd {
    margin: 2px 0 0;
    font-size: 15px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .appv .attention dd,
  .appv .av {
    color: var(--amb);
  }
  .appv .av {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--ambbg);
    border-radius: 12px;
    padding: 10px 12px;
    margin-bottom: 8px;
    font-weight: 500;
  }
  .appv .al {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
  }
  .appv .al + .al {
    border-top: 1px solid var(--line);
  }
  .al b {
    font-weight: 550;
    min-width: 76px;
  }
  .al > span {
    color: var(--mut);
    flex: 1;
  }
  .al em {
    font-style: normal;
    font-variant-numeric: tabular-nums;
  }
  .al .tog {
    margin-left: auto;
  }
  .appv .ak {
    color: var(--mut);
    padding: 8px 0;
  }
  .appv .pill {
    height: 46px;
    margin-top: 16px;
  }
  .appv .link {
    min-height: 44px;
    margin-top: 8px;
    justify-self: start;
  }
  .ad {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 8px;
    align-items: end;
    margin-top: 6px;
  }
  .ad span {
    display: grid;
    justify-items: center;
    gap: 4px;
  }
  .ad em {
    font-style: normal;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .ad i {
    width: 100%;
    background: var(--acc);
    border-radius: 4px 4px 0 0;
  }
  .ad small {
    font-size: 12px;
    color: var(--mut);
  }
  .kp .ar {
    fill: var(--tmp);
    opacity: 0.1;
    stroke: none;
  }
  .km button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
  }
  .kv {
    flex-wrap: wrap;
  }
  .km {
    flex: 1 0 100%;
  }
  .kv label {
    flex: 1;
  }
  .vkk .kv select {
    width: 100%;
  }
  @container (min-width:600px) {
    .km {
      flex: 1;
    }
    .kv label {
      flex: none;
    }
    .vkk .kv select {
      width: 128px;
    }
  }
  .pil {
    display: inline-block;
    height: 17px;
    margin-left: 3px;
    vertical-align: -4px;
    transition: transform 0.2s;
  }
  .pil ha-icon {
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
    display: block;
  }
  .ri.safe {
    color: var(--good);
  }
  .pil.flipped {
    transform: rotate(180deg);
  }
  .expanded {
    padding: 2px 0 8px;
  }
  .expanded .kn {
    justify-content: space-between;
    gap: 12px;
    margin: 2px 0 14px;
  }
  .expanded .kn strong {
    margin: 0;
  }
  .expanded .kl {
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 8px 0 0;
  }
  .expanded .kd {
    order: -1;
    width: 100%;
    margin: 0;
    justify-content: space-between;
  }
  .expanded .kd button {
    width: 44px;
    height: 44px;
  }
  .expanded .link {
    min-height: 44px;
  }
  .expanded .src {
    margin: 8px 0 0;
  }
  .expanded + .row {
    border-top: 1px solid var(--line);
  }
  .hp .expanded {
    padding: 12px 0 0;
  }
  .lowbatt {
    font-style: normal;
    color: var(--amb);
  }
  .prog {
    display: block;
    height: 4px;
    border-radius: 2px;
    background: var(--soft);
    margin-top: 7px;
    overflow: hidden;
  }
  .prog u {
    display: block;
    height: 100%;
    background: var(--acc);
    border-radius: 2px;
  }
  .fg.compact {
    gap: 8px;
  }
  .fg.compact + .card {
    margin-top: 8px;
  }
  .compact .fx.sp {
    min-height: 0;
    align-items: flex-start;
  }
  .compact .sp img,
  .compact .art {
    width: 76px;
    height: 76px;
  }
  .compact .sk {
    flex-wrap: wrap;
  }
  .compact .vol {
    flex: 1 0 100%;
    max-width: none;
    margin: 0;
  }
  .compact .rnd {
    width: 44px;
    height: 44px;
  }
  .fg,
  :host([size="l"]) .lights.rl {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
    gap: 12px;
  }
  .fx {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    min-height: 122px;
    padding: 12px 14px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
  }
  .fx > * {
    position: relative;
  }
  .fx .fo {
    position: absolute;
    inset: 0;
    border-radius: 16px;
  }
  .fx::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: var(--v, 0);
    background: var(--accbg);
    transition: width 0.4s;
  }
  .f1 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 44px;
    pointer-events: none;
  }
  .f1 button {
    pointer-events: auto;
  }
  .fi {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--soft);
    color: var(--mut);
  }
  .fi ha-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
  }
  .fx.act .fi {
    color: var(--acc);
    background: var(--accbg);
  }
  .fx.hot .fi {
    color: var(--amb);
    background: var(--ambbg);
  }
  .fx.running .fi {
    background: var(--acc);
    color: var(--card);
  }
  .fx.ok .fi {
    color: var(--good);
  }
  .fx.bad .fi {
    color: var(--bad);
    background: var(--badbg);
  }
  .fx.bad {
    border-color: color-mix(in srgb, var(--bad) 55%, var(--line));
  }
  .fh2 {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .fh2 strong {
    font-size: 19px;
    font-weight: 550;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }
  .fh2 small {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .fh2 small ha-icon {
    --mdc-icon-size: 15px;
    width: 15px;
    height: 15px;
  }
  .fh2 .pill {
    height: 38px;
    padding: 0 11px;
    border-radius: 11px;
  }
  .fh2 .rnd {
    width: 38px;
    height: 38px;
  }
  .fx > b {
    display: block;
    padding-top: 8px;
    font-weight: 600;
    font-size: 14.5px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    pointer-events: none;
  }
  .f2 {
    font-size: 13px;
    color: var(--mut);
    line-height: 1.35;
    pointer-events: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .fx.bad .f2 {
    color: var(--bad);
  }
  .fx.running .f2 {
    color: var(--ink);
  }
  .f2 .refill {
    font-style: normal;
    color: var(--amb);
    font-weight: 600;
  }
  :host([size="l"]) .rl .light {
    flex-direction: column;
    align-items: stretch;
    height: 122px;
    padding: 12px 14px;
  }
  .rl .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
  }
  .rl .txt {
    flex: none;
    height: auto;
    margin-top: 0;
    padding: 8px 0 0;
    text-align: left;
  }
  .rl .txt b {
    font-size: 14.5px;
  }
  .rl .txt span {
    font-size: 13px;
  }
  :host([size="l"]) .gg.rg {
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
  }
  .rg .vin {
    height: 104px;
  }
  .fx.sp {
    grid-column: 1/-1;
    flex-direction: row;
    gap: 14px;
    align-items: center;
    padding: 12px;
  }
  .sp img,
  .sp .art {
    width: 96px;
    height: 96px;
    border-radius: 11px;
    object-fit: cover;
    flex: none;
    background: var(--soft);
    display: grid;
    place-items: center;
    color: var(--mut);
  }
  .sp .art ha-icon {
    --mdc-icon-size: 34px;
    width: 34px;
    height: 34px;
  }
  .sm {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 4px;
  }
  .sm .grow {
    text-align: left;
  }
  .sm small {
    display: block;
    font-size: 12.5px;
    color: var(--mut);
  }
  .sm b {
    font-size: 16px;
  }
  .sk {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .sk .rnd:not(.pri):first-child {
    margin-left: -10px;
  }
  .vol {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 260px;
    margin-left: auto;
    color: var(--mut);
  }
  .vol ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .vol input {
    flex: 1;
    min-width: 0;
    height: 28px;
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
    background: none;
    cursor: pointer;
  }
  .vol input::-webkit-slider-runnable-track {
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--acc) var(--w), var(--soft) var(--w));
  }
  .vol input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    margin-top: -6px;
    border-radius: 50%;
    background: var(--acc);
    border: 3px solid var(--card);
  }
  .vol input::-moz-range-track {
    height: 6px;
    border-radius: 3px;
    background: var(--soft);
  }
  .vol input::-moz-range-progress {
    height: 6px;
    border-radius: 3px;
    background: var(--acc);
  }
  .vol input::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border: 0;
    border-radius: 50%;
    background: var(--acc);
  }
  .sf {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
    gap: 14px;
    margin-bottom: 18px;
  }
  .ff {
    padding: 16px;
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: 12px;
  }
  .ff.bad {
    border-color: color-mix(in srgb, var(--bad) 55%, var(--line));
  }
  .ft {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-width: 0;
  }
  .ft .ri {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    color: var(--good);
  }
  .ft .ri ha-icon {
    --mdc-icon-size: 26px;
    width: 26px;
    height: 26px;
  }
  .bad .ft .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .fn {
    display: grid;
    flex: 1;
    min-width: 0;
  }
  .fn > span {
    font-size: 13px;
    color: var(--mut);
  }
  .fn strong {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .bad .fn strong {
    color: var(--bad);
  }
  .ft em {
    align-self: start;
    display: flex;
    align-items: center;
    gap: 3px;
    font-style: normal;
    font-size: 12.5px;
    color: var(--mut);
  }
  .ft em ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .ft em.warn {
    color: var(--amb);
  }
  .ft em.crit {
    color: var(--bad);
  }
  .fl {
    display: grid;
    gap: 5px;
    align-content: start;
  }
  .fl span {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--mut);
  }
  .fl ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .fl .bad {
    color: var(--bad);
  }
  .ff > .pill {
    width: 100%;
    height: 46px;
    border-radius: 12px;
  }
  .ff .am {
    display: flex;
    flex-wrap: nowrap;
    padding: 0;
  }
  .am button {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 4px;
    min-height: 46px;
  }
  .am:has(button:nth-child(4)) {
    flex-wrap: wrap;
  }
  .am:has(button:nth-child(4)) button {
    flex: 1 1 40%;
  }
  .am ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .lk {
    columns: 4 310px;
    column-gap: 16px;
    margin-top: 16px;
  }
  .lk section {
    break-inside: avoid;
    margin-bottom: 16px;
    padding: 6px 12px 12px;
    display: grid;
    gap: 8px;
  }
  .lk header {
    margin: 0;
    min-height: 48px;
  }
  .lk header .grow {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
  }
  .lk header .grow ha-icon {
    color: var(--mut);
  }
  .lk header .grow b {
    font-size: 15px;
  }
  .lk header .grow span {
    margin-left: auto;
    font-size: 13px;
  }
  .lk .light {
    border-radius: 12px;
    height: 62px;
    background: var(--bg);
  }
  .tre {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 24px;
    align-items: start;
  }
  .tre .head,
  :host([size="l"]) .duo > div > .head:first-child,
  .gx .head {
    margin-top: 0 !important;
  }
  .gx {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  .gx .head {
    min-height: 55px;
  }
  .gg {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }
  .gf {
    padding: 12px;
    display: grid;
    gap: 12px;
  }
  .vin {
    position: relative;
    height: 150px;
    border-radius: 12px;
    overflow: hidden;
    background: linear-gradient(150deg, #b9d9f2, #e6f2fb);
    touch-action: none;
    cursor: ns-resize;
    user-select: none;
    -webkit-user-select: none;
  }
  :host([dark]) .vin {
    background: linear-gradient(20deg, #28598c, #243a72 45%, #1f2c58);
  }
  .vin i {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    background: color-mix(in srgb, var(--mut) 62%, var(--card));
    border-bottom: 4px solid var(--mut);
    transition: height 0.4s;
    min-height: 4px;
  }
  .vin.drag i {
    transition: none;
  }
  .vin u {
    position: absolute;
    left: 50%;
    bottom: -2px;
    width: 28px;
    height: 28px;
    margin-left: -14px;
    transform: translateY(50%);
    border-radius: 50%;
    background: #fff;
    color: #1d2733;
    display: grid;
    place-items: center;
    text-decoration: none;
    box-shadow: 0 1px 5px rgb(0 0 0/0.4);
  }
  .vin i[style="height:100%"] u {
    transform: translateY(-4px);
  }
  .vin i[style="height:0%"] u {
    transform: translateY(80%);
  }
  .vin u ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .gn b {
    display: block;
    font-weight: 600;
    font-size: 14.5px;
  }
  .gn span {
    font-size: 13px;
    color: var(--mut);
  }
  .gf .seg button {
    flex: 1;
  }
  :host([size="l"]) .mal {
    max-width: none;
  }
  :host([size="l"]) .mal .meterbox {
    padding: 18px 0;
    margin-bottom: 18px;
  }
  :host([size="l"]) .mal .meterbox .facts {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 0;
  }
  :host([size="l"]) .mal .meterbox .facts div {
    padding: 0 22px;
  }
  :host([size="l"]) .mal .meterbox .facts div + div {
    border-left: 1px solid var(--line);
  }
  :host([size="l"]) .mal .meterbox .facts b {
    font-size: 24px;
  }
  :host([size="l"]) .bt {
    max-width: none;
  }
  :host([size="l"]) .bt .list {
    background: none;
    border: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 12px;
  }
  :host([size="l"]) .bt .row {
    position: relative;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 14px;
    gap: 12px;
    align-items: start;
  }
  :host([size="l"]) .bt .row .tag {
    position: absolute;
    right: 14px;
    top: 21px;
    font-size: 17px;
    color: var(--ink);
  }
  :host([size="l"]) .bt .row .ri {
    position: absolute;
  }
  :host([size="l"]) .bt .row .grow {
    padding-top: 46px;
    min-height: 0;
  }
  :host([size="l"]) .bt .row .meter {
    margin-top: 12px;
  }
  :host([size="l"]) .bt .row.gone .tag {
    font-size: 13px;
    top: 24px;
    color: var(--mut);
  }
  :host([size="l"]) .bt .row.warn .tag {
    color: var(--amb);
  }
  :host([size="l"]) .bt .row.crit .tag {
    color: var(--bad);
  }
  .wxl {
    display: grid;
    grid-template-columns: minmax(300px, 360px) minmax(0, 1fr);
    gap: 16px;
  }
  .wxl.solo {
    grid-template-columns: minmax(0, 560px);
  }
  .wxl .wxn {
    padding: 20px;
    align-content: start;
  }
  .wxl .wxn strong {
    font-size: 46px;
  }
  .wxl .wxn > .wi {
    --mdc-icon-size: 68px;
    width: 68px;
    height: 68px;
  }
  .wxl .wf {
    grid-auto-flow: row;
    grid-template-columns: 1fr 1fr;
    gap: 16px 8px;
    margin-top: 18px;
    padding-top: 18px;
  }
  .wg {
    padding: 16px 10px 14px;
  }
  .wg h2 {
    padding: 0 8px 12px;
  }
  .wr {
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  }
  .wr div {
    display: grid;
    justify-items: center;
    gap: 8px;
  }
  .wr span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .wr .wi {
    --mdc-icon-size: 24px;
    width: 24px;
    height: 24px;
  }
  .wp {
    position: relative;
    height: 120px;
    margin-top: 4px;
  }
  .wp svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .wp polyline {
    fill: none;
    stroke: var(--tmp);
    stroke-width: 2.5;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .wp polygon {
    fill: var(--tmp);
    opacity: 0.1;
  }
  .wp b {
    position: absolute;
    transform: translate(-50%, -150%);
    font-size: 13.5px;
    font-weight: 600;
  }
  .wr.regn {
    border-top: 1px solid var(--line);
    padding-top: 8px;
  }
  .regn div {
    grid-template-rows: 34px 16px;
    align-items: end;
    gap: 4px;
  }
  .regn i {
    width: min(16px, 60%);
    background: var(--hum);
    border-radius: 3px 3px 0 0;
  }
  .regn em {
    font-style: normal;
    font-size: 12px;
    color: var(--hum);
  }
  .wdl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }
  .wdl .card {
    display: grid;
    justify-items: center;
    gap: 10px;
    padding: 16px 10px;
  }
  .wdl b {
    font-weight: 600;
  }
  .wdl b::first-letter {
    text-transform: uppercase;
  }
  .wdl .wi {
    --mdc-icon-size: 36px;
    width: 36px;
    height: 36px;
  }
  .wdl .tt {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .wdl strong {
    font-size: 22px;
    font-weight: 600;
  }
  .wdl .tt i {
    font-style: normal;
    font-size: 16px;
    color: var(--mut);
  }
  .wdl em {
    font-style: normal;
    font-size: 13px;
    color: var(--mut);
    display: flex;
    align-items: center;
    gap: 3px;
    min-height: 18px;
  }
  .wdl em ha-icon {
    --mdc-icon-size: 14px;
    width: 14px;
    height: 14px;
    color: var(--hum);
  }
  :host([size="l"]) .cams.large {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  :host([size="l"]) .duo {
    gap: 24px;
  }
  :host([size="l"]) .duo .narrow {
    max-width: none;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
    }
  }
  /* Color has one role each. Yellow: lights on. Blue: selected or tappable. Red: needs action. */
  :host {
    --fill: #ffe7b3;
    --edge: #a06a00;
    --amb: #855600;
    --bg: #eef2f6;
    --card: #fff;
    --line: #d3dbe4;
    --soft: #e8edf3;
    --ink: #16202b;
    --mut: #4e5c6c;
    --acc: #1c5d8c;
    --accbg: #dcebf6;
    --bad: #a8231b;
    --badbg: #fce6e4;
    --good: #1b6e40;
    --goodbar: #2f9c60;
    --ambbar: #c98a1b;
    --hum: #1c5d8c;
    --on: #e0a53a;
    --onink: #2b1c00;
    --tmp: #b04a2c;
  }
  :host([dark]) {
    --fill: #463a22;
    --edge: #d9ab57;
    --amb: #f0c987;
    --bg: #0e1319;
    --card: #171e27;
    --line: #2b3542;
    --soft: #232c38;
    --ink: #f1f5f9;
    --mut: #abb7c4;
    --acc: #94c7ee;
    --accbg: #1e3344;
    --bad: #ffa39c;
    --badbg: #38201f;
    --good: #86d3a5;
    --goodbar: #5fb884;
    --ambbar: #d9ab57;
    --hum: #94c7ee;
    --on: #dfb368;
    --onink: #231800;
    --tmp: #eda58e;
  }
  .card,
  .room,
  .light,
  .hero,
  .filter {
    border-radius: 16px;
  }
  .chip {
    border-radius: 20px;
    padding: 0 14px 0 12px;
  }
  h1 {
    font-size: 26px;
    font-weight: 550;
    letter-spacing: -0.025em;
  }
  .chip.warm ha-icon {
    color: var(--amb);
  }
  .quick .chip {
    background: none;
    color: var(--ink);
  }
  .quick .chip ha-icon {
    color: var(--acc);
  }
  .chip.bad {
    background: var(--badbg);
    border-color: var(--bad);
    color: var(--bad);
  }
  .filter {
    padding: 4px;
    border-radius: 16px;
  }
  .filter button {
    border-radius: 11px;
  }
  .filter.mini {
    border-radius: 13px;
    padding: 3px;
  }
  .filter.mini button {
    border-radius: 9px;
  }
  .filter.subs button {
    flex-direction: column;
    gap: 3px;
    height: 54px;
    font-size: 11.5px;
    padding: 0 2px;
  }
  .filter.subs ha-icon {
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .filter.subs span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rh {
    align-items: center;
    gap: 12px;
  }
  .rh .rnd {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 12px;
  }
  .rh h1 {
    overflow-wrap: anywhere;
  }
  .sum {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 14px;
    margin-top: 2px;
  }
  .sum button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    font-size: 15px;
    font-weight: 500;
    color: var(--mut);
  }
  .sum ha-icon {
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
  }
  .rnd {
    border-radius: 12px;
    color: var(--mut);
  }
  .rnd.pri {
    color: var(--acc);
  }
  .add {
    color: var(--acc);
  }
  .wide {
    width: 100%;
    margin-top: 14px;
    height: 48px;
    border-radius: 14px;
    background: none;
    border-style: dashed;
    border-color: var(--mut);
  }
  .charts {
    grid-template-columns: 1fr !important;
  }
  .leg {
    display: flex;
    align-items: flex-start;
    gap: 20px;
  }
  .leg button {
    min-height: 44px;
  }
  .leg span {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .leg b {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .leg i {
    width: 16px;
    height: 0;
    border-top: 2.5px solid var(--tmp);
  }
  .leg .hum i {
    border-top: 2.5px dashed var(--hum);
  }
  .leg em {
    margin-left: auto;
    font-style: normal;
    font-size: 12.5px;
    color: var(--mut);
  }
  .plot.two {
    margin-right: 32px;
  }
  .marks.two {
    margin-right: 32px;
  }
  .grid em.tmp {
    color: var(--tmp);
  }
  .grid em.hum {
    color: var(--hum);
  }
  .grid em.right {
    right: auto;
    left: calc(100% + 8px);
  }
  .line polyline.tmp {
    stroke: var(--tmp);
  }
  .line polyline.hum {
    stroke: var(--hum);
    stroke-dasharray: 5 4;
  }
  .pt.tmp {
    background: var(--tmp);
  }
  .pt.hum {
    background: var(--hum);
  }
  .chart {
    padding: 12px 14px 14px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 12px;
    font-size: 13px;
  }
  thead th {
    font-weight: 500;
    color: var(--mut);
    text-align: right;
    padding: 4px 0;
  }
  tbody th {
    font-weight: 500;
    color: var(--mut);
    text-align: left;
  }
  tbody td {
    text-align: right;
    font-weight: 600;
  }
  tbody tr > * {
    border-top: 1px solid var(--line);
    padding: 9px 0;
  }
  .chip.act {
    background: var(--accbg) !important;
    border-color: var(--acc);
    color: var(--acc) !important;
  }
  .chip.act ha-icon {
    color: inherit !important;
  }
  .mode {
    padding: 2px 12px;
  }
  .mode .row {
    border: 0;
  }
  .opts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 0 10px;
  }
  .opts button {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 11px;
    border: 1px solid var(--line);
    background: var(--soft);
    font-weight: 500;
    font-size: 13px;
  }
  .opts [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
    font-weight: 600;
  }
  details {
    border-top: 1px solid var(--line);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 46px;
    cursor: pointer;
    color: var(--mut);
    font-size: 13px;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary::after {
    content: "";
    margin: 0 5px 4px auto;
    width: 7px;
    height: 7px;
    border: solid var(--mut);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
  details[open] summary::after {
    transform: rotate(-135deg);
    margin-bottom: -4px;
  }
  summary ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .auto {
    display: flex;
    width: 100%;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    min-height: 44px;
    border-top: 1px solid var(--line);
    font-size: 13.5px;
  }
  .auto em {
    font-style: normal;
    color: var(--mut);
    font-size: 12.5px;
    flex: none;
  }
  .hint {
    color: var(--mut);
    font-size: 13px;
    padding: 10px 0;
    border-top: 1px solid var(--line);
  }
  .hint.lead {
    border: 0;
    padding: 0;
  }
  .scenes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .scenes button {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 54px;
    padding: 8px 14px;
    font-weight: 500;
  }
  .scenes ha-icon {
    color: var(--acc);
  }
  .scenes .ran {
    background: var(--accbg);
    border-color: var(--acc);
  }
  .pick {
    max-width: 520px;
    max-height: min(80vh, 680px);
    display: flex;
    flex-direction: column;
    padding: 16px 16px 6px;
    border-radius: 18px;
  }
  .pick header {
    margin: 0 0 10px;
  }
  .pick .res {
    display: block;
    overflow-y: auto;
    margin: 6px 0 0;
  }
  .pick .row {
    display: flex;
    margin: 0;
  }
  .pick .row .grow {
    display: block;
    margin: 0;
  }
  .pick .pill {
    flex: none;
    height: 42px;
    font-size: 13px;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 46px;
    padding: 0 12px;
    border-radius: 12px;
    border: 1px solid var(--mut);
    color: var(--mut);
  }
  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: var(--ink);
    font: inherit;
    font-size: 16px;
  }
  .search:focus-within {
    outline: 2px solid var(--acc);
  }
  .search input::placeholder {
    color: var(--mut);
  }
  .scrim {
    grid-template-columns: minmax(0, 1fr);
  }
  .pick header p {
    color: var(--ink);
    font-size: 17px;
    margin: 0;
  }
  .head {
    padding-bottom: 7px;
    min-height: 51px;
  }
  .head:has(.pill),
  .head:has(.seg) {
    margin-top: 14px;
  }
  .head .pill {
    height: 40px;
  }
  .sorter {
    overflow: visible;
  }
  .sorter .row {
    position: relative;
    background: var(--card);
    gap: 8px;
  }
  .sorter.drag .row {
    transition: transform 0.15s;
  }
  .sorter.drag .row.held {
    transition: none;
    z-index: 3;
    margin: 0 -12px;
    padding-inline: 12px;
    border-radius: 12px !important;
    border-color: transparent;
    box-shadow:
      0 0 0 1px var(--acc),
      0 10px 26px rgb(0 0 0/0.35);
  }
  .sorter .row:first-child {
    border-radius: 16px 16px 0 0;
  }
  .sorter .row:last-child {
    border-radius: 0 0 16px 16px;
  }
  .grip {
    display: grid;
    place-items: center;
    width: 40px;
    height: 44px;
    margin-left: -8px;
    color: var(--mut);
    cursor: grab;
    touch-action: none;
    flex: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }
  .hint.lead {
    margin-bottom: 10px !important;
  }
  .lbl {
    margin: 14px 2px 7px;
  }
  .floor {
    margin-top: 12px;
  }
  .grp {
    padding: 12px;
    margin-bottom: 8px;
  }
  .grp .both {
    margin: 0;
  }
  .grp .both .pill {
    background: var(--soft);
    height: 46px;
  }
  .grp p {
    font-size: 12.5px;
    color: var(--mut);
    margin-top: 9px;
    text-align: center;
  }
  .temp div {
    align-items: center;
    gap: 10px;
  }
  .temp em {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .temp em ha-icon {
    --mdc-icon-size: 15px;
    width: 15px;
    height: 15px;
  }
  .temp em.high {
    color: var(--amb);
    font-weight: 600;
  }
  .temp > span {
    color: var(--ink);
    font-weight: 600;
  }
  .spark.duo2 {
    height: 36px;
  }
  .spark.duo2 .tmp {
    stroke: var(--tmp);
    stroke-width: 2;
  }
  .spark.duo2 .hum {
    stroke: var(--hum);
    stroke-dasharray: 4 3;
  }
  .key {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 12px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .key span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .key i {
    width: 16px;
    border-top: 2.5px solid var(--tmp);
  }
  .key .hum i {
    border-top: 2.5px dashed var(--hum);
  }
  .key em {
    margin-left: auto;
    font-style: normal;
  }
  .sortby {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .sortby select {
    color: var(--ink);
    height: 40px;
    border-radius: 11px;
    font-size: 16px;
    max-width: none;
  }
  .filter.stat button {
    flex-direction: column;
    gap: 1px;
    height: 54px;
    font-size: 11.5px;
  }
  .filter.stat em {
    font-size: 17px;
    font-weight: 600;
    opacity: 1;
    color: var(--ink);
  }
  .filter.stat .crit em {
    color: var(--bad);
  }
  .filter.stat .warn em {
    color: var(--amb);
  }
  .filter.stat .good em {
    color: var(--good);
  }
  .gone .meter {
    display: none;
  }
  .gone .tag {
    color: var(--mut);
  }
  .chip.waste {
    gap: 6px;
  }
  .chip.waste img {
    width: 26px;
    height: 26px;
    border-radius: 7px;
    flex: none;
    box-shadow: 0 0 0 1px var(--mut);
  }
  .chip.waste span {
    margin-left: 3px;
  }
  .chip.waste img:first-child {
    margin-left: -4px;
  }
  .price.p-low ha-icon {
    color: var(--good) !important;
  }
  .price.p-mid ha-icon {
    color: var(--amb) !important;
  }
  .price.p-high ha-icon {
    color: var(--bad) !important;
  }
  .rm .big-t ha-icon.hv {
    margin-right: 1px;
  }
  .hv {
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    flex: none;
    line-height: 0;
  }
  .hv.heat {
    color: var(--tmp) !important;
  }
  .hv.cool {
    color: var(--hum) !important;
  }
  .temp div .hv {
    margin: 0 -4px 0 -6px;
  }
  .wi {
    color: var(--mut);
  }
  .wi.sun {
    color: var(--amb);
  }
  .wi.wet {
    color: var(--hum);
  }
  .wx {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    padding: 12px 10px 12px 14px;
    text-align: left;
    margin-bottom: 10px;
  }
  .wx > .wi {
    --mdc-icon-size: 34px;
    width: 34px;
    height: 34px;
    flex: none;
  }
  .wx > ha-icon:last-child {
    color: var(--mut);
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
    flex: none;
  }
  .wx .grow {
    display: block;
    min-width: 0;
  }
  .wx b {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }
  .wx .grow > span {
    display: block;
    font-size: 14px;
    margin-top: 2px;
    white-space: normal;
    color: var(--ink);
  }
  .wx .wt {
    margin-top: 3px;
  }
  .wx .wt .sub {
    color: var(--mut);
    font-size: 13px;
  }
  .wt {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin-top: 5px;
  }
  .wt em {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-style: normal;
    font-size: 13px;
    font-weight: 550;
    color: var(--amb);
  }
  .wt ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .wxn {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 16px;
    padding: 16px;
  }
  .wxn > .wi {
    --mdc-icon-size: 56px;
    width: 56px;
    height: 56px;
  }
  .wxn .grow {
    display: block;
  }
  .wxn strong {
    display: block;
    font-size: 38px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }
  .wxn .grow span {
    color: var(--mut);
    font-size: 14px;
  }
  .wxn p {
    width: 100%;
    margin-top: 12px;
    font-size: 14.5px;
  }
  .wxn .wt {
    width: 100%;
  }
  .wf {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    width: 100%;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
    text-align: center;
  }
  .wf div {
    display: grid;
    justify-items: center;
    gap: 2px;
  }
  .wf ha-icon {
    color: var(--mut);
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .wf b {
    font-weight: 600;
    font-size: 14px;
  }
  .wf span {
    font-size: 12px;
    color: var(--mut);
  }
  .wh {
    display: flex;
    overflow-x: auto;
    padding: 12px 6px;
    scrollbar-width: none;
  }
  .wh div {
    flex: 0 0 50px;
    display: grid;
    justify-items: center;
    gap: 6px;
    font-size: 12.5px;
  }
  .wh span {
    color: var(--mut);
  }
  .wh .wi {
    --mdc-icon-size: 24px;
    width: 24px;
    height: 24px;
  }
  .wh b {
    font-size: 14.5px;
    font-weight: 600;
  }
  .wh em {
    font-style: normal;
    color: var(--hum);
    font-size: 12px;
    min-height: 16px;
  }
  .wd .row {
    display: grid;
    grid-template-columns: 76px 26px 54px 32px 1fr 32px;
    gap: 8px;
    align-items: center;
    min-height: 50px;
  }
  .wd b {
    font-weight: 550;
    font-size: 14px;
  }
  .wd b::first-letter {
    text-transform: uppercase;
  }
  .wd .row > b:first-child {
    display: inline-block;
  }
  .wd em {
    font-style: normal;
    color: var(--hum);
    font-size: 12.5px;
    white-space: nowrap;
  }
  .wd span,
  .wd .hi {
    text-align: right;
    font-size: 14px;
    font-variant-numeric: tabular-nums;
  }
  .wd span {
    color: var(--mut);
  }
  .wd i {
    height: 5px;
    border-radius: 3px;
    background: var(--soft);
    position: relative;
  }
  .wd i u {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: var(--tmp);
    min-width: 5px;
  }
  .src {
    font-size: 12.5px;
    color: var(--mut);
    margin: 12px 2px;
  }
  .ri.cold {
    color: var(--hum);
  }
  .minus {
    color: var(--good) !important;
  }
  .hp {
    padding: 2px 12px 12px;
  }
  .hp .row {
    border: 0;
  }
  .hpm {
    display: flex;
    gap: 6px;
  }
  .hpm button {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 44px;
    border-radius: 11px;
    border: 1px solid var(--line);
    background: var(--soft);
    color: var(--mut);
    font-size: 13px;
    font-weight: 500;
  }
  .hpm ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .hpm [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
    font-weight: 600;
  }
  .subpage > .key:first-child {
    margin: 0 2px 10px;
  }
  .brk {
    display: grid;
    gap: 5px;
    margin: 10px 0 4px;
    padding: 10px 0;
    border: solid var(--line);
    border-width: 1px 0;
  }
  .brk div {
    display: flex;
    justify-content: space-between;
    font-size: 13.5px;
  }
  .brk span {
    color: var(--mut);
  }
  .brk b {
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .read b em {
    font-style: normal;
    font-weight: 400;
    color: var(--mut);
    font-size: 12.5px;
    margin-right: 9px;
  }
  .note .dot.gh,
  .mn .dot.gh {
    border-radius: 2px;
    background: repeating-linear-gradient(135deg, var(--mut) 0 2px, transparent 2px 4px);
  }
  .note + .note {
    margin-top: 5px;
  }
  .contract {
    padding: 12px;
  }
  .contract .list {
    padding: 0;
    margin-top: 4px;
  }
  .contract .hint {
    border: 0;
    padding: 10px 2px 0;
  }
  .contract .warnt {
    color: var(--amb);
  }
  .contract .grow {
    display: block;
  }
  .contract .row .grow > span {
    display: block;
    color: var(--mut);
    font-size: 13px;
  }
  .contract .row:last-child {
    padding-bottom: 0;
  }
  .inn {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .inn input {
    width: 96px;
    height: 44px;
    border-radius: 11px;
    border: 1px solid var(--mut);
    background: var(--soft);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    text-align: right;
    padding: 0 10px;
  }
  .inn em {
    font-style: normal;
    color: var(--mut);
    font-size: 12.5px;
    width: 52px;
    white-space: nowrap;
  }
  .bill .tag {
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }
  .bill .tot {
    border-top: 1px solid var(--mut);
  }
  .bill .tot b {
    font-size: 16px;
    font-weight: 650;
  }
  .src b {
    color: var(--ink);
    font-weight: 600;
  }
  .cap > ha-icon {
    color: var(--mut);
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
    flex: none;
    margin: 0 2px;
  }
  .cap.near > ha-icon,
  .cap.near b {
    color: var(--amb);
  }
  .opts {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .opts button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .opts ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
    color: inherit;
  }
  .live .head h2 ha-icon {
    color: var(--amb);
  }
  .newtariff {
    border-top: 1px solid var(--line);
    margin-top: 8px;
  }
  .newtariff a {
    color: var(--acc);
    text-decoration: underline;
  }
  .newtariff .both {
    margin: 14px 0 0;
  }
  .both .pill.pri {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--card);
    font-weight: 650;
  }
  .dw {
    position: relative;
  }
  .dw.blank::after {
    content: "Velg dato";
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--mut);
    font-size: 15px;
    pointer-events: none;
  }
  .dw.blank .dateinput:not(:focus) {
    color: transparent !important;
  }
  .inn .dateinput {
    width: 158px;
    color-scheme: light;
  }
  :host([dark]) .inn .dateinput {
    color-scheme: dark;
  }
  .inn .dateinput {
    text-align: left;
  }
  .contract .row .rnd {
    margin-right: -8px;
    color: var(--mut);
  }
  :host([size="s"]) .cols {
    grid-template-columns: minmax(0, 1fr);
  }
  .cols > * {
    min-width: 0;
  }
  .stack {
    grid-template-columns: minmax(0, 1fr);
  }
  .stack > * {
    min-width: 0;
  }
  .media .grow {
    min-width: 0;
    overflow: hidden;
  }
  .avw {
    position: relative;
    flex: none;
  }
  .ava {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    overflow: hidden;
    background: var(--accbg);
    color: var(--acc);
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 16px;
    border: 1px solid var(--line);
  }
  .ava img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .ava[aria-expanded="true"] {
    box-shadow: 0 0 0 2px var(--acc);
  }
  .bdg {
    position: absolute;
    top: -3px;
    right: -4px;
    min-width: 19px;
    height: 19px;
    padding: 0 5px;
    border-radius: 10px;
    background: var(--acc);
    color: var(--card);
    border: 2px solid var(--bg);
    font-style: normal;
    font-size: 11px;
    font-weight: 700;
    display: grid;
    place-items: center;
    pointer-events: none;
    box-sizing: content-box;
    height: 15px;
    min-width: 9px;
  }
  .away {
    position: fixed;
    inset: 0;
    z-index: 7;
  }
  .menu {
    position: absolute;
    z-index: 8;
    right: 0;
    top: 54px;
    width: 236px;
    padding: 6px;
    border-radius: 16px;
    background: var(--card);
    border: 1px solid var(--line);
    box-shadow: 0 14px 40px rgb(0 0 0/0.45);
  }
  .menu button {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    min-height: 48px;
    padding: 0 12px;
    border-radius: 11px;
    text-align: left;
    font-size: 15px;
    font-weight: 500;
    color: var(--ink);
  }
  .menu button:hover,
  .menu button:focus-visible {
    background: var(--soft);
  }
  .menu span {
    flex: 1;
  }
  .menu ha-icon {
    color: var(--mut);
    --mdc-icon-size: 21px;
    width: 21px;
    height: 21px;
  }
  .menu em {
    font-style: normal;
    font-size: 12.5px;
    font-weight: 650;
    color: var(--card);
    background: var(--acc);
    border-radius: 9px;
    padding: 1px 8px;
  }
  :host::before {
    content: "";
    position: fixed;
    z-index: 4;
    top: 0;
    left: 0;
    right: 0;
    height: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    background: var(--bg);
  }
  .now {
    margin-bottom: 12px;
    overflow: hidden;
  }
  .wl {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    height: 46px;
    padding: 0 10px 0 14px;
    text-align: left;
    font-size: 14px;
  }
  .wl > .wi {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
    flex: none;
  }
  .wl b {
    font-size: 15.5px;
    font-weight: 650;
  }
  .wl span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .wl .wtag {
    color: var(--amb);
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    flex: none;
  }
  .wl > ha-icon:last-child {
    color: var(--mut);
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    flex: none;
  }
  .tls {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: auto;
    justify-content: stretch;
  }
  .wl + .tls {
    border-top: 1px solid var(--line);
  }
  .tl {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 44px;
    padding: 0 8px;
    border-left: 1px solid var(--line);
  }
  .tl:first-child {
    border-left: 0;
  }
  .tic {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--mut);
  }
  .tic ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .rd {
    display: block;
    position: relative;
    width: 23px;
    height: 23px;
    border-radius: 50%;
    overflow: hidden;
    flex: none;
    box-shadow: 0 0 0 1px var(--mut);
  }
  .rd img {
    position: absolute;
    left: 0;
    top: -3%;
    height: 106%;
    width: auto;
    max-width: none;
  }
  .tl b {
    font-size: 14px;
    font-weight: 550;
    white-space: nowrap;
  }
  .tl.near:not(.waste) .tic {
    color: var(--acc);
  }
  .tl.p-low .tic {
    color: var(--good);
  }
  .tl.p-mid .tic {
    color: var(--amb);
  }
  .tl.p-high .tic {
    color: var(--bad);
  }
  .sop .res {
    margin: 0;
  }
  .sop .grow b {
    white-space: normal;
    overflow: visible;
    hyphens: auto;
    line-height: 1.25;
  }
  .sop .row {
    min-height: 62px;
    gap: 13px;
  }
  .sop .rd {
    width: 36px;
    height: 36px;
  }
  .sop .tic ha-icon {
    --mdc-icon-size: 28px;
    width: 28px;
    height: 28px;
  }
  .sop .grow > span {
    display: block;
    color: var(--mut);
    font-size: 13px;
    margin-top: 1px;
  }
  .when {
    flex: none;
    font-size: 13.5px;
    color: var(--mut);
    font-variant-numeric: tabular-nums;
  }
  .when.near {
    background: var(--accbg);
    color: var(--acc);
    font-weight: 650;
    padding: 6px 11px;
    border-radius: 10px;
  }
  .sec {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .sec > div:not(:has(*)) {
    display: none;
  }
  .sec > div > .now,
  .sec > div > .chips,
  .sec > div > .hero,
  .sec > div > .hp {
    margin-top: 0;
    margin-bottom: 0;
  }
  .sec > div > .head:first-child {
    margin-top: 4px;
  }
  .sorter + .hint {
    border: 0;
    padding: 10px 2px 0;
    margin: 0;
  }
  :host([size="l"]) .sec + .cols {
    margin-top: 10px;
  }
  .vb {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }
  .vb .pill {
    flex: 1;
    height: 48px;
    border-radius: 14px;
    font-size: 14px;
  }
  .vb .pill:not(.pri) {
    background: var(--card);
  }
  .vkart {
    display: block;
    width: 100%;
    padding: 14px;
  }
  .vkart img {
    display: block;
    width: 100%;
    max-height: 340px;
    object-fit: contain;
  }
  .vr {
    padding: 12px;
  }
  .vr .opts {
    padding: 0;
  }
  .vrom {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .vr .opts button {
    padding: 0 6px;
    min-width: 0;
  }
  .vgo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
  }
  .vgo .tb {
    height: 46px;
  }
  .vgo .pill {
    flex: 1;
    height: 46px;
    border-radius: 12px;
  }
  .vgo .pill[disabled] {
    opacity: 1 !important;
    background: var(--soft);
    border-color: var(--line);
    color: var(--mut) !important;
  }
  .vgo .tb[aria-pressed="true"] {
    color: var(--acc);
  }
  .vset > span {
    display: block;
    font-size: 13px;
    color: var(--mut);
    margin-bottom: 7px;
  }
  .vset + .vset {
    margin-top: 14px;
  }
  .vset .opts {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .vset .opts button {
    grid-column: span 2;
  }
  .frow {
    display: flex;
    gap: 8px;
    align-items: stretch;
  }
  .frow .filter {
    flex: 1;
    min-width: 0;
  }
  .frow .filter button {
    gap: 5px;
  }
  .frow .pill {
    height: auto;
    border-radius: 16px;
    background: var(--card);
    color: var(--ink);
    padding: 0 13px;
  }
  header > .tb {
    margin-right: -2px;
    height: 44px;
  }
  .toast button {
    margin: -6px -6px -6px 12px;
    padding: 0 12px;
    min-height: 38px;
    border-radius: 9px;
    font-weight: 650;
    text-decoration: underline;
    color: inherit;
  }
  .toast {
    position: fixed;
    z-index: 12;
    left: 50%;
    transform: translateX(-50%);
    bottom: calc(84px + env(safe-area-inset-bottom));
    background: var(--ink);
    color: var(--bg);
    padding: 11px 16px;
    border-radius: 12px;
    font-weight: 500;
    font-size: 13.5px;
    max-width: calc(100vw - 32px);
  }
  .room,
  .light {
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .room > * {
    position: relative;
  }
  .room .open {
    position: absolute;
    z-index: 0;
    border-radius: 16px;
  }
  .room .rn,
  .room .rm,
  .room .rt {
    pointer-events: none;
  }
  .room .rt .tog {
    pointer-events: auto;
  }
  .room::before,
  .light::before {
    content: "";
    position: absolute;
    z-index: 0;
    left: 0;
    top: 0;
    bottom: 0;
    height: auto;
    width: var(--v);
    opacity: 1;
    background: var(--fill);
    transition: width 0.25s;
  }
  .light::after {
    display: none;
  }
  .room.drag::before,
  .light.drag::before {
    transition: none;
    opacity: 1;
    height: auto;
  }
  .room {
    padding: 12px;
    min-height: 124px;
  }
  .rt {
    min-height: 44px;
  }
  .rt .ri {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    justify-content: center;
    background: var(--soft);
    color: var(--mut);
  }
  .room.on .rt .ri {
    background: var(--on);
    color: var(--onink);
  }
  .rt .tog {
    position: absolute;
    left: 0;
    top: 0;
    width: 44px;
    opacity: 0;
  }
  .rt:has(.tog:focus-visible) .ri {
    outline: 2px solid var(--acc);
    outline-offset: 2px;
  }
  .rn {
    margin-top: 10px;
    font-weight: 600;
    font-size: 15px;
  }
  .rm {
    margin-top: 3px;
    gap: 12px;
    color: var(--mut);
    font-size: 13px;
  }
  .rm ha-icon,
  .rm .hu ha-icon,
  .rm .big-t ha-icon {
    color: inherit;
  }
  .room.on .rm {
    color: var(--ink);
  }
  .rm .big-t {
    position: absolute;
    right: 2px;
    bottom: calc(100% + 42px);
    font-size: 20px;
    font-weight: 550;
    letter-spacing: -0.02em;
    color: var(--ink);
  }
  .rm .big-t ha-icon {
    display: none;
  }
  .rm span + .li,
  .rm .li {
    margin: 0;
    color: inherit;
    font-weight: 500;
  }
  .room.on .rm .li ha-icon {
    color: var(--amb);
  }
  .rm .hu.high {
    color: var(--amb);
    font-weight: 600;
  }
  .ico {
    border-radius: 50%;
    background: var(--soft);
  }
  .light {
    height: 68px;
    padding: 0 0 0 10px;
  }
  .light.on .ico {
    background: var(--on);
    color: var(--onink);
  }
  .txt {
    padding-left: 10px;
  }
  .light.on .txt span {
    color: var(--ink);
  }
  .tog i {
    background: none;
    border: 2px solid var(--mut);
  }
  .tog i::after {
    background: var(--mut);
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
  }
  .tog ha-icon {
    top: 4px;
  }
  .tog .off {
    left: 4px;
    color: var(--card);
  }
  .tog .on {
    right: 4px;
    color: var(--ink);
  }
  .tog[aria-checked="true"] i {
    background: var(--acc);
    border-color: var(--acc);
  }
  .tog[aria-checked="true"] i::after {
    background: var(--card);
  }
  .line polyline {
    stroke: var(--tmp);
  }
  .line polygon {
    fill: var(--tmp);
  }
  .chart.hum .line polyline {
    stroke: var(--hum);
  }
  .chart.hum .line polygon {
    fill: var(--hum);
  }
`});var vi,$i=Q(()=>{vi={"Name and room":"Navn og rom","Name here":"Navn her","Room here":"Rom her","Only affects this dashboard. Leave the name empty to use the one from Home Assistant.":"Gjelder bare dette dashboardet. Tomt navn henter navnet fra Home Assistant.",Save:"Lagre",Reset:"Tilbakestill",Cancel:"Avbryt","Indoor climate":"Inneklima","Open|verb":"Åpne","in Home Assistant":"i Home Assistant",Lowest:"Lavest",Highest:"Høyest","Change|noun":"Endring","Drag the blind to set its height.":"Dra i\
 duken for å stille høyden.","More settings":"Flere innstillinger","Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.":"Dra i duken for å stille høyden. «Åpne alle» åpner til {0} % med ett trykk, og helt med tre.","Open all":"Åpne alle","Close all":"Lukk alle","Loading history.":"Henter historikk.","No history stored for this day.":"Ingen lagret historikk for dette døgnet.",Temperature:"Temperatur",Target:"Ønsket","Power or running":"Effe\
kt eller drift","Turn on":"Slå på","Cheapest {0} to {1}, {2} {cur}":"Billigst kl. {0} til {1}, {2} {cur}","Same price all day":"Samme pris hele døgnet","Covered by":"Dekket av","from {0} to":"kl. {0} til",spot:"spot",at:"kl.",Average:"Snitt","Cheapest{0} {1} to {2}, {3} {cur} on average":"Billigst{0} kl. {1} til {2}, {3} {cur} i snitt","Same price all day with Norgespris.":"Samme pris hele døgnet med Norgespris.",Details:"Detaljer","Power now":"Strøm nå",", from":", fra","{sub}/kWh":"{sub}\
/kWh","New price":"Ny pris","Valid from":"Gjelder fra","Waste collection":"Søppeltømming","Mail delivery":"Post i postkassen",Off:"Av",Floors:"Etasjer",Edit:"Rediger","Sort by":"Sorter etter",Run:"Kjør",battery:"batteri","Show in Home Assistant":"Vis i Home Assistant","done around":"ferdig ca. kl.",Zones:"Soner",Zone:"Sone","Usage per day":"Forbruk per dag","Recent runs":"Siste kjøringer","No runs in the last week.":"Ingen kjøringer siste uke.","runs in the last week":"kjøringer siste uke",
Settings:"Innstillinger","Stop the program":"Stopp programmet",Add:"Legg til","Showing 60 of {0}. Search to find more.":"Viser 60 av {0}. Søk for å finne flere.",Locate:"Finn",Twice:"To ganger",Clear:"Nullstill","Could not load the rooms from":"Fikk ikke hentet rommene fra",Weather:"Vær","The numbers below the hours are precipitation in mm.":"Tallene under timene er nedbør i mm.","Turn off indoors":"Slå av inne","Next 24 hours":"Neste døgn",Home:"Hjem","Empty sections, such as “Now playing\
” when nothing is playing, are not shown.":"Tomme seksjoner, som «Spilles nå» når ingenting spilles, vises ikke.",Lights:"Lys","Change the order of the rooms on Home.":"Rekkefølgen på rommene endrer du på Hjem.",Humidity:"Luftfuktighet","Last 24 hours":"Siste 24 timer","The same order is used on Home and Lights.":"Samme rekkefølge brukes på Hjem og Lys.","One tap opens to {0}%, three taps open fully.":"Ett trykk åpner til {0} %, tre trykk åpner helt.","Used when you sort by “Custom \
order”.":"Brukes når du sorterer etter «Egen rekkefølge».",Total:"Sum","Same usage with":"Samme forbruk med",". Calculated from hourly usage and price. Your bill may differ slightly.":". Beregnet fra timesforbruk og pris, med mva. Fakturaen kan avvike litt.","Supplier markup":"Påslag fra strømselskapet","Not set":"Ikke lagt inn",Set:"Legg inn","Calculating the cost.":"Regner ut kostnaden.","Average of the three peaks":"Snitt av de tre toppene","Tier {0} to {1} kW, {2} {cur}/month":"Trinn\
 {0} til {1} kW, {2} {cur}/mnd","A new daily peak of {0} kWh/h adds {1} {cur}":"En ny døgntopp på {0} kWh/h gir {1} {cur} mer","Capacity tier limit":"Grense for effekttrinnet","Open doors are always shown first.":"Åpne d{sub}r vises alltid øverst.","Also sets the order of the quick actions on Home.":"Styrer også rekkefølgen på hurtigvalgene på Hjem.","“Done” sets the date to today and restarts the count.":"«Utført» setter datoen til i dag og starter tellingen på nytt.","Done|task":"\
Utført","Only shown to administrators.":"Vises bare for administratorer.",Show:"Vis","Add device":"Legg til enhet",Undo:"Angre","Change name and room":"Endre navn og rom",Close:"Lukk","Indoor climate, {0}":"Inneklima, {0}",Period:"Periode","Change name or room, {0}":"Endre navn eller rom, {0}","Move {0} up":"Flytt {0} opp","Move {0} down":"Flytt {0} ned","Trend in {0}":"Utvikling i {0}","Turn {0} {1}":"Slå {0} {1}","{0} in Home Assistant":"{0} i Home Assistant","{0}, position":"{0}, åpning","\
{0} percent open":"{0} prosent åpen","Open all blinds to {0} percent. Tap three times to open fully.":"Åpne alle rullegardiner til {0} prosent. Trykk tre ganger for å åpne helt.","Close all blinds":"Lukk alle rullegardiner","Temperature over time":"Temperatur over tid","Previous day":"Forrige døgn","Lower temperature, {0}":"Senk temperatur, {0}","Raise temperature, {0}":"Øk temperatur, {0}","Operating mode":"Driftsmodus","Lower temperature":"Senk temperatur","Raise temperature":"Øk tempera\
tur","Electricity price per hour":"Strømpris per time","{0}: {1} {cur}":"kl. {0}: {1} {cur}","Delete grid tariff from {0}":"Slett nettleie fra {0}","Government scheme":"Statlig ordning","Open {0}":"Åpne {0}","Lights in {0}":"Lys i {0}",Previous:"Forrige","Play or pause":"Spill eller pause",Next:"Neste","Choose view":"Velg visning",Less:"Mindre",More:"Mer","{0}, {1}. Show details":"{0}, {1}. Vis detaljer","{0}, power":"{0}, strøm","Volume, {0}":"Volum, {0}","{0}. Show details":"{0}. Vis detalj\
er","Previous, {0}":"Forrige, {0}","Next, {0}":"Neste, {0}","Search by name or ID":"Søk på navn eller ID","Add {0}":"Legg til {0}","Weather: {0}":"Vær: {0}",Back:"Tilbake","Map of {0}, open full size":"Kart over {0}, åpne i full størrelse",Rooms:"Rom","Hour by hour":"Time for time","Next 24 hours, hour by hour":"Neste døgn, time for time","{0}, menu{1}":"{0}, meny{1}","Profile menu":"Profilmeny","Show {0} on Home":"Vis {0} på Hjem","Filter lights":"Filtrer lys","All lights, {0}":"Alle lys\
, {0}","Show indoor climate over time, {0}":"Vis inneklima over tid, {0}","Remove {0}":"Fjern {0}","Filter by status":"Filtrer på status","All lights in {0}":"Alle lys i {0}","Main menu":"Hovedmeny","{0}, from Home Assistant":"{0}, fra Home Assistant","{0} is hidden":"{0} er skjult","{0} was added":"{0} er lagt til","{0} is shown again":"{0} vises igjen","{0} was removed":"{0} er fjernet","Opening the blinds to {0}%":"Åpner rullegardinene til {0} %","{0}% open":"{0} % åpen","To {0}%":"Til {0}\
 %","{0}":"kl. {0}","target {0}°":"ønsket {0}°","24 hours to {0} {1}":"Døgnet til {0} kl. {1}","{0} hours":"{0} timer","{0} min":"{0} min","{0} {cur}":"{0} {cur}",", now {0}°":", {0}° nå","{0} to {1}":"Kl. {0} til {1}","{0} covers":"{0} dekker","Lowest, {0}":"Lavest, kl. {0}","Highest, {0}":"Høyest, kl. {0}","Delete the grid tariff valid from {0}?":"Slette nettleien som gjelder fra {0}?","Tier {0} to {1} kW":"Trinn {0} til {1} kW","In {0} days":"Om {0} dager","Electricity {0} {cur} per k\
ilowatt hour{1}":"Strøm {0} {cur} per kilowattime{1}","Next mail: {0}":"Neste post: {0}","Waste collection {0}: {1}":"Søppeltømming {0}: {1}","{0} is cleaning":"{0} støvsuger","{0} open":"{0} åpen","{0} doors or windows open":"{0} d{sub}r eller vinduer åpne","{0} lights on":"{0} lys på","{0} low battery":"{0} lavt batteri","{0} on":"{0} på","{0} is on":"{0} er på","Weather, {0}":"Været: {0}","{0} degrees":"{0} grader","{0} {cur}/kWh":"{0} {cur}/kWh","Using {0} W now":"Bruker {0} W nå",
"Unlock {0}?":"Låse opp {0}?","Open {0}?":"Åpne {0}?","Close {0}?":"Lukke {0}?","Shut {0}?":"Stenge {0}?","now {0}°":"{0}° nå","On, {0}%":"På, {0} %","On, target {0}%":"På, ønsket {0} %","{0} h {1} min left":"{0} t {1} min igjen","{0} min left":"{0} min igjen","Turn off {0}?":"Slå av {0}?","{0} h{1}":"{0} t{1}"," of {0}°":" av {0}°"," to {0}":" til {0}","Stop the program on {0}?":"Stoppe programmet på {0}?","{0} h {1} min":"{0} t {1} min","done around {0}":"ferdig ca. {0}","{0} {1} i\
n use":"{0} {1} i bruk","{0} kWh last 24 hours":"{0} kWh siste døgn","since {0}":"siden {0}","ink {0}%":"blekk {0} %","Used in {0} {1}":"Brukes i {0} {1}","Add to {0}":"Legg til i {0}","{0}° to {1}°":"{0}° til {1}°","Gusts {0} m/s":"Vindkast {0} m/s","Dry {0}":"Opphold {0}","{0} and {1}":"{0} og {1}","{0}{1}":"kl. {0}{1}","{0} until around {1}":"{0} til ca. {1}","{0} from around {1}":"{0} fra ca. {1}","Start {0} in the whole house?":"Starte {0} i hele huset?","Vacuum {0}{1}?":"Støvsuge {0}{\
1}?","Start in {0} rooms":"Start i {0} rom","{0} hours left":"{0} timer igjen","Turn off {0} lights indoors? Outdoor and Christmas lights stay on.":"Slå av {0} lys inne? Utelys og julelys forblir på.",", {0}° outside":", {0}° ute","{0} of {1} on":"{0} av {1} på","{0}{1} {cur}":"{0}{1} {cur}","{0} kWh, {1} {sub} on average":"{0} kWh, {1} {sub} i snitt","{0}, {1} {sub}/kWh including taxes":"{0}, {1} {sub}/kWh med avgifter","{0} {1}":"{0} kl. {1}","Since {0}{1}":"Siden {0}{1}","Last changed by\
 {0}":"Sist endret av {0}","Open: {0}":"Åpen: {0}","{0}: set to today":"{0}: satt til i dag","{0} days ago":"{0} dager siden","Turn on {0}?{1}":"Slå på {0}?{1}","Unavailable ({0})":"Uten kontakt ({0})","Hidden devices ({0})":"Skjulte enheter ({0})",Climate:"Klima",Energy:"Strøm",Security:"Sikkerhet","Clear|weather":"Klart",Sunny:"Sol","Partly cloudy":"Delvis skyet",Cloudy:"Skyet",Fog:"Tåke",Wind:"Vind","Windy and cloudy":"Vind og skyer",Rain:"Regn","Heavy rain":"Kraftig regn",Snow:"Snø",Sleet:"\
Sludd",Hail:"Hagl",Thunder:"Torden","Rain and thunder":"Regn og torden","Extreme weather":"Ekstremvær","Electricity support":"Strømstøtte",Norgespris:"Norgespris",None:"Ingen","Now playing":"Spilles nå",Tomorrow:"I morgen","Power peaks this month":"Effekttopper denne måneden","Doors and security":"D{sub}r og sikkerhet","Audio and video":"Lyd og bilde","Lowest first":"Lavest først","No smoke":"Ingen røyk",Smoke:"Røyk","Dry|surface":"Tørt","Water leak":"Vannlekkasje","No gas":"Ingen gass",
Gas:"Gass","No CO":"Ingen CO","Carbon monoxide":"Kullos",Ready:"Klar","Delayed start":"Utsatt start",Running:"Kj{sub}r",Pause:"Pause","Needs attention":"Trenger tilsyn",Done:"Ferdig",Error:"Feil",Aborting:"Avbryter",Prewash:"Forvask","Pre-rinsing":"Forskyller","Main wash":"Hovedvask",Rinsing:"Skyller","Final rinse":"Siste skylling",Drying:"Tørker",Preheating:"Forvarmer","Auto 35 to 45°":"Auto 35 til 45°","Auto 45 to 65°":"Auto 45 til 65°","Auto 65 to 75°":"Auto 65 til 75°","Eco 50°":"Eco\
 50°","Intensive 70°":"Intensiv 70°","Short 60°":"Kort 60°","Quick 45°":"Hurtig 45°","Quick 65°":"Hurtig 65°","Glass 40°":"Glass 40°","Night wash":"Nattvask","Machine care":"Maskinpleie","Pre-rinse":"Forskylling","Hot air":"Varmluft","Hot air eco":"Varmluft eco","Hot air grilling":"Varmluftsgrill","Top and bottom heat":"Over- og undervarme","Top and bottom heat eco":"Over- og undervarme eco","Bottom heat":"Undervarme",Pizza:"Pizza","Large grill":"Stor grill","Small grill":"Liten grill",
Preheat:"Forvarming","Slow cook":"Langtidssteking","Keep warm":"Holde varm",Defrost:"Tining","Intensive heat":"Intensivvarme",Microwave:"Mikrobølger",Docked:"I ladestasjonen",Vacuum:"Støvsuger","Returning to dock":"På vei til laderen",Idle:"Står stille","Needs help":"Trenger hjelp",Quiet:"Stille",Gentle:"Skånsom",Normal:"Normal",Turbo:"Turbo",Max:"Maks","Low|water":"Lite",Medium:"Middels","High|water":"Mye",Custom:"Tilpasset","The laser is blocked":"Laseren er blokkert","The bumper is stuck":"\
Støtfangeren sitter fast","The wheels are off the ground":"Hjulene er i løse luften","Clean the cliff sensors":"Rengjør fallsensorene","The main brush is stuck":"Hovedbørsten sitter fast","The side brush is stuck":"Sidebørsten sitter fast","The wheels are stuck":"Hjulene sitter fast",Stuck:"Sitter fast","The dustbin is missing":"Støvbeholderen mangler","The filter is wet or clogged":"Filteret er vått eller tett","The filter is clogged":"Filteret er tett","Low battery":"Lavt batteri","Not \
charging":"Lader ikke",Tilted:"Står skjevt","Cannot find the dock":"Finner ikke laderen","In a no-go zone":"Står i en sperret sone","At a virtual wall":"Står ved en virtuell vegg","Clean the wall sensor":"Rengjør veggsensoren",Heating:"Varme",Heat:"Varme",Upkeep:"Vedlikehold",Offline:"Frakoblet",Cool:"Kjøle",Auto:"Auto","Dry|hvac":"Tørk",Fan:"Vifte",Disarmed:"Alarm av","Armed home":"Skallsikring på","Armed away":"Alarm på","Armed night":"Nattalarm på",Arming:"Alarm aktiveres","Waiting f\
or code":"Venter på kode","Alarm triggered":"Alarm utløst",Open:"Åpen",Closed:"Lukket",Opening:"Åpner",Closing:"Lukker",Locked:"Låst",Unlocked:"Ulåst",Locking:"Låser",Unlocking:"Låser opp",Jammed:"Blokkert",on:"på",Other:"Annet","Could not save the setup":"Fikk ikke lagret oppsettet","Using name and room from Home Assistant":"Henter navn og rom fra Home Assistant",Saved:"Lagret","Same as Home Assistant":"Som i Home Assistant","24 h":"24 t","7 d":"7 d","Could not change the label in Home\
 Assistant":"Fikk ikke endret labelen i Home Assistant","No area":"Uten område",Now:"Nå","Loading history":"Henter historikk","No history stored for this period.":"Ingen lagret historikk for denne perioden.",On:"På","Opening the blinds fully":"Åpner rullegardinene helt",Stop:"Stopp",Blinds:"Rullegardiner","Closing the blinds":"Lukker rullegardinene","Outdoor shades":"Utvendig",running:"i drift","Use the arrow keys to read values":"Bruk piltastene for å lese av","This day":"Dette døgnet","L\
ast 24 h":"Siste døgn",Outside:"Ute","Low and high":"Lavest og høyest",Runtime:"I drift","Approx.":"Omtrent","Heating|action":"Varmer",Cooling:"Kjøler",Defrosting:"Avriming",Low:"Lav","Medium low":"Middels lav","Medium high":"Middels høy",High:"Høy",Powerful:"Kraftig","Frost protection":"Frostsikring",Eco:"Øko",Away:"Borte","Idle|heating":"I ro",Program:"Program","electricity support":"strømstøtte","Spot price":"Spotpris","Spot price now":"Spotpris nå","Now, ":"Nå, "," ahead":" fremove\
r","Norgespris, adjustment":"Norgespris, justering","Grid tariff":"Nettleie",Markup:"Påslag","Choose the date the price is valid from":"Velg datoen prisen gjelder fra","All prices must be numbers":"Alle priser må være tall","New grid tariff saved":"Ny nettleie er lagret",Delete:"Slett",Current:"Gjelder nå",Upcoming:"Kommende","Energy charge":"Energiledd","{cur}/month":"{cur}/mnd","Enter a number":"Skriv et tall","Your electricity contract":"Strømavtalen din","Fixed fee":"Fastbeløp","cheap \
compared to the rest of the day":"billig i forhold til resten av dagen","expensive compared to the rest of the day":"dyr i forhold til resten av dagen","about the same as today's average":"omtrent som snittet i dag",Today:"I dag","No date":"Ingen dato","Cheap now":"Billig nå","Normal price":"Vanlig pris","Expensive now":"Dyrt nå","Per kWh":"Per kWh",", Norgespris":", Norgespris",Mail:"Post"," and ":" og ",Waste:"Søppel","Garage door open":"Garasjeport åpen","needs help":"trenger hjelp","blin\
d open":"gardin åpen","blinds open":"gardiner åpne","Heating now":"Varmer nå","Cooling now":"Kjøler nå"," high":" høy",Cameras:"Kameraer","Weather|card":"Været","around ":"ca. ","Nothing to show here.":"Ingenting å vise her.",Motion:"Bevegelse","No motion":"Ingen bevegelse",Unavailable:"Uten kontakt",Unlock:"Lås opp",Lock:"Lås",Since:"Siden",since:"siden",Shut:"Stengt",Shutting:"Stenger","Shut|verb":"Steng",Mowing:"Klipper",Paused:"Satt på pause","Returning to dock|mower":"På vei til \
lading",Dock:"Til lading",Start:"Start",Electric:"Elektrisk","Heat pump":"Varmepumpe","High demand":"Høyt behov","door is open":"d{sub}n er åpen",Inactive:"Inaktiv","Turn off":"Slå av","Active|running":"I gang","Selected program":"Valgt program",Door:"Dør",Salt:"Salt","Rinse aid":"Glansemiddel",Full:"Fullt","Nearly empty":"Snart tomt",Empty:"Tomt","Power now|appliance":"Effekt nå","Last 7 days":"Siste 7 dager",Yesterday:"I går","In progress":"Pågår","In use":"I bruk","Residual heat":"Res\
tvarme","Refill salt":"Fyll på salt","Refill rinse aid":"Fyll på glansemiddel",zone:"sone",zones:"soner","Close|question":"Lukke",Printing:"Skriver ut",Stopped:"Stoppet","Sleep mode":"Hvilemodus",Processing:"Arbeider","Out of paper":"Tomt for papir","Water left":"Vann igjen","CO₂":"CO₂",Particulates:"Svevestøv","Not in use":"Ikke i bruk",Playing:"Spiller","Playing now":"Spiller nå",Play:"Spill","Checking automations":"Sjekker automasjoner",automation:"automasjon",automations:"automasjone\
r","Not used in any automations":"Brukes ikke i noen automasjoner",Active:"Aktiv",Disabled:"Deaktivert","Unavailable|state":"Utilgjengelig","No matches.":"Ingen treff.","Everything in this room is already shown.":"Alt i dette rommet vises allerede.","May be slippery":"Kan bli glatt","through tomorrow":"til og med i morgen","for the rest of the day":"resten av dagen",Precipitation:"Nedbør"," tomorrow":" i morgen",Charging:"Lader","To dock":"Til laderen",Resume:"Fortsett","Whole house":"Hele huse\
t","The vacuum is unavailable.":"Støvsugeren er uten kontakt."," and $1":" og $1"," twice":" to ganger","Replace soon":"Bør byttes","Main brush":"Hovedbørste","Side brush":"Sidebørste",Sensors:"Sensorer","Clean soon":"Bør rengj{sub}s","the house":"huset","Choose rooms":"Velg rom",Busy:"Opptatt nå","Choose rooms first":"Velg rom først",Suction:"Sugekraft","Mop water":"Vann på moppen","Last run":"Siste runde",Maintenance:"Vedlikehold","Nothing added yet. Use Add to show any entity from Hom\
e Assistant here.":"Ingenting er lagt til. Trykk Legg til for å vise en hvilken som helst enhet fra Home Assistant her.","No weather service found in Home Assistant.":"Fant ingen værtjeneste i Home Assistant.","Humidity|short":"Fukt",Sunrise:"Sol opp",Sunset:"Sol ned","tomorrow ":"i morgen ","Waiting for the forecast.":"Venter på prognosen."," Forecast from MET Norway.":" Værvarsel fra met.no, Meteorologisk institutt.","Coming days":"Dagene fremover","This dashboard is edited in its YAML fil\
e":"Dette dashboardet redigeres i YAML-filen",Sidebar:"Sidemeny",Notifications:"Varslinger","Edit Home":"Rediger Hjem","Profile settings":"Profilinnstillinger","Edit YAML":"Rediger YAML",Profile:"Profil",notification:"varsel",notifications:"varsler","Good night":"God natt","Good morning":"God morgen",Hello:"God dag","Good evening":"God kveld","Weather, energy, mail and waste":"Vær, strøm, post og søppel",Alerts:"Varsler","Mode and quick actions":"Modus og hurtigvalg","Alarm and locks":"Alarm \
og låser","Disarm the alarm?":"Slå av alarmen?","Home|alarm":"Hjemme","Arm home?":"Slå på skallsikring?","Arm the whole house?":"Slå på alarmen for hele huset?",Night:"Natt","Arm for the night?":"Slå på nattalarmen?",Alarm:"Alarm","Locks and garage":"Låser og port",Sections:"Seksjoner","Not shown":"Vises ikke"," On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below.":" På stor skje\
rm ligger varsler, vær, strøm, post, søppel og hurtigvalg alltid øverst, noen seksjoner til høyre for rommene, og strøm under.",All:"Alle","All lights are off.":"Alle lys er av.","No lights here.":"Ingen lys her.",Heaters:"Panelovner","Floor heating":"Varmekabler","Main heating":"Hovedvarme",Heater:"Panelovn",Shades:"Solskjerming","Cost today":"Kostnad i dag","This month":"Denne måneden","Cost this month":"Kostnad måned","Appliances, ":"Apparater, ",Usage:"Forbruk",Name:"Navn","Custom or\
der":"Egen rekkefølge","Price and usage":"Pris og forbruk",Price:"Pris","Controlled by the electricity price":"Styres av strømprisen","Overridden, controlled manually":"Overstyrt, styres manuelt",Meter:"Måler","Cost so far":"Kostnad så langt","Your bill so far":"Regningen så langt","Electricity at spot price":"Strøm til spotpris","Markup and fixed fee":"Påslag og fastbeløp","Grid tariff, energy":"Nettleie, energiledd","Grid tariff, capacity":"Nettleie, kapasitetsledd","Close to the next \
tier":"Nær neste trinn","To the next tier":"Til neste trinn",Contract:"Avtale",today:"i dag",yesterday:"i går","The door is open":"D{sub}n er åpen","The door is closed":"D{sub}n er lukket","Open the garage door?":"Åpne garasjeporten?","Close the garage door?":"Lukke garasjeporten?",Status:"Status",Doors:"D{sub}r",Detectors:"Varslere","Locks and alarm":"Låser og alarm","No door sensors match “doors” in the configuration.":"Ingen dørsensorer passer med «dorer» i oppsettet.",Mode:"Modus",
Modes:"Moduser","Add mode":"Legg til modus","No modes added.":"Ingen moduser er lagt til.",Scenes:"Stemninger",Tasks:"Oppgaver","Not recorded":"Ikke registrert",Batteries:"Batterier",Critical:"Kritisk","Low|battery":"Lavt",OK:"OK",batteries:"batterier","Lowest level":"Lavest nivå","Highest level":"Høyest nivå","No batteries with this status.":"Ingen batterier med denne statusen.",Added:"Lagt til","Add to Other":"Legg til i Annet",Groups:"Grupper",Admin:"Admin",Tools:"Verktøy","Add to Admin":"\
Legg til i Admin"," The Zigbee network will be opened to new devices.":" Zigbee-nettet åpnes for nye enheter.","Does not exist in Home Assistant":"Finnes ikke i Home Assistant",Appliances:"Apparater",Camera:"Kamera",Devices:"Enheter",Trend:"Utvikling","Brightness outside":"Lysstyrke ute",Remove:"Fjern",Hide:"Skjul",Filter:"Filter",off:"av","No grid tariff added":"Ingen nettleie lagt inn","Prices are shown without grid tariff.":"Prisene vises uten nettleie.","Enter the prices including VAT.":"Sk\
riv inn prisene med mva."," Consumption tax and the Enova fee are added automatically.":" Forbruksavgift og Energifondet legges til automatisk."}});function yi(v,t){let i=[ot,ie,ut,Nt].join(),s=String(t??v?.language??"en").toLowerCase(),a=s.split("-")[0];ot=xi[_i[a]??a]?_i[a]??a:"en",ie=ot==="en"?v?.config?.country==="US"?"en-US":"en-GB":ot==="nb"?"nb-NO":s;let r=v?.config?.currency??"EUR";return ut=["NOK","SEK","DKK"].includes(r)?"kr":new Intl.NumberFormat("en",{style:"currency",currency:r,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(o=>o.type==="currency")?.value??r,wi=Ki[r]??"ct",Nt=v?.locale?.time_format==="12",i!==[ot,ie,ut,Nt].
join()}function e(v,...t){let i=xi[ot]?.[v]??v.split("|")[0];return(ki()?i.replace(/(\{\d+\}) \{cur\}/g,"{cur}$1"):i).replace(/\{(\d+|cur|sub)\}/g,(s,a)=>a==="cur"?ut:a==="sub"?wi:t[a]??"")}var xi,_i,Ki,ot,ie,ut,wi,Nt,ki,Y,gt,yt,tt,se,Ot,kt,et,St,Ae=Q(()=>{$i();xi={nb:vi},_i={no:"nb",nn:"nb"},Ki={NOK:"øre",SEK:"öre",DKK:"øre",EUR:"ct",USD:"¢",GBP:"p"},ot="en",ie="en-GB",ut="kr",wi="øre",Nt=!1;ki=()=>ot==="en"&&ut!=="kr";Y=()=>ie,gt=()=>ut,yt=v=>ki()?`${ut}${v}`:`${v} ${ut}`,tt=()=>ot==="nb"?
" %":"%",se=v=>ot===v,Ot=v=>String(v).padStart(2,"0"),kt=(v,t)=>Nt?`${v%12||12}:${Ot(t)} ${v<12?"am":"pm"}`:`${Ot(v)}${ot==="nb"?".":":"}${Ot(t)}`,et=v=>Nt?`${v%12||12} ${v%24<12?"am":"pm"}`:ot==="nb"?Ot(v):`${Ot(v)}:00`,St=v=>Nt?`${v%12||12}${v%24<12?"a":"p"}`:Ot(v)});function He(){ae=[["home",e("Home"),"mdi:home-variant"],["lights",e("Lights"),"mdi:lightbulb-variant"],["climate",e("Climate"),"mdi:thermometer"],["energy",e("Energy"),"mdi:lightning-bolt"],["security",e("Security"),"mdi:shield-home"],["more",e("More"),"mdi:dots-horizontal"]],ht={"clear-night":[e("Clear|weather"),"mdi:weather-night"],sunny:[e("Sunny"),"mdi:weather-sunny","sun"],partlycloudy:[e("Partly cloudy"),"mdi:weather-partly-cloudy","sun"],cloudy:[e("Cloudy"),"mdi:weather-cloudy"],fog:[e("F\
og"),"mdi:weather-fog"],windy:[e("Wind"),"mdi:weather-windy"],"windy-variant":[e("Windy and cloudy"),"mdi:weather-windy-variant"],rainy:[e("Rain"),"mdi:weather-rainy","wet"],pouring:[e("Heavy rain"),"mdi:weather-pouring","wet"],snowy:[e("Snow"),"mdi:weather-snowy","wet"],"snowy-rainy":[e("Sleet"),"mdi:weather-snowy-rainy","wet"],hail:[e("Hail"),"mdi:weather-hail","wet"],lightning:[e("Thunder"),"mdi:weather-lightning","sun"],"lightning-rainy":[e("Rain and thunder"),"mdi:weather-lightning-rainy","\
wet"],exceptional:[e("Extreme weather"),"mdi:alert-outline","sun"]},re={support:e("Electricity support"),norgespris:e("Norgespris"),none:e("None")},Oe={[e("Rooms")]:"mdi:floor-plan",[e("Lights")]:"mdi:lightbulb-outline",[e("Heating")]:"mdi:radiator",[e("Shades")]:"mdi:roller-shade",[e("Trend")]:"mdi:chart-line",[e("Now playing")]:"mdi:music",[e("Vacuum")]:"mdi:robot-vacuum",[e("Cameras")]:"mdi:cctv",[e("Heaters")]:"mdi:radiator",[e("Floor heating")]:"mdi:heating-coil",[e("Blinds")]:"mdi:roller-s\
hade",[e("Tomorrow")]:"mdi:calendar-arrow-right",[e("Power peaks this month")]:"mdi:chart-bar",[e("Devices")]:"mdi:devices",[e("Doors and security")]:"mdi:shield-home-outline",[e("Appliances")]:"mdi:power-plug-outline",[e("Sensors")]:"mdi:motion-sensor",[e("Audio and video")]:"mdi:speaker",[e("Camera")]:"mdi:cctv",[e("Lowest first")]:"mdi:sort-ascending"},rt={smoke:[e("No smoke"),e("Smoke"),"mdi:smoke-detector-variant"],moisture:[e("Dry|surface"),e("Water leak"),"mdi:water-alert"],gas:[e("No gas"),
e("Gas"),"mdi:gas-cylinder"],carbon_monoxide:[e("No CO"),e("Carbon monoxide"),"mdi:molecule-co"]},Ut={inactive:e("Off"),ready:e("Ready"),delayedstart:e("Delayed start"),run:e("Running"),pause:e("Pause"),actionrequired:e("Needs attention"),finished:e("Done"),error:e("Error"),aborting:e("Aborting")},le={prewash:e("Prewash"),prerinse:e("Pre-rinsing"),mainwash:e("Main wash"),rinse:e("Rinsing"),intermediaterinse:e("Rinsing"),finalrinse:e("Final rinse"),drying:e("Drying"),preheat:e("Preheating")},Ee={
auto1:e("Auto 35 to 45°"),auto2:e("Auto 45 to 65°"),auto3:e("Auto 65 to 75°"),eco50:e("Eco 50°"),intensiv70:e("Intensive 70°"),kurz60:e("Short 60°"),quick45:e("Quick 45°"),quick65:e("Quick 65°"),glas40:e("Glass 40°"),nightwash:e("Night wash"),machinecare:e("Machine care"),prerinse:e("Pre-rinse"),hotair:e("Hot air"),hotaireco:e("Hot air eco"),hotairgrilling:e("Hot air grilling"),topbottomheating:e("Top and bottom heat"),topbottomheatingeco:e("Top and bottom heat eco"),bottomheating:e("Bo\
ttom heat"),pizzasetting:e("Pizza"),grilllargearea:e("Large grill"),grillsmallarea:e("Small grill"),preheating:e("Preheat"),slowcook:e("Slow cook"),keepwarm:e("Keep warm"),defrost:e("Defrost"),intensiveheat:e("Intensive heat"),microwave:e("Microwave")},Me={docked:e("Docked"),cleaning:e("Vacuum"),returning:e("Returning to dock"),paused:e("Pause"),idle:e("Idle"),error:e("Needs help")},De={quiet:e("Quiet"),gentle:e("Gentle"),balanced:e("Normal"),turbo:e("Turbo"),max:e("Max"),off:e("Off"),low:e("Low\
|water"),medium:e("Medium"),high:e("High|water"),custom_water_flow:e("Custom")},Le={lidar_blocked:e("The laser is blocked"),bumper_stuck:e("The bumper is stuck"),wheels_suspended:e("The wheels are off the ground"),cliff_sensor_error:e("Clean the cliff sensors"),main_brush_jammed:e("The main brush is stuck"),side_brush_jammed:e("The side brush is stuck"),wheels_jammed:e("The wheels are stuck"),robot_trapped:e("Stuck"),no_dustbin:e("The dustbin is missing"),strainer_error:e("The filter is wet or c\
logged"),filter_blocked:e("The filter is clogged"),low_battery:e("Low battery"),charging_error:e("Not charging"),robot_tilted:e("Tilted"),return_to_dock_fail:e("Cannot find the dock"),nogo_zone_detected:e("In a no-go zone"),invisible_wall_detected:e("At a virtual wall"),wall_sensor_dirty:e("Clean the wall sensor")},nt={off:[e("Off"),"mdi:power"],heat:[e("Heat"),"mdi:fire"],cool:[e("Cool"),"mdi:snowflake"],heat_cool:[e("Auto"),"mdi:autorenew"],auto:[e("Auto"),"mdi:autorenew"],dry:[e("Dry|hvac"),"\
mdi:water-percent"],fan_only:[e("Fan"),"mdi:fan"]},Wt={disarmed:e("Disarmed"),armed_home:e("Armed home"),armed_away:e("Armed away"),armed_night:e("Armed night"),arming:e("Arming"),pending:e("Waiting for code"),triggered:e("Alarm triggered")},At={open:e("Open"),closed:e("Closed"),opening:e("Opening"),closing:e("Closing")},Mt={locked:e("Locked"),unlocked:e("Unlocked"),locking:e("Locking"),unlocking:e("Unlocking"),jammed:e("Jammed")}}var ae,ze,ht,Ce,Si,re,Te,Ne,F,A,N,oe,Ai,Oe,zi,ne,rt,at,Et,Ut,Gi,le,
Ee,ce,Me,De,Le,ft,Z,Ci,nt,Wt,At,Mt,Ti=Q(()=>{Zt();Ae();ze=["unavailable","unknown"],Ce=[{from:"2027-01-01",norgespris:.5625,threshold:.9875,tax:.0915+.0125},{from:"2025-10-01",norgespris:.5,threshold:.9625,tax:.0891+.0125}],Si=5e3,Te=[[/^auto/i,"mdi:home-automation"],[/syk|sick/i,"mdi:emoticon-sick-outline"],[/hjemmekontor|home office/i,"mdi:laptop"],[/ferie|holiday|vacation/i,"mdi:palm-tree"],[/borte|away/i,"mdi:home-export-outline"],[/hjemme|\bhome\b/i,"mdi:home-account"],[/natt|sov|night|sleep/i,
"mdi:weather-night"],[/gjest|besøk|guest/i,"mdi:account-group"],[/fest|party/i,"mdi:party-popper"],[/film|kino|movie|cinema/i,"mdi:movie-open"]],Ne=v=>Te.find(([t])=>t.test(v))?.[1]??"mdi:circle-medium",F=(v,t=0)=>{let i=new Date(v);return i.setDate(i.getDate()+t),`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`},A=v=>v==null?[]:Array.isArray(v)?v:[v],N=(v,t=1)=>Number(v).toLocaleString(Y(),{minimumFractionDigits:t,maximumFractionDigits:t}),oe=
v=>v.state!=="on"?0:v.attributes.brightness==null?100:Math.max(1,Math.round(v.attributes.brightness/2.55)),Ai=[[/stue|living|lounge/i,"mdi:sofa"],[/kjøkken|kitchen/i,"mdi:silverware-fork-knife"],[/barnerom|nursery|kids|child/i,"mdi:teddy-bear"],[/soverom|bedroom/i,"mdi:bed-king"],[/kontor|office|study/i,"mdi:desk"],[/^bad|baderom|bathroom|toilet|\bwc\b/i,"mdi:shower-head"],[/vaskerom|laundry|utility/i,"mdi:washing-machine"],[/loft|attic/i,"mdi:home-roof"],[/kjeller|basement|cellar/i,"mdi:stairs\
-down"],[/garasje|garage/i,"mdi:garage-variant"],[/gang|entré|entre|hall|entrance/i,"mdi:coat-rack"],[/^ute|outdoor|outside|garden|patio|terrace/i,"mdi:tree"]],zi={indoor:"mdi:home-thermometer",heating:"mdi:radiator",temperature:"mdi:thermometer",humidity:"mdi:water-percent",shades:"mdi:roller-shade",price:"mdi:chart-bar",contract:"mdi:file-document-edit-outline",meter:"mdi:gauge",usage:"mdi:power-plug",status:"mdi:shield-home",doors:"mdi:door",detectors:"mdi:smoke-detector-variant",cameras:"md\
i:cctv",mode:"mdi:tune-variant",maintenance:"mdi:wrench-clock",other:"mdi:shape-outline",batteries:"mdi:battery-70",admin:"mdi:shield-key"},ne=v=>v>=95?"mdi:battery":v<10?"mdi:battery-alert-variant-outline":`mdi:battery-${Math.floor(v/10)*10}`,at=l`<i><ha-icon class="off" .icon=${"mdi:power-off"}></ha-icon><ha-icon class="on" .icon=${"mdi:power-on"}></ha-icon></i>`,Et=["motion","occupancy","presence","moving"],Gi=[[/oppvask|dishwasher/i,"mdi:dishwasher"],[/kombi|mikro|microwave/i,"mdi:microwave"],
[/topp|\bhob\b|cooktop/i,"mdi:pot-steam"],[/ovn|\boven\b/i,"mdi:stove"],[/tørke|dryer/i,"mdi:tumble-dryer"],[/vask|wash/i,"mdi:washing-machine"],[/kjøl|frys|fridge|freezer/i,"mdi:fridge"],[/ps\d|playstation|xbox/i,"mdi:controller"],[/vifte|\bfan\b/i,"mdi:fan"],[/skriver|print/i,"mdi:printer"],[/vannskål|water bowl/i,"mdi:cup-water"],[/lad(er|ing)|charg/i,"mdi:battery-charging"],[/bereder|vannstank|boiler|water heater/i,"mdi:water-boiler"]],ce=(v,t)=>Gi.find(([i])=>i.test(v))?.[1]??t,ft=["door",
"window","opening","garage_door"],Z=(v,t)=>A(t).some(i=>i===v||i.includes("*")&&new RegExp("^"+i.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")+"$").test(v)),Ci=/[\s_-]+(battery level|battery|batteri(nivå)?|contact|kontakt|door|dør|window|vindu|opening|åpning|smoke|røyk|water leak|moisture)$/i});var qi=Oi(()=>{Zt();di();mi();ui();bi();Ae();Ti();if(!document.getElementById("husly-font-inter")){let v=document.createElement("style");v.id="husly-font-inter",v.textContent=`@font-face{font-family:"Husly Inter";src:url(${gi}) format("woff2");font-weight:100 900;font-display:swap}`,document.head.append(v)}He();var Yi=`
  div:not(.edit-mode) > .header { display: none !important; }
  div:not(.edit-mode) > #view { padding-top: calc(var(--safe-area-inset-top, 0px) + var(--view-container-padding-top, 0px)) !important; }
`,je=class extends pt{static properties={_wattHistory:{state:!0},_coverDrag:{state:!0},_heatHistory:{state:!0},_mailOpen:{state:!0},_vsel:{state:!0},_vrep:{state:!0},_vm:{state:!0},_mapInfo:{state:!0},_tab:{state:!0},_room:{state:!0},_filter:{state:!0},_all:{state:!0},_hist:{state:!0},_ask:{state:!0},_dragLight:{state:!0},_temp:{state:!0},_sub:{state:!0},_sel:{state:!0},_edit:{state:!0},_dnd:{state:!0},_undo:{state:!0},_menu:{state:!0},_nt:{state:!0},_wasteOpen:{state:!0},_pick:{state:!0},_rel:{
state:!0},_msg:{state:!0},_range:{state:!0},_week:{state:!0},_histErr:{state:!0},_size:{reflect:!0,attribute:"size"},_dark:{type:Boolean,reflect:!0,attribute:"dark"}};constructor(){super(),this._tab="home",this._room=null,this._filter="on",this._all=!1,this._hist={},this._ask=null,this._dragLight=null,this._temp={},this._sub=null,this._sel=null,this._range="d",this._rel={},this._week={},this._histErr=!1,this._size="s",this._seen=new Set,this._timers={},this._onHash=()=>this._readHash()}static getStubConfig(){
return{}}setConfig(t){if(t.rooms!=null&&!Array.isArray(t.rooms))throw new Error('husly: "rooms" must be a list');this._base={auto_rooms:!0,battery_threshold:20,night_from:21,...t,rooms:A(t.rooms)},this._c={...this._base,rooms:this._order(this._season(this._base.rooms))},this._reg=null,this._hass&&this._resolve(this._hass),this._applyKiosk(),this.requestUpdate()}_season(t){return t.filter(i=>!i.months||i.months.includes(new Date().getMonth()+1))}_order(t){let i=o=>String(o).trim().toLowerCase(),s=A(
this._pref?.rooms).map(i),a=A(this._base.room_order).map(i);a.forEach((o,n)=>{s.includes(o)||s.splice(s.indexOf(a.slice(0,n).reverse().find(p=>s.includes(p)))+1,0,o)});let r=o=>{let n=s.indexOf(i(o.name));return n<0?s.length:n};return t.map((o,n)=>[o,n]).sort((o,n)=>r(o[0])-r(n[0])||o[1]-n[1]).map(o=>o[0])}floors(){let t=new Map;this._c.rooms.forEach(a=>{let r=a.floor??e("Other");t.has(r)||t.set(r,{name:r,level:a.level,rooms:[]}),t.get(r).rooms.push(a)});let i=A(this._pref?.floors),s=a=>{let r=i.
indexOf(a.name);return r>=0?r-1e3:a.name===e("Other")?999:a.level==null?500:a.level<0?100-a.level:a.level};return[...t.values()].sort((a,r)=>s(a)-s(r))}get admin(){return!!this._hass?.user?.is_admin}async _loadPref(){let t=async a=>{try{return(await this._hass.callWS({type:`frontend/get_${a}_data`,key:"husly"}))?.value??{}}catch(r){return console.warn(`husly: could not load preferences (${a})`,r),{}}},[i,s]=await Promise.all([t("system"),t("user")]);this._setPref(this.admin?{...s,...i}:{...i,...s},
!1)}_setPref(t,i=!0){this._pref={...this._pref,...t},this._c={...this._c,rooms:this._order(this._c.rooms)},"overrides"in t&&this._hass&&(this._reg=null,this._resolve(this._hass)),this.requestUpdate(),i&&this._hass.callWS({type:`frontend/set_${this.admin?"system":"user"}_data`,key:"husly",value:this._pref}).catch(s=>this._toast(e("Could not save the setup"),s))}_toast(t,i,s){i&&console.warn("husly:",t,i),this._msg=t,this._undo=s??null,clearTimeout(this._mt),this._mt=setTimeout(()=>{this._msg=null,
this._undo=null},s?8e3:4e3)}_ord(t,i,s=a=>a){let a=A(this._pref?.lister?.[t]),r=o=>{let n=a.indexOf(s(o));return n<0?a.length:n};return A(i).map((o,n)=>[o,n]).sort((o,n)=>r(o[0])-r(n[0])||o[1]-n[1]).map(o=>o[0])}_saveList(t,i){this._setPref({lister:{...this._pref?.lister,[t]:i}})}_saveRooms(t){let i=new Set(t),s=[...t];this._setPref({rooms:this._c.rooms.map(a=>i.has(a.name)?s.shift():a.name)})}_ui(t,i){return this._uiC??=(()=>{try{return JSON.parse(localStorage.getItem("husly-dashboard")??"{}")}catch{
return{}}})(),this._uiC[t]??i}_setUi(t,i){this._ui(t),this._uiC={...this._uiC,[t]:i};try{localStorage.setItem("husly-dashboard",JSON.stringify(this._uiC))}catch{}this.requestUpdate()}_editEntity(t){let i=this._pref?.overrides?.[t]??{};this._override={e:t,name:i.name??"",room:i.room??""},this.requestUpdate()}_saveOverride(t){let{e:i,name:s,room:a}=this._override,{[i]:r,...o}=this._pref?.overrides??{},n=t?{}:{...s.trim()?{name:s.trim()}:{},...a?{room:a}:{}};this._override=null,this._setPref({overrides:Object.
keys(n).length?{...o,[i]:n}:o}),this._toast(t?e("Using name and room from Home Assistant"):e("Saved"))}overrideDialog(){let t=this._override;if(!t)return b;let i=this._hass,s=()=>{this._override=null,this.requestUpdate()},a=this.st(t.e)?.attributes.friendly_name??t.e,r=i.entities?.[t.e],o=r?.area_id,n=i.devices?.[r?.device_id];for(let d=0;!o&&n&&d<5;d++)o=n.area_id,n=i.devices[n.parent_device_id];let p=d=>String(d).toLowerCase(),c=Object.values(i.areas??{}).filter(d=>!A(this._c.exclude_areas).some(
h=>p(h)===p(d.name))).sort((d,h)=>d.name.localeCompare(h.name,Y()));return l`<div class="scrim" @click=${s} @keydown=${d=>d.key==="Escape"&&s()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label="${e("Change name and room")}" @click=${d=>d.stopPropagation()}>
        <header>
          <span class="an"><b>${e("Name and room")}</b><span>${a}</span></span
          ><button class="rnd" aria-label="${e("Close")}" @click=${s}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          <label class="fe"
            ><span>${e("Name here")}</span
            ><input
              type="text"
              autocomplete="off"
              enterkeyhint="done"
              placeholder=${a}
              .value=${t.name}
              @input=${d=>this._override={...this._override,name:d.target.value}}
              @keydown=${d=>d.key==="Enter"&&this._saveOverride()}
          /></label>
          <label class="fe"
            ><span>${e("Room here")}</span
            ><select @change=${d=>this._override={...this._override,room:d.target.value}}>
              <option value="" ?selected=${!t.room}>
                ${o&&i.areas[o]?e("{0}, from Home Assistant",i.areas[o].name):e("Same as Home Assistant")}
              </option>
              ${c.filter(d=>d.area_id!==o).map(d=>l`<option value=${d.area_id} ?selected=${t.room===d.area_id}>${d.name}</option>`)}
            </select></label
          >
          <p class="ak">${e("Only affects this dashboard. Leave the name empty to use the one from Home Assistant.")}</p>
          <span class="kn2"
            >${this._pref?.overrides?.[t.e]?l`<button class="pill" @click=${()=>this._saveOverride(!0)}>${e("Reset")}</button>`:l`<button class="pill" @click=${s}>${e("Cancel")}</button>`}<button
              class="pill pri"
              @click=${()=>this._saveOverride()}
            >
              ${e("Save")}
            </button></span
          >
        </section>
      </section>
    </div>`}climateDialog(){let t=this._climateRoom&&this._c.rooms.find(a=>a.name===this._climateRoom);if(!t)return b;let i=()=>{this._climateRoom=null,this.requestUpdate()},s=[[t.temperature,e("Temperature")],[t.humidity,e("Humidity")]].filter(([a])=>this.val(a)!=null);return l`<div class="scrim" @click=${i} @keydown=${a=>a.key==="Escape"&&i()}>
      <section class="sheet appv broad" role="dialog" aria-modal="true" aria-label="${e("Indoor climate, {0}",t.name)}" @click=${a=>a.stopPropagation()}>
        <header>
          <span class="fi">${this.ic(t.icon??"mdi:home-thermometer")}</span><span class="an"><b>${t.name}</b><span>${e("Indoor climate")}</span></span>
          <div class="filter mini" role="group" aria-label="${e("Period")}">
            ${[["d",e("24 h")],["u",e("7 d")]].map(([a,r])=>l`<button aria-pressed=${this._range===a} @click=${()=>this._setRange(a,[t.temperature,t.humidity])}>${r}</button>`)}
          </div>
          <button class="rnd" aria-label="${e("Close")}" @click=${i}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${this.climate(t)}
          ${s.map(([a,r])=>l`<button
                class="link"
                @click=${()=>{i(),this.info(a)}}
              >
                ${r} ${e("in Home Assistant")} ${this.ic("mdi:chevron-right")}
              </button>`)}<button
            class="pill"
            @click=${()=>{i(),this._go("room-"+t.name)}}
          >
            ${this.ic(t.icon??"mdi:door")}${e("Open|verb")} ${t.name}
          </button>
        </section>
      </section>
    </div>`}sorter(t,i,s,a){let r=this._dnd?.key===t?this._dnd:null,o=i.map(d=>d.id),n=(d,h)=>{let g=[...o];g.splice(h,0,g.splice(d,1)[0]),s(g)},p=(d,h)=>{d.preventDefault();let g=d.currentTarget,m=[...g.closest(".sorter").children].map(U=>U.getBoundingClientRect()),w=d.clientY+window.scrollY,k=m[h].height,$=m.map(U=>U.top+U.height/2),u=h;g.setPointerCapture(d.pointerId),this._dnd={key:t,i:h,t:h,dy:0,H:k};let _=d.clientY,f=_,z=0,S=()=>{let U=f+window.scrollY-w,K=$[h]+U;u=$.filter((C,j)=>j!==h&&C<
K).length,this._dnd={key:t,i:h,t:u,dy:U,H:k}},T=()=>{let U=f<110&&f<_-4?-8:f>window.innerHeight-110&&f>_+4?8:0;U&&(window.scrollBy(0,U),S()),z=requestAnimationFrame(T)};z=requestAnimationFrame(T);let O=U=>{f=U.clientY,S()},R=U=>{cancelAnimationFrame(z),g.removeEventListener("pointermove",O),g.removeEventListener("pointerup",R),g.removeEventListener("pointercancel",R),this._dnd=null,U.type==="pointerup"&&u!==h&&n(h,u)};g.addEventListener("pointermove",O),g.addEventListener("pointerup",R),g.addEventListener(
"pointercancel",R)},c=d=>r?d===r.i?r.dy:d>r.i&&d<=r.t?-r.H:d<r.i&&d>=r.t?r.H:0:0;return l`<div class="card list sorter ${r?"drag":""}">
      ${st(i,d=>d.id,(d,h)=>l`<div class="row ${r?.i===h?"held":""}" style="transform:translateY(${c(h)}px)">
            ${i.length>1?l`<span class="grip" aria-hidden="true" @pointerdown=${g=>p(g,h)}>${this.ic("mdi:drag-horizontal-variant")}</span>`:b}${this.admin&&this._hass.states[d.id]?l`<button class="grow" aria-label="${e("Change name or room, {0}",d.name)}" @click=${()=>this._editEntity(d.id)}><b>${d.name}${this.ic("mdi:pencil-outline")}</b>${d.sub?l`<span>${d.sub}</span>`:b}</button>`:l`<div class="grow"><b>${d.name}</b>${d.sub?l`<span>${d.sub}</span>`:b}</div>`}
            ${i.length>1?l`<div class="seg"><button aria-label="${e("Move {0} up",d.name)}" ?disabled=${h===0} @click=${()=>n(h,h-1)}>${this.ic("mdi:chevron-up")}</button><button aria-label="${e("Move {0} down",d.name)}" ?disabled=${h===i.length-1} @click=${()=>n(h,h+1)}>${this.ic("mdi:chevron-down")}</button></div>`:b}${a?.(d.id)??b}
          </div>`)}
    </div>`}sortEnt(t,i,s=r=>this.name(r),a){return this.sorter(t,this._ord(t,i).map(r=>({id:r,name:s(r),sub:this.areaName(r)})),r=>this._saveList(t,r),a)}editBtn(){let t=this._edit;return l`<button class="tb" aria-pressed=${!!t} @click=${()=>this._edit=!t}>
      ${this.ic(t?"mdi:check":"mdi:pencil-outline")}${t?e("Done"):e("Edit")}
    </button>`}areaName(t){let i=this._hass,s=i.entities?.[t],a=this._pref?.overrides?.[t]?.room;if(a&&i.areas?.[a])return i.areas[a].name;let r=s?.area_id,o=i.devices?.[s?.device_id];for(let n=0;!r&&o&&n<5;n++)r=o.area_id,o=i.devices[o.parent_device_id];return r?i.areas?.[r]?.name:void 0}placed(t,i){let s=this.areaName(t),a=this.name(t);if(!s||this._c.names?.[t])return a;let r=a.replace(i,"").replace(new RegExp(s.replace(/[^\p{L}\p{N} ]/gu,"."),"i"),"").trim();return[s,r].filter(Boolean).join("\
, ")}async _label(t,i,s){let a=r=>this._hass.callWS(r);try{s&&!(await a({type:"config/label_registry/list"})).some(o=>o.label_id===i)&&await a({type:"config/label_registry/create",name:i,icon:"mdi:view-dashboard-outline"});let r=A((await a({type:"config/entity_registry/get",entity_id:t})).labels);await a({type:"config/entity_registry/update",entity_id:t,labels:s?[...new Set([...r,i])]:r.filter(o=>o!==i)}),this._toast(s?i===this._lb("hide")?e("{0} is hidden",this.name(t)):e("{0} was added",this.name(
t)):i===this._lb("hide")?e("{0} is shown again",this.name(t)):e("{0} was removed",this.name(t)))}catch(r){this._toast(e("Could not change the label in Home Assistant"),r)}}_lb(t){return this._base?.labels?.[t]??`husly_${t}`}_tagged(t){let i=this._hass;return Object.keys(i.entities??{}).filter(s=>A(i.entities[s].labels).includes(t)&&i.states[s])}_sorted(t,i){let s=A(this._pref?.roomPrefs?.[t.name]?.order),a=r=>{let o=s.indexOf(r);return o<0?s.length:o};return A(i).map((r,o)=>[r,o]).sort((r,o)=>a(
r[0])-a(o[0])||r[1]-o[1]).map(r=>r[0])}_saveIn(t,i){this._roomPref(t,{order:[...A(this._pref?.roomPrefs?.[t.name]?.order).filter(s=>!i.includes(s)),...i]})}_roomPref(t,i){let s=this._pref?.roomPrefs??{};this._setPref({roomPrefs:{...s,[t.name]:{...s[t.name],...i}}})}_move(t,i,s){let a=[...t];return[a[i],a[i+s]]=[a[i+s],a[i]],a}_resolve(t){let i=this._base,s=Object.keys(t.states).length,a=this._reg;if(!i||!i.auto_rooms&&!i.rooms.some(y=>y.areas||y.label)||!t.areas||!t.entities||a&&a.a===t.areas&&a.
e===t.entities&&a.d===t.devices&&a.f===t.floors&&a.n===s)return;this._reg={a:t.areas,e:t.entities,d:t.devices,f:t.floors,n:s};let r=y=>String(y).trim().toLowerCase(),o=Object.values(t.areas),n=y=>o.find(D=>r(D.name)===r(y)||D.area_id===y),p=new Set(i.rooms.flatMap(y=>["lights","blinds","climate"].flatMap(D=>A(y[D]))));[...p].forEach(y=>A(t.states[y]?.attributes.entity_id).forEach(D=>p.add(D)));let c=this._pref?.overrides??{},d=Object.fromEntries(Object.entries(c).filter(([,y])=>y.name).map(([y,D])=>[
y,D.name])),h=new Map;Object.keys(d).length&&(i={...i,names:{...i.names,...d},devices:A(i.devices).map(y=>d[y.switch]?{...y,name:d[y.switch]}:y)});let g=y=>{let D=[],H=t.devices?.[t.entities[y]?.device_id];for(;H&&!D.includes(H);)D.push(H),H=t.devices[H.parent_device_id];return D},m=y=>g(y).at(-1)?.id,w=y=>[...A(t.entities[y]?.labels),...g(y).flatMap(D=>A(D.labels))],k=y=>(t.areas[c[y]?.room]?c[y].room:null)??h.get(m(y))??t.entities[y]?.area_id??g(y).find(D=>D.area_id)?.area_id??null;for(let[y,D]of Object.
entries(c))D.room&&t.areas[D.room]&&/^(binary_)?sensor\./.test(y)&&m(y)&&h.set(m(y),D.room);let $=(y,D,H)=>{let B=G=>m(G)??G,V=new Set(Object.keys(t.states).filter(G=>G.startsWith(y)&&Z(G,D)).map(B)),X=[];for(let G of Object.keys(t.states)){let I=t.entities[G],q=k(G);!G.startsWith(y)||!I?.device_id||I.hidden||I.entity_category||!q||V.has(B(G))||Z(G,i.hide)||w(G).includes(this._lb("hide"))||A(i.exclude_areas).some(M=>r(M)===r(t.areas[q]?.name))||!H(G,B(G))||(V.add(B(G)),X.push(G))}return X},u=(y,D)=>Object.
keys(t.states).find(H=>H.startsWith(y)&&!t.entities[H]?.hidden&&!Z(H,i.hide)&&!w(H).includes(this._lb("hide"))&&D(t.states[H].attributes,H)),_={alarm:i.alarm??u("alarm_control_panel.",()=>!0),locks:i.locks??Object.keys(t.states).filter(y=>y.startsWith("lock.")&&!t.entities[y]?.hidden&&!t.entities[y]?.entity_category&&k(y)&&!Z(y,i.hide)&&!w(y).includes(this._lb("hide"))),main_climate:i.main_climate??u("climate.",y=>A(y.hvac_modes).includes("cool")),garage_door:i.garage_door??u("cover.",y=>y.device_class===
"garage"),electricity_price:i.electricity_price??u("sensor.",y=>Array.isArray(y.raw_today)),mail:i.mail??u("sensor.",(y,D)=>/posten.*_next_relative$/.test(D))};i={...i,...Object.fromEntries(Object.entries(_).filter(([,y])=>y!=null))};let f=y=>Object.keys(t.states).filter(D=>m(D)===y);i={...i,doors:[...A(i.doors),...$("binary_sensor.",i.doors,(y,D)=>ft.includes(t.states[y].attributes.device_class)&&!f(D).some(H=>/^(lock|climate|fan)\./.test(H)||A(t.states[H].attributes.options).includes("finished")||
/oven|stekeovn|fridge|freezer|kjol|frys/.test(H)))]},i={...i,cameras:[...A(i.cameras),...$("camera.",i.cameras,()=>!0)]};let z=i.rooms.map(y=>y.label).filter(Boolean),S=new Map,T=new Map,O=(y,D,H)=>(y.get(D)??y.set(D,[]).get(D)).push(H);for(let y of Object.keys(t.states)){if(!/^(light|cover|climate|sensor)\./.test(y)||Z(y,i.hide)||t.entities[y]?.hidden||t.entities[y]?.entity_category||p.has(y))continue;let D=w(y);if(D.includes(this._lb("hide")))continue;let H=z.find(B=>D.includes(B));H?O(T,H,y):
O(S,k(y),y)}let R=new Map;for(let y of Object.keys(t.entities))t.states[y]&&A(t.entities[y].labels).includes(this._lb("show"))&&!A(t.entities[y].labels).includes(this._lb("hide"))&&O(R,k(y),y);let U=y=>y==null?y:A(y).filter(D=>!w(D).includes(this._lb("hide"))),K=y=>{let D=I=>t.states[I].attributes.device_class,H={};H.lights=y.filter(I=>I.startsWith("light.")),H.blinds=y.filter(I=>I.startsWith("cover.")&&!["garage","gate","door"].includes(D(I))),H.climate=y.filter(I=>I.startsWith("climate.")&&I!==
i.main_climate);let B=new Map;y.filter(I=>I.startsWith("sensor.")).forEach(I=>O(B,m(I)??I,I));let V=(I,q)=>I.find(M=>D(M)===q),X=I=>Object.keys(t.states).filter(q=>m(q)===I),G=[...B].filter(([,I])=>V(I,"temperature")&&V(I,"humidity")).sort((I,q)=>!!V(X(q[0]),"battery")-!!V(X(I[0]),"battery"))[0]?.[1];if(!G){let I=y.find(q=>D(q)==="temperature"&&y.some(M=>D(M)==="humidity"&&M.replace(/_[^_]+$/,"")===q.replace(/_[^_]+$/,"")));I&&(H.temperature=I,H.humidity=y.find(q=>D(q)==="humidity"&&q.replace(/_[^_]+$/,
"")===I.replace(/_[^_]+$/,"")))}return G&&(H.temperature=V(G,"temperature"),H.humidity=V(G,"humidity")),H},C=(y,D)=>{let H=[...D.flatMap(P=>S.get(P.area_id)??[]),...y.label?T.get(y.label)??[]:[]],B=K(H),V=P=>P&&t.states[P]&&!ze.includes(t.states[P].state),X=D.find(P=>V(P.temperature_entity_id));X&&(B.temperature=X.temperature_entity_id);let G=D.find(P=>V(P.humidity_entity_id));G&&(B.humidity=G.humidity_entity_id);let I=t.floors?.[D.find(P=>P.floor_id)?.floor_id],q={...B,floor:I?.name,level:I?.level,
...y,icon:y.icon??D.find(P=>P.icon)?.icon??Ai.find(([P])=>P.test(y.name))?.[1]??"mdi:door"},M=D.flatMap(P=>R.get(P.area_id)??[]);return q.areaIds=D.map(P=>P.area_id),y.lights&&(D.length||y.label)&&(q.lights=[...new Set([...A(y.lights),...B.lights])]),["lights","blinds","climate"].forEach(P=>q[P]=U(q[P])),q.devices=[...new Set([...A(y.devices),...M])].filter(P=>!["lights","blinds","climate"].some(J=>A(q[J]).includes(P))),q.auto=this._auto(t,i,q,m,w,k),q},j=new Set,x=i.rooms.map(y=>{let D=A(y.areas??
(i.auto_rooms?y.name:[])).map(n).filter(Boolean);return D.forEach(H=>j.add(H.area_id)),C(y,D)});if(i.auto_rooms){let y=H=>t.floors?.[H.floor_id]?.level??0;o.filter(H=>!j.has(H.area_id)&&!A(i.exclude_areas).some(B=>r(B)===r(H.name))&&!A(H.labels).includes(this._lb("hide"))).sort((H,B)=>y(B)-y(H)||H.name.localeCompare(B.name,Y())).forEach(H=>{let B=C({name:H.name},[H]);(B.lights.length||B.blinds.length||B.climate.length||B.temperature||B.devices.length||B.auto.count)&&x.push(B)});let D=K(S.get(null)??
[]);(D.lights.length||D.blinds.length)&&x.push({name:e("No area"),icon:"mdi:map-marker-question-outline",lights:D.lights,blinds:D.blinds})}this._c={...i,rooms:this._order(this._season(x))};let E=((y,D)=>Object.keys(t.states).filter(H=>H.startsWith(D)&&w(H).includes(y)))(this._lb("door"),"binary_sensor.").filter(y=>ft.includes(t.states[y].attributes.device_class));E.length&&(this._c.doors=[...new Set([...A(i.doors),...E])]);let W=Object.keys(t.entities).filter(y=>w(y).includes(this._lb("hide")));
W.length&&(this._c.hide=[...A(i.hide),...W]),a&&this._loadHist(),this.requestUpdate()}_auto(t,i,s,a,r,o){let n={security:[],appliances:[],sensors:[],media:[],cameras:[],name:{},info:{}},p=new Set(s.areaIds),c=new Map;if(p.size)for(let f of Object.keys(t.states)){let z=t.entities[f];if(!z||z.hidden||z.entity_category||Z(f,i.hide)||!p.has(o(f)))continue;let S=a(f)??f;(c.get(S)??c.set(S,[]).get(S)).push(f)}let d=f=>t.states[f].attributes.device_class,h=new Set(["lights","blinds","climate","devices"].
flatMap(f=>A(s[f]))),g=f=>r(f).includes(this._lb("hide")),m=(f,z,S,T)=>{h.has(z)||g(z)||(n[f].push(z),S&&!i.names?.[z]&&(n.name[z]=S),T&&(n.info[z]=T))},w=A(i.devices).filter(f=>!f.switch.startsWith("climate.")&&t.states[f.switch]&&p.has(o(f.switch))),k=new Set,$=new Set,u=f=>String(f??"").trim().toLowerCase();for(let[f,z]of c){let S=t.devices?.[f],T=S?.name_by_user||S?.name,O=E=>z.filter(W=>W.startsWith(E+".")),R=O("binary_sensor");O("lock").forEach(E=>m("security",E)),O("cover").filter(E=>["ga\
rage","gate","door"].includes(d(E))).forEach(E=>m("security",E)),R.filter(E=>rt[d(E)]).forEach(E=>m("security",E,T));let U=O("sensor").find(E=>{let W=A(t.states[E].attributes.options);return W.includes("run")&&W.includes("finished")});if(U){let E=w.find(y=>u(y.name)===u(T));E&&k.add(E);let W=(y,D,H)=>y.find(B=>D.test(`${t.entities[B]?.translation_key??""} ${B}`)&&(!H||d(B)===H));m("appliances",U,T,{c:E,prog:U,icon:E?.icon??ce(T??"","mdi:washing-machine"),remaining:W(O("sensor"),/remaining|tid_igjen/,
"duration"),progress:W(O("sensor"),/progress|fremdrift/),door:R.find(y=>d(y)==="door")});continue}R.filter(E=>ft.includes(d(E))&&(Z(E,i.doors)||r(E).includes(this._lb("door")))).forEach(E=>m("security",E)),O("media_player").forEach(E=>m("media",E,T&&u(T)!==u(s.name)?T:S?.model)),O("camera").filter(E=>Z(E,i.cameras)).forEach(E=>m("cameras",E));let K=["light","climate","camera","media_player","cover","lock"].some(E=>O(E).length),C=O("switch").filter(E=>!w.some(W=>W.switch===E));if(K||C.filter(E=>!/child_?lock|barnesikring|_led|indicat|do_not_disturb/.
test(E)).forEach(E=>m("appliances",E,C.length===1?T:void 0,{c:(W=>W&&{switch:E,power:W})(O("sensor").find(W=>d(W)==="power")),icon:t.states[E].attributes.icon??ce(T??E,"mdi:power-plug")})),["fan","humidifier","vacuum","water_heater","lawn_mower","valve"].forEach(E=>O(E).forEach(W=>m("appliances",W))),K||!S||O("switch").length||O("fan").length)continue;let j=[["temperature"],["humidity"],["illuminance"],Et,["carbon_dioxide"],["pm25"],["volume"],["enum"]].map(E=>z.find(W=>/^(binary_)?sensor\./.test(
W)&&E.includes(d(W)))).filter(Boolean);if(z.includes(s.temperature)&&!j.some(E=>[...Et,"illuminance","carbon_dioxide","pm25"].includes(d(E))))continue;let x=`${S.manufacturer} ${S.model}`;j.every(E=>d(E)==="enum")&&S.model&&$.has(x)||($.add(x),j.length&&!g(j[0])&&m("sensors",j[0],T,{s:j.filter(E=>!g(E)),icon:j.some(E=>Et.includes(d(E)))?"mdi:motion-sensor":ce(T??"",d(j[0])==="temperature"?"mdi:thermometer":"mdi:information-outline")}))}w.filter(f=>!k.has(f)).reverse().forEach(f=>{m("appliances",
f.switch,f.name,{c:f,icon:f.icon}),n.appliances.at(-1)===f.switch&&n.appliances.unshift(n.appliances.pop())});let _=f=>f.startsWith("lock.")?A(i.locks).includes(f)?0:3:f.startsWith("cover.")?1:ft.includes(d(f))?2:4;return n.security.sort((f,z)=>_(f)-_(z)),n.count=["security","appliances","sensors","media","cameras"].reduce((f,z)=>f+n[z].length,0),n}getCardSize(){return 20}getGridOptions(){return{columns:"full"}}set hass(t){let i=this._hass;this._hass=t,yi(t,this._base?.language)&&(He(),this._reg=
null,this.requestUpdate()),this._resolve(t),this._dark=this._c?.theme==="dark"||this._c?.theme!=="light"&&!!t.themes?.darkMode,(!i||Object.keys(i.states).length!==Object.keys(t.states).length||[...this._seen].some(s=>i.states[s]!==t.states[s]))&&this.requestUpdate(),i||(this._loadHist(),this._loadPref()),this._subWx(),this._subNt(),this._applyKiosk()}get hass(){return this._hass}_applyKiosk(t=this.isConnected){let i=this._base?.kiosk,s=typeof i=="string"&&i.includes("."),a=t&&!!i&&(!s||this._hass?.
states[i]?.state==="on"),r=a&&i!=="sidebar",o=a&&i!=="header";if(r!==!!this._kioskStyle?.isConnected){if(this._kioskStyle?.remove(),this._kioskStyle=null,r){let n=this;for(;n&&n.localName!=="hui-root";)n=n.assignedSlot??n.parentNode??n.host;n?.shadowRoot&&(this._kioskStyle=document.createElement("style"),this._kioskStyle.textContent=Yi,n.shadowRoot.append(this._kioskStyle))}requestAnimationFrame(()=>this._measure())}o!==!!this._kioskSidebar&&(this._kioskSidebar||!this._hass?.kioskMode)&&(this._kioskSidebar=
o,window.dispatchEvent(new CustomEvent("hass-kiosk-mode",{detail:{enable:o}})))}_measure(){if(this._size==="s"||!this.isConnected)return;let t=Math.max(0,Math.round(this.getBoundingClientRect().top+window.scrollY));t!==this._topOffset&&t<200&&(this._topOffset=t,this.style.setProperty("--top",t+"px"))}updated(){this._measure()}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(([t])=>{let i=t.contentRect.width;this._size=i>=1080?"l":i>=680?"m":"s"}),this._resizeObserver.
observe(this),this._clock=setInterval(()=>{this._subWx(),this.requestUpdate()},6e4),this._hTimer=setInterval(()=>this._loadHist(),6e5),window.addEventListener("popstate",this._onHash),window.addEventListener("hashchange",this._onHash),this._readHash(),[100,600,2e3].forEach(t=>setTimeout(()=>this._measure(),t)),this._applyKiosk(),window.addEventListener("resize",this._onSize??=()=>this._measure()),this._hass&&(this._loadHist(),this._subWx(),this._subNt())}disconnectedCallback(){super.disconnectedCallback(),
this._applyKiosk(!1),window.removeEventListener("resize",this._onSize),this._unWx(),this._ntSub?.p?.then(t=>t?.()).catch(()=>{}),this._ntSub=null,this._menu=!1,this._resizeObserver.disconnect(),clearInterval(this._clock),clearInterval(this._hTimer),window.removeEventListener("popstate",this._onHash),window.removeEventListener("hashchange",this._onHash)}get wxE(){return this._c.weather??Object.keys(this._hass.states).find(t=>t.startsWith("weather.")&&!this._hass.entities?.[t]?.hidden)}_subWx(){let t=this.
_c&&this.isConnected&&this.wxE,i=t&&(this._hass.states[t]?.attributes.supported_features??0),s=this._hass?.connection;if(!i||!s?.subscribeMessage||this._wxS?.e===t)return;this._unWx();let a=this._wxS={e:t,un:[]};this._wx??={};for(let[r,o]of[[2,"hourly"],[1,"daily"]])i&r&&a.un.push(s.subscribeMessage(n=>{this._wx={...this._wx,[o]:A(n.forecast)},this.requestUpdate()},{type:"weather/subscribe_forecast",entity_id:t,forecast_type:o}).catch(n=>{console.warn("husly: could not load the weather forecast",
n),this._wxS===a&&setTimeout(()=>{this._wxS===a&&(this._wxS=null)},6e4)}))}_unWx(){A(this._wxS?.un).forEach(t=>t.then(i=>i?.()).catch(()=>{})),this._wxS=null}_readHash(){let t=decodeURIComponent(location.hash.slice(1));if(t.startsWith("room-")){this._room=t.slice(5),this._sel=null,this._range="d";return}this._room=null,this._sel=null;let[i,s]=t.split("/");this._tab=["weather","robot"].includes(i)||ae.some(a=>a[0]===i)?i:"home",this._sub=s??null}_go(t){this._edit=!1,t!==decodeURIComponent(location.
hash.slice(1))&&history.pushState(null,"","#"+encodeURIComponent(t)),this._readHash(),window.scrollTo({top:0})}st(t){if(t)return this._seen.add(t),this._hass.states[t]}ok(t){let i=this.st(t);return i&&!ze.includes(i.state)?i:void 0}val(t){let i=this.ok(t),s=i?parseFloat(i.state):NaN;return Number.isNaN(s)?void 0:s}name(t){return this._c.names?.[t]??this.st(t)?.attributes.friendly_name??t}short(t){let i=this.name(t);return this._c.names?.[t]??(i.replace(Ci,"").trim()||i)}cableName(t){let i=this._pref?.
overrides?.[t]?.name;if(i)return i;let s=this.heaterName(t).replace(/varmekab(el|ler)|gulvvarme|(under)?floor heating|heating cables?/gi,"").trim();return s?s[0].toUpperCase()+s.slice(1):this.areaName(t)??this.name(t)}heaterName(t){return this._c.names?.[t]??this._c.rooms.find(i=>A(i.climate).includes(t))?.name??this.name(t)}byDomain(t,i=()=>!0,s){return Object.keys(this._hass.states).filter(a=>a.startsWith(t+".")&&!Z(a,this._c.hide)&&(!s||Z(a,s))&&!this._hass.entities?.[a]?.hidden&&this.ok(a)&&
i(this.st(a)))}on(t){return A(t).filter(i=>this.ok(i)?.state==="on")}lights(){return[...new Set(this._c.rooms.flatMap(t=>A(t.lights)))]}covers(){return this._c.rooms.flatMap(t=>A(t.blinds))}batt(t){return t<=(this._c.battery_critical??5)?"crit":t<=this._c.battery_threshold?"warn":"good"}lowBatteries(){return this.byDomain("sensor",t=>t.attributes.device_class==="battery"&&t.attributes.unit_of_measurement==="%"&&parseFloat(t.state)<=this._c.battery_threshold,this._c.batteries)}doors(){let t=this.
_c.doors,i=s=>ft.includes(this.st(s)?.attributes.device_class);return t?Object.keys(this._hass.states).filter(s=>s.startsWith("binary_sensor.")&&!Z(s,this._c.hide)&&(A(t).includes(s)||Z(s,t)&&i(s))):this.byDomain("binary_sensor",s=>ft.includes(s.attributes.device_class))}dangers(){return Object.keys(this._hass.states).filter(t=>t.startsWith("binary_sensor.")&&!Z(t,this._c.hide)&&rt[this.st(t)?.attributes.device_class])}openings(){return this.doors().filter(t=>this.ok(t)?.state==="on")}dead(){let t=this.
_c,i=new Set;return t.rooms.forEach(s=>["lights","blinds","climate","temperature","humidity","lux"].forEach(a=>A(s[a]).forEach(r=>i.add(r)))),A(t.devices).forEach(s=>{i.add(s.switch),s.power&&i.add(s.power)}),[t.electricity_price,t.power,...A(t.locks),t.garage_door,t.alarm,t.main_climate,...A(t.maintenance)].forEach(s=>s&&i.add(s)),[...i].filter(s=>!this.ok(s)&&!(this.st(s)?.state==="unknown"&&s.startsWith("input_")))}async _loadHist(){if(!this._hass||!this._c||this._loading)return;let t=this._c.
rooms.flatMap(r=>[r.temperature,r.humidity]).filter(r=>r&&this._hass.states[r]);if(!t.length)return;this._loading=!0;let i={},s=!1;try{let r=await this._hass.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-864e5).toISOString(),entity_ids:t,minimal_response:!0,no_attributes:!0});for(let[o,n]of Object.entries(r))i[o]=n.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>!Number.isNaN(p[1]))}catch(r){s=!0,console.warn("husly: could not load history",r)}let a=t.filter(r=>(i[r]?.
length??0)<2);if(a.length)try{for(let[r,o]of Object.entries(await this._stats(a,1)))o.length>(i[r]?.length??0)&&(i[r]=o)}catch(r){console.warn("husly: could not load statistics",r)}t.forEach(r=>i[r]??=[]),this._hist=i,this._histErr=s,this._loading=!1}async _stats(t,i){let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.now()-i*864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});return Object.fromEntries(Object.entries(s).map(([a,r])=>[
a,r.filter(o=>o.mean!=null).map(o=>[typeof o.start=="number"?o.start:Date.parse(o.start),o.mean])]))}async _setRange(t,i){this._range=t,this._sel=null;let s=i.filter(r=>r&&!this._week[r]);if(t!=="u"||!s.length)return;let a={};try{a=await this._stats(s,7)}catch(r){console.warn("husly: could not load statistics",r)}this._week={...this._week,...Object.fromEntries(s.map(r=>[r,a[r]??[]]))}}climate(t){let i=this._range==="u",s=(i?7:1)*864e5,a=Date.now(),r=a-s,o="climate-"+t.name,n=4,p=[[t.temperature,
e("Temperature"),"°","tmp"],[t.humidity,e("Humidity"),tt(),"hum"]].filter(([f])=>this.val(f)!=null).map(([f,z,S,T])=>{let O=i?this._week[f]:this._hist[f],R=this.val(f),U=(O??[]).map(([E,W])=>[Math.max(E,r),W]);if(U.length&&U.push([a,R]),U.length<2)return{e:f,title:z,unit:S,cls:T,cur:R,d:U,load:!O&&!this._histErr};let K=U.map(E=>E[1]),C=Math.min(...K),j=Math.max(...K),x=[.1,.2,.5,1,2,5,10,20,25].find(E=>Math.floor(C/E+1e-9)*E+n*E>=j-1e-9)??50,L=Math.floor(C/x+1e-9)*x;return{e:f,title:z,unit:S,cls:T,
cur:R,d:U,lo:C,hi:j,ch:K.at(-1)-K[0],step:x,a:L,Y:E=>100-(E-L)/(n*x)*100}});if(!p.length)return b;let c=p.filter(f=>f.Y),d=f=>(f-r)/s*100,h=this._sel?.k===o?this._sel.t:null,g=f=>f.reduce((z,S)=>Math.abs(S[0]-h)<Math.abs(z[0]-h)?S:z),m=f=>new Date(f).toLocaleString(Y(),i?{weekday:"short",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"}),w=f=>{let z=f.currentTarget.getBoundingClientRect();this._sel={k:o,t:r+Math.min(1,Math.max(0,(f.clientX-z.left)/z.width))*s}},k=f=>{let z={ArrowRight:1,
ArrowLeft:-1}[f.key];z&&(f.preventDefault(),this._sel={k:o,t:Math.min(a,Math.max(r,(h??a)+z*s/24))})},$=[],u=new Date(r);u.setMinutes(0,0,0),i&&u.setHours(0);for(let f=u;f.getTime()<=a;i?f.setDate(f.getDate()+1):f.setHours(f.getHours()+1))f.getTime()>=r&&(i||f.getHours()%6===0)&&$.push([f.getTime(),i?f.toLocaleDateString(Y(),{weekday:"short"}).replace(".",""):St(f.getHours())]);let _=f=>h!=null&&f.Y?g(f.d)[1]:f.cur;return l`<section class="card chart">
      <div class="leg">
        ${p.map(f=>l`<button class=${f.cls} @click=${()=>this.info(f.e)}>
              <span><i></i>${f.title}</span><b>${N(_(f))}${f.unit}</b>
            </button>`)}<em aria-live="polite">${h==null?e("Now"):m(h)}</em>
      </div>
      ${c.length?l` <div class="plot ${c.length>1?"two":""}">
                <div class="grid">
                  ${Array.from({length:n+1},(f,z)=>l`<span style="bottom:${z/n*100}%">${c.map((S,T)=>l`<em class="${S.cls} ${T?"right":""}">${N(S.a+z*S.step,S.step<1?1:0)}</em>`)}</span>`)}
                </div>
                <div
                  class="line"
                  role="slider"
                  tabindex="0"
                  aria-label="${e("Trend in {0}",t.name)}"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow=${Math.round(h==null?100:d(h))}
                  aria-valuetext="${h==null?e("Now"):m(h)}: ${c.map(f=>`${f.title} ${N(_(f))}${f.unit}`).join(", ")}"
                  @keydown=${k}
                  @pointerdown=${w}
                  @pointermove=${f=>(f.buttons||f.pointerType==="mouse")&&w(f)}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${c.map(f=>{let z=Math.ceil(f.d.length/200);return xe`<polyline class=${f.cls} points=${f.d.filter((S,T)=>T%z===0||T===f.d.length-1).map(([S,T])=>`${d(S).toFixed(2)},${f.Y(T).toFixed(2)}`).join(" ")} />`})}
                  </svg>
                  ${h==null?b:l`<i class="cur" style="left:${d(h)}%"></i>${c.map(f=>{let z=g(f.d);return l`<i class="pt ${f.cls}" style="left:${d(z[0])}%;top:${f.Y(z[1])}%"></i>`})}`}
                </div>
              </div>
              <div class="marks ${c.length>1?"two":""}">${$.map(([f,z])=>l`<span style="left:${d(f)}%">${z}</span>`)}</div>
              <table>
                <thead>
                  <tr>
                    <td></td>
                    <th scope="col">${e("Lowest")}</th>
                    <th scope="col">${e("Highest")}</th>
                    <th scope="col">${e("Change|noun")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${c.map(f=>l`<tr>
                        <th scope="row">${f.title}</th>
                        <td>${N(f.lo)}${f.unit}</td>
                        <td>${N(f.hi)}${f.unit}</td>
                        <td>${f.ch>0?"+":""}${N(f.ch)}${f.unit}</td>
                      </tr>`)}
                </tbody>
              </table>`:l`<p class="wait">${p.some(f=>f.load)?e("Loading history"):e("No history stored for this period.")}</p>`}
    </section>`}call(t,i,s,a){return window.dispatchEvent(new CustomEvent("haptic",{detail:"light"})),this._hass.callService(t,i,s,a?{entity_id:a}:void 0)}info(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}ask(t,i,s){this._ask={text:t,label:i,run:s}}toggleLights(t){let i=t.filter(s=>this.ok(s));i.length&&this.call("light",this.on(i).length?"turn_off":"turn_on",{},i)}setTemp(t,i){let s=this.ok(t),a=s.attributes,r=a.target_temp_step||.5,o=Math.
min(a.max_temp??30,Math.max(a.min_temp??7,(this._temp[t]??a.temperature??20)+i*r));this._temp={...this._temp,[t]:o},clearTimeout(this._timers[t]),this._timers[t]=setTimeout(async()=>{try{await this.call("climate","set_temperature",{temperature:o},t)}finally{setTimeout(()=>{let{[t]:n,...p}=this._temp;this._temp=p},1500)}},700)}_setNum(t,i){let s=this.st(t).attributes,a=parseFloat(i.value.replace(/\s/g,"").replace(",","."));Number.isNaN(a)?this.requestUpdate():this.call("input_number","set_value",
{value:Math.min(s.max??1/0,Math.max(s.min??-1/0,a))},t)}_down(t,i){!t.target.closest(".ico")&&this._dimmable(this.st(i))&&this._pull(t,i,oe(this.st(i)),s=>this._bright(i,s))}_downRoom(t,i,s,a){t.target.closest(".tog")||this._pull(t,i,a,r=>{let o=this.on(s),n=(o.length?o:s).filter(p=>this._dimmable(this.st(p)));n.length&&(r<1?this.call("light","turn_off",{},s):this.call("light","turn_on",{brightness_pct:r},n))})}_pull(t,i,s,a){let r=t.currentTarget,o=t.clientX,n=r.offsetWidth,p=!1,c=s,d=g=>{!p&&Math.
abs(g.clientX-o)<8||(p||(p=!0,r.setPointerCapture(t.pointerId),this._noClick=Date.now()),c=Math.round(Math.min(100,Math.max(0,s+(g.clientX-o)/n*100))),this._dragLight={e:i,v:c})},h=g=>{r.removeEventListener("pointermove",d),r.removeEventListener("pointerup",h),r.removeEventListener("pointercancel",h),p&&g.type==="pointerup"?(a(c),this._noClick=Date.now(),setTimeout(()=>this._dragLight=null,900)):this._dragLight=null};r.addEventListener("pointermove",d),r.addEventListener("pointerup",h),r.addEventListener(
"pointercancel",h)}_bright(t,i){i<1?this.call("light","turn_off",{},t):this.call("light","turn_on",{brightness_pct:i},t)}_dimmable(t){return!!t&&(t.attributes.supported_color_modes??["brightness"]).some(i=>i!=="onoff")}ic(t){return l`<ha-icon .icon=${t}></ha-icon>`}head(t,i,s=Oe[t]){return l`<div class="head">
      <h2>${s?this.ic(s):b}${t}</h2>
      ${i??b}
    </div>`}empty(t){return l`<p class="empty">${t}</p>`}light(t){let i=this.st(t),s=this._dragLight?.e===t?this._dragLight.v:oe(i),a=s>0,r=this._dimmable(i);return l`<div
      class="light ${a?"on":""} ${this._dragLight?.e===t?"drag":""}"
      style="--v:${s}%"
      @pointerdown=${o=>this._down(o,t)}
      role=${r?"slider":b}
      tabindex=${r?0:b}
      aria-label=${this.name(t)}
      aria-valuenow=${r?s:b}
      aria-valuemin=${r?0:b}
      aria-valuemax=${r?100:b}
      @keydown=${o=>{if(o.target!==o.currentTarget||!r)return;let n={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[o.key];n&&(o.preventDefault(),this._bright(t,Math.min(100,Math.max(0,s+n))))}}
    >
      <button class="ico" aria-label="${e("Turn {0} {1}",a?e("off"):e("on"),this.name(t))}" @click=${()=>this.call("light","toggle",{},t)}>
        ${this.ic(i.attributes.icon??(a?"mdi:lightbulb-on":"mdi:lightbulb-off-outline"))}
      </button>
      <button class="txt" @click=${()=>Date.now()-(this._noClick??0)>300&&this.info(t)}>
        <b>${this.name(t)}</b><span>${a?r?s+tt():e("On"):e("Off")}</span>
      </button>
    </div>`}_openAll(t){let i=Date.now(),s=this._c.blind_partial??75;this._taps=i-(this._tapT??0)<900?this._taps+1:1,this._tapT=i;let a=this._taps===1?s:this._taps===3?100:null;if(a==null)return;a===100&&(this._taps=0);let r=t.filter(n=>(this.st(n).attributes.supported_features??0)&4),o=t.filter(n=>!r.includes(n));r.length&&this.call("cover","set_cover_position",{position:a},r),o.length&&this.call("cover","open_cover",{},o),this._toast(a===100?e("Opening the blinds fully"):e("Opening the blinds \
to {0}%",a))}cover(t,i){let s=this.st(t),a=s.attributes.current_position,r=this._size!=="l"&&!!((s.attributes.supported_features??0)&4),o="g"+t;return l`<div class="row">
        <button class="ri ${s.state==="open"?"act":""}" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(s.state==="closed"?"mdi:roller-shade-closed":"mdi:roller-shade")}</button
        ><button class="grow" aria-expanded=${r?this._expanded===o:b} @click=${()=>r?this._toggleExpanded(o):this.info(t)}>
          <b>${i??this.name(t)}</b
          ><span>${s.state==="open"&&a!=null&&a<100?e("{0}% open",a):At[s.state]??s.state}${r?this._chevron(o):b}</span>
        </button>
        <div class="seg">
          ${[["open_cover","mdi:chevron-up",e("Open|verb")],["stop_cover","mdi:stop",e("Stop")],["close_cover","mdi:chevron-down",e("Close")]].map(([n,p,c])=>l`<button aria-label="${c} ${this.name(t)}" @click=${()=>this.call("cover",n,{},t)}>${this.ic(p)}</button>`)}
        </div>
      </div>
      ${r&&this._expanded===o?l`<div class="expanded">
              ${this._blindWindow(t,i??this.name(t))}
              <p class="src">${e("Drag the blind to set its height.")}</p>
              <button class="link" @click=${()=>this.info(t)}>${e("More settings")} ${this.ic("mdi:chevron-right")}</button>
            </div>`:b}`}_dragCover(t,i,s,a){if(t.button)return;let r=t.currentTarget,o=r.getBoundingClientRect().height,n=t.clientY,p=!1,c=s;r.setPointerCapture(t.pointerId);let d=g=>{let m=g.clientY-n;!a||!p&&Math.abs(m)<5||(p=!0,c=Math.max(0,Math.min(100,Math.round((s-m/o*100)/5)*5)),this._coverDrag={e:i,p:c})},h=g=>{if(["pointermove","pointerup","pointercancel"].forEach((m,w)=>r.removeEventListener(m,w?h:d)),!p){g.type==="pointerup"&&this.info(i);return}g.type==="pointerup"&&c!==s?(this.call(
"cover","set_cover_position",{position:c},i),setTimeout(()=>this._coverDrag=null,1200)):this._coverDrag=null};r.addEventListener("pointermove",d),r.addEventListener("pointerup",h),r.addEventListener("pointercancel",h)}_blindWindow(t,i){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),r=this._coverDrag?.e===t?this._coverDrag.p:a,o=!!((s.attributes.supported_features??0)&4);return l`<div
      class="vin ${this._coverDrag?.e===t?"drag":""}"
      role="slider"
      tabindex="0"
      aria-label="${e("{0}, position",i)}"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${r}
      aria-valuetext="${e("{0} percent open",r)}"
      @pointerdown=${n=>this._dragCover(n,t,a,o)}
      @keydown=${n=>{let p={ArrowUp:10,ArrowDown:-10}[n.key];n.key==="Enter"?this.info(t):p&&o&&(n.preventDefault(),this.call("cover","set_cover_position",{position:Math.max(0,Math.min(100,a+p))},t))}}
    >
      <i style="height:${100-r}%">${o?l`<u>${this.ic("mdi:unfold-more-horizontal")}</u>`:b}</i>
    </div>`}blindTile(t,i){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),r=this._coverDrag?.e===t?this._coverDrag.p:a;return l`<div class="card gf">
      ${this._blindWindow(t,i)}
      <div class="gn">
        <b>${i}</b><span>${r!==a?e("To {0}%",r):s.state==="open"&&a<100?e("{0}% open",a):At[s.state]??s.state}</span>
      </div>
      <div class="seg">
        ${[["open_cover","mdi:chevron-up",e("Open|verb")],["stop_cover","mdi:stop",e("Stop")],["close_cover","mdi:chevron-down",e("Close")]].map(([o,n,p])=>l`<button aria-label="${p} ${i}" @click=${()=>this.call("cover",o,{},t)}>${this.ic(n)}</button>`)}
      </div>
    </div>`}blinds(t,i,s){let a=this._c,r=a.blind_partial??75;return l`<div class="gx">
      ${i.length?l`<section style="flex:${i.length} 1 ${Math.min(i.length,4)*212}px">
              ${this.head(e("Blinds"),l`<div class="tools">
                  <button
                    class="pill"
                    aria-label="${e("Open all blinds to {0} percent. Tap three times to open fully.",r)}"
                    @click=${()=>this._openAll(i)}
                  >
                    ${this.ic("mdi:chevron-double-up")}${e("Open all")}</button
                  ><button
                    class="pill"
                    aria-label="${e("Close all blinds")}"
                    @click=${()=>{this._taps=0,this.call("cover","close_cover",{},i),this._toast(e("Closing the blinds"))}}
                  >
                    ${this.ic("mdi:chevron-double-down")}${e("Close all")}
                  </button>
                </div>`)}
              <div class="gg">${i.map(o=>this.blindTile(o,s(o)))}</div>
              <p class="src">${e("Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.",r)}</p>
            </section>`:b}${t.length?l`<section style="flex:${t.length} 1 ${Math.min(t.length,4)*212}px;max-width:${t.length*360}px">
              ${this.head(e("Outdoor shades"),void 0,"mdi:weather-sunny")}
              <div class="gg">${t.map(o=>this.blindTile(o,this.name(o)))}</div>
            </section>`:b}
    </div>`}_heatKey(t){return this._heatDay?`${t}|${this._heatDay}`:t}async _loadHeat(t){let i=this._heatDay??0,s=h=>i?`${h}|${i}`:h,a=Date.now()-i*864e5;if(this._heatLoadedAt??={},t=t.filter(h=>Date.now()-(this._heatLoadedAt[s(h)]??0)>3e5),this._heatLoading||!t.length)return;this._heatLoading=!0,t.forEach(h=>this._heatLoadedAt[s(h)]=Date.now()),await null;let r=t.map(h=>this._watt(h)).filter(Boolean),o=a-864e5,n={},p=h=>typeof h=="number"?h<1e11?h*1e3:h:+new Date(h),[c,d]=await Promise.all([this.
_hass.callWS({type:"history/history_during_period",start_time:new Date(o).toISOString(),end_time:new Date(a).toISOString(),entity_ids:t,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).catch(h=>(console.warn("husly: could not load climate history",h),{})),r.length?this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(o).toISOString(),end_time:new Date(a).toISOString(),statistic_ids:r,period:"hour",types:["mean"]}).catch(()=>({})):{}]);for(let h of t){let g=A(
c?.[h]).map($=>({t:Math.max(o,p($.lu??$.lc??$.last_updated)),a:$.a??$.attributes??{}})),m=new Map,w=[];g.forEach($=>{let u=Number($.a.current_temperature);if($.a.current_temperature==null||Number.isNaN(u))return;let _=Math.floor(($.t-o)/6e5),f=m.get(_)??[0,0];m.set(_,[f[0]+u,f[1]+1])}),g.forEach(($,u)=>{let _=$.a.hvac_action;if(!["heating","cooling","preheating"].includes(_))return;let f=g[u+1]?.t??a,z=w.at(-1);z&&z.g===_&&$.t-z.b<1e3?z.b=f:w.push({a:$.t,b:f,g:_})});let k=A(d?.[this._watt(h)]).filter(
$=>$.mean!=null).map($=>[p($.start),$.mean]);n[s(h)]={start:o,end:a,temp:[...m].sort(($,u)=>$[0]-u[0]).map(([$,[u,_]])=>[o+($+.5)*6e5,u/_]),target:g.filter($=>$.a.temperature!=null).map($=>[$.t,Number($.a.temperature)]).filter(($,u,_)=>!u||_[u-1][1]!==$[1]),active:w,watt:k,kwh:k.length?k.reduce(($,u)=>$+u[1],0)/1e3:null}}this._heatHistory={...this._heatHistory,...n},this._heatLoading=!1,this.requestUpdate()}_watt(t){return A(this._c.devices).find(i=>i.switch===t)?.power}heatChart(t,i){if(!i)return l`<div class="wait">${e(
"Loading history.")}</div>`;if(i.temp.length<2)return l`<div class="wait">${e("No history stored for this day.")}</div>`;let s=[...i.temp.map(_=>_[1]),...i.target.map(_=>_[1])],a=Math.floor(Math.min(...s)),r=Math.ceil(Math.max(...s));r-a<2&&(r++,a=r-a<2?a-1:a);let o=_=>(_-i.start)/(i.end-i.start)*100,n=_=>100-(_-a)/(r-a)*100,p=Math.max(...i.watt.map(_=>_[1]),1),c=[];for(let _=0;_<i.target.length;_++){let[f,z]=i.target[_];c.push(`${o(f).toFixed(2)},${n(z).toFixed(1)}`,`${o(i.target[_+1]?.[0]??i.end).
toFixed(2)},${n(z).toFixed(1)}`)}let d=[],h=new Date(i.start);h.setMinutes(0,0,0);for(let _=0;_<26;_++)h.setHours(h.getHours()+1),h.getHours()%6===0&&+h<i.end&&d.push([o(+h),St(h.getHours())]);let g=this._heatCursor,m=g==null?null:(()=>{let _=i.start+g*(i.end-i.start),f=i.temp.reduce((O,R)=>Math.abs(R[0]-_)<Math.abs(O[0]-_)?R:O),z=i.target.filter(O=>O[0]<=_).at(-1),S=i.watt.find(O=>_>=O[0]&&_<O[0]+36e5),T=new Date(_);return{n:Math.abs(f[0]-_)<36e5?f:null,m:z,w:S,running:!i.watt.length&&i.active.
some(O=>_>=O.a&&_<=O.b),kl:`${kt(T.getHours(),T.getMinutes())}`}})(),w=_=>{let f=_.currentTarget.getBoundingClientRect();this._heatCursor=Math.min(1,Math.max(0,(_.clientX-f.left)/f.width)),this.requestUpdate()},k=()=>{this._heatCursor=null,this.requestUpdate()},$=_=>{let f={ArrowRight:1,ArrowLeft:-1}[_.key];f?(_.preventDefault(),this._heatCursor=Math.min(1,Math.max(0,(this._heatCursor??1)+f/96)),this.requestUpdate()):_.key==="Escape"&&k()},u=m&&[e("{0}",m.kl),m.n&&`${N(m.n[1])}°`,m.m&&e("target\
 {0}°",N(m.m[1],m.m[1]%1?1:0)),m.w&&`${N(m.w[1],0)} W`,m.running&&e("running")].filter(Boolean);return l`<div class="kg">
      <div class="ky"><em>${r}°</em><em>${a}°</em></div>
      <div
        class="kp"
        role="slider"
        tabindex="0"
        aria-label="${e("Temperature over time")}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${Math.round((g??1)*100)}
        aria-valuetext=${u?u.join(", "):e("Use the arrow keys to read values")}
        @pointerdown=${w}
        @pointermove=${w}
        @pointerleave=${_=>_.pointerType==="mouse"&&k()}
        @pointercancel=${k}
        @blur=${k}
        @keydown=${$}
      >
        ${i.watt.length?i.watt.map(([_,f])=>l`<i style="left:${Math.max(0,o(_))}%;width:${Math.max(.5,36e5/864e5*100-.6)}%;height:${f/p*45}%"></i>`):i.active.map(_=>l`<s class=${_.g} style="left:${o(_.a)}%;width:${Math.max(.3,o(_.b)-o(_.a))}%"></s>`)}<svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            class="ar"
            points="${o(i.temp[0][0]).toFixed(2)},100 ${i.temp.map(_=>`${o(_[0]).toFixed(2)},${n(_[1]).toFixed(1)}`).join(" ")} ${o(i.temp.at(-1)[0]).toFixed(2)},100"
          />
          <polyline class="ml" points=${c.join(" ")} />
          <polyline class="tp" points=${i.temp.map(_=>`${o(_[0]).toFixed(2)},${n(_[1]).toFixed(1)}`).join(" ")} /></svg
        >${m?l`<b class="kv1" style="left:${g*100}%"></b>${m.n?l`<b class="kpt" style="left:${g*100}%;top:${n(m.n[1])}%"></b>`:b}`:b}
      </div>
      <div class="kx">
        ${m?l`<p style="left:${g*100}%;transform:translateX(${-g*100}%)">${u.map((_,f)=>l`<span class=${f===1&&m.n?"t":""}>${_}</span>`)}</p>`:d.map(([_,f])=>l`<span style="left:${_}%">${f}</span>`)}
      </div>
    </div>`}heatLegend(){let t=this._heatDay??0,i=r=>()=>{this._heatDay=Math.min(9,Math.max(0,t+r)),this._heatCursor=null,this.requestUpdate()},s=new Date(Date.now()-t*864e5),a=t?e("24 hours to {0} {1}",s.toLocaleDateString(Y(),{weekday:"short",day:"numeric",month:"short"}).replace(/\./g,"").replace(/^(\S+) (\d+)/,"$1 $2."),et(s.getHours())):e("Last 24 hours");return l`<div class="kl">
      <span class="tp"><i></i>${e("Temperature")}</span><span class="ml"><i></i>${e("Target")}</span
      ><span class="wt2"><i></i>${e("Power or running")}</span>
      <div class="kd">
        <button aria-label="${e("Previous day")}" ?disabled=${t>=9} @click=${i(1)}>${this.ic("mdi:chevron-left")}</button
        ><em aria-live="polite">${a}</em
        ><button aria-label="${e("Next 24 hours")}" ?disabled=${!t} @click=${i(-1)}>${this.ic("mdi:chevron-right")}</button>
      </div>
    </div>`}_heatFacts(t){let i=this._heatHistory?.[this._heatKey(t)],s=t===this._c.main_climate,a=s?this.val(this._c.outdoor_temperature):null,r=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null,o=this._heatDay?e("This day"):e("Last 24 h"),n=i&&!i.watt.length?i.active.reduce((c,d)=>c+d.b-d.a,0)/6e4:0,p=s||this._size!=="l"?A(i?.temp).map(c=>c[1]):[];return[a!=null&&[e("Outside"),`${N(a,0)}°`],p.length>1&&[e("Low and high"),`${N(Math.min(...p))}° / ${N(Math.max(...p))}°`],n>=1&&
[e("Runtime"),n>=60?e("{0} hours",N(n/60,1)):e("{0} min",N(n,0))],i?.kwh!=null&&[o,`${N(i.kwh,1)} kWh`],i?.kwh!=null&&r!=null&&!this._heatDay&&[e("Approx."),e("{0} {cur}",N(i.kwh*r,i.kwh*r<10?2:0))]].filter(Boolean)}_heatNumbers(t,i){let s=this.st(t)?.attributes.current_temperature;return l`<div class="kn"><strong>${s==null?"–":N(s)+"°"}</strong>${i.map(([a,r])=>l`<div><b>${r}</b><span>${a}</span></div>`)}</div>`}_toggleExpanded(t){this._expanded=this._expanded===t?null:t,this._heatCursor=null,
this.requestUpdate()}_heatExpanded(t){return this._size==="l"||this._expanded!=="v"+t?b:(this._loadHeat([t]),l`<div class="expanded">
      <div class="kn">${this._heatFacts(t).map(([i,s])=>l`<div><b>${s}</b><span>${i}</span></div>`)}</div>
      ${this.heatChart(t,this._heatHistory?.[this._heatKey(t)])}${this.heatLegend()}<button class="link" @click=${()=>this.info(t)}>
        ${e("More settings")} ${this.ic("mdi:chevron-right")}
      </button>
    </div>`)}_chevron(t){return this._size==="l"?b:l`<i class="pil ${this._expanded===t?"flipped":""}">${this.ic("mdi:chevron-down")}</i>`}heatCard(t,i,s){let a=this.ok(t);if(!a)return b;let r=a.attributes,o=a.state==="off",n=t===this._c.main_climate,p={heating:e("Heating|action"),preheating:e("Heating|action"),cooling:e("Cooling"),defrosting:e("Defrosting")}[r.hvac_action],c=this._heatHistory?.[this._heatKey(t)],d=this.val(this._watt(t)),h=this._temp[t]??r.temperature,g=this._heatFacts(t),m={Auto:e(
"Auto"),Low:e("Low"),LowMid:e("Medium low"),Mid:e("Medium"),HighMid:e("Medium high"),High:e("High"),none:e("Normal"),quiet:e("Quiet"),powerful:e("Powerful"),heat_8_15:e("Frost protection"),eco:e("Eco"),boost:e("Powerful"),away:e("Away"),auto:e("Auto"),low:e("Low"),medium:e("Medium"),high:e("High")},w=($,u,_,f,z,S)=>u.length>1&&_!=null?l`<label title=${$}
              >${this.ic(S)}<select aria-label="${$}, ${i}" @change=${T=>this.call("climate",f,{[z]:T.target.value},t)}>
                ${u.map(T=>l`<option value=${T} ?selected=${T===_}>${m[T]??T}</option>`)}
              </select></label
            >`:b,k=n?[...A(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),a.state].filter(($,u,_)=>nt[$]&&_.indexOf($)===u&&(A(r.hvac_modes).includes($)||$===a.state)):[];return l`<section class="card vkk ${n?"main":""}">
      <div class="vs">
        <div class="row">
          <button
            class="ri ${p===e("Heating|action")?"hot":p===e("Cooling")?"cold":""}"
            aria-label="${e("{0} in Home Assistant",this.name(t))}"
            @click=${()=>this.info(t)}
          >
            ${this.ic(p===e("Heating|action")?"mdi:fire":p===e("Cooling")?"mdi:snowflake":n?"mdi:heat-pump-outline":/varmekab|gulvvarme|floor heating|heating cable/i.test(`${s} ${i}`)?"mdi:heating-coil":"mdi:radiator")}</button
          ><button class="grow" @click=${()=>this.info(t)}>
            <b>${i}</b
            ><span class=${p===e("Heating|action")?"hot":""}
              >${o?e("Off"):p??e("Idle|heating")}${d>=1?`, ${N(d,0)} W`:""}</span
            >
          </button>
          ${o||h==null?l`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${e("Turn on")}</button>`:l`<div class="step"><button aria-label="${e("Lower temperature, {0}",i)}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(h,h%1?1:0)}°</b><button aria-label="${e("Raise temperature, {0}",i)}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
        </div>
        ${n?l`<div class="kv">
                <div class="km" role="group" aria-label="${e("Operating mode")}">
                  ${k.map($=>l`<button aria-pressed=${a.state===$} aria-label=${nt[$][0]} title=${nt[$][0]} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:$},t)}>${this.ic(nt[$][1])}<span>${nt[$][0]}</span></button>`)}
                </div>
                ${w(e("Fan"),A(r.fan_modes),r.fan_mode,"set_fan_mode","fan_mode","mdi:fan")}${w(e("Program"),A(r.preset_modes),r.preset_mode,"set_preset_mode","preset_mode","mdi:tune-variant")}
              </div>`:b}
        ${this._heatNumbers(t,g)}
      </div>
      <div class="vg">${this.heatChart(t,c)}</div>
    </section>`}heater(t,i,s){let a=this.st(t),r=a.attributes,o=a.state==="off",n=r.hvac_action==="heating";return l`<div class="row">
        <button class="ri ${n?"hot":""}" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(n?"mdi:fire":i?"mdi:heating-coil":o?"mdi:radiator-off":"mdi:radiator")}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?b:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${s??(i?this.cableName(t):this.heaterName(t))}</b
          ><span class=${n?"hot":""}
            >${o?e("Off"):n?e("Heating|action"):nt[a.state]?.[0]??a.state}${r.current_temperature!=null?e(", now {0}°",N(r.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${o||r.temperature==null?l`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${e("Turn on")}</button>`:l`<div class="step"><button aria-label="${e("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(this._temp[t]??r.temperature,(this._temp[t]??r.temperature)%1?1:0)}°</b><button aria-label="${e("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      ${this._heatExpanded(t)}`}dial(t){let i=this.ok(t);if(!i)return b;let s=i.attributes,a=i.state==="off",r=this._temp[t]??s.temperature,o={heating:e("Heating|action"),preheating:e("Heating|action"),cooling:e("Cooling"),defrosting:e("Defrosting")}[s.hvac_action],n=o===e("Heating|action"),p=o===e("Cooling"),c=[...A(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),i.state].filter((d,h,g)=>nt[d]&&g.indexOf(d)===h&&(A(s.hvac_modes).includes(d)||d===i.state));return l`<section class="card hp">
      <div class="row">
        <button class="ri ${n?"hot":p?"cold":""}" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(n?"mdi:fire":p?"mdi:snowflake":"mdi:heat-pump-outline")}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?b:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${this.name(t)}</b
          ><span class=${n?"hot":""}
            >${a?e("Off"):o??e("Idle|heating")}${s.current_temperature!=null?e(", now {0}°",N(s.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${a||r==null?b:l`<div class="step"><button aria-label="${e("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(r,r%1?1:0)}°</b><button aria-label="${e("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      <div class="hpm" role="group" aria-label="${e("Operating mode")}">
        ${c.map(d=>l`<button aria-pressed=${i.state===d} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:d},t)}>${this.ic(nt[d][1])}${nt[d][0]}</button>`)}
      </div>
      ${this._heatExpanded(t)}
    </section>`}spark(t,i=""){let s=this._hist[t];if(!s||s.length<3)return b;let a=Date.now()-864e5,r=s.map(h=>h[1]),o=Math.min(...r),n=Math.max(...r),p=Math.max(n-o,1),c=Math.ceil(s.length/60),d=s.filter((h,g)=>g%c===0||g===s.length-1).map(([h,g])=>`${Math.max(0,(h-a)/864e5*100).toFixed(1)},${(26-(g-o)/p*22).toFixed(1)}`);return l`<svg class="spark ${i}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points=${d.join(" ")} /></svg>`}spark2(t){let i=(s,a)=>{let r=this.
_hist[s];if(!r||r.length<3)return b;let o=Date.now()-864e5,n=r.map(h=>h[1]),p=Math.min(...n),c=Math.max(Math.max(...n)-p,1),d=Math.ceil(r.length/60);return xe`<polyline class=${a} points=${r.filter((h,g)=>g%d===0||g===r.length-1).map(([h,g])=>`${Math.max(0,(h-o)/864e5*100).toFixed(1)},${(32-(g-p)/c*28).toFixed(1)}`).join(" ")} />`};return l`<svg class="spark duo2" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
      ${i(t.humidity,"hum")}${i(t.temperature,"tmp")}
    </svg>`}hours(t){let i=this.ok(this._c.electricity_price)?.attributes[t];if(!Array.isArray(i))return[];let s=new Map;return i.forEach(a=>{if(typeof a.value!="number")return;let r=new Date(a.start).getHours();s.set(r,[...s.get(r)??[],a.value])}),[...s].sort((a,r)=>a[0]-r[0]).map(([a,r])=>({h:a,v:r.reduce((o,n)=>o+n,0)/r.length}))}cheapest(t,i=3){let s;for(let a=0;a+i<=t.length;a++){let r=t.slice(a,a+i);if(r[i-1].h-r[0].h!==i-1)continue;let o=r.reduce((n,p)=>n+p.v,0)/i;(!s||o<s.s)&&(s={s:o,a:r[0].
h,b:r[i-1].h+1})}return s}bars(t,i,s){let a=Math.max(...t.map(f=>f.v)),r=Math.max(...t.map(f=>f.v+(f.g??0))),o=a-Math.min(...t.map(f=>f.v))<.005,n=Math.min(...t.map(f=>f.v)),p=[.1,.2,.25,.5,1,2,5,10].find(f=>Math.max(r,.05)/f<=4)??20,c=Math.max(p,Math.ceil(r/p-1e-9)*p),d=new Date().getHours(),h=o?null:this.cheapest(i?t.filter(f=>f.h>=d):t),g=i?"t":"m",m=t.find(f=>f.v===a),w=t.find(f=>f.v===n),k=t.find(f=>this._sel?.k===g&&f.h===this._sel.h)??(i?t.find(f=>f.h===d):m)??t[0],$=f=>{let z=f.currentTarget.
getBoundingClientRect(),S=Math.min(t.length-1,Math.max(0,Math.floor((f.clientX-z.left)/z.width*t.length)));this._sel={k:g,h:t[S].h}},u=f=>{let z={ArrowRight:1,ArrowLeft:-1}[f.key],S=t.indexOf(k)+(z??0);z&&t[S]&&(f.preventDefault(),this._sel={k:g,h:t[S].h})},_=Array.from({length:Math.round(c/p)+1},(f,z)=>z*p);if(s){let f=this._sel?.k===g,z=r>a+.005?this.scheme()==="norgespris"?e("Norgespris"):e("electricity support"):null,S=t.find(O=>O.h===d)??k,T=f?[[e("{0} to {1}",et(k.h),et(k.h+1)),e("{0} {cur\
}",N(k.v,2))],[e("Spot price"),e("{0} {cur}",N(k.spot,2))]]:o?[[e("Spot price now"),e("{0} {cur}",N(S.spot,2))],z&&[e("{0} covers",z),e("{0} {cur}",N(S.g,2))]]:[[e("Lowest, {0}",et(w.h)),e("{0} {cur}",N(n,2))],[e("Highest, {0}",et(m.h)),e("{0} {cur}",N(a,2))]];return l`<div class="mt">
          ${s}
          <div class="mf" aria-live="polite">${T.filter(Boolean).map(([O,R])=>l`<div><span>${O}</span><b>${R}</b></div>`)}</div>
        </div>
        <div class="mb">
          <div
            class="bars"
            role="slider"
            tabindex="0"
            aria-label="${e("Electricity price per hour")}"
            aria-valuemin=${t[0].h}
            aria-valuemax=${t.at(-1).h}
            aria-valuenow=${k.h}
            aria-valuetext="${e("{0}: {1} {cur}",et(k.h),N(k.v,2))}"
            @keydown=${u}
            @pointerdown=${$}
            @pointermove=${O=>(O.buttons||O.pointerType==="mouse")&&$(O)}
            @pointerleave=${O=>{O.pointerType==="mouse"&&(this._sel=null)}}
          >
            ${t.map(O=>l`<i class="${O.h<d?"past":""} ${h&&O.h>=h.a&&O.h<h.b?"cheap":""} ${O===k?"sel":""}">${O.g?l`<s style="height:${O.g/r*100}%"></s>`:b}<u style="height:${Math.max(3,O.v/r*100)}%"></u></i>`)}
          </div>
          <div class="axis">${t.map(O=>l`<span>${O.h%6===0?St(O.h):""}</span>`)}</div>
        </div>
        <div class="mn">
          ${h?l`<p><i class="dot"></i>${e("Cheapest {0} to {1}, {2} {cur}",et(h.a),et(h.b),N(h.s,2))}</p>`:o?l`<p>${e("Same price all day")}</p>`:b}${z?l`<p><i class="dot gh"></i>${e("Covered by")} ${z}</p>`:b}
        </div>`}return l`<div class="read" aria-live="polite">
        <span>${i&&k.h===d?e("Now, "):""}${e("from {0} to",et(k.h))} ${et(k.h+1)}</span
        ><b>${k.g?l`<em>${e("spot")} ${N(k.spot,2)}</em>`:b}${yt(N(k.v,2))}</b>
      </div>
      <div class="plot">
        <div class="grid">
          ${_.map(f=>l`<span style="bottom:${f/c*100}%"><em>${N(f,p===.25?2:p<1?1:0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label="${e("Electricity price per hour")}"
          aria-valuemin=${t[0].h}
          aria-valuemax=${t.at(-1).h}
          aria-valuenow=${k.h}
          aria-valuetext="${e("{0}: {1} {cur}",et(k.h),N(k.v,2))}"
          @keydown=${u}
          @pointerdown=${$}
          @pointermove=${f=>(f.buttons||f.pointerType==="mouse")&&$(f)}
        >
          ${t.map(f=>l`<i class="${i&&f.h<d?"past":""} ${h&&f.h>=h.a&&f.h<h.b?"cheap":""} ${f===k?"sel":""}">${f.g?l`<s style="height:${f.g/c*100}%"></s>`:b}<u style="height:${Math.max(2,f.v/c*100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${t.map(f=>l`<span>${f.h%6===0?St(f.h):""}</span>`)}</div>
      ${o?b:l`<div class="facts">
              <div><span>${e("Lowest")}</span><b>${yt(N(n,2))}</b><em>${e("at")} ${et(w.h)}</em></div>
              <div><span>${e("Highest")}</span><b>${yt(N(a,2))}</b><em>${e("at")} ${et(m.h)}</em></div>
              <div><span>${e("Average")}</span><b>${yt(N(t.reduce((f,z)=>f+z.v,0)/t.length,2))}</b></div>
            </div>`}
      ${h?l`<p class="note"><i class="dot"></i>${e("Cheapest{0} {1} to {2}, {3} {cur} on average",i?e(" ahead"):"",et(h.a),et(h.b),N(h.s,2))}</p>`:o?l`<p class="note">${e("Same price all day with Norgespris.")}</p>`:b}${r>a+.005?l`<p class="note"><i class="dot gh"></i>${e("Covered by")} ${this.scheme()==="norgespris"?e("Norgespris"):e("electricity support")}</p>`:b}`}power(t){let i=this.priceNow(),s=this.val(this._c.power),a=this.mine("raw_today"),r=this.scheme();if(!i&&s==null)return b;let o=i&&
[[e("Spot price"),i.spot],[r==="norgespris"?e("Norgespris, adjustment"):e("Electricity support"),i.adj],[e("Grid tariff"),i.gridCost],[e("Markup"),i.markup]].filter(([,d])=>Math.abs(d)>=5e-4),n=t?l`<button class="link" @click=${()=>this._go("energy")}>${e("Details")} ${this.ic("mdi:chevron-right")}</button>`:b,p=this._size==="l",c=l`<div class="nums">
      ${s==null?b:l`<button @click=${()=>this.info(this._c.power)}><strong>${N(s,0)}</strong><span>W</span></button>`}${i?l`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${N(i.v,2)}</strong><span>${gt()}/kWh</span></button>`:b}
    </div>`;return t?l`${p?this.head(e("Power now"),n,"mdi:lightning-bolt"):b}
        <section class="hero mini">
          ${p?b:l`<div class="heroTop"><span>${e("Power now")}</span>${n}</div>`}${a.length?this.bars(a,!0,c):c}
        </section>`:l`${p?this.head(e("Power now"),n,"mdi:lightning-bolt"):b}
      <section class="hero">
        ${p?b:l`<div class="heroTop"><span>${e("Power now")}</span>${n}</div>`}
        <div class="nums">
          ${s==null?b:l`<button @click=${()=>this.info(this._c.power)}><strong>${N(s,0)}</strong><span>W</span></button>`}${i?l`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${N(i.v,2)}</strong><span>${gt()}/kWh</span></button>`:b}
        </div>
        ${i&&!t?l`<div class="brk">${o.map(([d,h])=>l`<div><span>${d}</span><b class=${h<0?"minus":""}>${h<0?"−":""}${yt(N(Math.abs(h),2))}</b></div>`)}</div>`:b}
        ${a.length?this.bars(a,!0):b}
      </section>`}get _norway(){return this._hass?.config?.country==="NO"}scheme(){return this._norway?this._pref?.energy?.scheme??"support":"none"}_setEnergy(t){this._setPref({energy:{...this._pref?.energy,...t}})}tariffs(){let t=A(this._pref?.energy?.grid_tariffs);return[...t,...A(this._c.grid_tariffs).filter(i=>!t.some(s=>s.from===i.from))].map(i=>({...i,energy:i.energy??0,tiers:A(i.tiers)})).sort((i,s)=>i.from<s.from?1:-1)}grid(t){let i=this.tariffs();return i.find(s=>t>=s.from)??i.at(-1)}_newTariff(){
let t=this.tariffs()[0]??{energy:0,tiers:this._norway?[5,10,15,20,25].map(s=>[s,0]):[]},i=s=>se("nb")?s.toFixed(2).replace(".",","):s.toFixed(2);this._tariffDraft={from:"",energy:i(t.energy*100),tiers:t.tiers.slice(0,5).map(([s,a])=>[s,i(a)])},this.requestUpdate()}_saveTariff(){let t=this._tariffDraft,i=this.tariffs()[0]??{name:e("Grid tariff"),tiers:[]},s=o=>{let n=String(o).replace(/\s/g,"").replace(",",".");return n!==""&&+n>=0?+n:NaN},a=s(t.energy),r=t.tiers.map(([o,n])=>[o,s(n)]);if(!/^\d{4}-\d\d-\d\d$/.
test(t.from))return this._toast(e("Choose the date the price is valid from"));if([a,...r.map(o=>o[1])].some(Number.isNaN))return this._toast(e("All prices must be numbers"));this._setEnergy({grid_tariffs:[...A(this._pref?.energy?.grid_tariffs).filter(o=>o.from!==t.from),{from:t.from,name:i.name,energy:a/100,tiers:[...r,...i.tiers.slice(5)]}]}),this._tariffDraft=null,this._toast(e("New grid tariff saved"))}gridTariffView(){let t=F(new Date),i=this.grid(t),s=this._tariffDraft,a=d=>d.split("-").reverse().
join("."),r=A(this._pref?.energy?.grid_tariffs),o=this.tariffs().filter(d=>d.from>t).reverse(),n=(d,h)=>{this._tariffDraft={...this._tariffDraft,[d]:h},this.requestUpdate()},p=(d,h,g,m)=>l`<label class="row"
          ><span class="grow"><b>${d}</b></span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${h} aria-label="${d}, ${g}" @input=${w=>m(w.target.value)} /><em>${g}</em></span
          ></label
        >`,c=(d,h)=>l`<div class="row">
        <span class="grow"><b>${h}</b><span>${d.name}${e(", from")} ${a(d.from)}</span></span
        ><span class="tag">${N(this.kwh(0,d.from>t?d.from:t).gridCost*100,2)} ${e("{sub}/kWh")}</span
        >${this.admin&&r.some(g=>g.from===d.from)?l`<button class="rnd" aria-label="${e("Delete grid tariff from {0}",a(d.from))}" @click=${()=>this.ask(e("Delete the grid tariff valid from {0}?",a(d.from)),e("Delete"),()=>this._setEnergy({grid_tariffs:r.filter(g=>g.from!==d.from)}))}>${this.ic("mdi:trash-can-outline")}</button>`:b}
      </div>`;return l`${this.head(e("Grid tariff"),this.admin&&!s?l`<button class="pill" @click=${()=>this._newTariff()}>${this.ic("mdi:plus")}${e("New price")}</button>`:void 0,"mdi:transmission-tower")}
      <div class="card contract">
        <div class="list">
          ${i&&i.from<=t?c(i,e("Current")):l`<div class="row">
                  <span class="grow"><b>${e("No grid tariff added")}</b><span>${e("Prices are shown without grid tariff.")}</span></span>
                </div>`}${o.map(d=>c(d,e("Upcoming")))}
        </div>
        ${s?l`<div class="newtariff">
                <p class="hint">
                  ${e("Enter the prices including VAT.")}${this._norway?e(" Consumption tax and the Enova fee are added automatically."):""}
                </p>
                <div class="list">
                  <label class="row"
                    ><span class="grow"><b>${e("Valid from")}</b></span
                    ><span class="inn dw ${s.from?"":"blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${s.from}
                        aria-label="${e("Valid from")}"
                        @input=${d=>n("from",d.target.value)} /></span></label
                  >${p(e("Energy charge"),s.energy,e("{sub}/kWh"),d=>n("energy",d))}${s.tiers.map(([d,h],g)=>p(e("Tier {0} to {1} kW",g?s.tiers[g-1][0]:0,d),h,e("{cur}/month"),m=>n("tiers",this._tariffDraft.tiers.map((w,k)=>k===g?[d,m]:w))))}
                </div>
                <div class="both">
                  <button
                    class="pill"
                    @click=${()=>{this._tariffDraft=null,this.requestUpdate()}}
                  >
                    ${e("Cancel")}</button
                  ><button class="pill pri" @click=${()=>this._saveTariff()}>${e("Save")}</button>
                </div>
              </div>`:b}
      </div>`}kwh(t,i=F(new Date),s=this.scheme(i),a=0){let r=Ce.find(h=>i>=h.from)??Ce.at(-1),o=this.grid(i),n=a>=Si,p=n||s==="none"?0:s==="norgespris"?r.norgespris-t:-.9*Math.max(0,t-r.threshold),c=o?o.energy+(this._norway?r.tax:0):0,d=(this._pref?.energy?.markup??0)/100;return{spot:t,adj:p,gridCost:c,markup:d,sum:t+p+c+d}}mine(t,i=0){let s=F(new Date,i),a=this._c.meter?this.val(`${this._c.meter}_monthuse`)??0:0;return this.hours(t).map(r=>{let o=this.kwh(r.v,s,void 0,a);return{...o,h:r.h,v:o.
sum,g:Math.max(0,-o.adj)}})}priceNow(){let t=new Date().getHours(),i=this.mine("raw_today").find(a=>a.h===t),s=this.val(this._c.electricity_price);return i??(s==null?null:(()=>{let a=this.kwh(s);return{...a,v:a.sum,g:Math.max(0,-a.adj)}})())}async _loadCost(){let{electricity_price:t,power:i}=this._c;if(!(!t||!i||this._costL||Date.now()-(this._costT??0)<6e5)){this._costL=!0,this._costT=Date.now();try{let s=new Date;s.setDate(1),s.setHours(0,0,0,0);let a=await this._hass.callWS({type:"recorder/sta\
tistics_during_period",start_time:s.toISOString(),statistic_ids:[t,i],period:"hour",types:["mean","state"]}),r=n=>typeof n=="number"?n:+new Date(n),o=new Map(A(a[t]).map(n=>[r(n.start),n.state??n.mean]));this._cost={from:+s,t:A(a[i]).map(n=>({d:new Date(r(n.start)),q:(n.mean??0)/1e3,p:o.get(r(n.start))})).filter(n=>n.p!=null)}}catch(s){console.warn("husly: could not load hourly usage",s),this._cost=null}this._costL=!1,this.requestUpdate()}}bill(t,i){let s=this._cost?.t;if(!s?.length||this._cost.
from<+new Date(new Date().getFullYear(),new Date().getMonth(),1))return null;let a={kwh:0,spot:0,adj:0,grid:0,markup:0},r=0;for(let p of s){let c=F(p.d),d=this.kwh(p.p,c,t??this.scheme(c),r);r+=p.q,!(i&&c!==i)&&(a.kwh+=p.q,a.spot+=p.q*d.spot,a.adj+=p.q*d.adj,a.grid+=p.q*d.gridCost,a.markup+=p.q*d.markup)}let o=Math.max(0,(this.val(`${this._c.meter}_dayuse`)??0)-s.filter(p=>F(p.d)===F(new Date)).reduce((p,c)=>p+c.q,0)),n=this.priceNow();if(n&&o<15){let p=this.kwh(n.spot,void 0,t,r);a.kwh+=o,a.spot+=
o*p.spot,a.adj+=o*p.adj,a.grid+=o*p.gridCost,a.markup+=o*p.markup}return a.sum=a.spot+a.adj+a.grid+a.markup,a}contract(){let t=this.scheme(),i=this._pref?.energy??{},s=!this.admin,a=o=>{let n=o.target.value.trim().replace(",",".");return n===""?null:Number.isFinite(+n)&&+n>=0?+n:void 0},r=(o,n,p)=>l`<label class="row"
        ><span class="grow"><b>${n}</b></span
        ><span class="inn"
          ><input
            type="text"
            inputmode="decimal"
            ?disabled=${s}
            placeholder="0"
            .value=${i[o]==null?"":String(i[o]).replace(".",se("nb")?",":".")}
            aria-label="${n}, ${p}"
            @change=${c=>{let d=a(c);if(d===void 0)return c.target.value=i[o]==null?"":String(i[o]).replace(".",se("nb")?",":"."),this._toast(e("Enter a number"));this._setEnergy({[o]:d})}}
          /><em>${p}</em></span
        ></label
      >`;return l`${this.head(e("Your electricity contract"),void 0,"mdi:file-document-outline")}
      <div class="card contract">
        ${this._norway?l`<div class="filter mini3" role="group" aria-label="${e("Government scheme")}">
                ${Object.entries(re).map(([o,n])=>l`<button aria-pressed=${t===o} ?disabled=${s} @click=${()=>this._setEnergy({scheme:o})}>${n}</button>`)}
              </div>`:b}
        <div class="list">${r("markup",e("Markup"),e("{sub}/kWh"))}${r("fixed",e("Fixed fee"),e("{cur}/month"))}</div>
      </div>
      ${this.gridTariffView()}`}priceLevel(){let t=this.mine("raw_today"),i=this.priceNow()?.v;if(i==null||t.length<2)return null;let s=t.reduce((r,o)=>r+o.v,0)/t.length,a=.1*Math.abs(s);return i<=s-a?["low",e("cheap compared to the rest of the day")]:i>=s+a?["high",e("expensive compared to the rest of the day")]:["mid",e("about the same as today's average")]}pickups(t=0){let i=this._c,s=this._hass.states,a=F(new Date,t),r=a.split("-").reverse().join("."),o=(c,d)=>Array.isArray(c.pickup_days)?c.
pickup_days.some(h=>String(h).startsWith(a)):(c.formatted_date??d)===r,n=c=>/mat|food|organic|bio/i.test(c)?"mdi:food-apple":/papp|papir|paper|cardboard/i.test(c)?"mdi:package-variant":/plast/i.test(c)?"mdi:bottle-soda-outline":/glass|metal/i.test(c)?"mdi:bottle-wine-outline":"mdi:trash-can-outline",p=Object.keys(s).filter(c=>c.startsWith("sensor.")&&s[c].attributes.fraction_id!=null);return p.length?p.filter(c=>o(s[c].attributes,s[c].state)).sort((c,d)=>this._wasteRank(c)-this._wasteRank(d)).map(
c=>{let d=i.names?.[c]??s[c].attributes.fraction_name??this.name(c);return{e:c,name:d,picture:s[c].attributes.entity_picture??s[c].attributes.fraction_icon,icon:n(d)}}):i.pickups&&!t?this.byDomain("binary_sensor",c=>c.state==="on",i.pickups).map(c=>{let d=(i.names?.[c]??this.name(c)).replace(/^pickup[\s:_-]*/i,"");return{e:c,name:d,icon:n(d)}}):[]}_when(t){let i=Math.round((new Date(t+"T12:00")-new Date(F(new Date)+"T12:00"))/864e5);return i===0?e("Today"):i===1?e("Tomorrow"):i>1&&i<7?new Date(t+
"T12:00").toLocaleDateString(Y(),{weekday:"long"}).replace(/^./,s=>s.toUpperCase()):new Date(t+"T12:00").toLocaleDateString(Y(),{day:"numeric",month:"short"}).replace(/\.$/,"")}wimg(t){return t.picture&&!this._noImg?.has(t.picture)?l`<span class="rd"
          ><img
            src=${t.picture}
            alt=""
            @error=${()=>{(this._noImg??=new Set).add(t.picture),this.requestUpdate()}}
        /></span>`:this.ic(t.icon)}_wasteRank(t){let i=`${t} ${this.st(t)?.attributes.fraction_name??""}`,s=[/rest|residual|general/i,/mat|food|organic|bio/i,/papp|papir|paper|cardboard/i,/plast/i,/glass|metal/i].findIndex(a=>a.test(i));return s<0?9:s}waste(){let t=this._hass.states,i=F(new Date,new Date().getHours()>=18?1:0);return Object.keys(t).filter(s=>s.startsWith("sensor.")&&t[s].attributes.fraction_id!=null).map(s=>{let a=t[s].attributes,r=(Array.isArray(a.pickup_days)?a.pickup_days.map(
n=>String(n).slice(0,10)):[String(a.formatted_date??t[s].state).split(".").reverse().join("-")]).filter(n=>/^\d{4}-\d\d-\d\d$/.test(n)&&n>=i).sort(),o=this._c.names?.[s]??a.fraction_name??this.name(s);return{e:s,name:o,days:r,picture:a.entity_picture??a.fraction_icon,icon:"mdi:trash-can-outline"}}).sort((s,a)=>(s.days[0]??"9").localeCompare(a.days[0]??"9")||this._wasteRank(s.e)-this._wasteRank(a.e))}wasteDialog(){if(!this._wasteOpen)return b;let t=()=>{this._wasteOpen=!1},i=(a,r)=>new Date(a+"T1\
2:00").toLocaleDateString(Y(),r),s=a=>a.replace(/^./,r=>r.toUpperCase());return l`<div class="scrim" @click=${t} @keydown=${a=>a.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${e("Waste collection")}" @click=${a=>a.stopPropagation()}>
        <header>
          <p>${e("Waste collection")}</p>
          <button class="rnd" aria-label="${e("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.waste().map(a=>{let r=a.days[0],o=r?Math.round((new Date(r+"T12:00")-new Date(F(new Date)+"T12:00"))/864e5):null;return l`<div class="row">
              <span class="tic">${this.wimg(a)}</span>
              <div class="grow"><b>${a.name}</b><span>${r?s(i(r,{weekday:"long",day:"numeric",month:"long"})):e("No date")}</span></div>
              ${o==null?b:l`<span class="when ${o<2?"near":""}">${o===0?e("Today"):o===1?e("Tomorrow"):e("In {0} days",o)}</span>`}
            </div>`})}
        </div>
      </div>
    </div>`}nextPickup(){for(let t=new Date().getHours()>=18?1:0;t<60;t++){let i=this.pickups(t);if(i.length)return{iso:F(new Date,t),P:i}}return null}mailDays(){let t=String(this._c.mail??"").replace(/_next_relative$|_relative$|_next$/,""),i=F(new Date),s=[t,t+"_next"].map(a=>this.ok(a)).filter(Boolean);return[...new Set(s.flatMap(a=>JSON.stringify([a.state,a.attributes]).match(/\b20\d\d-\d\d-\d\d\b/g)??[]))].filter(a=>a>=i).sort().slice(0,10)}mailDialog(){if(!this._mailOpen)return b;let t=()=>{
this._mailOpen=!1};return l`<div class="scrim" @click=${t} @keydown=${i=>i.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${e("Mail delivery")}" @click=${i=>i.stopPropagation()}>
        <header>
          <p>${e("Mail delivery")}</p>
          <button class="rnd" aria-label="${e("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.mailDays().map(i=>{let s=new Date(i+"T12:00"),a=Math.round((s-new Date(F(new Date)+"T12:00"))/864e5);return l`<div class="row">
              <span class="ri ${a<2?"act":""}">${this.ic(a===0?"mdi:email":"mdi:email-outline")}</span>
              <div class="grow">
                <b>${s.toLocaleDateString(Y(),{weekday:"long"}).replace(/^./,r=>r.toUpperCase())}</b
                ><span>${s.toLocaleDateString(Y(),{day:"numeric",month:"long"})}</span>
              </div>
              <span class="when ${a<2?"near":""}">${a===0?e("Today"):a===1?e("Tomorrow"):e("In {0} days",a)}</span>
            </div>`})}
        </div>
      </div>
    </div>`}today(){let t=this._c,i=[],s=p=>p===e("Today")||p===e("Tomorrow"),a=(p,c,d,h,g,m)=>i.push(l`<button class="tl ${p}" aria-label=${g} @click=${m}><span class="tic">${c}</span><b>${d}</b></button>`);if(this.val(t.electricity_price)!=null){let p=this.priceLevel(),c=N(this.priceNow().v,2),d=this.scheme()==="norgespris";a(p?"p-"+p[0]:"",this.ic("mdi:lightning-bolt"),e("{0} {cur}",c),d?e("Norgespris"):p?{low:e("Cheap now"),mid:e("Normal price"),high:e("Expensive now")}[p[0]]:e("Per kWh"),e(
"Electricity {0} {cur} per kilowatt hour{1}",c,d?e(", Norgespris"):p?`, ${p[1]}`:""),()=>this._go("energy"))}let r=this.ok(t.mail);if(r){let p=this.ok(String(t.mail).replace(/_relative$/,""))?.state,c=/^\d{4}-\d\d-\d\d/.test(p??"")?this._when(p.slice(0,10)):r.state;a(s(c)?"near":"",this.ic(c===e("Today")?"mdi:email":"mdi:email-outline"),c,e("Mail"),e("Next mail: {0}",c),()=>this.mailDays().length?this._mailOpen=!0:this.info(t.mail))}let o=this.nextPickup();if(o){let p=this._when(o.iso),c=o.P.map(
h=>h.name.toLowerCase()),d=c.length>1?c.slice(0,-1).join(", ")+e(" and ")+c.at(-1):c[0];a(`waste ${s(p)?"near":""}`,o.P.map(h=>this.wimg(h)),p,e("Waste"),e("Waste collection {0}: {1}",p.toLowerCase(),d),()=>this.waste().length?this._wasteOpen=!0:this.info(o.P[0].e))}let n=this.wx();return i.length||n!==b?l`<div class="card now">${n}${i.length?l`<div class="tls">${i}</div>`:b}</div>`:b}alerts(){let t=this._c,i=this.on(this.lights()).length,s=this.covers().filter(c=>this.ok(c)?.state==="open").length,
a=this.openings().filter(c=>c!==t.garage_door),r=this.lowBatteries(),o=[],n=(c,d,h,g)=>o.push(l`<button class="chip ${c}" @click=${g}>${this.ic(d)}${h}</button>`);return this.ok(t.alarm)?.state==="triggered"&&n("bad","mdi:alarm-light",e("Alarm triggered"),()=>this.info(t.alarm)),this.dangers().filter(c=>this.ok(c)?.state==="on").forEach(c=>n("bad",rt[this.st(c).attributes.device_class][2],`${rt[this.st(c).attributes.device_class][1]}: ${this.short(c)}`,()=>this._go("security/detectors"))),A(t.locks).
filter(c=>this.ok(c)&&this.st(c).state!=="locked").forEach(c=>n("bad","mdi:lock-open-variant",`${this.name(c)} ${(Mt[this.st(c).state]??"").toLowerCase()}`,()=>this._go("security"))),this.ok(t.garage_door)&&this.st(t.garage_door).state!=="closed"&&n("bad","mdi:garage-open-variant",e("Garage door open"),()=>this._go("security")),this.vacs().filter(c=>this.st(c).state==="error").forEach(c=>n("bad","mdi:robot-vacuum-alert",`${this.name(c)}: ${this.vac(c).error??e("needs help")}`,()=>this._go(`robot\
/${c.split(".")[1]}`))),this.vacs().filter(c=>this.st(c).state==="cleaning").forEach(c=>n("","mdi:robot-vacuum",e("{0} is cleaning",this.name(c)),()=>this._go(`robot/${c.split(".")[1]}`))),a.length&&n("bad","mdi:door-open",a.length===1?e("{0} open",this.short(a[0])):e("{0} doors or windows open",a.length),()=>this._go("security/doors")),i&&n("warm","mdi:lightbulb-on",e("{0} lights on",i),()=>{this._filter="on",this._go("lights")}),s&&n("","mdi:roller-shade",`${s} ${s===1?e("blind open"):e("blind\
s open")}`,()=>this._go("climate/shades")),r.length&&n(r.some(c=>this.batt(this.val(c))==="crit")?"bad":"warn","mdi:battery-alert-variant-outline",e("{0} low battery",r.length),()=>this._go("more/batteries")),this.ok(t.alarm)?.state.startsWith("armed")&&n("","mdi:shield-check",Wt[this.st(t.alarm).state]??e("Armed away"),()=>this._go("security")),o.length?l`<div class="chips">${o}</div>`:b}_run(t){this.call(t.split(".")[0],"turn_on",{},t),this._ran=t,this.requestUpdate(),setTimeout(()=>{this._ran=
null,this.requestUpdate()},1500)}quick(){let t=new Date().getHours(),i=this._ord("scenes",A(this._c.quick_actions),p=>p.entity).filter(p=>{let c=this.st(p.entity),d=p.from??0,h=p.to??24;return c&&c.state!=="unavailable"&&(d<=h?t>=d&&t<h:t>=d||t<h)}),s=this.modes(),a=s.find(p=>p.startsWith("input_select.")),r=s.filter(p=>this.st(p).state==="on"),o=[...a?[[Te.some(([p])=>p.test(this.st(a).state))?Ne(this.st(a).state):"mdi:tune-variant",this.st(a).state,`${this.name(a)}: ${this.st(a).state}`]]:[],...r.
map(p=>[this.st(p).attributes.icon??"mdi:tune-variant",e("{0} on",this.name(p)),e("{0} is on",this.name(p))])].map(([p,c,d])=>l`<button class="chip act" aria-label=${d} @click=${()=>this._go("more/mode")}>${this.ic(p)}${c}</button>`),n=t>=this._c.night_from||t<4?this.offBtn("chip","mdi:weather-night"):b;return i.length||o.length||n!==b?l`<div class="chips quick">
          ${n}${o}${i.map(p=>l`<button class="chip ${this._ran===p.entity?"ran":""}" @click=${()=>this._run(p.entity)}>${this.ic(this._ran===p.entity?"mdi:check":p.icon??"mdi:palette")}${p.name??this.name(p.entity)}</button>`)}
        </div>`:b}hvac(t){let i=this._c.main_climate,s=[...A(t.climate),...i&&!A(t.climate).includes(i)&&this.areaName(i)&&[t.name,...A(t.areas)].includes(this.areaName(i))?[i]:[]],a=s.map(r=>this.ok(r)?.attributes.hvac_action);return a.some(r=>r==="heating"||r==="preheating")?["heat","mdi:fire",e("Heating now")]:a.includes("cooling")?["cool","mdi:snowflake",e("Cooling now")]:null}room(t){let i=A(t.lights).filter(c=>this.ok(c)),s=this.on(i).length,a=this.val(t.temperature),r=this.val(t.humidity),
o=this.hvac(t);if(!i.length&&a==null&&!A(t.climate).some(c=>this.ok(c))&&!t.auto?.count)return b;let n=s?Math.round(this.on(i).reduce((c,d)=>c+oe(this.st(d)),0)/s):0,p=this._dragLight?.e===t.name?this._dragLight.v:n;return l`<div
      class="room ${p?"on":""} ${this._dragLight?.e===t.name?"drag":""}"
      style="--v:${p}%"
      @pointerdown=${c=>i.length&&this._downRoom(c,t.name,i,n)}
    >
      <button
        class="open"
        aria-label="${e("Open {0}",t.name)}"
        @click=${()=>Date.now()-(this._noClick??0)>300&&this._go("room-"+t.name)}
      ></button>
      <div class="rt">
        <span class="ri">${this.ic(t.icon??"mdi:door")}</span
        >${i.length?l`<button class="tog" role="switch" aria-checked=${!!s} aria-label="${e("Lights in {0}",t.name)}" @click=${()=>this.toggleLights(i)}>${at}</button>`:b}
      </div>
      <b class="rn">${t.name}</b>
      <div class="rm">
        ${a==null?b:l`<span class="big-t">${this.ic("mdi:thermometer")}${o?l`<ha-icon class="hv ${o[0]}" .icon=${o[1]} role="img" aria-label=${o[2]}></ha-icon>`:b}${N(a)}°</span>`}${r==null?b:l`<span class="hu ${r>(this._c.humidity_limit??65)?"high":""}">${this.ic(r>(this._c.humidity_limit??65)?"mdi:water-alert":"mdi:water-percent")}${N(r,0)}${tt()}${r>(this._c.humidity_limit??65)?e(" high"):""}</span>`}${p?l`<span class="li">${this.ic("mdi:lightbulb-on")}${p}${tt()}</span>`:i.length?l`<span class="li">${this.
ic("mdi:lightbulb-off-outline")}${e("Off")}</span>`:b}
      </div>
    </div>`}rooms(){let t=!!this._pref?.grouped,i=this.floors(),s=i.filter(n=>n.name!==e("Other")).length>0,a=this._edit,r=l`<div class="tools">
      ${s?l`<button class="tb" aria-pressed=${t} @click=${()=>this._setPref({grouped:!t})}>${this.ic("mdi:layers-outline")}${e("Floors")}</button>`:b}${a?b:l`<button class="tb" @click=${()=>this._editHome()}>${this.ic("mdi:pencil-outline")}${e("Edit")}</button>`}
    </div>`,o=(n,p)=>a?this.sorter("room-"+p,n.map(c=>({id:c.name,name:c.name})),c=>this._saveRooms(c)):l`<div class="rooms">
            ${st(n,c=>c.name,c=>this.room(c))}
          </div>`;return l`${this.head(e("Rooms"),r)}${t&&a?l`<h3 class="lbl">${e("Floors")}</h3>
            ${this.sorter("floors",i.map(n=>({id:n.name,name:n.name})),n=>this._setPref({floors:n}))}`:b}${t?st(i,n=>n.name,n=>l`<div class="floor"><h3>${n.name}</h3></div>
                ${o(n.rooms,n.name)}`):o(this._c.rooms,"all")}`}media(){let t=this.byDomain("media_player",i=>["playing","paused"].includes(i.state),this._c.media);return t.length?l`${this.head(e("Now playing"))}
      <div class="stack">
        ${t.map(i=>{let s=this.st(i),a=s.attributes,r=o=>()=>this.call("media_player",o,{},i);return l`<div class="card media">
            ${a.entity_picture?l`<img src=${a.entity_picture} alt="" />`:l`<span class="art">${this.ic("mdi:music")}</span>`}<button
              class="grow"
              @click=${()=>this.info(i)}
            >
              <b>${a.media_title??this.name(i)}</b><span>${[a.media_artist,this.name(i)].filter(Boolean).join(", ")}</span>
            </button>
            <button class="rnd hide-s" aria-label="${e("Previous")}" @click=${r("media_previous_track")}>${this.ic("mdi:skip-previous")}</button
            ><button class="rnd pri" aria-label="${e("Play or pause")}" @click=${r("media_play_pause")}>
              ${this.ic(s.state==="playing"?"mdi:pause":"mdi:play")}</button
            ><button class="rnd" aria-label="${e("Next")}" @click=${r("media_next_track")}>${this.ic("mdi:skip-next")}</button>
          </div>`})}
      </div>`:b}cameras(t=!0){let i=this._ord("cameras",this.byDomain("camera",void 0,this._c.cameras));return i.length?l`${t?this.head(e("Cameras")):b}
      <div class="cams ${!t&&i.length<3?"large":""}">
        ${i.map(s=>l`<button class="cam" @click=${()=>this.info(s)}><img src=${this.st(s).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(s)}</span></button>`)}
      </div>`:b}sortBy(t,i,s){return l`<label class="sortby"
      ><span>${e("Sort by")}</span
      ><select aria-label="${e("Sort by")}" @change=${a=>this._setUi(t,a.target.value)}>
        ${s.map(([a,r])=>l`<option value=${a} ?selected=${a===i}>${r}</option>`)}
      </select></label
    >`}topCards(){let t=this._c,i=[],s=c=>c===e("Today")||c===e("Tomorrow"),a=c=>c.replace(/^./,d=>d.toUpperCase()),r=(c,d,h,g,m,w,k)=>i.push(l`<button class="card tk ${c}" aria-label=${k??`${h}: ${g}`} @click=${w}>
            <span class="tki">${d}</span><span class="tkt"><span>${h}</span><b>${g}</b><em>${m}</em></span>
          </button>`),o=this.ok(this.wxE);if(o){let c=this.val(t.outdoor_temperature)??o.attributes.temperature,d=this.outlook(),h=(ht[o.state]??[o.state])[0],g=d?.tags??[];r("vr2",this.wxi(o.state,new Date),e("Weather|card"),l`${c==null?"":`${N(Math.round(c)||0,0)}°, `}${h.toLowerCase()}`,l`${d?d.text.replace(e("around "),""):""}${g.map(([m,w])=>l`<i>${this.ic(m)}${w}</i>`)}`,()=>this._go("weather"),e("Weather, {0}",[c==null?"":e("{0} degrees",N(Math.round(c)||0,0)),h,d?.text,...g.map(m=>m[1])].
filter(Boolean).join(", ")))}if(this.val(t.electricity_price)!=null){let c=this.priceLevel(),d=this.val(t.power),h=N(this.priceNow().v,2);r(c?"p-"+c[0]:"",this.ic("mdi:lightning-bolt"),e("Energy"),e("{0} {cur}/kWh",h),d==null?this.scheme()==="norgespris"?e("Norgespris"):c?{low:e("Cheap now"),mid:e("Normal price"),high:e("Expensive now")}[c[0]]:e("Per kWh"):e("Using {0} W now",N(d,0)),()=>this._go("energy"))}let n=this.ok(t.mail);if(n){let c=this.mailDays()[0],d=c?this._when(c):n.state;r(s(d)?"ne\
ar":"",this.ic(d===e("Today")?"mdi:email":"mdi:email-outline"),e("Mail"),d,c?new Date(c+"T12:00").toLocaleDateString(Y(),{day:"numeric",month:"long"}):"",()=>c?this._mailOpen=!0:this.info(t.mail))}let p=this.nextPickup();if(p){let c=this._when(p.iso),d=p.P.map(g=>g.name.toLowerCase()),h=d.length>1?d.slice(0,-1).join(", ")+e(" and ")+d.at(-1):d[0];r(`waste ${s(c)?"near":""}`,p.P.map(g=>this.wimg(g)),e("Waste"),c,a(h),()=>this.waste().length?this._wasteOpen=!0:this.info(p.P[0].e),e("Waste collecti\
on {0}: {1}",c.toLowerCase(),h))}return i.length?l`<div class="tkk">${i}</div>`:b}_tabs(){let t=this._c,i=A(t.rooms),s={climate:()=>this.ok(t.main_climate)||i.some(a=>A(a.climate).length||A(a.blinds).length||a.temperature||a.humidity),energy:()=>this.ok(t.electricity_price)||this.ok(t.power)||t.meter||this._energyDevices().length,security:()=>this.ok(t.alarm)||A(t.locks).length||this.ok(t.garage_door)||this.doors().length||this.dangers().length||this.byDomain("camera",void 0,t.cameras).length};return ae.
filter(([a])=>!s[a]||s[a]())}_energyDevices(){return this._base?.devices?A(this._c.devices):A(this._c.rooms).flatMap(t=>A(t.auto?.appliances).filter(i=>t.auto.info[i]?.c?.switch).map(i=>({name:this._roomName(t,i),icon:t.auto.info[i].icon,...t.auto.info[i].c})))}subs(t,i,s){let a=i.filter(n=>n&&n[2]),r=a.find(n=>n[0]===this._sub)??a[0],o=this._edit&&r?.[3];return l`<header>
        <h1>${t}</h1>
        ${s??(r?.[3]?this.editBtn():b)}
      </header>
      ${a.length>1?l`<div class="filter subs" role="group" aria-label="${e("Choose view")}">${a.map(([n,p])=>l`<button aria-pressed=${r[0]===n} @click=${()=>this._go(`${this._tab}/${n}`)}>${this.ic(zi[n]??"mdi:circle-small")}<span>${p}</span></button>`)}</div>`:b}
      ${r?l`<div class="subpage">${o?l`<div class="narrow">${r[3]()}</div>`:r[2]()}</div>`:this.empty(e("Nothing to show here."))}`}item(t,i){let s=this.ok(t),a=t.split(".")[0];if(!s)return b;let r=Number.isNaN(Number(s.state))?void 0:s.attributes.unit_of_measurement,o=Number.isNaN(Number(s.state))||s.state===""?this._hass.formatEntityState?.(s)??s.state:Number(s.state).toLocaleString(Y(),{maximumFractionDigits:2}),n=a==="input_number"&&Z(t,this._c.number_fields),p=n?null:a==="counter"?"counter":
a==="input_number"?"input_number":null;return l`<div class="row">
      <button class="ri" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(s.attributes.icon??{counter:"mdi:counter",input_number:"mdi:numeric",input_select:"mdi:form-select",fan:"mdi:fan",media_player:"mdi:speaker",vacuum:"mdi:robot-vacuum",scene:"mdi:palette",script:"mdi:script-text-outline",automation:"mdi:robot",switch:"mdi:toggle-switch-outline",input_boolean:"mdi:toggle-switch-outline"}[a]??"mdi:information-outline")}</button
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b
        >${p||n||a==="input_select"?b:l`<span>${{on:e("On"),off:e("Off")}[o]??o}${r==="%"?tt():r?" "+r:""}</span>`}
      </button>
      ${n?l`<label class="field"
              ><input
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                aria-label=${this.name(t)}
                .value=${Se(Number(s.state).toLocaleString(Y(),{maximumFractionDigits:2}))}
                @focus=${c=>c.target.select()}
                @keydown=${c=>c.key==="Enter"&&c.target.blur()}
                @change=${c=>this._setNum(t,c.target)}
              />${r?l`<span>${r}</span>`:b}</label
            >`:p?l`<div class="step">
                <button aria-label="${e("Less")}" @click=${()=>this.call(p,"decrement",{},t)}>${this.ic("mdi:minus")}</button
                ><b>${o}${r?l`<small>${r==="%"?tt():` ${r}`}</small>`:b}</b
                ><button aria-label="${e("More")}" @click=${()=>this.call(p,"increment",{},t)}>${this.ic("mdi:plus")}</button>
              </div>`:a==="input_select"?l`<select aria-label=${this.name(t)} @change=${c=>this.call(a,"select_option",{option:c.target.value},t)}>
                  ${s.attributes.options.map(c=>l`<option ?selected=${c===s.state}>${c}</option>`)}
                </select>`:["scene","script","button","input_button"].includes(a)?l`<button class="pill" @click=${()=>this.call(a,a.includes("button")?"press":"turn_on",{},t)}>
                    ${this.ic("mdi:play")}${e("Run")}
                  </button>`:["switch","input_boolean","fan","humidifier","siren","automation","light"].includes(a)?l`<button
                      class="tog"
                      role="switch"
                      aria-checked=${s.state==="on"}
                      aria-label=${this.name(t)}
                      @click=${()=>{let c=()=>this.call("homeassistant","toggle",{},t);i&&s.state!=="on"?this.ask(i,e("Turn on"),c):c()}}
                    >
                      ${at}
                    </button>`:b}
    </div>`}_ownName(t){let i=this._pref?.overrides?.[t]?.name;return i||t.startsWith("cover.")?i??this.name(t):this.st(t)?.attributes.friendly_name??this.name(t)}_roomName(t,i){return this._c.names?.[i]??t.auto?.name[i]??(i.startsWith("binary_sensor.")?this.short(i):this.name(i))}_text(t){let i=this.ok(t);if(!i)return;let s=i.attributes.device_class,a=i.attributes.unit_of_measurement,r=Number(i.state);return t.startsWith("binary_sensor.")?Et.includes(s)?i.state==="on"?e("Motion"):e("No motion"):
i.state==="on"?e("On"):e("Off"):i.state===""||Number.isNaN(r)?this._hass.formatEntityState?.(i)??i.state:s==="temperature"?`${N(r)}°`:`${N(r,0)}${a==="%"?tt():a?" "+({lx:"lux",mL:"ml"}[a]??a):""}`}safetyRow(t,i){let s=this.ok(i),a=s?.attributes,r=this._roomName(t,i),o=i.split(".")[0],n=o!=="lock"||A(this._c.locks).includes(i),p="mdi:help-circle-outline",c=e("Unavailable"),d=!s,h=b;if(o==="lock"){let $=s?.state==="locked";p=$?"mdi:lock":"mdi:lock-open-variant",c=s?Mt[s.state]??s.state:c,d=!s||n&&
!$||s.state==="jammed",s&&(h=l`<button
          class="pill"
          aria-label="${$?e("Unlock"):e("Lock")} ${r}"
          @click=${()=>$?this.ask(e("Unlock {0}?",r.toLowerCase()),e("Unlock"),()=>this.call("lock","unlock",{},i)):this.call("lock","lock",{},i)}
        >
          ${this.ic($?"mdi:lock-open-variant":"mdi:lock")}${$?e("Unlock"):e("Lock")}
        </button>`)}else if(o==="cover"){let $=s?.state==="closed";p=$?"mdi:garage-variant":"mdi:garage-open-variant",c=s?At[s.state]??s.state:c,d=!$,s&&(h=l`<button
          class="pill"
          aria-label="${$?e("Open|verb"):e("Close")} ${r}"
          @click=${()=>this.ask($?e("Open {0}?",r.toLowerCase()):e("Close {0}?",r.toLowerCase()),$?e("Open|verb"):e("Close"),()=>this.call("cover",$?"open_cover":"close_cover",{},i))}
        >
          ${this.ic($?"mdi:arrow-up":"mdi:arrow-down")}${$?e("Open|verb"):e("Close")}
        </button>`)}else if(s){let $=rt[a.device_class];d=s.state==="on",p=$?$[2]:d?"mdi:door-open":"mdi:door-closed",c=$?$[d?1:0]:d?e("Open"):e("Closed")}else p=rt[this.st(i)?.attributes.device_class]?.[2]??"mdi:help-circle-outline";let g=this._batteryOf(i),m=d&&s&&!rt[a.device_class]?this.changedAt(i):null,w=[h===b?null:c,m?`${h===b?e("Since"):e("since")} ${m}`:null].filter(Boolean).join(", "),k=g!=null&&Number(g)<=(this._c.battery_threshold??20);return l`<div class="row ${d?"isopen":""}">
      <button
        class="ri ${!d&&n&&(o==="lock"||o==="cover")?"safe":""}"
        aria-label="${e("{0} in Home Assistant",this.name(i))}"
        @click=${()=>this.info(i)}
      >
        ${this.ic(p)}</button
      ><button class="grow" @click=${()=>this.info(i)}>
        <b>${r}</b
        >${w||k?l`<span>${w}${k?l`${w?", ":""}<em class="lowbatt">${e("battery")} ${N(Number(g),0)}${tt()}</em>`:b}</span>`:b}</button
      >${h===b?l`<span class="tag ${d?"bad":""}">${c}</span>`:h}
    </div>`}type(t,i){let s=this.ok(i),a=i.split(".")[0],r=this._roomName(t,i),o=s?.attributes??{},n=s?.state,p=(d,h,g,m)=>({l:d,i:h,go:()=>m?this.ask(m,d,()=>this.call(a,g,{},i)):this.call(a,g,{},i)}),c=r.toLowerCase();return a==="valve"?{icon:n==="closed"?"mdi:valve-closed":"mdi:valve-open",runtime:n==="open",text:{open:e("Open"),closed:e("Shut"),opening:e("Opening"),closing:e("Shutting")}[n]??e("Unavailable"),button:s?n==="closed"?p(e("Open|verb"),"mdi:valve-open","open_valve",e("Open {0}?",c)):
p(e("Shut|verb"),"mdi:valve-closed","close_valve",e("Shut {0}?",c)):null}:a==="lawn_mower"?{icon:"mdi:robot-mower-outline",runtime:n==="mowing",text:{mowing:e("Mowing"),docked:e("Docked"),paused:e("Paused"),returning:e("Returning to dock|mower"),error:e("Error")}[n]??e("Unavailable"),button:s?n==="mowing"?p(e("Dock"),"mdi:home-import-outline","dock"):p(e("Start"),"mdi:play","start_mowing"):null}:a==="water_heater"?{icon:"mdi:water-boiler",runtime:!1,text:s?[{off:e("Off"),eco:e("Eco"),electric:e(
"Electric"),gas:e("Gas"),heat_pump:e("Heat pump"),high_demand:e("High demand"),performance:e("Powerful")}[n]??n,o.current_temperature!=null?e("now {0}°",N(o.current_temperature,0)):null,o.temperature!=null?e("target {0}°",N(o.temperature,0)):null].filter(Boolean).join(", "):e("Unavailable")}:a==="fan"?{icon:"mdi:fan",runtime:n==="on",switch:!0,text:n==="on"?o.percentage?e("On, {0}%",N(o.percentage,0)):e("On"):n==="off"?e("Off"):e("Unavailable")}:a==="humidifier"?{icon:o.device_class==="dehumid\
ifier"?"mdi:air-humidifier-off":"mdi:air-humidifier",runtime:n==="on",switch:!0,text:n==="on"?o.humidity?e("On, target {0}%",N(o.humidity,0)):e("On"):n==="off"?e("Off"):e("Unavailable")}:null}appliance(t,i){if(i.startsWith("vacuum."))return this.robotRow(i,"room-"+t.name);if(/^(valve|lawn_mower|water_heater)\./.test(i)){let w=this.type(t,i),k=this._roomName(t,i);return l`<div class="row">
        <button class="ri ${w.runtime?"act":""}" aria-label="${e("{0} in Home Assistant",this.name(i))}" @click=${()=>this.info(i)}>
          ${this.ic(w.icon)}</button
        ><button class="grow" @click=${()=>this.info(i)}><b>${k}</b><span>${w.text}</span></button
        >${w.button?l`<button class="pill" aria-label="${w.button.l}, ${k}" @click=${w.button.go}>${this.ic(w.button.i)}${w.button.l}</button>`:b}
      </div>`}let s=t.auto.info[i],a=this._roomName(t,i);if(!s)return this.item(i);let r=s.c,o=r?.switch??(s.prog?null:i),n=o&&this.ok(o),p=n?.state==="on",c=r&&this.val(r.power),d=s.prog&&this.ok(s.prog),h=d?.state,g=h==="run"||(c??0)>=5,m=[];if(d){if(m.push(Ut[h]??this._hass.formatEntityState?.(d)??h),["run","pause"].includes(h)){let w=this.val(s.remaining),k=this.st(s.remaining)?.attributes.unit_of_measurement,$=w==null?null:Math.round(w*({h:60,min:1,s:1/60}[k]??1));$?m.push($>=60?e("{0} h {1\
} min left",Math.floor($/60),$%60):e("{0} min left",$)):this.val(s.progress)!=null&&m.push(`${N(this.val(s.progress),0)}${tt()}`)}this.ok(s.door)?.state==="on"&&m.push(e("door is open"))}else m.push(p?c==null?e("On"):c>=1?`${N(c,0)} W`:e("Inactive"):e("Off"));return d&&c>=5&&m.push(`${N(c,0)} W`),l`<div class="row">
      <button class="ri ${g?"hot":""}" aria-label="${e("{0} in Home Assistant",this.name(i))}" @click=${()=>this.info(i)}>
        ${this.ic(s.icon??"mdi:power-plug")}</button
      ><button class="grow" @click=${()=>this._showAppliance(t,i)}>
        <b>${a}</b
        ><span>${m.join(", ")}</span
        >${["run","pause"].includes(h)&&this.val(s.progress)!=null?l`<i class="prog"><u style="width:${this.val(s.progress)}%"></u></i>`:b}
      </button>
      ${n?l`<button
              class="tog"
              role="switch"
              aria-checked=${p}
              aria-label=${a}
              @click=${()=>{let w=()=>this.call("homeassistant",p?"turn_off":"turn_on",{},o);p&&r?.confirm?this.ask(e("Turn off {0}?",a.toLowerCase()),e("Turn off"),w):w()}}
            >
              ${at}
            </button>`:b}
    </div>`}async _loadWatts(t){let i=Date.now();if(this._wattLoadedAt??={},t=t.filter(s=>s&&i-(this._wattLoadedAt[s]??0)>3e5),!!t.length){t.forEach(s=>this._wattLoadedAt[s]=i),await null;try{let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(i-864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});this._wattHistory={...this._wattHistory,...Object.fromEntries(t.map(a=>[a,A(s?.[a]).filter(r=>r.mean!=null).map(r=>r.mean)]))}}catch(s){console.warn(
"husly: could not load appliance usage",s)}}}tile(t,{icon:i,name:s,text:a,right:r,cls:o="",fill:n,vis:p}){return l`<div class="fx ${o}" style=${n==null?b:`--v:${n}%`}>
      <button
        class="fo"
        aria-label="${e("{0}, {1}. Show details",s,[].concat(a??[]).filter(c=>typeof c=="string").join(", "))}"
        @click=${p??(()=>this.info(t))}
      ></button>
      <div class="f1">
        <button class="fi" aria-label="${e("{0} in Home Assistant",s)}" @click=${()=>this.info(t)}>${this.ic(i)}</button
        ><span class="fh2">${r??b}</span>
      </div>
      <b>${s}</b><span class="f2">${a}</span>
    </div>`}tiles(t,i){return l`<div class="fg">${st(t,s=>s,i)}</div>`}applianceTiles(t,i){return this._loadWatts(i.map(s=>t.auto.info[s]?.c?.power)),this.tiles(i,s=>s.startsWith("vacuum.")?this.robotTile(t,s):this.applianceTile(t,s))}robotTile(t,i){let s=this.vac(i),a=this.st(i).state;return this.tile(i,{icon:a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum",name:this.name(i),text:this.vacTxt(i,s),cls:a==="error"?"bad":a==="cleaning"?"act":"",right:this.vacBtns(i),vis:()=>{this._go(`robot\
/${i.split(".")[1]}`),this._from="room-"+t.name}})}_showAppliance(t,i){this._appliance={r:t.name,e:i},this._loadAppliance(i,t.auto.info[i]?.c?.power),this.requestUpdate()}async _loadAppliance(t,i){this._applianceHistory??={};let s=Date.now(),a=!!this._c.rooms.some(c=>c.auto?.info[t]?.prog);if(s-(this._applianceHistory[t]?.t??0)<12e4)return;let r=new Date(s-6*864e5);r.setHours(0,0,0,0);let o={t:s},[n,p]=await Promise.all([a?this._hass.callWS({type:"history/history_during_period",start_time:r.toISOString(),
entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).catch(()=>null):null,i?this._hass.callWS({type:"recorder/statistics_during_period",start_time:r.toISOString(),statistic_ids:[i],period:"hour",types:["mean"]}).catch(()=>null):null]);if(n){let c=[],d=null;for(let h of A(n[t])){let g=h.s??h.state,m=(h.lu??h.lc)*1e3||+new Date(h.last_changed);g==="run"&&!d?d={a:m}:d&&!["run","pause","unavailable","unknown"].includes(g)&&(d.b=m,c.push(d),d=null)}d&&c.push(d),o.runs=c.filter(
h=>!h.b||h.b-h.a>6e4).reverse()}if(p){let c=new Map;for(let d=0;d<7;d++)c.set(F(r,d),0);A(p[i]).forEach(d=>{let h=F(new Date(typeof d.start=="number"?d.start:+new Date(d.start)));c.has(h)&&d.mean!=null&&c.set(h,c.get(h)+d.mean/1e3)}),o.days=[...c]}this._applianceHistory={...this._applianceHistory,[t]:o},this.requestUpdate()}applianceDialog(){let t=this._appliance,i=t&&this._c.rooms.find(M=>M.name===t.r),s=t?.e;if(!i||!this.st(s))return b;let a=()=>{this._appliance=null,this.requestUpdate()},r=i.
auto?.info[s]??{},o=this._roomName(i,s),n=this._hass,p=n.entities?.[s]?.device_id,c=r.c,d=c&&this.val(c.power),h=r.prog&&this.ok(r.prog)?.state,g=["run","pause"].includes(h),m=c?.switch??(r.prog?null:s),w=m&&this.ok(m),k=w?.state==="on",$=r.prog&&p?Object.keys(n.entities).filter(M=>n.entities[M].device_id===p&&this.ok(M)):[],u=(M,P)=>$.find(J=>(!P||J.startsWith(P+"."))&&!/hob_zone|_sone_/.test(`${n.entities[J].translation_key} ${J}`)&&M.test(`${n.entities[J].translation_key??""} ${J}`)),_=M=>M&&
this.ok(M)?.state,f=M=>{let P=String(this.st(M)?.attributes.friendly_name??M);return P.toLowerCase().startsWith(o.toLowerCase()+" ")?P.slice(o.length+1).replace(/^./,J=>J.toUpperCase()):P},z=M=>{let P=_(M);return!P||["unknown","none","unavailable"].includes(P)?null:Ee[P.split("_").at(-1)]??this._hass.formatEntityState?.(this.st(M))??P},S=M=>M>=60?e("{0} h{1}",Math.floor(M/60),M%60?` ${M%60} min`:""):e("{0} min",M),O=g?(M=>{let P=this.val(M);return P==null?0:Math.round(P*({h:60,min:1,s:1/60}[this.
st(M).attributes.unit_of_measurement]??1))})(r.remaining):0,R=g?this.val(r.progress):null,U=g&&le[String(_(u(/program_phase|programfase/))).toLowerCase()],K=new Date(Date.now()+O*6e4),C=r.prog?h?Ut[h]??h:e("Unavailable"):w?k?d>=5?e("Active|running"):e("On"):e("Off"):e("Unavailable"),j=this._applianceHistory?.[s],x=[],L=z(u(/active_program|aktivt_program/))??(r.prog?z(u(/select_program|valgt_program/)):null);L&&x.push([g?e("Program"):e("Selected program"),L]),this.ok(r.door)&&x.push([e("Door"),_(
r.door)==="on"?e("Open"):e("Closed")]);let E=u(/oven_current_temperature|ovn_temperatur$/,"sensor"),W=u(/setpoint_temperature|innstilt_temperatur/,"number");E&&x.push([e("Temperature"),`${N(this.val(E),0)}°${g&&this.val(W)!=null?e(" of {0}°",N(this.val(W),0)):""}`]);for(let[M,P]of[[/sensor_salt|_salt$/,e("Salt")],[/rinse_aid|glansemiddel/,e("Rinse aid")]]){let J=_(u(M,"sensor"));J&&x.push([P,{full:e("Full"),nearly_empty:e("Nearly empty"),empty:e("Empty")}[J]??J,/empty/.test(J)])}d!=null&&x.push(
[e("Power now|appliance"),`${N(d,0)} W`]);let y=j?.days?.reduce((M,P)=>M+P[1],0),D=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null;y>=.05&&(x.push([e("Last 7 days"),`${N(y,1)} kWh`]),D!=null&&x.push([e("Approx."),e("{0} {cur}",N(y*D,y*D<10?2:0))]));let H=$.filter(M=>/hob_zone_state|sone_\d+_tilstand/.test(`${n.entities[M].translation_key} ${M}`)).map(M=>({q:M,z:M.match(/(\d+)_[a-z]+$/)?.[1],t:_(M)})).filter(M=>["active","residuelheat"].includes(M.t)),B=$.filter(M=>M.startsWith(
"binary_sensor.")&&this.st(M).attributes.device_class==="problem"&&_(M)==="on"),V=$.filter(M=>M.startsWith("switch.")&&!n.entities[M].entity_category&&!/power_state|_av_pa$/.test(`${n.entities[M].translation_key} ${M}`)),X=g&&r.prog&&Object.keys(n.entities).find(M=>M.startsWith("button.")&&n.entities[M].device_id===p&&/abort_program|_avbryt$/.test(`${n.entities[M].translation_key} ${M}`)&&n.states[M]&&n.states[M].state!=="unavailable"),G=M=>{let P=new Date(M),J=Math.round((new Date(F(new Date)+"\
T12:00")-new Date(F(P)+"T12:00"))/864e5);return J===0?e("Today"):J===1?e("Yesterday"):P.toLocaleDateString(Y(),{weekday:"long"}).replace(/^./,Ni=>Ni.toUpperCase())},I=M=>{let P=new Date(M);return`${kt(P.getHours(),P.getMinutes())}`},q=Math.max(.01,...A(j?.days).map(M=>M[1]));return l`<div class="scrim" @click=${a} @keydown=${M=>M.key==="Escape"&&!this._ask&&a()}>
      <section class="dlg appv" role="dialog" aria-modal="true" aria-label=${o} @click=${M=>M.stopPropagation()}>
        <header>
          <span class="fi ${g||d>=5?"paa":""}">${this.ic(r.icon??"mdi:power-plug")}</span
          ><span class="an"><b>${o}</b><span>${[C,U].filter(Boolean).join(", ")}</span></span
          >${w?l`<button
                  class="tog"
                  role="switch"
                  aria-checked=${k}
                  aria-label="${e("{0}, power",o)}"
                  @click=${()=>{let M=()=>this.call("homeassistant",k?"turn_off":"turn_on",{},m);k&&c?.confirm?this.ask(e("Turn off {0}?",o.toLowerCase()),e("Turn off"),M):M()}}
                >
                  ${at}
                </button>`:b}<button class="rnd" aria-label="${e("Close")}" @click=${a}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${g?l`<section class="ag">
                  <p>
                    <strong>${O?S(O):e("In progress")}</strong
                    >${O&&h==="run"?l`<span>${e("done around")} ${I(K)}</span>`:b}
                  </p>
                  ${R!=null?l`<i class="prog"><u style="width:${R}%"></u></i>`:b}
                </section>`:b}
          ${B.map(M=>l`<p class="av">${this.ic("mdi:alert-outline")}${f(M)}</p>`)}
          ${x.length?l`<dl>
                  ${x.map(([M,P,J])=>l`<span class=${J?"obs":""}
                        ><dt>${M}</dt>
                        <dd>${P}</dd></span
                      >`)}
                </dl>`:b}
          ${H.length?l`<h3>${e("Zones")}</h3>
                  ${H.map(M=>l`<p class="al"><b>${e("Zone")} ${M.z}</b><span>${M.t==="active"?e("In use"):e("Residual heat")}</span></p>`)}`:b}
          ${j?.days&&y>=.05?l`<h3>${e("Usage per day")}</h3>
                  <section class="ad">
                    ${j.days.map(([M,P])=>l`<span><em>${P>=.05?N(P,1):""}</em><i style="height:${Math.max(3,P/q*72)}px"></i><small>${new Date(M+"T12:00").toLocaleDateString(Y(),{weekday:"short"}).replace(".","")}</small></span>`)}
                  </section>`:b}
          ${r.prog?l`<h3>${e("Recent runs")}</h3>
                  ${j?j.runs?.length?l`${j.runs.slice(0,5).map(M=>l`<p class="al"><b>${G(M.a)}</b><span>${e("at")} ${I(M.a)}${M.b?e(" to {0}",I(M.b)):""}</span><em>${M.b?S(Math.max(1,Math.round((M.b-M.a)/6e4))):e("In progress")}</em></p>`)}${j.runs.length>5?l`<p class="ak">${j.runs.length} ${e("runs in the last week")}</p>`:b}`:l`<p class="ak">${e("No runs in the last week.")}</p>`:l`<p class="ak">${e("Loading history.")}</p>`}`:b}
          ${V.length?l`<h3>${e("Settings")}</h3>
                  ${V.map(M=>l`<p class="al"><b>${f(M)}</b><button class="tog" role="switch" aria-checked=${_(M)==="on"} aria-label=${f(M)} @click=${()=>this.call("switch",_(M)==="on"?"turn_off":"turn_on",{},M)}>${at}</button></p>`)}`:b}
          ${X?l`<button class="pill" @click=${()=>this.ask(e("Stop the program on {0}?",o.toLowerCase()),e("Stop"),()=>this.call("button","press",{},X))}>${this.ic("mdi:stop")}${e("Stop the program")}</button>`:b}
          <button
            class="link"
            @click=${()=>{a(),this.info(s)}}
          >
            ${e("Show in Home Assistant")} ${this.ic("mdi:chevron-right")}
          </button>
        </section>
      </section>
    </div>`}applianceTile(t,i){let s=!t.auto.info[i]?.c&&this.type(t,i);if(s){let x=this._roomName(t,i),L=this.ok(i)?.state==="on";return this.tile(i,{icon:s.icon,name:x,text:s.text,cls:s.runtime?"act":"",right:s.button?l`<button class="pill" aria-label="${s.button.l}, ${x}" @click=${s.button.go}>${this.ic(s.button.i)}${s.button.l}</button>`:s.switch&&this.ok(i)?l`<button
                class="tog"
                role="switch"
                aria-checked=${L}
                aria-label=${x}
                @click=${()=>this.call("homeassistant",L?"turn_off":"turn_on",{},i)}
              >
                ${at}
              </button>`:b})}let a=t.auto.info[i]??{},r=this._roomName(t,i),o=this._hass,n=a.c,p=n?.switch??(a.prog?null:i),c=p&&this.ok(p),d=c?.state==="on",h=n&&this.val(n.power),g=a.prog&&this.ok(a.prog),m=g?.state,w=["run","pause"].includes(m),k=m==="run"||(h??0)>=5,$=[],u=o.entities?.[i]?.device_id,_=g&&u?Object.keys(o.entities).filter(x=>o.entities[x].device_id===u&&this.ok(x)):[],f=x=>_.find(L=>o.entities[L].translation_key===x||L.endsWith("_"+x)),z=g?Ut[m]??this._hass.formatEntityState?.(
g)??m:d?h==null?e("On"):h>=5?e("Active|running"):e("Ready"):e("Off"),S="",T;if(w){let x=this.st(a.remaining)?.attributes.unit_of_measurement,L=this.val(a.remaining),E=L==null?0:Math.round(L*({h:60,min:1,s:1/60}[x]??1)),W=new Date(Date.now()+E*6e4),y=this.val(a.progress);y!=null&&(T=y);let D=this.ok(f("sensor_program_phase")??f("programfase"))?.state,H=le[String(D).toLowerCase()];H&&m==="run"&&(z=H),E&&(S=E>=60?e("{0} h {1} min",Math.floor(E/60),E%60):e("{0} min",E),m==="run"&&$.push(e("done arou\
nd {0}",kt(W.getHours(),W.getMinutes()))))}let O=null;for(let[x,L,E]of[["sensor_salt","salt",e("Refill salt")],["sensor_rinse_aid","glansemiddel",e("Refill rinse aid")]])/empty/.test(this.ok(f(x)??f(L))?.state??"")&&(O??=E);let R=A(n&&this._wattHistory?.[n.power]),U=R.reduce((x,L)=>x+L,0)/1e3,K=this.val(_.find(x=>/oven_current_temperature|stekeovn_temperatur|kombiovn_temperatur/.test(`${o.entities[x].translation_key} ${x}`))),C=_.filter(x=>/hob_zone_power_level/.test(o.entities[x].translation_key??
"")&&!["off","unknown","0"].includes(this.st(x).state)).length;C&&$.push(e("{0} {1} in use",C,C===1?e("zone"):e("zones"))),w||(this.ok(a.door)?.state==="on"&&$.push(e("door is open")),h>=5?$.push(`${N(h,0)} W`):U>=.05&&$.push(e("{0} kWh last 24 hours",N(U,1))));let j=c?l`<button
          class="tog"
          role="switch"
          aria-checked=${d}
          aria-label=${r}
          @click=${()=>{let x=()=>this.call("homeassistant",d?"turn_off":"turn_on",{},p);d&&n?.confirm?this.ask(e("Turn off {0}?",r.toLowerCase()),e("Turn off"),x):x()}}
        >
          ${at}
        </button>`:b;return this.tile(i,{vis:()=>this._showAppliance(t,i),icon:a.icon??"mdi:power-plug",name:r,cls:`${k?"hot":""} ${w?"running":""}`,fill:T,text:O?l`<em class="refill">${O}</em>`:[z,...$].join(", "),right:l`${S?l`<strong>${S}</strong>`:K>=40?l`<strong>${N(K,0)}°</strong>`:b}${j}`})}_batteryOf(t){let i=this._hass,s=i.entities?.[t]?.device_id;return this.ok(t)?.attributes.battery_level??this.val(s&&Object.keys(i.entities).find(a=>i.entities[a].device_id===s&&a.startsWith("sensor.")&&
this.ok(a)?.attributes.device_class==="battery"))}safetyTile(t,i){let s=this.ok(i),a=this._roomName(t,i),r=i.split(".")[0],o=r!=="lock"||A(this._c.locks).includes(i),n=this.changedAt(i),p=this._batteryOf(i),c=rt[this.st(i)?.attributes.device_class]?.[2]??"mdi:help-circle-outline",d=e("Unavailable"),h=!s,g=!1,m=b,w=(k,$,u)=>l`<button class="pill" aria-label="${k} ${a}" @click=${u}>${this.ic($)}${k}</button>`;if(r==="lock"&&s){let k=s.state==="locked";c=k?"mdi:lock":"mdi:lock-open-variant",d=Mt[s.
state]??s.state,h=o&&!k||s.state==="jammed",g=o&&k,m=k?w(e("Unlock"),"mdi:lock-open-variant",()=>this.ask(e("Unlock {0}?",a.toLowerCase()),e("Unlock"),()=>this.call("lock","unlock",{},i))):w(e("Lock"),"mdi:lock",()=>this.call("lock","lock",{},i))}else if(r==="cover"&&s){let k=s.state==="closed";c=k?"mdi:garage-variant":"mdi:garage-open-variant",d=At[s.state]??s.state,h=!k,g=k,m=w(k?e("Open|verb"):e("Close"),k?"mdi:arrow-up":"mdi:arrow-down",()=>this.ask(`${k?e("Open|verb"):e("Close|question")} ${a.
toLowerCase()}?`,k?e("Open|verb"):e("Close"),()=>this.call("cover",k?"open_cover":"close_cover",{},i)))}else if(s){let k=rt[s.attributes.device_class];h=s.state==="on",g=!h,c=k?k[2]:h?"mdi:door-open":"mdi:door-closed",d=k?k[h?1:0]:h?e("Open"):e("Closed")}return this.tile(i,{icon:c,name:a,cls:h?"bad":g?"ok":"",text:[d,n&&!rt[this.st(i)?.attributes.device_class]?e("since {0}",n):null].filter(Boolean).join(", "),right:m!==b?m:p!=null?l`<small>${this.ic(ne(Number(p)))}${N(Number(p),0)}${tt()}</small>`:
b})}sensorTile(t,i){let s=t.auto.info[i],a=m=>this.st(m)?.attributes.device_class,r=s.s.find(m=>Et.includes(a(m))),o=["carbon_dioxide","temperature","volume","humidity","pm25"].map(m=>s.s.find(w=>a(w)===m&&this.ok(w))).find(Boolean),n=r&&this.ok(r)?.state==="on",p=this._hass,c=p.entities?.[i]?.device_id,d={idle:e("Ready"),printing:e("Printing"),stopped:e("Stopped"),in_power_save:e("Sleep mode"),ready:e("Ready"),processing:e("Processing"),tray_empty:e("Out of paper"),off:e("Off")},h=c?Object.keys(
p.entities).filter(m=>p.entities[m].device_id===c&&this.ok(m)?.attributes.marker_type).map(m=>this.val(m)).filter(m=>m!=null):[],g=s.s.filter(m=>m!==o).map(m=>(a(m)==="enum"&&this.ok(m)?d[this.st(m).state]:null)??this._text(m)).filter(Boolean);return h.length&&g.push(e("ink {0}%",N(Math.min(...h),0))),this.tile(i,{icon:s.icon,name:this._roomName(t,i),cls:n?"act":"",right:o?l`<strong>${this._text(o)}</strong>`:b,text:(g.length?g.map((m,w)=>w&&/(bevegelse|motion)$/i.test(m)?m.toLowerCase():m):[o?{
volume:e("Water left"),temperature:e("Temperature"),humidity:e("Humidity"),carbon_dioxide:e("CO₂"),pm25:e("Particulates")}[a(o)]??"":e("Unavailable")]).join(", ")})}playerTile(t,i){let s=this.st(i),a=s.attributes,r=this._roomName(t,i),o=s.state==="playing",n=o||s.state==="paused",p=a.supported_features??0,c=a.device_class==="tv"||/tv/i.test(i),d=a.volume_level==null?null:Math.round(a.volume_level*100),h=m=>()=>this.call("media_player",m,{},i),g=d!=null&&p&4?l`<label class="vol"
            >${this.ic(a.is_volume_muted?"mdi:volume-off":d<35?"mdi:volume-low":"mdi:volume-high")}<input
              type="range"
              min="0"
              max="100"
              .value=${Se(String(d))}
              style="--w:${d}%"
              aria-label="${e("Volume, {0}",r)}"
              @input=${m=>m.target.style.setProperty("--w",m.target.value+"%")}
              @change=${m=>this.call("media_player","volume_set",{volume_level:Number(m.target.value)/100},i)}
          /></label>`:b;return n?l`<div class="fx sp">
      ${a.entity_picture?l`<img src=${a.entity_picture} alt="" />`:l`<span class="art">${this.ic(c?"mdi:television":"mdi:music")}</span>`}
      <div class="sm">
        <button class="grow" aria-label="${e("{0}. Show details",r)}" @click=${()=>this.info(i)}>
          <small>${r}</small><b>${a.media_title??a.source??(o?e("Playing"):e("Pause"))}</b
          ><span>${a.media_artist??a.app_name??(o?e("Playing now"):e("Paused"))}</span>
        </button>
        <div class="sk">
          ${p&16?l`<button class="rnd" aria-label="${e("Previous, {0}",r)}" @click=${h("media_previous_track")}>${this.ic("mdi:skip-previous")}</button>`:b}<button
            class="rnd pri"
            aria-label="${o?e("Pause"):e("Play")}, ${r}"
            @click=${h("media_play_pause")}
          >
            ${this.ic(o?"mdi:pause":"mdi:play")}</button
          >${p&32?l`<button class="rnd" aria-label="${e("Next, {0}",r)}" @click=${h("media_next_track")}>${this.ic("mdi:skip-next")}</button>`:b}${g}
        </div>
      </div>
    </div>`:this.tile(i,{icon:c?"mdi:television":"mdi:speaker",name:r,text:{off:e("Off"),standby:e("Off"),idle:e("Not in use"),on:e("On")}[s.state]??s.state})}sensorRow(t,i){let s=t.auto.info[i],a=s.s.map(o=>this._text(o)).filter(Boolean),r=s.s.some(o=>o.startsWith("binary_")&&this.ok(o)?.state==="on");return l`<div class="row">
      <button class="ri ${r?"act":""}" aria-label="${e("{0} in Home Assistant",this.name(i))}" @click=${()=>this.info(i)}>${this.ic(s.icon)}</button
      ><button class="grow" @click=${()=>this.info(i)}>
        <b>${this._roomName(t,i)}</b
        ><span>${a.length?a.map((o,n)=>n&&/(bevegelse|motion)$/i.test(o)?o.toLowerCase():o).join(", "):e("Unavailable")}</span>
      </button>
    </div>`}player(t,i){let s=this.st(i),a=s.attributes,r=s.state==="playing",o=r||s.state==="paused";return l`<div class="row">
      <button class="ri ${r?"act":""}" aria-label="${e("{0} in Home Assistant",this.name(i))}" @click=${()=>this.info(i)}>
        ${this.ic(a.device_class==="tv"||/tv/i.test(i)?"mdi:television":"mdi:speaker")}</button
      ><button class="grow" @click=${()=>this.info(i)}>
        <b>${this._roomName(t,i)}</b
        ><span
          >${o?[a.media_title,a.media_artist].filter(Boolean).join(", ")||(r?e("Playing"):e("Pause")):{off:e("Off"),standby:e("Off"),idle:e("Not in use"),on:e("On")}[s.state]??s.state}</span
        ></button
      >${o?l`<button class="rnd" aria-label="${r?e("Pause"):e("Play")} ${this._roomName(t,i)}" @click=${()=>this.call("media_player","media_play_pause",{},i)}>${this.ic(r?"mdi:pause":"mdi:play")}</button>`:b}
    </div>`}mode(t){let i=this.ok(t);if(!i)return b;let s=t.split(".")[0],a=this._rel[t];a||this._related(t);let r=A(a?.automation).filter(d=>this.st(d)),o=r.length,n=i.state==="on",p=a?o?e("Used in {0} {1}",o,o===1?e("automation"):e("automations")):e("Not used in any automations"):e("Checking automations"),c=l`<span class="ri ${n?"act":""}"
        >${this.ic(s==="input_select"&&/form-/.test(i.attributes.icon??"form-")?"mdi:tune-variant":i.attributes.icon??"mdi:tune-variant")}</span
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b><span>${s==="input_select"?i.state:n?e("On"):e("Off")}</span>
      </button>`;return l`<section class="card mode">
      ${s==="input_select"?l`<div class="row">${c}</div>
              <div class="opts" role="group" aria-label=${this.name(t)}>
                ${i.attributes.options.map(d=>l`<button aria-pressed=${d===i.state} @click=${()=>this.call(s,"select_option",{option:d},t)}>${this.ic(Ne(d))}${d}</button>`)}
              </div>`:l`<div class="row">
              ${c}<button
                class="tog"
                role="switch"
                aria-checked=${n}
                aria-label=${this.name(t)}
                @click=${()=>this.ask(`${n?e("Turn off"):e("Turn on")} ${this.name(t)}? ${o?p+".":""}`,n?e("Turn off"):e("Turn on"),()=>this.call("homeassistant",n?"turn_off":"turn_on",{},t))}
              >
                ${at}
              </button>
            </div>`}
      ${o?l`<details>
              <summary>${this.ic("mdi:robot")}${p}</summary>
              ${r.map(d=>{let h=this.st(d);return l`<button class="auto" @click=${()=>this.info(d)}>
                  <span>${this.name(d)}</span><em>${h.state==="on"?e("Active"):h.state==="off"?e("Disabled"):e("Unavailable|state")}</em>
                </button>`})}
            </details>`:l`<p class="hint">${p}</p>`}
    </section>`}async _related(t){if(this._relQ??=new Set,this._relQ.has(t))return;this._relQ.add(t);let i={};try{i=await this._hass.callWS({type:"search/related",item_type:"entity",item_id:t})}catch(s){console.warn("husly: could not load automations",s)}this._rel={...this._rel,[t]:i}}modes(){return[...new Set([...A(this._c.modes),...this._tagged(this._lb("mode"))])].filter(t=>this.ok(t))}picker(){let t=this._pick;if(!t)return b;let i=this._hass,s=(t.q??"").trim().toLowerCase(),a=t.rooms,r=c=>{let d=i.
entities[c],h=i.devices?.[d?.device_id];if(d?.area_id)return d.area_id;for(let g=0;h&&g<5;g++){if(h.area_id)return h.area_id;h=i.devices[h.parent_device_id]}return null},o=new Set(a?[...A(a.lights),...A(a.blinds),...A(a.climate),...A(a.devices),...["security","appliances","sensors","media","cameras"].flatMap(c=>A(a.auto?.[c])),a.temperature,a.humidity]:this._tagged(t.label)),n=Object.keys(i.entities).filter(c=>i.states[c]&&!i.entities[c].hidden&&!o.has(c)&&(!a||A(a.areaIds).includes(r(c)))&&(s?`${i.
states[c].attributes.friendly_name??""} ${c}`.toLowerCase().includes(s):!i.entities[c].entity_category)).sort((c,d)=>this.name(c).localeCompare(this.name(d),Y())),p=()=>this._pick=null;return l`<div class="scrim" @click=${p} @keydown=${c=>c.key==="Escape"&&p()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${e("Add device")}" @click=${c=>c.stopPropagation()}>
        <header>
          <p>${a?e("Add to {0}",a.name):t.title}</p>
          <button class="rnd" aria-label="${e("Close")}" @click=${p}>${this.ic("mdi:close")}</button>
        </header>
        <label class="search"
          >${this.ic("mdi:magnify")}<input
            type="search"
            placeholder="${e("Search by name or ID")}"
            aria-label="${e("Search by name or ID")}"
            .value=${t.q??""}
            @input=${c=>this._pick={...t,q:c.target.value}}
        /></label>
        <div class="res">
          ${n.slice(0,60).map(c=>l`<div class="row">
                <div class="grow"><b>${this.name(c)}</b><span>${c}</span></div>
                <button class="pill" aria-label="${e("Add {0}",this.name(c))}" @click=${()=>this._label(c,t.label,!0)}>
                  ${this.ic("mdi:plus")}${e("Add")}
                </button>
              </div>`)}${n.length>60?l`<p class="hint">${e("Showing 60 of {0}. Search to find more.",n.length)}</p>`:n.length?b:this.empty(s?e("No matches."):e("Everything in this room is already shown."))}
        </div>
      </div>
    </div>`}_night(t){let i=this.st("sun.sun")?.attributes,s=r=>{let o=new Date(r);return o.getHours()*60+o.getMinutes()};if(!i?.next_rising)return t.getHours()<7||t.getHours()>=20;let a=s(t);return a<s(i.next_rising)||a>=s(i.next_setting)}wxi(t,i){let s=ht[t]??[t,"mdi:weather-cloudy"],a=i&&this._night(i);return l`<ha-icon
      class="wi ${a&&t==="partlycloudy"?"":s[2]??""}"
      .icon=${a&&t==="partlycloudy"?"mdi:weather-night-partly-cloudy":a&&t==="sunny"?"mdi:weather-night":s[1]}
    ></ha-icon>`}_hourly(){let t=Date.now()-36e5;return A(this._wx?.hourly).map(i=>({...i,d:new Date(i.datetime)})).filter(i=>i.d>t)}outlook(){let t=new Date,i=t.getHours()>=18,s=F(t),a=F(t,1),r=this._hourly().filter(T=>F(T.d)===s||i&&F(T.d)===a);if(!r.length)return null;let o=T=>(T.precipitation??0)>=.1||T.precipitation==null&&ht[T.condition]?.[2]==="wet",n=r.findIndex(o),p=i?r.filter(T=>F(T.d)===a):r,c=(p.length?p:r).map(T=>T.temperature),d=T=>N(Math.round(T)||0,0),h=e("{0}° to {1}°",d(Math.
min(...c)),d(Math.max(...c))),g=r.some((T,O)=>o(T)&&r.slice(Math.max(0,O-3),O+4).some(R=>R.temperature<=.5)),m=Math.max(0,...r.map(T=>T.wind_gust_speed??0))/(this._ms()??3.6),w=[g&&["mdi:snowflake-alert",e("May be slippery")],m>=15&&["mdi:weather-windy",e("Gusts {0} m/s",N(m,0))]].filter(Boolean);if(n<0)return{text:e("Dry {0}",i?e("through tomorrow"):e("for the rest of the day")),span:h,eve:i,tags:w};let k=n;for(let T=n;T<r.length&&T-k<=3;T++)o(r[T])&&(k=T);let $=r.slice(n,k+1).filter(o),u=[...new Set(
$.map(T=>ht[T.condition]?.[2]==="wet"?ht[T.condition][0]:T.temperature<=0?e("Snow"):e("Precipitation")))].filter((T,O,R)=>T!==e("Rain")||!R.includes(e("Heavy rain"))).slice(0,2),_=u.length>1?e("{0} and {1}",u[0],u[1].toLowerCase()):u[0],f=$.reduce((T,O)=>T+(O.precipitation??0),0),z=(T,O=0)=>{let R=new Date(+T+O*36e5);return e("{0}{1}",et(R.getHours()),i&&F(T)===a?e(" tomorrow"):"")};return{text:n===0?k>=r.length-1?`${_} ${i?e("through tomorrow"):e("for the rest of the day")}`:e("{0} until around\
 {1}",_,z(r[k].d,1)):e("{0} from around {1}",_,z(r[n].d)),span:h,eve:i,tags:w,mm:f}}_ms(){let t=this.st(this.wxE)?.attributes.wind_speed_unit;return{"km/h":3.6,"m/s":1,mph:2.237,kn:1.944}[t]}wx(){let t=this.wxE,i=this.ok(t);if(!i)return b;let s=this.val(this._c.outdoor_temperature)??i.attributes.temperature,a=this.outlook(),r=(ht[i.state]??[i.state])[0],o=a?a.text.replace(e("around "),"").replace(/fra (kl\. \d\d) i morgen/,"i morgen $1"):r,n=a?.tags??[],p=s==null?"":`${N(Math.round(s)||0,0)}°`;
return l`<button
      class="wl"
      aria-label="${e("Weather: {0}",[p,r.toLowerCase(),a?.text,...n.map(c=>c[1])].filter(Boolean).join(", "))}"
      @click=${()=>this._go("weather")}
    >
      ${this.wxi(i.state,new Date)}${p?l`<b>${p}</b>`:b}<span>${o}</span>${n.map(([c])=>l`<ha-icon class="wtag" .icon=${c}></ha-icon>`)}${this.ic("mdi:chevron-right")}
    </button>`}vacs(){return this.byDomain("vacuum",void 0,this._c.vacuum)}vac(t){let i=this._hass,s=i.entities?.[t]?.device_id,a=s?Object.keys(i.entities).filter(c=>i.entities[c].device_id===s&&i.states[c]):[],r=(c,d)=>a.find(h=>h.startsWith(c+".")&&i.entities[h].translation_key===d)??a.find(h=>h.startsWith(c+".")&&h.endsWith("_"+d)),o=this.ok(r("sensor","vacuum_error"))?.state,n=a.find(c=>c.startsWith("sensor.")&&i.states[c].attributes.device_class==="battery"),p=this.st(t);return{f:r,bat:this.
val(n)??p.attributes.battery_level,rooms:this.ok(r("sensor","current_room"))?.state,error:o&&!["none","unknown","dock"].includes(o)?Le[o]??this._hass.formatEntityState?.(this.st(r("sensor","vacuum_error")))??o:void 0,map:a.find(c=>c.startsWith("image."))}}vacTxt(t,i){let s=this.st(t).state;return[s==="error"&&i.error?i.error:s==="docked"&&i.bat<100?e("Charging"):Me[s]??s,s==="cleaning"&&i.rooms,i.bat!=null&&`${N(i.bat,0)}${tt()}`].filter(Boolean).join(", ")}_vacAll(t){this.ask(e("Start {0} in th\
e whole house?",this.name(t)),e("Start"),()=>this.call("vacuum","start",{},t))}vacBtns(t,i){let s=this.st(t).state,a=this.name(t),r=(n,p,c,d)=>i?l`<button class="pill ${d?"pri":""}" @click=${()=>this.call("vacuum",c,{},t)}>${this.ic(p)}${n}</button>`:l`<button class="rnd ${d?"pri":""}" aria-label="${n}, ${a}" @click=${()=>this.call("vacuum",c,{},t)}>${this.ic(p)}</button>`,o=r(e("To dock"),"mdi:home-import-outline","return_to_base");return s==="cleaning"?l`${r(e("Pause"),"mdi:pause","pause",1)}${o}`:
s==="paused"?l`${r(e("Resume"),"mdi:play","start",1)}${o}`:s==="returning"?r(e("Stop"),"mdi:stop","stop"):l`<button class="pill ${i?"pri":""}" @click=${()=>this._vacAll(t)}>
        ${this.ic("mdi:play")}${i?e("Whole house"):e("Start")}</button
      >${s==="docked"?b:o}`}robots(t){let i=this.vacs();return i.length?l`${this.head(e("Vacuum"))}
          <div class="card list">${i.map(s=>this.robotRow(s,t))}</div>`:b}robotRow(t,i){let s=this.vac(t),a=this.st(t).state;return l`<div class="row ${a==="error"?"isopen":""}">
      <button class="ri ${a==="cleaning"?"act":""}" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum")}</button
      ><button
        class="grow"
        aria-label="${e("Open {0}",this.name(t))}"
        @click=${()=>{this._go(`robot/${t.split(".")[1]}`),this._from=i}}
      >
        <b>${this.name(t)}</b><span>${this.vacTxt(t,s)}</span></button
      >${this.vacBtns(t)}
    </div>`}async _loadVac(t){if(!(this._vm?.[t]||this._hass.entities?.[t]?.platform!=="roborock")){this._vm={...this._vm,[t]:{rooms:[]}},await null;try{let i=await this._hass.callWS({type:"call_service",domain:"roborock",service:"get_maps",target:{entity_id:t},return_response:!0});this._vm={...this._vm,[t]:{rooms:A(i.response?.[t]?.maps).map(s=>({name:s.name,rooms:Object.entries(s.rooms??{}).map(([a,r])=>({id:Number(a),name:r}))}))}}}catch(i){console.warn("husly: could not load rooms from the v\
acuum",i),this._vm={...this._vm,[t]:{error:!0,rooms:[]}}}this.requestUpdate()}}_crop(t){if(!t||this._mapUrl===t)return;this._mapUrl=t;let i=new Image;i.onload=()=>{try{let s=Math.min(1,460/i.width),a=document.createElement("canvas");a.width=Math.round(i.width*s),a.height=Math.round(i.height*s);let r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,a.width,a.height);let o=r.getImageData(0,0,a.width,a.height).data,n=a.width,p=a.height,c=0,d=0;for(let w=0;w<a.height;w++)for(let k=0;k<a.
width;k++)o[(w*a.width+k)*4+3]>20&&(k<n&&(n=k),k>c&&(c=k),w<p&&(p=w),w>d&&(d=w));if(c<=n)return void(this._mapInfo={src:t});let h=document.createElement("canvas"),g=(c-n+1)/s,m=(d-p+1)/s;h.width=Math.round(g),h.height=Math.round(m),h.getContext("2d").drawImage(i,n/s,p/s,g,m,0,0,h.width,h.height),this._mapInfo={src:h.toDataURL()}}catch{this._mapInfo={src:t}}this.requestUpdate()},i.src=t}pRobot(){let t=this.vacs(),i=t.find(x=>x.split(".")[1]===this._sub)??t[0],s=(x,L)=>l`<header class="rh">
          <button
            class="rnd"
            aria-label="${e("Back")}"
            @click=${()=>{let E=this._from;this._from=null,this._go(E??"home")}}
          >
            ${this.ic("mdi:chevron-left")}
          </button>
          <div class="grow">
            <h1>${x}</h1>
            ${L?l`<div class="sum"><span>${L}</span></div>`:b}
          </div>
          ${i?l`<button class="tb" @click=${()=>this.call("vacuum","locate",{},i)}>${this.ic("mdi:map-marker-radius-outline")}${e("Locate")}</button>`:b}
        </header>`;if(!i)return l`${s(e("Vacuum"))}${this.empty(e("The vacuum is unavailable."))}`;this._loadVac(i);let a=this.vac(i),r=this.st(i),o=r.attributes,n=this._vm?.[i],p=this.ok(a.f("select","selected_map"))?.state,c=(n?.rooms.find(x=>x.name===p)??n?.rooms[0])?.rooms??[],d=(this._vsel??[]).filter(x=>c.some(L=>L.id===x)),h=this._vrep===2,g=this.name(i),m=["cleaning","returning"].includes(r.state),w=this.st(a.map)?.attributes.entity_picture;this._crop(w);let k=()=>this.ask(e("Vacuum {0}{\
1}?",d.map(x=>c.find(L=>L.id===x).name.toLowerCase()).join(", ").replace(/, ([^,]*)$/,e(" and $1")),h?e(" twice"):""),e("Start"),()=>{this.call("vacuum","send_command",{command:"app_segment_clean",params:[{segments:d,repeat:h?2:1}]},i),this._vsel=[]}),$=(x,L,E,W,y)=>l`<div class="vset">
        <span>${x}</span>
        <div class="opts" role="group" aria-label=${x}>
          ${E.map(D=>l`<button aria-pressed=${D===W} @click=${()=>y(D)}>${De[D]??D}</button>`)}
        </div>
      </div>`,u=this.ok(a.f("binary_sensor","mop_attached"))?.state==="on",_=a.f("select","mop_intensity"),f=["quiet","gentle","balanced","turbo","max"],z=A(o.fan_speed_list),S=[...f.filter(x=>z.includes(x)),...z.filter(x=>!f.includes(x)&&x!=="off")],T=x=>{let L=a.f("sensor",x),E=this.val(L),W=this.st(L)?.attributes.unit_of_measurement;return E==null?null:E*({s:1,min:60,h:3600,d:86400}[W]??1)},O=this.ok(a.f("sensor","last_clean_end"))?.state,R=this.val(a.f("sensor","cleaning_area")),U=T("cleanin\
g_time"),K=[[e("Filter"),"filter_time_left",150,e("Replace soon")],[e("Main brush"),"main_brush_time_left",300,e("Replace soon")],[e("Side brush"),"side_brush_time_left",200,e("Replace soon")],[e("Sensors"),"sensor_time_left",30,e("Clean soon")]].map(([x,L,E,W])=>({l:x,h:T(L)==null?null:T(L)/3600,max:E,t:W})).filter(x=>x.h!=null),C=O&&new Date(O),j=C?Math.round((new Date(F(new Date)+"T12:00")-new Date(F(C)+"T12:00"))/864e5):0;return l`${s(g,this.vacTxt(i,a))}
      <div class="narrow mas">
        <section class="u">
          ${r.state==="error"?l`<div class="card list">
                  <div class="row isopen">
                    <span class="ri">${this.ic("mdi:robot-vacuum-alert")}</span>
                    <div class="grow"><b>${a.error??e("Needs help")}</b></div>
                  </div>
                </div>`:b}
          <div class="vb">${this.vacBtns(i,!0)}</div>
          ${this._mapInfo&&w?l`<button class="card vkart" aria-label="${e("Map of {0}, open full size",p??e("the house"))}" @click=${()=>this.info(a.map)}><img src=${this._mapInfo.src} alt="" /></button>`:b}
        </section>
        ${c.length?l`<section class="u">
                ${this.head(e("Choose rooms"),d.length?l`<button class="tb" @click=${()=>this._vsel=[]}>${e("Clear")}</button>`:b,"mdi:floor-plan")}
                <div class="card vr">
                  <div class="opts vrom" role="group" aria-label="${e("Rooms")}">
                    ${c.map(x=>l`<button aria-pressed=${d.includes(x.id)} @click=${()=>this._vsel=d.includes(x.id)?d.filter(L=>L!==x.id):[...d,x.id]}>${x.name}</button>`)}
                  </div>
                  <div class="vgo">
                    <button class="tb" aria-pressed=${h} @click=${()=>this._vrep=h?1:2}>${this.ic("mdi:repeat")}${e("Twice")}</button
                    ><button class="pill pri" ?disabled=${!d.length||m} @click=${k}>
                      ${this.ic("mdi:play")}${m?e("Busy"):d.length?e("Start in {0} rooms",d.length):e("Choose rooms first")}
                    </button>
                  </div>
                </div>
              </section>`:n?.error?l`<p class="hint">${e("Could not load the rooms from")} ${g}.</p>`:b}
        ${S.length||u&&_?l`<section class="u">
                ${this.head(e("Settings"),void 0,"mdi:tune-variant")}
                <div class="card vr">
                  ${S.length?$(e("Suction"),i,S,o.fan_speed,x=>this.call("vacuum","set_fan_speed",{fan_speed:x},i)):b}${u&&this.ok(_)?$(e("Mop water"),_,A(this.st(_).attributes.options).filter(x=>x!=="custom_water_flow"),this.st(_).state,x=>this.call("select","select_option",{option:x},_)):b}
                </div>
              </section>`:b}
        ${C?l`<section class="u">
                ${this.head(e("Last run"),void 0,"mdi:history")}
                <div class="card list">
                  <div class="row">
                    <div class="grow">
                      <b
                        >${j===0?e("Today"):j===1?e("Yesterday"):C.toLocaleDateString(Y(),{weekday:"long",day:"numeric",month:"long"}).replace(/^./,x=>x.toUpperCase())}
                        ${e("at")} ${kt(C.getHours(),C.getMinutes())}</b
                      ><span>${[U&&e("{0} min",N(U/60,0)),R&&`${N(R,0)} m²`].filter(Boolean).join(", ")}</span>
                    </div>
                  </div>
                </div>
              </section>`:b}
        ${K.length?l`<section class="u">
                ${this.head(e("Maintenance"),void 0,"mdi:wrench-clock")}
                <div class="card list">
                  ${K.map(x=>{let L=Math.max(0,Math.min(100,x.h/x.max*100)),E=x.h<=0;return l`<div class="row use ${E||L<10?"warn":"good"}" style="--w:${L}%">
                      <div class="grow"><b>${x.l}</b><i class="meter"></i></div>
                      <span class="tag">${E?x.t:e("{0} hours left",N(x.h,0))}</span>
                    </div>`})}
                </div>
              </section>`:b}
      </div>`}pWeather(){let t=this.wxE,i=this.ok(t),s=l`<header class="rh">
        <button class="rnd" aria-label="${e("Back")}" @click=${()=>this._go("home")}>${this.ic("mdi:chevron-left")}</button>
        <div class="grow"><h1>${e("Weather")}</h1></div>
      </header>`;if(!i)return l`${s}${this.empty(e("No weather service found in Home Assistant."))}`;let a=i.attributes,r=this.val(this._c.outdoor_temperature),o=this.outlook(),n=this._hourly().slice(0,24),p=A(this._wx?.daily).map(S=>({...S,d:new Date(S.datetime)})),c=this._ms(),d=this.st("sun.sun")?.attributes,h=S=>{let T=new Date(S);return`${kt(T.getHours(),T.getMinutes())}`},g=S=>N(Math.round(S)||0,0),m=Math.min(...p.map(S=>S.templow??S.temperature)),w=Math.max(...p.map(S=>S.temperature)),k=Math.
max(w-m,1),$=S=>S>=.1?N(S,1):"",u=[["mdi:weather-windy",a.wind_speed!=null&&c&&`${N(a.wind_speed/c,0)} m/s`,e("Wind")],["mdi:water-percent",a.humidity!=null&&`${N(a.humidity,0)}${tt()}`,e("Humidity|short")],["mdi:weather-sunset-up",d?.next_rising&&h(d.next_rising),e("Sunrise")],["mdi:weather-sunset-down",d?.next_setting&&h(d.next_setting),e("Sunset")]].filter(S=>S[1]),_=l`<div class="card wxn">
        ${this.wxi(i.state,new Date)}
        <div class="grow"><strong>${g(r??a.temperature)}°</strong><span>${(ht[i.state]??[i.state])[0]}</span></div>
        ${o?l`<p>${o.text}, ${o.eve&&!o.text.includes(e("tomorrow ").trim())?e("tomorrow "):""}${o.span}.</p>
                ${o.tags.length?l`<div class="wt">${o.tags.map(([S,T])=>l`<em>${this.ic(S)}${T}</em>`)}</div>`:b}`:b}
        <div class="wf">${u.map(([S,T,O])=>l`<div>${this.ic(S)}<b>${T}</b><span>${O}</span></div>`)}</div>
      </div>`,f=l`${!n.length&&!p.length?this.empty(e("Waiting for the forecast.")):b}
        <p class="src">
          ${e("The numbers below the hours are precipitation in mm.")}${/met\.no/i.test(a.attribution??"")?e(" Forecast from MET Norway."):a.attribution?` ${a.attribution}`:""}
        </p>`,z=S=>{let T=F(S.d);return T===F(new Date)?e("Today"):T===F(new Date,1)?e("Tomorrow"):S.d.toLocaleDateString(Y(),{weekday:"long"})};return this._size==="l"?l`${s}
        <div class="wxl ${n.length>1?"":"solo"}">${_}${n.length>1?this.wxGraf(n,$,g):b}</div>
        ${p.length?l`${this.head(e("Coming days"),void 0,"mdi:calendar-week")}
                <div class="wdl">
                  ${p.map(S=>l`<div class="card">
                        <b>${z(S)}</b>${this.wxi(S.condition)}<span class="tt"
                          ><strong>${g(S.temperature)}°</strong><i>${g(S.templow??S.temperature)}°</i></span
                        ><em>${S.precipitation>=.1?l`${this.ic("mdi:water")}${N(S.precipitation,1)} mm`:e("Dry|surface")}</em>
                      </div>`)}
                </div>`:b}${f}`:l`${s}${_}
    ${n.length?l`${this.head(e("Next 24 hours"),void 0,"mdi:clock-outline")}
            <div class="card wh" tabindex="0" role="group" aria-label="${e("Hour by hour")}">
              ${n.map((S,T)=>l`<div><span>${T&&S.d.getHours()===0?S.d.toLocaleDateString(Y(),{weekday:"short"}).replace(".",""):St(S.d.getHours())}</span>${this.wxi(S.condition,S.d)}<b>${g(S.temperature)}°</b><em>${$(S.precipitation)}</em></div>`)}
            </div>`:b}
    ${p.length?l`${this.head(e("Coming days"),void 0,"mdi:calendar-week")}
            <div class="card list wd">
              ${p.map(S=>{let T=S.templow??S.temperature,O=F(S.d);return l`<div class="row">
                  <b
                    >${O===F(new Date)?e("Today"):O===F(new Date,1)?e("Tomorrow"):S.d.toLocaleDateString(Y(),{weekday:"long"})}</b
                  >${this.wxi(S.condition)}<em>${S.precipitation>=.1?`${N(S.precipitation,1)} mm`:""}</em><span>${g(T)}°</span
                  ><i><u style="left:${(T-m)/k*100}%;right:${(w-S.temperature)/k*100}%"></u></i><b class="hi">${g(S.temperature)}°</b>
                </div>`})}
            </div>`:b}
    ${f}`}_inside(t){let i=A(this._c.light_exceptions??["Outdoors","Outside","Garden","Utendørs","Ute","Hage","Christmas","Jul"]),s=o=>String(o??"").trim().toLowerCase(),a=i.map(s),r=new Set(i.filter(o=>String(o).startsWith("light.")));for(let o of[...A(this._base.rooms),...this._c.rooms])if(a.includes(s(o.name)))for(let n of A(o.lights))r.add(n);for(let o of this._tagged(this._lb("christmas")))r.add(o);if(!this._c.light_exceptions||a.some(o=>["jul","christmas"].includes(o)))for(let o of Object.
keys(this._hass.states))/^light\.(jul|christmas|xmas)/.test(o)&&r.add(o);for(let o of[...r])for(let n of A(this.st(o)?.attributes.entity_id))r.add(n);return t.filter(o=>!r.has(o)&&!a.includes(s(this.areaName(o)))&&!A(this.st(o)?.attributes.entity_id).some(n=>r.has(n)))}offBtn(t,i){let s=this._inside(this.on(this.lights()));return s.length?l`<button
          class=${t||"pill"}
          @click=${()=>this.ask(e("Turn off {0} lights indoors? Outdoor and Christmas lights stay on.",s.length),e("Turn off"),()=>this.call("light","turn_off",{},s))}
        >
          ${this.ic(i)}${e("Turn off indoors")}
        </button>`:b}wxGraf(t,i,s){let a=t.map(g=>g.temperature),r=Math.min(...a),o=Math.max(Math.max(...a)-r,3),n=g=>88-(g-r)/o*58,p=t.length,c=g=>(g+.5)/p*100,d=Math.max(2,...t.map(g=>g.precipitation??0)),h=t.map((g,m)=>`${c(m).toFixed(2)},${n(g.temperature).toFixed(1)}`);return l`<div class="card wg" role="group" aria-label="${e("Next 24 hours, hour by hour")}" style="--n:${p}">
      <h2>${this.ic("mdi:clock-outline")}${e("Next 24 hours")}</h2>
      <div class="wr">
        ${t.map((g,m)=>l`<div><span>${m&&g.d.getHours()===0?g.d.toLocaleDateString(Y(),{weekday:"short"}).replace(".",""):St(g.d.getHours())}</span>${this.wxi(g.condition,g.d)}</div>`)}
      </div>
      <div class="wp">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="${c(0)},100 ${h.join(" ")} ${c(p-1)},100" />
          <polyline points=${h.join(" ")} /></svg
        >${t.map((g,m)=>l`<b style="left:${c(m)}%;top:${n(g.temperature)}%">${s(g.temperature)}°</b>`)}
      </div>
      <div class="wr regn">
        ${t.map(g=>l`<div><i style="height:${(g.precipitation??0)/d*100}%"></i><em>${i(g.precipitation)}</em></div>`)}
      </div>
    </div>`}_fire(t){this.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:{}}))}_nav(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}get _lovelace(){for(let t=this;t;t=t.assignedSlot??t.parentNode??t.host)if(t!==this&&t.lovelace?.enableFullEditMode)return t.lovelace;return null}_editYaml(){let t=this._lovelace;t?.mode==="storage"?t.enableFullEditMode():t?this._toast(e("This dashboard is edited in its YAML file")):this.
_nav(`${location.pathname}?edit=1&disable_km`)}_subNt(){let t=this._hass?.connection;if(!this.isConnected||!t?.subscribeMessage||this._ntSub)return;let i=this._ntSub={},s={};i.p=t.subscribeMessage(a=>{if(a.type==="current")s={...a.notifications};else if(a.type==="removed"){s={...s};for(let r in a.notifications)delete s[r]}else s={...s,...a.notifications};this._nt=Object.keys(s).length},{type:"persistent_notification/subscribe"}),i.p.catch(a=>console.warn("husly: could not subscribe to notificati\
ons",a))}_closeMenu(t){this._menu=!1,t&&this.renderRoot.querySelector(".ava")?.focus()}async _openMenu(){this._menu=!0,await this.updateComplete,this.renderRoot.querySelector(".menu button")?.focus({preventScroll:!0})}avatar(){let t=this._hass.user,i=this._hass.states,s=Object.keys(i).find(d=>d.startsWith("person.")&&t?.id&&i[d].attributes.user_id===t.id),a=s&&i[s].attributes.entity_picture,r=this._nt??0,o=String(t?.name??"?").trim().split(/\s+/).map(d=>d[0]).filter((d,h,g)=>h===0||h===g.length-
1).join("").toUpperCase(),n=a&&this._picErr!==a?l`<img
              src=${a}
              alt=""
              @error=${()=>{this._picErr=a,this.requestUpdate()}}
            />`:l`<span>${o}</span>`,p=[...!this.admin&&this._lovelace?.config?.kiosk_mode?.non_admin_settings?.kiosk?[]:[["mdi:menu",e("Sidebar"),()=>this._fire("hass-toggle-menu")]],["mdi:bell-outline",e("Notifications"),()=>this._fire("hass-show-notifications"),r],["mdi:pencil-outline",e("Edit Home"),()=>this._editHome()],["mdi:account-circle-outline",e("Profile settings"),()=>this._nav("/profile")],...this.admin?[["mdi:cog-outline",e("Settings"),()=>this._nav("/config")],["mdi:code-braces",e(
"Edit YAML"),()=>this._editYaml()]]:[]],c=d=>{let h=[...this.renderRoot.querySelectorAll(".menu button")],g=h.indexOf(this.renderRoot.activeElement);d.key==="Escape"?this._closeMenu(!0):d.key==="Tab"?this._closeMenu():(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),h[(g+(d.key==="ArrowDown"?1:h.length-1))%h.length].focus())};return l`<div class="avw">
      <button
        class="ava"
        aria-haspopup="menu"
        aria-expanded=${!!this._menu}
        aria-label="${e("{0}, menu{1}",t?.name??e("Profile"),r?`, ${r} ${r===1?e("notification"):e("notifications")}`:"")}"
        @click=${()=>this._menu?this._closeMenu():this._openMenu()}
      >
        ${n}</button
      >${r?l`<i class="bdg" aria-hidden="true">${r>9?"9+":r}</i>`:b}
      ${this._menu?l`<div class="away" @click=${()=>this._closeMenu()}></div>
              <div class="menu" role="menu" aria-label="${e("Profile menu")}" @keydown=${c}>
                ${p.map(([d,h,g,m])=>l`<button
                      role="menuitem"
                      @click=${()=>{this._closeMenu(),g()}}
                    >
                      ${this.ic(d)}<span>${h}</span>${m?l`<em>${m}</em>`:b}
                    </button>`)}
              </div>`:b}
    </div>`}pHome(){let t=new Date,i=t.getHours(),s=i<5?e("Good night"):i<10?e("Good morning"):i<18?e("Hello"):e("Good evening");return this._edit?l`<header>
          <h1>${e("Home")}</h1>
          ${this.editBtn()}
        </header>
        ${this.homeBody()}`:l`<header>
        <div>
          <h1>${s}${this._hass.user?.name?` ${this._hass.user.name.trim().split(/\s+/)[0]}`:""}</h1>
          <p>
            ${t.toLocaleDateString(Y(),{weekday:"long",day:"numeric",month:"long"})}${this.wxE||this.val(this._c.outdoor_temperature)==null?"":e(", {0}° outside",N(this.val(this._c.outdoor_temperature),0))}
          </p>
        </div>
        ${this._size==="l"&&!this._homeOff().includes("alerts")?this.alerts():b}${this.avatar()}
      </header>
      ${this._size==="l"&&!this._homeOff().includes("now")?this.topCards():b} ${this.homeBody()}`}homeSections(){let t=[["now",e("Weather, energy, mail and waste"),()=>this.today()],["alerts",e("Alerts"),()=>this.alerts()],["quick",e("Mode and quick actions"),()=>this.quick()],["rom",e("Rooms"),()=>this.rooms()],["locks",e("Alarm and locks"),()=>this.locksSection(),1],["media",e("Now playing"),()=>this.media(),1],["cameras",e("Cameras"),()=>this.cameras(),1],["energy",e("Power now"),()=>this.power(
!0),1],this.ok(this._c.main_climate)&&["heat_pump",e("Heat pump"),()=>this.dial(this._c.main_climate),1],this.vacs().length&&["robot",e("Vacuum"),()=>this.robots(),1]].filter(Boolean),i=[...A(this._pref?.lister?.home)],s=t.map(a=>a[0]);return i.length&&s.forEach((a,r)=>{i.includes(a)||i.splice(i.indexOf(s.slice(0,r).reverse().find(o=>i.includes(o)))+1,0,a)}),i.length?t.sort((a,r)=>i.indexOf(a[0])-i.indexOf(r[0])):t}_homeOff(){return this._pref?.lister?.["home-off"]??["heat_pump","robot"]}alarmCard(t){
let i=this.ok(t);if(!i)return b;let s=i.attributes,a=s.supported_features??0,r=this.name(t),o=i.state==="disarmed",n=i.state==="triggered",p=[["disarmed",e("Off"),"mdi:shield-off-outline","alarm_disarm",e("Disarm the alarm?"),0],["armed_home",e("Home|alarm"),"mdi:shield-home","alarm_arm_home",e("Arm home?"),1],["armed_away",e("Away"),"mdi:shield-lock","alarm_arm_away",e("Arm the whole house?"),2],["armed_night",e("Night"),"mdi:shield-moon","alarm_arm_night",e("Arm for the night?"),4]].filter(d=>!d[5]||
a&d[5]),c=d=>s.code_format&&(d==="disarmed"||s.code_arm_required!==!1);return l`<section class="card hp">
      <div class="row ${n?"isopen":""}">
        <button class="ri ${!o&&!n?"safe":""}" aria-label="${e("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(n?"mdi:alarm-light":o?"mdi:shield-off-outline":"mdi:shield-check")}</button
        ><button class="grow" @click=${()=>this.info(t)}>
          <b>${r}</b><span>${Wt[i.state]??i.state}${s.changed_by?`, ${String(s.changed_by).split(" ")[0]}`:""}</span>
        </button>
      </div>
      <div class="hpm" role="group" aria-label=${r}>
        ${p.map(([d,h,g,m,w])=>l`<button aria-pressed=${i.state===d} @click=${()=>i.state!==d&&(c(d)?this.info(t):this.ask(w,d==="disarmed"?e("Turn off"):e("Turn on"),()=>this.call("alarm_control_panel",m,{},t)))}>${this.ic(g)}${h}</button>`)}
      </div>
    </section>`}locksSection(){let t=this.ok(this._c.alarm),i=[...A(this._c.locks),this._c.garage_door].filter(s=>this.ok(s));return t||i.length?l`${this.head(t?i.length?e("Alarm and locks"):e("Alarm"):e("Locks and garage"),void 0,t?"mdi:shield-home-outline":"mdi:lock-outline")}
          <div class="stack">
            ${t?this.alarmCard(this._c.alarm):b}${i.length?l`<div class="card list">${i.map(s=>this.safetyRow({},s))}</div>`:b}
          </div>`:b}_editHome(){this._edit=!0,window.scrollTo(0,0)}homeBody(){let t=this.homeSections(),i=this._homeOff(),s=t.filter(a=>!i.includes(a[0]));return this._edit?l`${this.head(e("Sections"),void 0,"mdi:view-agenda-outline")}${this.sorter("home",t.map(([a,r])=>({id:a,name:r,sub:i.includes(a)?e("Not shown"):""})),a=>this._saveList("home",a),a=>a==="rom"?b:l`<button
                  class="tog"
                  role="switch"
                  aria-checked=${!i.includes(a)}
                  aria-label="${e("Show {0} on Home",t.find(r=>r[0]===a)[1])}"
                  @click=${()=>this._saveList("home-off",i.includes(a)?i.filter(r=>r!==a):[...i,a])}
                >
                  ${at}
                </button>`)}
        <p class="hint">
          ${e("Empty sections, such as “Now playing” when nothing is playing, are not shown.")}${this._size==="l"?e(" On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below."):""}
        </p>
        ${this.rooms()}`:this._size!=="l"?l`<div class="sec">
        ${st(s,a=>a[0],a=>l`<div>${a[2]()}</div>`)}
      </div>`:l`${i.includes("quick")?b:this.quick()}
      <div class="cols">
        <div>${this.rooms()}${s.filter(a=>a[0]==="energy").map(a=>a[2]())}</div>
        <aside>${s.filter(a=>a[3]&&a[0]!=="energy").map(a=>l`<div>${a[2]()}</div>`)}</aside>
      </div>`}pLights(){let t=this.lights().filter(n=>this.ok(n)),i=this.on(t),s=this._filter,a=n=>this.ok(n)&&(s==="all"||s==="on"==(this.st(n).state==="on")),r=this._c.rooms.map(n=>[n.name,this._sorted(n,n.lights).filter(a)]).filter(n=>n[1].length),o=this._edit;return l`<header>
        <h1>${e("Lights")}</h1>
        ${this.editBtn()}
      </header>
      ${o?l`<p class="hint lead">${e("Change the order of the rooms on Home.")}</p>
              ${this._c.rooms.filter(n=>A(n.lights).some(p=>this.ok(p))).map(n=>l`${this.head(n.name,void 0,n.icon)}${this.sorter("lights-"+n.name,this._sorted(n,A(n.lights).filter(p=>this.ok(p))).map(p=>({id:p,name:this.name(p)})),p=>this._saveIn(n,p))}`)}`:l`<div class="frow">
                <div class="filter" role="group" aria-label="${e("Filter lights")}">
                  ${[["on",e("On"),i.length],["off",e("Off"),t.length-i.length],["all",e("All"),t.length]].map(([n,p,c])=>l`<button aria-pressed=${s===n} @click=${()=>this._filter=n}>${p}<em>${c}</em></button>`)}
                </div>
                ${this.offBtn("","mdi:lightbulb-off-outline")}
              </div>
              ${r.length&&this._size==="l"?l`<div class="lk">
                      ${st(r,n=>n[0],([n,p])=>{let c=this._c.rooms.find(g=>g.name===n),d=A(c?.lights).filter(g=>this.ok(g)),h=this.on(d);return l`<section class="card ${h.length?"":"off"}">
                            <header>
                              <button class="grow" aria-label="${e("Open {0}",n)}" @click=${()=>this._go("room-"+n)}>
                                ${this.ic(c?.icon??"mdi:floor-plan")}<b>${n}</b
                                ><span>${h.length?e("{0} of {1} on",h.length,d.length):e("Off")}</span></button
                              ><button
                                class="tog"
                                role="switch"
                                aria-checked=${h.length>0}
                                aria-label="${e("All lights, {0}",n)}"
                                @click=${()=>this.call("light",h.length?"turn_off":"turn_on",{},h.length?h:d)}
                              >
                                ${at}
                              </button>
                            </header>
                            ${st(p,g=>g,g=>this.light(g))}
                          </section>`})}
                    </div>`:r.length?l`<div class="groups">
                        ${st(r,n=>n[0],([n,p])=>l`<section>
                              ${this.head(n,void 0,this._c.rooms.find(c=>c.name===n)?.icon)}
                              <div class="lights">
                                ${st(p,c=>c,c=>this.light(c))}
                              </div>
                            </section>`)}
                      </div>`:this.empty(s==="on"?e("All lights are off."):e("No lights here."))}`}`}pClimate(){let t=this._c,i=[...new Set([...t.rooms.flatMap(m=>A(m.climate)),...A(t.climate)])].filter(m=>m!==t.main_climate&&this.ok(m)),s=m=>/kabel|kabler|gulv|floor|heating cable/i.test(`${m} ${this.name(m)}`),a=[["heaters",e("Heaters"),i.filter(m=>!s(m))],["floor_heating",e("Floor heating"),i.filter(s)]].filter(m=>m[2].length),r=this.covers().filter(m=>this.ok(m)),o=r.filter(m=>Z(m,t.outdoor_covers??
["cover.*zipscreen*","cover.*markise*","cover.*awning*","cover.*pergola*"])),n=r.filter(m=>!o.includes(m)),p=m=>this.placed(m,/rullegardin|roller (blind|shade)|blinds?|shades?|curtains?/i),c=t.rooms.filter(m=>this.val(m.temperature)!=null||this.val(m.humidity)!=null),d=t.humidity_limit??65,h=this._size==="l",g=([m,w,k])=>l`${this.head(w)}
          <div class="card list">${this._ord(m,k).map($=>this.heater($,m==="floor_heating"))}</div>`;return h&&(!this._sub||this._sub==="heating"||!["indoor","shades"].includes(this._sub))&&this._loadHeat([t.main_climate,...i].filter(m=>this.ok(m))),this.subs(e("Climate"),[(i.length||this.ok(t.main_climate))&&["heating",e("Heating"),()=>h?l`${this.heatLegend()}
                <div class="vk">
                  ${[...this.ok(t.main_climate)?[[t.main_climate,this.name(t.main_climate),e("Main heating")]]:[],...a.flatMap(([m,w,k])=>this._ord(m,k).map($=>[$,m==="floor_heating"?this.cableName($):this.heaterName($),m==="floor_heating"?e("Floor heating"):e("Heater")]))].map(m=>this.heatCard(...m))}
                </div>`:l`<div class="duo">
                <div>${this.dial(t.main_climate)}</div>
                <div>${a.map(g)}</div>
              </div>`,(a.length||this.ok(t.main_climate))&&(()=>[...this.ok(t.main_climate)?[l`${this.head(e("Main heating"),void 0,"mdi:heat-pump-outline")}${this.sortEnt("main_heating",[t.main_climate])}`]:[],...a.map(([m,w,k])=>l`${this.head(w)}${this.sortEnt(m,k,$=>m==="floor_heating"?this.cableName($):this.heaterName($))}`)])],c.length&&["indoor",e("Indoor climate"),()=>l`<div class="key">
              <span class="tmp"><i></i>${e("Temperature")}</span><span class="hum"><i></i>${e("Humidity")}</span><em>${e("Last 24 hours")}</em>
            </div>
            <div class="temps">
              ${c.map(m=>{let w=this.val(m.temperature),k=this.val(m.humidity),$=k>d;return l`<button
                  class="card temp"
                  aria-label="${e("Show indoor climate over time, {0}",m.name)}"
                  @click=${()=>{this._climateRoom=m.name,this._range==="u"&&this._setRange("u",[m.temperature,m.humidity]),this.requestUpdate()}}
                >
                  <span>${m.name}</span>
                  <div>
                    ${w==null?b:l`<strong>${N(w)}°</strong>`}${this.hvac(m)?l`<ha-icon class="hv ${this.hvac(m)[0]}" .icon=${this.hvac(m)[1]} role="img" aria-label=${this.hvac(m)[2]}></ha-icon>`:b}${k==null?b:l`<em class=${$?"high":""}>${this.ic($?"mdi:water-alert":"mdi:water-percent")}${N(k,0)}${tt()}${$?e(" high"):""}</em>`}
                  </div>
                  ${this.spark2(m)}
                </button>`})}
            </div>`,()=>l`<p class="hint lead">${e("The same order is used on Home and Lights.")}</p>
            ${this.sorter("room-climate",c.map(m=>({id:m.name,name:m.name})),m=>this._saveRooms(m))}`],r.length&&["shades",e("Shades"),()=>h?this.blinds(this._ord("outdoor_covers",o),this._ord("blinds",n),p):l`<div class="narrow">
                ${o.length?l`${this.head(e("Outdoor shades"),void 0,"mdi:weather-sunny")}
                        <div class="card list">${this._ord("outdoor_covers",o).map(m=>this.cover(m))}</div>`:b}${n.length?l`${this.head(e("Blinds"))}
                        <div class="card grp">
                          <div class="both">
                            <button
                              class="pill"
                              aria-label="${e("Open all blinds to {0} percent. Tap three times to open fully.",t.blind_partial??75)}"
                              @click=${()=>this._openAll(n)}
                            >
                              ${this.ic("mdi:chevron-double-up")}${e("Open all")}</button
                            ><button
                              class="pill"
                              aria-label="${e("Close all blinds")}"
                              @click=${()=>{this._taps=0,this.call("cover","close_cover",{},n),this._toast(e("Closing the blinds"))}}
                            >
                              ${this.ic("mdi:chevron-double-down")}${e("Close all")}
                            </button>
                          </div>
                          <p>${e("One tap opens to {0}%, three taps open fully.",t.blind_partial??75)}</p>
                        </div>
                        <div class="card list">${this._ord("blinds",n).map(m=>this.cover(m,p(m)))}</div>`:b}
              </div>`,()=>l`${o.length>0?l`${this.head(e("Outdoor shades"),void 0,"mdi:weather-sunny")}${this.sortEnt("outdoor_covers",o)}`:b}${n.length?l`${this.head(e("Blinds"))}${this.sortEnt("blinds",n,p)}`:b}`]])}pEnergy(){let t=this.mine("raw_tomorrow",1),i=this._c.price_override,s=this._energyDevices().filter($=>this.ok($.switch)).map($=>{let u=this.st($.switch),_=$.switch.startsWith("climate."),f=_?u.attributes.hvac_action==="heating":u.state==="on";return{...$,s:u,on:u.state!=="off",w:this.
val($.power)??($.watt&&f?$.watt:0)}}),a=this._ui("usage","usage"),r=[...s].sort(($,u)=>u.w-$.w||u.on-$.on),o=a==="name"?[...s].sort(($,u)=>$.name.localeCompare(u.name,Y())):a==="custom"?this._ord("usage",s,$=>$.switch):r,n=Math.max(...s.map($=>$.w),1),p=this._c.meter,c=$=>p?this.val(`${p}_${$}`):void 0,d=[[e("Today"),"dayuse","kWh",1],[e("Cost today"),"daycost",gt(),2],[e("This month"),"monthuse","kWh",0],[e("Cost this month"),"monthcost",gt(),0]].map(([$,u,_,f])=>[$,c(u),_,f,`${p}_${u}`]),h=["p\
eaks0","peaks1","peaks2"].map(c).filter($=>$>0),g=c("threshold"),m=this._size==="l",w=()=>l`<div class="narrow live">
          ${this.head(`${m?e("Appliances, "):""}${N(s.reduce((u,_)=>u+_.w,0),0)} W`,this.sortBy("usage",a,[["usage",e("Usage")],["name",e("Name")],["custom",e("Custom order")]]),"mdi:flash")}
          <div class="card list">
            ${o.map(u=>l`<div class="row use" style="--w:${u.w/n*100}%">
                  <span class="ri ${u.on&&u.w>=5?"hot":""}">${this.ic(u.icon??"mdi:power-plug")}</span
                  ><button class="grow" @click=${()=>this.info(u.switch)}>
                    <b>${u.name}</b><span>${u.on?u.w>0?N(u.w,0)+" W":e("Inactive"):e("Off")}</span><i class="meter"></i>
                  </button>
                  <button
                    class="tog"
                    role="switch"
                    aria-checked=${u.on}
                    aria-label=${u.name}
                    @click=${()=>{let _=()=>this.call(u.switch.split(".")[0],u.on?"turn_off":"turn_on",{},u.switch);u.on&&u.confirm?this.ask(e("Turn off {0}?",u.name.toLowerCase()),e("Turn off"),_):_()}}
                  >
                    ${at}
                  </button>
                </div>`)}
          </div>
        </div>`,k=()=>l`<p class="hint lead">${e("Used when you sort by “Custom order”.")}</p>
          ${this.sorter("usage",this._ord("usage",s,$=>$.switch).map($=>({id:$.switch,name:$.name})),$=>{this._setUi("usage","custom"),this._saveList("usage",$)})}`;return this.subs(e("Energy"),[["price",m&&s.length?e("Price and usage"):e("Price"),()=>{let $=l`${t.length?l`${this.head(e("Tomorrow"))}
                  <div class="card tm">${this.bars(t,!1)}</div>`:b}
          ${this.ok(i)?l`<div class="card list">
                  <div class="row">
                    <button class="grow" @click=${()=>this.info(i)}>
                      <b>${this.name(i)}</b
                      ><span>${this.st(i).state==="on"?e("Controlled by the electricity price"):e("Overridden, controlled manually")}</span></button
                    ><button
                      class="tog"
                      role="switch"
                      aria-checked=${this.st(i).state==="on"}
                      aria-label=${this.name(i)}
                      @click=${()=>this.call("homeassistant","toggle",{},i)}
                    >
                      ${at}
                    </button>
                  </div>
                </div>`:b}`;return m&&s.length?l`<div class="duo">
                <div>${this.power(!1)}${$}</div>
                ${w()}
              </div>`:l`<div class="duo">
                <div>${this.power(!1)}</div>
                <div>${$}</div>
              </div>`},m&&s.length>1&&k],d.some(([,$])=>$!=null)&&["meter",e("Meter"),()=>{this._loadCost();let $=this.scheme(),u=this.bill(),_=this.bill(void 0,F(new Date)),f=this._pref?.energy??{},z=this.grid(F(new Date)),S=h.length?h.reduce((V,X)=>V+X,0)/h.length:null,T=S==null||!z?-1:z.tiers.findIndex(([V])=>S<V),O=z?.tiers[T],R=z?.tiers[T+1],U=O?.[1]??0,K=f.fixed??0,C=u&&u.sum+U+K,j=$==="norgespris"?"support":"norgespris",x=u&&this.bill(j),L=x&&x.sum+U+K,E=V=>e("{0}{1} {cur}",V<0?"−":"",N(
Math.abs(V),0)),W=O?z.tiers[T-1]?.[0]??0:0,y=[...h].sort((V,X)=>X-V).slice(0,2),D=h.length===3&&O?3*O[0]-y[0]-y[1]:null,H=[[e("Today"),c("dayuse"),"kWh",1],[e("Cost today"),_?_.sum:null,gt(),_?.sum<100?2:0],[e("This month"),c("monthuse"),"kWh",0],[e("Cost so far"),C,gt(),0]].filter(([,V])=>V!=null),B=(V,X,G)=>l`<div class="row">
                <div class="grow"><b>${V}</b>${G?l`<span>${G}</span>`:b}</div>
                <span class="tag ${X<0?"minus":""}">${E(X)}</span>
              </div>`;return l`<div class="narrow mal">
            <div class="card meterbox">
              <div class="facts">
                ${H.map(([V,X,G,I])=>l`<div><span>${V}</span><b>${G===gt()?yt(N(X,I)):`${N(X,I)} ${G}`}</b></div>`)}
              </div>
            </div>
            <div class="mas">
              <section class="u">
                ${u?l`${this.head(e("Your bill so far"),void 0,"mdi:receipt-text-outline")}
                        <div class="card list bill">
                          ${B(e("Electricity at spot price"),u.spot,e("{0} kWh, {1} {sub} on average",N(u.kwh,0),N(u.spot/u.kwh*100,0)))}${$==="none"?b:B(re[$],u.adj)}${u.markup+K?B(e("Markup and fixed fee"),u.markup+K):l`<div class="row">
                                  <div class="grow"><b>${e("Supplier markup")}</b><span>${e("Not set")}</span></div>
                                  <button class="pill" @click=${()=>this._go("energy/contract")}>${e("Set")}</button>
                                </div>`}${z?B(e("Grid tariff, energy"),u.grid,e("{0}, {1} {sub}/kWh including taxes",z.name,N(this.kwh(0).gridCost*100,2))):b}${O?B(e("Grid tariff, capacity"),U,e("Tier {0} to {1} kW",W,O[0])):b}
                          <div class="row tot">
                            <div class="grow"><b>${e("Total")}</b></div>
                            <b>${E(C)}</b>
                          </div>
                        </div>
                        <p class="src">
                          ${e("Same usage with")} ${j==="support"?e("electricity support"):e("Norgespris")}:
                          <b>${E(L)}</b>${e(". Calculated from hourly usage and price. Your bill may differ slightly.")}
                        </p>`:this._costL?l`<p class="src">${e("Calculating the cost.")}</p>`:b}
              </section>
              ${h.length?l`<section class="u">
                      ${this.head(e("Power peaks this month"))}
                      <div class="card list">
                        ${h.map(V=>l`<div class="row use" style="--w:${V/Math.max(...h)*100}%">
                              <div class="grow"><b>${N(V,2)} kWh/h</b><i class="meter"></i></div>
                            </div>`)}
                        ${O?l`<div class="row">
                                  <div class="grow">
                                    <b>${e("Average of the three peaks")}</b
                                    ><span>${e("Tier {0} to {1} kW, {2} {cur}/month",W,O[0],N(U,0))}</span>
                                  </div>
                                  <span class="tag">${N(S,2)} kW</span>
                                </div>
                                ${R&&D!=null?l`<div class="row cap ${O[0]-S<.5?"near":""}">
                                        ${this.ic("mdi:arrow-up-bold-circle-outline")}
                                        <div class="grow">
                                          <b>${O[0]-S<.5?e("Close to the next tier"):e("To the next tier")}</b
                                          ><span>${e("A new daily peak of {0} kWh/h adds {1} {cur}",N(D,2),N(R[1]-U,0))}</span>
                                        </div>
                                      </div>`:b}`:g==null?b:l`<div class="row">
                                  <div class="grow"><b>${e("Capacity tier limit")}</b></div>
                                  <span class="tag">${N(g,0)} kW</span>
                                </div>`}
                      </div>
                    </section>`:b}
            </div>
          </div>`}],!m&&s.length&&["usage",e("Usage"),w,k],this.ok(this._c.electricity_price)&&["contract",e("Contract"),()=>l`<div class="narrow">${this.contract()}</div>`]])}changedAt(t){let i=this.st(t),s=Date.parse(i?.last_changed??"");if(!s||(this._rs??=new Map,this._rs.has(s)||this._rs.set(s,Object.values(this._hass.states).filter(o=>Math.abs(Date.parse(o.last_changed)-s)<15e3).length>100),this._rs.get(s)))return null;let a=new Date(s),r=Math.round((new Date(F(new Date)+"T12:00")-new Date(
F(a)+"T12:00"))/864e5);return e("{0} {1}",r===0?e("today"):r===1?e("yesterday"):a.toLocaleDateString(Y(),{day:"numeric",month:"long"}),kt(a.getHours(),a.getMinutes()))}securityTile(t){let i=this.ok(t);if(!i)return b;let s=i.attributes,a=t.split(".")[0],r=this._hass,o=r.entities?.[t]?.device_id,n=o?Object.keys(r.entities).filter(u=>u!==t&&r.entities[u].device_id===o&&this.ok(u)):[],p=s.battery_level??this.val(n.find(u=>this.st(u).attributes.device_class==="battery"&&u.startsWith("sensor."))),c=this.
name(t),d=this.changedAt(t),h=s.changed_by&&a!=="cover"?String(s.changed_by).split(" ")[0]:null,g=[];d?g.push(["mdi:clock-outline",e("Since {0}{1}",d,h?`, ${h}`:"")]):h&&g.push(["mdi:account-outline",e("Last changed by {0}",h)]);let m,w,k=!0,$;if(a==="lock"){let u=i.state==="locked",_=n.find(f=>f.startsWith("binary_sensor.")&&ft.includes(this.st(f).attributes.device_class));k=u,m=u?"mdi:lock":"mdi:lock-open-variant",w=Mt[i.state]??i.state,_&&g.unshift([this.st(_).state==="on"?"mdi:door-open":"md\
i:door-closed",this.st(_).state==="on"?e("The door is open"):e("The door is closed"),this.st(_).state==="on"]),$=l`<button
        class="pill ${u?"":"pri"}"
        @click=${()=>u?this.ask(e("Unlock {0}?",c.toLowerCase()),e("Unlock"),()=>this.call("lock","unlock",{},t)):this.call("lock","lock",{},t)}
      >
        ${this.ic(u?"mdi:lock-open-variant":"mdi:lock")}${u?e("Unlock"):e("Lock")}
      </button>`}else if(a==="cover"){let u=i.state==="closed";k=u,m=u?"mdi:garage-variant":"mdi:garage-open-variant",w=At[i.state]??i.state,$=l`<button
        class="pill ${u?"":"pri"}"
        @click=${()=>this.ask(u?e("Open the garage door?"):e("Close the garage door?"),u?e("Open|verb"):e("Close"),()=>this.call("cover",u?"open_cover":"close_cover",{},t))}
      >
        ${this.ic(u?"mdi:garage-open-variant":"mdi:garage-variant")}${u?e("Open|verb"):e("Close")}
      </button>`}else{let u=s.supported_features??0,_=[["disarmed",e("Off"),"mdi:shield-off-outline","alarm_disarm",e("Disarm the alarm?"),0],["armed_home",e("Home|alarm"),"mdi:shield-home","alarm_arm_home",e("Arm home?"),1],["armed_away",e("Away"),"mdi:shield-lock","alarm_arm_away",e("Arm the whole house?"),2],["armed_night",e("Night"),"mdi:shield-moon","alarm_arm_night",e("Arm for the night?"),4]].filter(S=>!S[5]||u&S[5]),f=S=>s.code_format&&(S==="disarmed"||s.code_arm_required!==!1);k=i.state!==
"triggered",m=i.state==="triggered"?"mdi:alarm-light":i.state==="disarmed"?"mdi:shield-off-outline":"mdi:shield-check",w=Wt[i.state]??i.state;let z=A(s.open_sensors&&Object.keys(s.open_sensors));z.length&&g.unshift(["mdi:alert-outline",e("Open: {0}",z.map(S=>this.name(S)).join(", ")),!0]),$=l`<div class="opts am" role="group" aria-label=${c}>
        ${_.map(([S,T,O,R,U])=>l`<button aria-pressed=${i.state===S} @click=${()=>i.state!==S&&(f(S)?this.info(t):this.ask(U,S==="disarmed"?e("Turn off"):e("Turn on"),()=>this.call("alarm_control_panel",R,{},t)))}>${this.ic(O)}${T}</button>`)}
      </div>`}return l`<section class="card ff ${k?"":"bad"}">
      <button class="ft" aria-label="${e("{0}, {1}. Show details",c,w)}" @click=${()=>this.info(t)}>
        <span class="ri">${this.ic(m)}</span><span class="fn"><span>${c}</span><strong>${w}</strong></span
        >${p==null||Number.isNaN(Number(p))?b:l`<em class=${this.batt(Number(p))}>${this.ic(ne(Number(p)))}${N(Number(p),0)}${tt()}</em>`}
      </button>
      <div class="fl">${g.map(([u,_,f])=>l`<span class=${f?"bad":""}>${this.ic(u)}${_}</span>`)}</div>
      ${$}
    </section>`}pSecurity(){let t=this._c,i=this.openings(),s=this.doors(),a=this.dangers(),r=[t.alarm,...A(t.locks),t.garage_door].filter(h=>this.ok(h)),o=this.byDomain("camera",void 0,t.cameras),n=this._ord("doors",s),p=()=>l`<div class="card list">
        ${[...n.filter(h=>i.includes(h)),...n.filter(h=>!i.includes(h))].map(h=>l`<div class="row ${i.includes(h)?"isopen":""}">
              <span class="ri">${this.ic(i.includes(h)?"mdi:door-open":this.ok(h)?"mdi:door-closed":"mdi:help-circle-outline")}</span
              ><button class="grow" @click=${()=>this.info(h)}><b>${this.short(h)}</b></button
              ><span class="tag ${i.includes(h)||!this.ok(h)?"bad":""}"
                >${i.includes(h)?e("Open"):this.ok(h)?e("Closed"):e("Unavailable")}</span
              >
            </div>`)}
      </div>`,c=()=>l`<div class="card list">
          ${this._ord("detectors",a).map(h=>{let g=this.ok(h),m=rt[this.st(h).attributes.device_class],w=g?.state==="on";return l`<div class="row ${w?"isopen":""}">
              <span class="ri">${this.ic(m[2])}</span
              ><button class="grow" @click=${()=>this.info(h)}>
                <b>${this.short(h)}</b>${this.areaName(h)?l`<span>${this.areaName(h)}</span>`:b}</button
              ><span class="tag ${w||!g?"bad":""}">${g?w?m[1]:m[0]:e("Unavailable")}</span>
            </div>`})}
        </div>`,d=this._size==="l";return this.subs(e("Security"),[["status",e("Status"),()=>d?l`${r.length?l`<div class="sf">${this._ord("security",r).map(h=>this.securityTile(h))}</div>`:b}
                <div class="tre s3">
                  ${s.length?l`<div>${this.head(e("Doors"),void 0,"mdi:door")}${p()}</div>`:b}${a.length?l`<div>${this.head(e("Detectors"),void 0,"mdi:smoke-detector-outline")}${c()}</div>`:b}${o.length?l`<div>${this.cameras()}</div>`:b}
                </div>`:l`<div class="stack narrow">
                ${(()=>{let h=this._ord("security",r),g=h.filter(k=>k!==t.alarm),m=h.includes(t.alarm)?this.alarmCard(t.alarm):b,w=g.length?l`<div class="card list">${g.map(k=>this.safetyRow({},k))}</div>`:b;return h[0]===t.alarm?l`${m}${w}`:l`${w}${m}`})()}
              </div>`,(r.length>0||d)&&(()=>d?l`${[["security",e("Locks and alarm"),r],["doors",e("Doors"),s],["detectors",e("Detectors"),a]].filter(h=>h[2].length).map(([h,g,m])=>l`${this.head(g)}${this.sortEnt(h,m,h==="security"?void 0:w=>this.short(w))}`)}`:this.sortEnt("security",r))],!d&&(s.length||t.doors)&&["doors",e("Doors"),()=>l`<div class="narrow">${s.length?p():this.empty(e("No door sensors match “doors” in the configuration."))}</div>`,s.length>0&&(()=>l`<p class="hint lead">${e(
"Open doors are always shown first.")}</p>
                ${this.sortEnt("doors",s,h=>this.short(h))}`)],!d&&a.length&&["detectors",e("Detectors"),()=>l`<div class="narrow">${c()}</div>`,a.length>0&&(()=>this.sortEnt("detectors",a,h=>this.short(h)))],o.length&&["cameras",e("Cameras"),()=>this.cameras(!1),o.length>0&&(()=>this.sortEnt("cameras",o))]])}pMore(){let t=this._c,i=this.dead(),s=this.byDomain("sensor",u=>u.attributes.device_class==="battery"&&u.attributes.unit_of_measurement==="%"&&!Number.isNaN(parseFloat(u.state)),t.batteries).
sort((u,_)=>this.val(u)-this.val(_)),a=Object.keys(this._hass.states).filter(u=>u.startsWith("sensor.")&&!Z(u,t.hide)&&(!t.batteries||Z(u,t.batteries))&&!this._hass.entities?.[u]?.hidden&&this.st(u).attributes.device_class==="battery"&&this.st(u).state==="unavailable"),r=u=>{let _=Date.parse(u.state.replace(" ","T"));return Number.isNaN(_)?null:Math.max(0,Math.floor((Date.now()-_)/864e5))},o=()=>{let u=new Date;return`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).
padStart(2,"0")}`},n=u=>{let _=this.st(u).state,f=()=>this.call("input_datetime","set_datetime",z.has_date===!1?{time:_}:z.has_time?{datetime:_}:{date:_},u),z=this.st(u).attributes,S=new Date().toTimeString().slice(0,8);this.call("input_datetime","set_datetime",z.has_date===!1?{time:S}:z.has_time?{datetime:`${o()} ${S}`}:{date:o()},u),this._toast(e("{0}: set to today",this.name(u)),null,/^\d/.test(_)?f:null)},p=A(t.other).map(u=>({...u,entities:A(u.entities).filter(_=>this.ok(_))})).filter(u=>u.
entities.length),c=this._tagged(this._lb("other")).filter(u=>this.ok(u)),d=this.modes(),h=this.admin,g=[...new Set([...A(t.quick_actions).map(u=>u.entity),...Object.keys(this._hass.states).filter(u=>u.startsWith("scene.")&&!Z(u,t.hide))])].filter(u=>this.st(u)&&this.st(u).state!=="unavailable"),m=u=>A(t.quick_actions).find(_=>_.entity===u),w=(u,_)=>h?l`<button class="pill add" @click=${()=>this._pick={label:u,title:_}}>${this.ic("mdi:plus")}${e("Add")}</button>`:b,k=[...new Set([...A(t.admin),...this.
_tagged(this._lb("admin"))])].filter(u=>this.ok(u)),$=this._tagged(this._lb("hide"));return this.subs(e("More"),[(d.length||g.length||h)&&["mode",e("Mode"),()=>l`<div class="narrow mas">
            <section class="u">
              ${this.head(e("Modes"),w(this._lb("mode"),e("Add mode")),"mdi:tune-variant")}${d.length?l`<div class="stack">${this._ord("modes",d).map(u=>this.mode(u))}</div>`:this.empty(e("No modes added."))}
            </section>
            ${g.length?l`<section class="u">
                    ${this.head(e("Scenes"),void 0,"mdi:palette-outline")}
                    <div class="scenes">
                      ${this._ord("scenes",g).map(u=>l`<button class="card ${this._ran===u?"ran":""}" @click=${()=>this._run(u)}>${this.ic(this._ran===u?"mdi:check":m(u)?.icon??this.st(u).attributes.icon??"mdi:palette")}<span>${m(u)?.name??this.name(u)}</span></button>`)}
                    </div>
                  </section>`:b}
          </div>`,()=>l`${d.length?l`${this.head(e("Modes"),void 0,"mdi:tune-variant")}${this.sortEnt("modes",d,void 0,u=>this._tagged(this._lb("mode")).includes(u)&&h?l`<button class="rnd" aria-label="${e("Remove {0}",this.name(u))}" @click=${()=>this._label(u,this._lb("mode"),!1)}>${this.ic("mdi:close")}</button>`:b)}`:b}${g.length?l`${this.head(e("Scenes"),void 0,"mdi:palette-outline")}
                  <p class="hint lead">${e("Also sets the order of the quick actions on Home.")}</p>
                  ${this.sortEnt("scenes",g,u=>m(u)?.name??this.name(u))}`:b}`],(this.vacs().length||A(t.maintenance).some(u=>this.st(u)))&&["maintenance",e("Upkeep"),()=>l`<div class="narrow">
            ${this.vacs().length?l`${this.robots("more/maintenance")}${A(t.maintenance).some(u=>this.st(u))?this.head(e("Tasks"),void 0,"mdi:calendar-check-outline"):b}`:b}
            <p class="hint lead" ?hidden=${!A(t.maintenance).some(u=>this.st(u))}>${e("“Done” sets the date to today and restarts the count.")}</p>
            <div class="card list">
              ${this._ord("maintenance",A(t.maintenance).filter(u=>this.st(u))).map(u=>{let _=r(this.st(u));return l`<div class="row">
                  <span class="ri">${this.ic(this.st(u).attributes.icon??"mdi:calendar-check-outline")}</span
                  ><button class="grow" @click=${()=>this.info(u)}>
                    <b>${this.name(u)}</b
                    ><span>${_==null?e("Not recorded"):_===0?e("Today"):_===1?e("Yesterday"):e("{0} days ago",_)}</span></button
                  ><button class="pill" @click=${()=>n(u)}>${this.ic("mdi:check")}${e("Done|task")}</button>
                </div>`})}
            </div>
          </div>`,()=>this.sortEnt("maintenance",A(t.maintenance).filter(u=>this.st(u)))],s.length+a.length&&["batteries",e("Batteries"),()=>{let u=this._ui("batt","all"),_=this._ui("battsort","level"),f=x=>a.includes(x)?"gone":this.batt(this.val(x)),z=[...s,...a],S=x=>z.filter(L=>x==="all"||f(L)===x).length,T=t.rooms.map(x=>x.name),O=x=>{let L=T.indexOf(x);return L<0?99:L},R=x=>this.areaName(x)??e("No area"),U=(x,L)=>this.short(x).localeCompare(this.short(L),Y()),K=(x,L)=>(this.val(x)??-1)-(this.
val(L)??-1)||U(x,L),C=z.filter(x=>u==="all"||f(x)===u).sort(_==="name"?U:_==="rom"?(x,L)=>O(R(x))-O(R(L))||R(x).localeCompare(R(L),Y())||K(x,L):_==="high"?(x,L)=>K(L,x):K),j=(x,L)=>{let E=this.val(x),W=f(x);return l`<div class="row use ${W}" style="--w:${E??0}%">
              <span class="ri">${this.ic(W==="gone"?"mdi:battery-unknown":ne(E))}</span
              ><button class="grow" @click=${()=>this.info(x)}>
                <b>${this.short(x)}</b>${L?l`<span>${R(x)}</span>`:b}<i class="meter"></i></button
              ><span class="tag">${W==="gone"?e("Offline"):N(E,0)+tt()}</span>
            </div>`};return l`<div class="narrow bt">
            <div class="filter stat" role="group" aria-label="${e("Filter by status")}">
              ${[["all",e("All")],["crit",e("Critical")],["warn",e("Low|battery")],["good",e("OK")],["gone",e("Offline")]].map(([x,L])=>l`<button class=${x} aria-pressed=${u===x} @click=${()=>this._setUi("batt",x)}><em>${S(x)}</em>${L}</button>`)}
            </div>
            ${this.head(`${C.length} ${C.length===1?e("battery"):e("batteries")}`,this.sortBy("battsort",_,[["level",e("Lowest level")],["high",e("Highest level")],["rom",e("Rooms")],["name",e("Name")]]),"mdi:battery-outline")}
            ${C.length?_==="rom"?[...new Set(C.map(R))].map(x=>l`<h3 class="lbl">${x}</h3>
                          <div class="card list">${C.filter(L=>R(L)===x).map(L=>j(L))}</div>`):l`<div class="card list">
                      ${st(C,x=>x,x=>j(x,!0))}
                    </div>`:this.empty(e("No batteries with this status."))}
          </div>`}],(p.length||c.length||h)&&["other",e("Other"),()=>l`<div class="narrow mas">
            ${this._ord("other",p,u=>u.name).map(u=>l`<section class="u">
                  ${this.head(u.name,void 0,u.icon)}
                  <div class="card list">${this._ord("other-"+u.name,u.entities).map(_=>this.item(_))}</div>
                </section>`)}
            <section class="u">
              ${c.length||h?this.head(e("Added"),w(this._lb("other"),e("Add to Other")),"mdi:playlist-plus"):b}${c.length?l`<div class="card list">${this._ord("other-own",c).map(u=>this.item(u))}</div>`:h?l`<p class="hint">${e("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`:b}
            </section>
          </div>`,()=>l`${p.length>0?l`${this.head(e("Groups"),void 0,"mdi:format-list-group")}${this.sorter("other",this._ord("other",p,u=>u.name).map(u=>({id:u.name,name:u.name})),u=>this._saveList("other",u))}`:b}${this._ord("other",p,u=>u.name).filter(u=>u.entities.length>0).map(u=>l`${this.head(u.name,void 0,u.icon)}${this.sortEnt("other-"+u.name,u.entities)}`)}${c.length?l`${this.head(e("Added"),void 0,"mdi:playlist-plus")}${this.sortEnt("other-own",c,void 0,u=>h?l`<button class="rnd" aria-label="${e(
"Remove {0}",this.name(u))}" @click=${()=>this._label(u,this._lb("other"),!1)}>${this.ic("mdi:close")}</button>`:b)}`:b}`],h&&["admin",e("Admin"),()=>l`<div class="narrow mas">
            <section class="u">
              <p class="hint lead">${e("Only shown to administrators.")}</p>
              ${this.head(e("Tools"),w(this._lb("admin"),e("Add to Admin")),"mdi:tools")}${k.length?l`<div class="card list">${this._ord("admin",k).map(u=>this.item(u,e("Turn on {0}?{1}",this.name(u),/permit_join/.test(u)?e(" The Zigbee network will be opened to new devices."):"")))}</div>`:l`<p class="hint">${e("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`}
            </section>
            ${i.length?l`<section class="u">
                    ${this.head(e("Unavailable ({0})",i.length),void 0,"mdi:lan-disconnect")}
                    <div class="card list">
                      ${i.map(u=>l`<div class="row">
                            <span class="ri">${this.ic("mdi:lan-disconnect")}</span>
                            <div class="grow">
                              <b>${this.st(u)?this.name(u):u}</b><span>${this.st(u)?u:e("Does not exist in Home Assistant")}</span>
                            </div>
                          </div>`)}
                    </div>
                  </section>`:b}
            ${$.length?l`<section class="u">
                    ${this.head(e("Hidden devices ({0})",$.length),void 0,"mdi:eye-off-outline")}
                    <div class="card list">
                      ${$.map(u=>l`<div class="row">
                            <div class="grow"><b>${this.name(u)}</b><span>${u}</span></div>
                            <button class="pill" @click=${()=>this._label(u,this._lb("hide"),!1)}>${this.ic("mdi:eye-outline")}${e("Show")}</button>
                          </div>`)}
                    </div>
                  </section>`:b}
          </div>`]])}pRoom(t){let i=C=>this._sorted(t,A(C).filter(j=>this.ok(j))),s=i(t.lights),a=i(t.blinds),r=t.auto??{},o=this.ok(this._c.main_climate)&&A(t.areaIds).some(C=>this._hass.areas?.[C]?.name===this.areaName(this._c.main_climate))?this._c.main_climate:null,n=i(t.climate),p=i(t.devices),c=this.val(t.temperature),d=this.val(t.humidity),h=this.val(t.lux),g=this._edit,m=(C,j)=>l`<div class="card list">${st(C,x=>x,j)}</div>`,w=this._sorted(t,r.security),k=i(r.appliances),$=this._sorted(t,
r.sensors),u=i(r.media),_=i(r.cameras),f=this._size==="l",z={lights:s.length&&[e("Lights"),s,()=>l`<div class="lights ${f?"rl":""}">
            ${st(s,C=>C,C=>this.light(C))}
          </div>`,()=>l`<button
            class="tog"
            role="switch"
            aria-checked=${!!this.on(s).length}
            aria-label="${e("All lights in {0}",t.name)}"
            @click=${()=>this.toggleLights(s)}
          >
            ${at}
          </button>`],heating:(n.length||o)&&[e("Heating"),n,()=>this._size==="l"?(this._loadHeat([o,...n].filter(Boolean)),l`<div class="vk en">
                  ${[o,...n].filter(Boolean).map(C=>this.heatCard(C,this._ownName(C),C===o?e("Main heating"):t.name))}
                </div>
                ${this.heatLegend()}`):l`<div class="stack">
                ${o?this.dial(o):b}${n.length?m(n,C=>this.heater(C,/varmekab|gulvvarme|floor heating|heating cable/i.test(this._ownName(C)),this._ownName(C))):b}
              </div>`],shades:a.length&&[e("Shades"),a,()=>f?l`<div class="gg rg">${a.map(C=>this.blindTile(C,this._ownName(C)))}</div>`:m(a,C=>this.cover(C))],security:w.length&&[e("Doors and security"),w,()=>f?this.tiles(w,C=>this.safetyTile(t,C)):m(w,C=>this.safetyRow(t,C))],appliances:k.length&&[e("Appliances"),k,()=>this._size==="l"?this.applianceTiles(t,k):m(k,C=>this.appliance(t,C))],sensors:$.length&&[e("Sensors"),$,()=>f?this.tiles($,C=>this.sensorTile(t,C)):m($,C=>this.sensorRow(t,C))],
media:u.length&&[e("Audio and video"),u,()=>f?this.tiles(u,C=>this.playerTile(t,C)):(()=>{let C=u.filter(x=>["playing","paused"].includes(this.st(x).state)),j=u.filter(x=>!C.includes(x));return l`${C.length?l`<div class="fg compact">${C.map(x=>this.playerTile(t,x))}</div>`:b}${j.length?m(j,x=>this.player(t,x)):b}`})()],cameras:_.length&&[e("Camera"),_,()=>l`<div class="cams">
            ${_.map(C=>l`<button class="cam" @click=${()=>this.info(C)}><img src=${this.st(C).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(C)}</span></button>`)}
          </div>`],devices:p.length&&[e("Devices"),p,()=>m(p,C=>this.item(C))],trend:(c!=null||d!=null)&&[e("Trend"),[],()=>this.climate(t),()=>l`<div class="filter mini" role="group" aria-label="${e("Period")}">
            ${[["d",e("24 h")],["u",e("7 d")]].map(([C,j])=>l`<button aria-pressed=${this._range===C} @click=${()=>this._setRange(C,[t.temperature,t.humidity])}>${j}</button>`)}
          </div>`]},S=Object.keys(z),T=A(this._pref?.roomPrefs?.[t.name]?.sections).filter(C=>S.includes(C)),O=[...T];S.forEach((C,j)=>{O.includes(C)||O.splice(j?O.indexOf(S[j-1])+1:0,0,C)});let R=O.filter(C=>z[C]),U=(C,j,x,L)=>l`<div class="seg">
        <button aria-label="${e("Move {0} up",C)}" ?disabled=${j===0} @click=${()=>L(-1)}>${this.ic("mdi:chevron-up")}</button
        ><button aria-label="${e("Move {0} down",C)}" ?disabled=${j===x-1} @click=${()=>L(1)}>${this.ic("mdi:chevron-down")}</button>
      </div>`,K=[[t.temperature,c,"mdi:thermometer",C=>N(C)+"°",e("Temperature")],[t.humidity,d,"mdi:water-percent",C=>N(C,0)+tt(),e("Humidity")],[t.lux,h,"mdi:brightness-5",C=>N(C,0)+" lux",e("Brightness outside")]].filter(C=>C[1]!=null);return l`<header class="rh">
        <button
          class="rnd"
          aria-label="${e("Back")}"
          @click=${()=>{this._edit=!1,this._go(this._tab)}}
        >
          ${this.ic("mdi:chevron-left")}
        </button>
        <div class="grow">
          <h1>${t.name}</h1>
          ${K.length?l`<div class="sum">${K.map(([C,j,x,L,E])=>l`<button aria-label="${E} ${L(j)}" @click=${()=>this.info(C)}>${this.ic(x)}${L(j)}</button>`)}</div>`:b}
        </div>
        <button class="tb" aria-pressed=${!!g} @click=${()=>this._edit=!g}>
          ${this.ic(g?"mdi:check":"mdi:pencil-outline")}${g?e("Done"):e("Edit")}
        </button>
      </header>
      <div class=${g?"":"mas"}>
        ${st(R,C=>C,(C,j)=>{let[x,L,E,W]=z[C];return g?l`${this.head(x,U(x,j,R.length,y=>this._roomPref(t,{sections:this._move(R,j,y)})))}${L.length?this.sorter("room-"+t.name+C,L.map(y=>({id:y,name:this._roomName(t,y)})),y=>this._saveIn(t,y),y=>this.admin?l`<button
                                class="rnd"
                                aria-label="${C==="devices"?e("Remove"):e("Hide")} ${this.name(y)}"
                                @click=${()=>C==="devices"?this._label(y,this._lb("show"),!1):this._label(y,this._lb("hide"),!0)}
                              >
                                ${this.ic(C==="devices"?"mdi:close":"mdi:eye-off-outline")}
                              </button>`:b):b}`:l`<section class="u">${this.head(x,W?.())}${E()}</section>`})}
      </div>
      ${g&&this.admin&&A(t.areaIds).length?l`<button class="pill add wide" @click=${()=>this._pick={rooms:t,label:this._lb("show")}}>${this.ic("mdi:plus")}${e("Add device")}</button>`:b}`}render(){if(!this._hass||!this._c)return b;this._seen=new Set;let t=this._room&&this._c.rooms.find(s=>s.name===this._room);this._pick?.rooms&&t&&(this._pick.rooms=t);let i=t?this.pRoom(t):{weather:()=>this.pWeather(),robot:()=>this.pRobot(),home:()=>this.pHome(),lights:()=>this.pLights(),climate:()=>this.pClimate(),
energy:()=>this.pEnergy(),security:()=>this.pSecurity(),more:()=>this.pMore()}[this._tab]();return l`<div class="app">
        <nav aria-label="${e("Main menu")}">
          ${this._tabs().map(([s,a,r])=>l`<button aria-current=${!t&&(["weather","robot"].includes(this._tab)?"home":this._tab)===s?"page":b} @click=${()=>this._go(s)}>${this.ic(r)}<span>${a}</span></button>`)}
        </nav>
        <main>${i}</main>
      </div>
      ${this.applianceDialog()}${this.climateDialog()}${this.overrideDialog()}
      ${this._ask?l`<div class="scrim" @click=${()=>this._ask=null}>
              <div class="dlg" role="alertdialog" aria-modal="true" aria-label=${this._ask.text} @click=${s=>s.stopPropagation()}>
                <p>${this._ask.text}</p>
                <div>
                  <button class="pill" @click=${()=>this._ask=null}>${e("Cancel")}</button
                  ><button
                    class="pill pri"
                    @click=${()=>{let s=this._ask;this._ask=null,s.run()}}
                  >
                    ${this._ask.label}
                  </button>
                </div>
              </div>
            </div>`:b}${this.picker()}${this.wasteDialog()}${this.mailDialog()}${this._msg?l`<div class="toast" role="status">
              ${this._msg}${this._undo?l`<button
                      @click=${()=>{let s=this._undo;this._msg=null,this._undo=null,s()}}
                    >
                      ${e("Undo")}
                    </button>`:b}
            </div>`:b}`}static styles=fi};customElements.get("husly-dashboard")||customElements.define("husly-dashboard",je);window.customCards=window.customCards||[];window.customCards.push({type:"husly-dashboard",name:"Husly",description:"A complete home dashboard that builds itself from your areas",documentationURL:"https://github.com/OnlyDrey/husly"})});export default qi();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
