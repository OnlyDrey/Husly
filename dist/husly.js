// Husly 1.1.0 | MIT | https://github.com/OnlyDrey/husly
var at=(_,t,e)=>()=>{if(e)throw e[0];try{return _&&(t=_(_=0)),t}catch(s){throw e=[s],s}};var ws=(_,t)=>()=>{try{return t||_((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ce,he,Pe,wi,Kt,$i,Re,yi,We,Ie=at(()=>{ce=globalThis,he=ce.ShadowRoot&&(ce.ShadyCSS===void 0||ce.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pe=Symbol(),wi=new WeakMap,Kt=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==Pe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(he&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=wi.get(e)),
t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&wi.set(e,t))}return t}toString(){return this.cssText}},$i=_=>new Kt(typeof _=="string"?_:_+"",void 0,Pe),Re=(_,...t)=>{let e=_.length===1?_[0]:t.reduce((s,a,r)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+_[r+1],_[0]);return new Kt(
e,_,Pe)},yi=(_,t)=>{if(he)_.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),a=ce.litNonce;a!==void 0&&s.setAttribute("nonce",a),s.textContent=e.cssText,_.appendChild(s)}},We=he?_=>_:_=>_ instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return $i(e)})(_):_});var $s,ys,xs,ks,Ss,As,de,xi,Ns,Es,Yt,Ue,Si,ki,gt,pe=at(()=>{Ie();Ie();({is:$s,defineProperty:ys,getOwnPropertyDescriptor:xs,getOwnPropertyNames:ks,getOwnPropertySymbols:Ss,getPrototypeOf:As}=Object),de=globalThis,xi=de.trustedTypes,Ns=xi?xi.emptyScript:"",Es=de.reactiveElementPolyfillSupport,Yt=(_,t)=>_,Ue={toAttribute(_,t){switch(t){case Boolean:_=_?Ns:null;break;case Object:case Array:_=_==null?_:JSON.stringify(_)}return _},fromAttribute(_,t){let e=_;switch(t){case Boolean:e=_!==null;break;case Number:
e=_===null?null:Number(_);break;case Object:case Array:try{e=JSON.parse(_)}catch{e=null}}return e}},Si=(_,t)=>!$s(_,t),ki={attribute:!0,type:String,converter:Ue,reflect:!1,useDefault:!1,hasChanged:Si};Symbol.metadata??=Symbol("metadata"),de.litPropertyMetadata??=new WeakMap;gt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ki){if(e.state&&(e.attribute=
!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),a=this.getPropertyDescriptor(t,s,e);a!==void 0&&ys(this.prototype,t,a)}}static getPropertyDescriptor(t,e,s){let{get:a,set:r}=xs(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:a,set(n){let o=a?.call(this);r?.call(this,n),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.
get(t)??ki}static _$Ei(){if(this.hasOwnProperty(Yt("elementProperties")))return;let t=As(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Yt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Yt("properties"))){let e=this.properties,s=[...ks(e),...Ss(e)];for(let a of s)this.createProperty(a,e[a])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)
for(let[s,a]of e)this.elementProperties.set(s,a)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let a=this._$Eu(e,s);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let a of s)e.unshift(We(a))}else t!==void 0&&e.push(We(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){
super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(
s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yi(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.
get(t),a=this.constructor._$Eu(t,s);if(a!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:Ue).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,a=s._$Eh.get(t);if(a!==void 0&&this._$Em!==a){let r=s.getPropertyOptions(a),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ue;this._$Em=a;let o=n.fromAttribute(e,r.type);this[a]=
o??this._$Ej?.get(a)??o,this._$Em=null}}requestUpdate(t,e,s,a=!1,r){if(t!==void 0){let n=this.constructor;if(a===!1&&(r=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??Si)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:a,wrapped:r},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||
s||(e=void 0),this._$AL.set(t,e)),a===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,r]of this._$Ep)this[a]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;
if(s.size>0)for(let[a,r]of s){let{wrapped:n}=r,o=this[a];n!==!0||this._$AL.has(a)||o===void 0||this.C(a,void 0,r,o)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){
return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};gt.elementStyles=[],gt.shadowRootOptions={mode:"open"},gt[Yt("elementProperties")]=new Map,gt[Yt("finalized")]=new Map,Es?.({ReactiveElement:gt}),(de.reactiveElementVersions??=[]).push("2.1.2")});function Hi(_,t){if(!Ke(_)||!_.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ni!==void 0?Ni.createHTML(t):t}function Et(_,t,e=_,s){if(t===lt)return t;let a=s!==void 0?e._$Co?.[s]:e._$Cl,r=Xt(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),r===void 0?a=void 0:(a=new r(_),a._$AT(_,e,s)),s!==void 0?(e._$Co??=[])[s]=a:e._$Cl=a),a!==void 0&&(t=Et(_,a._$AS(_,t.values),a,s)),t}var Ve,Ai,me,Ni,Be,ft,Ge,Os,Nt,Jt,Xt,Ke,zi,Fe,qt,Ei,Oi,St,Ci,Ti,Mi,Ye,l,qe,Bs,
lt,f,Di,At,Li,Zt,ue,jt,Ot,ge,fe,be,ve,ji,Cs,Pi,Ct=at(()=>{Ve=globalThis,Ai=_=>_,me=Ve.trustedTypes,Ni=me?me.createPolicy("lit-html",{createHTML:_=>_}):void 0,Be="$lit$",ft=`lit$${Math.random().toFixed(9).slice(2)}$`,Ge="?"+ft,Os=`<${Ge}>`,Nt=document,Jt=()=>Nt.createComment(""),Xt=_=>_===null||typeof _!="object"&&typeof _!="function",Ke=Array.isArray,zi=_=>Ke(_)||typeof _?.[Symbol.iterator]=="function",Fe=`[ 	
\f\r]`,qt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ei=/-->/g,Oi=/>/g,St=RegExp(`>|${Fe}(?:([^\\s"'>=/]+)(${Fe}*=${Fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ci=/'/g,Ti=/"/g,Mi=/^(?:script|style|textarea|title)$/i,Ye=_=>(t,...e)=>({_$litType$:_,strings:t,values:e}),l=Ye(1),qe=Ye(2),Bs=Ye(3),lt=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Di=new WeakMap,At=Nt.createTreeWalker(Nt,129);Li=(_,t)=>{let e=_.length-1,s=[],a,r=t===2?"<svg>":t===3?"<math>":"",n=qt;for(let o=0;o<e;o++){let h=_[o],d,c,p=-1,u=0;for(;u<h.length&&(n.lastIndex=u,c=n.exec(h),c!==null);)u=n.lastIndex,n===qt?c[1]==="!--"?n=Ei:c[1]!==void 0?n=Oi:
c[2]!==void 0?(Mi.test(c[2])&&(a=RegExp("</"+c[2],"g")),n=St):c[3]!==void 0&&(n=St):n===St?c[0]===">"?(n=a??qt,p=-1):c[1]===void 0?p=-2:(p=n.lastIndex-c[2].length,d=c[1],n=c[3]===void 0?St:c[3]==='"'?Ti:Ci):n===Ti||n===Ci?n=St:n===Ei||n===Oi?n=qt:(n=St,a=void 0);let m=n===St&&_[o+1].startsWith("/>")?" ":"";r+=n===qt?h+Os:p>=0?(s.push(d),h.slice(0,p)+Be+h.slice(p)+ft+m):h+ft+(p===-2?o:m)}return[Hi(_,r+(_[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},Zt=class _{constructor({strings:t,_$litType$:e},s){
let a;this.parts=[];let r=0,n=0,o=t.length-1,h=this.parts,[d,c]=Li(t,e);if(this.el=_.createElement(d,s),At.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=At.nextNode())!==null&&h.length<o;){if(a.nodeType===1){if(a.hasAttributes())for(let p of a.getAttributeNames())if(p.endsWith(Be)){let u=c[n++],m=a.getAttribute(p).split(ft),v=/([.?@])?(.*)/.exec(u);h.push({type:1,index:r,name:v[2],strings:m,ctor:v[1]==="."?ge:v[1]==="?"?fe:v[1]===
"@"?be:Ot}),a.removeAttribute(p)}else p.startsWith(ft)&&(h.push({type:6,index:r}),a.removeAttribute(p));if(Mi.test(a.tagName)){let p=a.textContent.split(ft),u=p.length-1;if(u>0){a.textContent=me?me.emptyScript:"";for(let m=0;m<u;m++)a.append(p[m],Jt()),At.nextNode(),h.push({type:2,index:++r});a.append(p[u],Jt())}}}else if(a.nodeType===8)if(a.data===Ge)h.push({type:2,index:r});else{let p=-1;for(;(p=a.data.indexOf(ft,p+1))!==-1;)h.push({type:7,index:r}),p+=ft.length-1}r++}}static createElement(t,e){
let s=Nt.createElement("template");return s.innerHTML=t,s}};ue=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,a=(t?.creationScope??Nt).importNode(e,!0);At.currentNode=a;let r=At.nextNode(),n=0,o=0,h=s[0];for(;h!==void 0;){if(n===h.index){let d;h.type===2?d=new jt(r,r.nextSibling,this,t):h.type===1?d=new h.ctor(r,h.name,h.strings,this,t):h.type===6&&
(d=new ve(r,this,t)),this._$AV.push(d),h=s[++o]}n!==h?.index&&(r=At.nextNode(),n++)}return At.currentNode=Nt,a}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},jt=class _{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,a){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==
void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Et(this,t,e),Xt(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==lt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):zi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&Xt(this._$AH)?this._$AA.nextSibling.data=
t:this.T(Nt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,a=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=Zt.createElement(Hi(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===a)this._$AH.p(e);else{let r=new ue(a,this),n=r.u(this.options);r.p(e),this.T(n),this._$AH=r}}_$AC(t){let e=Di.get(t.strings);return e===void 0&&Di.set(t.strings,e=new Zt(t)),e}k(t){Ke(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,a=0;for(let r of t)a===e.length?e.push(s=new _(this.O(Jt()),
this.O(Jt()),this,this.options)):s=e[a],s._$AI(r),a++;a<e.length&&(this._$AR(s&&s._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Ai(t).nextSibling;Ai(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ot=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,a,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=r,
s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=f}_$AI(t,e=this,s,a){let r=this.strings,n=!1;if(r===void 0)t=Et(this,t,e,0),n=!Xt(t)||t!==this._$AH&&t!==lt,n&&(this._$AH=t);else{let o=t,h,d;for(t=r[0],h=0;h<r.length-1;h++)d=Et(this,o[s+h],e,h),d===lt&&(d=this._$AH[h]),n||=!Xt(d)||d!==this._$AH[h],d===f?t=f:t!==f&&(t+=(d??"")+r[h+1]),this._$AH[h]=d}n&&!a&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(
this.name,t??"")}},ge=class extends Ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},fe=class extends Ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},be=class extends Ot{constructor(t,e,s,a,r){super(t,e,s,a,r),this.type=5}_$AI(t,e=this){if((t=Et(this,t,e,0)??f)===lt)return;let s=this._$AH,a=t===f&&s!==f||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==f&&(s===f||a);a&&this.
element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ve=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Et(this,t)}},ji={M:Be,P:ft,A:Ge,C:1,L:Li,R:ue,D:zi,V:Et,I:jt,H:Ot,N:fe,U:be,B:ge,F:ve},Cs=Ve.litHtmlPolyfillSupport;Cs?.(Zt,jt),(Ve.
litHtmlVersions??=[]).push("3.3.3");Pi=(_,t,e)=>{let s=e?.renderBefore??t,a=s._$litPart$;if(a===void 0){let r=e?.renderBefore??null;s._$litPart$=a=new jt(t.insertBefore(Jt(),r),r,void 0,e??{})}return a._$AI(_),a}});var Je,yt,Ts,Ri=at(()=>{pe();pe();Ct();Ct();Je=globalThis,yt=class extends gt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(
!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return lt}};yt._$litElement$=!0,yt.finalized=!0,Je.litElementHydrateSupport?.({LitElement:yt});Ts=Je.litElementPolyfillSupport;Ts?.({LitElement:yt});(Je.litElementVersions??=[]).push("4.2.2")});var Wi=at(()=>{});var _e=at(()=>{pe();Ct();Ri();Wi()});var bt,we,Pt,Xe=at(()=>{bt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},we=_=>(...t)=>({_$litDirective$:_,values:t}),Pt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}});var Ds,Ii,Fi,Ui,Rt,xt,zs,$e,Vi,ye,Ze=at(()=>{Ct();({I:Ds}=ji),Ii=_=>_,Fi=_=>_.strings===void 0,Ui=()=>document.createComment(""),Rt=(_,t,e)=>{let s=_._$AA.parentNode,a=t===void 0?_._$AB:t._$AA;if(e===void 0){let r=s.insertBefore(Ui(),a),n=s.insertBefore(Ui(),a);e=new Ds(r,n,_,_.options)}else{let r=e._$AB.nextSibling,n=e._$AM,o=n!==_;if(o){let h;e._$AQ?.(_),e._$AM=_,e._$AP!==void 0&&(h=_._$AU)!==n._$AU&&e._$AP(h)}if(r!==a||o){let h=e._$AA;for(;h!==r;){let d=Ii(h).nextSibling;Ii(s).insertBefore(h,
a),h=d}}}return e},xt=(_,t,e=_)=>(_._$AI(t,e),_),zs={},$e=(_,t=zs)=>_._$AH=t,Vi=_=>_._$AH,ye=_=>{_._$AR(),_._$AA.remove()}});var Qe,Bi=at(()=>{Ct();Xe();Ze();Qe=we(class extends Pt{constructor(_){if(super(_),_.type!==bt.PROPERTY&&_.type!==bt.ATTRIBUTE&&_.type!==bt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Fi(_))throw Error("`live` bindings can only contain a single expression")}render(_){return _}update(_,[t]){if(t===lt||t===f)return t;let e=_.element,s=_.name;if(_.type===bt.PROPERTY){if(t===e[s])return lt}else if(_.type===bt.BOOLEAN_ATTRIBUTE){if(!!t===e.hasAttribute(
s))return lt}else if(_.type===bt.ATTRIBUTE&&e.getAttribute(s)===t+"")return lt;return $e(_),t}})});var Gi=at(()=>{Bi()});var Ki,it,Yi=at(()=>{Ct();Xe();Ze();Ki=(_,t,e)=>{let s=new Map;for(let a=t;a<=e;a++)s.set(_[a],a);return s},it=we(class extends Pt{constructor(_){if(super(_),_.type!==bt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(_,t,e){let s;e===void 0?e=t:t!==void 0&&(s=t);let a=[],r=[],n=0;for(let o of _)a[n]=s?s(o,n):n,r[n]=e(o,n),n++;return{values:r,keys:a}}render(_,t,e){return this.dt(_,t,e).values}update(_,[t,e,s]){let a=Vi(_),{values:r,keys:n}=this.dt(t,e,s);if(!Array.isArray(a))
return this.ut=n,r;let o=this.ut??=[],h=[],d,c,p=0,u=a.length-1,m=0,v=r.length-1;for(;p<=u&&m<=v;)if(a[p]===null)p++;else if(a[u]===null)u--;else if(o[p]===n[m])h[m]=xt(a[p],r[m]),p++,m++;else if(o[u]===n[v])h[v]=xt(a[u],r[v]),u--,v--;else if(o[p]===n[v])h[v]=xt(a[p],r[v]),Rt(_,h[v+1],a[p]),p++,v--;else if(o[u]===n[m])h[m]=xt(a[u],r[m]),Rt(_,a[p],a[u]),u--,m++;else if(d===void 0&&(d=Ki(n,m,v),c=Ki(o,p,u)),d.has(o[p]))if(d.has(o[u])){let g=c.get(n[m]),x=g!==void 0?a[g]:null;if(x===null){let k=Rt(
_,a[p]);xt(k,r[m]),h[m]=k}else h[m]=xt(x,r[m]),Rt(_,a[p],x),a[g]=null;m++}else ye(a[u]),u--;else ye(a[p]),p++;for(;m<=v;){let g=Rt(_,h[v+1]);xt(g,r[m]),h[m++]=g}for(;p<=u;){let g=a[p++];g!==null&&ye(g)}return this.ut=n,$e(_,h),lt}})});var qi=at(()=>{Yi()});var Xi,Ji=at(()=>{Xi="data:font/woff2;base64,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"});var Zi,Qi=at(()=>{_e();Zi=Re`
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
    --pt: var(--husly-top, 18px);
    --px: 14px;
    --ml: calc(var(--px) + var(--sl, 0px));
    --mr: calc(var(--px) + var(--sr, 0px));
    padding: var(--pt) var(--mr) calc(92px + env(safe-area-inset-bottom)) var(--ml);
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
    padding: 4px calc(6px + var(--safe-area-inset-right, env(safe-area-inset-right, 0px))) calc(4px + env(safe-area-inset-bottom) * 0.6)
      calc(6px + var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));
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
  .contract .list + .newtariff {
    margin-top: 12px;
  }
  .mnav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .mname {
    height: 42px;
    padding: 0 12px;
    font-size: 17px;
    font-weight: 600;
  }
  .dlg .years {
    margin-top: 4px;
  }
  .dlg .months {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin: 12px 0 10px;
  }
  .months button {
    text-align: center;
    height: 46px;
    border-radius: 12px;
    border: 1px solid var(--line);
    font-size: 14px;
    font-weight: 500;
  }
  .months button[aria-pressed="true"] {
    background: var(--accbg);
    border-color: transparent;
    color: var(--acc);
  }
  .months button:disabled {
    opacity: 0.35;
  }
  .mnav .rnd:disabled {
    opacity: 0.3;
  }
  .read .lnk {
    margin-left: 8px;
    padding: 8px 4px;
    margin-block: -8px;
    font-size: 13px;
  }
  .lnk {
    color: var(--acc);
    font-weight: 600;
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
  .meterbox .facts.three {
    grid-template-columns: repeat(3, auto);
    justify-content: space-between;
  }
  .facts button {
    text-align: left;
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
    padding: 14px max(14px, var(--safe-area-inset-right, env(safe-area-inset-right, 0px))) calc(20px + env(safe-area-inset-bottom))
      max(14px, var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));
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
    --pt: 22px;
    --px: 24px;
    --ml: var(--px);
    padding: var(--pt) var(--mr) 36px var(--ml);
  }
  :host([size="m"]) .app,
  :host([size="l"]) .app {
    display: grid;
    grid-template-columns: calc(76px + var(--sl, 0px)) minmax(0, 1fr);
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
    padding: 14px 6px 14px calc(6px + var(--sl, 0px));
    border-top: 0;
    border-right: 1px solid var(--line);
    box-shadow: none;
    overflow-y: auto;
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
    --pt: 24px;
    --px: 32px;
    --ml: var(--px);
    padding: var(--pt) var(--mr) 40px var(--ml);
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
  /* The middle of the chevron is at the middle of the letters, in any font size */
  .pil {
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-left: 6px;
    vertical-align: calc(0.33em - 6px);
    fill: none;
    stroke: var(--mut);
    stroke-width: 1.7;
    transition: transform 0.2s;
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
  main > .rh {
    gap: 12px;
  }
  main > .rh > .grow {
    align-content: start;
  }
  /* The back button is centred on the title, which starts at the same height on every page */
  .rh > .rnd {
    flex: none;
    margin-top: -4px;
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
  details[open] > summary::after {
    transform: rotate(-135deg);
    margin-bottom: -4px;
  }
  summary ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  details.card.fold {
    padding: 0 12px;
    margin-top: 14px;
  }
  :host([size="l"]) details.card.fold {
    margin-top: 0;
  }
  /* The first one sits right below its heading, like any other card */
  .over > .head + .u > .fold {
    margin-top: 0;
  }
  :host([size="l"]) .over > .u + .u > details.card.fold {
    margin-top: 14px;
  }
  .fold > summary {
    min-height: 56px;
    color: var(--ink);
  }
  .fold > summary > ha-icon {
    color: var(--mut);
  }
  .fold > .list {
    border-top: 1px solid var(--line);
    padding: 0 0 6px;
  }
  .fold > .list > :first-child {
    border-top: 0;
  }
  .sub {
    border-top: 1px solid var(--line);
  }
  .sub > summary {
    color: var(--ink);
    font-weight: 500;
  }
  .sub > .row {
    padding-left: 12px;
  }
  /* Groups of pages that can be shortcuts */
  .links > summary {
    gap: 12px;
    min-height: 52px;
  }
  .links > summary ha-icon {
    color: var(--mut);
  }
  .links > summary span {
    flex: 1;
  }
  .links > summary em {
    font-style: normal;
    font-size: 12.5px;
    font-weight: 400;
    color: var(--mut);
  }
  .links > .row {
    padding-left: 0;
  }
  .shortcuts {
    scroll-margin-top: calc(var(--top, 0px) + 88px);
  }
  .shortcuts .sorter {
    margin: 10px 0 0;
  }
  .shortcuts .add.wide {
    margin: 10px 0 12px;
  }
  .chc {
    border-top: 1px solid var(--line);
    padding-bottom: 12px;
  }
  .chc:first-child {
    border-top: 0;
  }
  .chc > .row,
  .chc + .row {
    border-top: 0;
  }
  .chc + .row {
    border-top: 1px solid var(--line);
  }
  .chc > .opts.one {
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  }
  .chc.isopen > .row .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .fold .hint {
    margin: 12px 0 4px;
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
    flex: none;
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
  /* Dialogs with a text field are at the top on phones, above the keyboard */
  :host([size="s"]) .scrim.top {
    --space: calc(12px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
    place-items: start center;
    padding-top: var(--space);
    top: var(--free-top, 0px);
  }
  :host([size="s"]) .scrim.top > * {
    max-height: calc(var(--free, 100dvh) - var(--space) - 12px);
    overflow-y: auto;
    box-sizing: border-box;
  }
  :host([size="s"]) .scrim.top > .pick {
    overflow: hidden;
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
    padding: 4px 12px;
  }
  .contract .list {
    padding: 0;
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
    margin-top: 2px;
    white-space: normal;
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
  .newtariff .filter {
    margin-top: 12px;
  }
  .inn output {
    min-width: 96px;
    height: 44px;
    box-sizing: border-box;
    border-radius: 11px;
    border: 1px dashed var(--line);
    color: var(--mut);
    font-size: 15px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 10px;
  }
  .inn.supplier input {
    width: 158px;
    text-align: left;
  }
  .newtariff a {
    color: var(--acc);
    text-decoration: underline;
  }
  .newtariff .both {
    margin: 14px 0 8px;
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
    width: 248px;
    padding: 6px;
    border-radius: 16px;
    background: var(--card);
    border: 1px solid var(--line);
    box-shadow: 0 14px 40px rgb(0 0 0/0.45);
    max-height: calc(100dvh - 190px);
    overflow-y: auto;
    overscroll-behavior: contain;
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
  .menu > div {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px solid var(--line);
  }
  .menu .who {
    min-height: 62px;
    font-size: 14.5px;
  }
  .menu .who span {
    min-width: 0;
  }
  .menu .who b,
  .menu .who small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu .who b {
    font-weight: 600;
  }
  .menu .who small {
    margin-top: 1px;
    font-size: 12.5px;
    font-weight: 400;
    color: var(--mut);
  }
  .menu .who > ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .menu .pic {
    flex: none;
    width: 40px;
    height: 40px;
    margin-left: -4px;
    border-radius: 50%;
    overflow: hidden;
    display: grid;
    place-items: center;
    background: var(--accbg);
    color: var(--acc);
    font-style: normal;
    font-size: 14px;
    font-weight: 650;
  }
  .menu .pic img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .menu .pic span {
    flex: none;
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
  .menu em.quiet {
    color: var(--mut);
    background: var(--soft);
  }
  /* The profile picture and "Done" stay in the same place on every page */
  main > header {
    min-height: 48px;
    align-items: flex-start;
  }
  /* The title, the pencil and the picture stay in place. The background fades into the page */
  main > header {
    position: sticky;
    z-index: 3;
    top: var(--top, var(--header-height, 0px));
    margin: calc(-1 * var(--pt)) calc(-1 * var(--mr)) 8px calc(-1 * var(--ml));
    padding: var(--pt) var(--mr) 6px var(--ml);
    background: var(--bg);
  }
  main > header::after {
    content: "";
    position: absolute;
    inset: 100% 0 auto;
    height: 10px;
    background: linear-gradient(var(--bg), transparent);
    pointer-events: none;
  }
  main > header:has(.menu) {
    z-index: 6;
  }
  main :focus-visible {
    scroll-margin-top: calc(var(--top, 0px) + 88px);
  }
  /* The picture and the pencil are centred on the title */
  main > header > .crn {
    margin-top: -7px;
  }
  .crn {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }
  .fin {
    height: 46px !important;
    margin-right: 0 !important;
  }
  .pen {
    width: 40px;
    height: 40px;
    margin: -10px 0 -10px -4px;
    background: none !important;
    border: 0 !important;
  }
  .pen ha-icon {
    color: var(--mut);
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .ownwrap {
    display: grid;
    gap: 22px;
    grid-template-columns: minmax(0, 1fr);
  }
  .own .stack,
  .own > .card,
  .own > .lights,
  .own > .cams {
    margin-bottom: 10px;
  }
  .avis .avl {
    overflow-y: auto;
    max-height: min(56vh, 460px);
    padding: 0 16px;
  }
  .avis .kn2 {
    margin: 0;
    padding: 12px 16px 16px;
  }
  .avis .kn2.alle {
    grid-template-columns: 1fr;
    padding-bottom: 0;
  }
  .avis .kn2 .pill {
    flex: 1;
    justify-content: center;
  }
  .avis .avl .list {
    padding: 0;
  }
  .avis .avl .row {
    padding-left: 0;
    padding-right: 0;
  }
  .dlg.pick .res p.hint {
    font-size: 13px;
    font-weight: 400;
    line-height: 1.45;
    margin: 10px 0;
  }
  .card.list + .hint {
    margin-bottom: 10px;
  }
  .toast button + button {
    margin-left: 6px;
  }
  .avis .deep {
    padding-left: 0;
  }
  .deep {
    padding-left: 16px;
  }
  .deep .grow b {
    font-weight: 500;
  }
  :host([size="l"]) .subpage .own > *,
  :host([size="l"]) .subpage .grp2 {
    max-width: 680px;
  }
  .grp2 {
    margin-top: 14px;
  }
  .add.wide + .hint {
    margin-top: 20px;
  }
  .add.sect {
    margin-top: 32px;
  }
  .icf {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .icf input {
    flex: 1;
    min-width: 0;
  }
  .icg {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
    gap: 4px;
    max-height: 144px;
    overflow-y: auto;
    margin-top: 4px;
  }
  .icg button {
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--mut);
  }
  .icg button:hover {
    background: var(--soft);
  }
  .icg button[aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
  }
  .fe.sw {
    display: flex;
    align-items: center;
    justify-content: space-between;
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
  .sorter + .hint,
  .card.list + .hint {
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
    box-sizing: border-box;
    width: max-content;
    display: flex;
    align-items: center;
  }
  .toast button {
    flex: none;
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
  :host {
    margin-inline: calc(-1 * var(--pull-l, 0px)) calc(-1 * var(--pull-r, 0px));
  }
  /* The empty area next to the page on a phone on its side */
  .app::before,
  .app::after {
    content: "";
    position: fixed;
    z-index: 4;
    inset: 0 auto 0 0;
    width: var(--strip-l, 0px);
    background: var(--bg);
  }
  .app::after {
    inset: 0 0 0 auto;
    width: var(--strip-r, 0px);
  }
  :host([size="m"]) .app::before,
  :host([size="l"]) .app::before {
    background: var(--card);
  }
  /* A phone on its side */
  @media (max-height: 460px) {
    :host([size="m"]) main,
    :host([size="l"]) main {
      --pt: 14px;
    }
    :host([size="m"]) nav,
    :host([size="l"]) nav {
      gap: 2px;
      /* The first button stays inside the round corner of the screen */
      padding-block: 18px calc(4px + env(safe-area-inset-bottom));
    }
    :host([size="m"]) nav button,
    :host([size="l"]) nav button {
      height: 52px;
    }
  }
`});var ts,es=at(()=>{ts={"Name here":"Navn her","Room here":"Rom her","Only affects this dashboard. Leave the name empty to use the one from Home Assistant.":"Gjelder bare dette dashboardet. Tomt navn henter navnet fra Home Assistant.",Save:"Lagre",Reset:"Tilbakestill",Cancel:"Avbryt","Indoor climate":"Inneklima","Open|verb":"Åpne","in Home Assistant":"i Home Assistant",Lowest:"Lavest",Highest:"Høyest","Change|noun":"Endring","Drag the blind to set its height.":"Dra i duken for å stille høyden.",
"More settings":"Flere innstillinger","Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.":"Dra i duken for å stille høyden. «Åpne alle» åpner til {0} % med ett trykk, og helt med tre.","Open all":"Åpne alle","Close all":"Lukk alle","Loading history.":"Henter historikk.","No history stored for this day.":"Ingen lagret historikk for dette døgnet.",Temperature:"Temperatur",Target:"Ønsket","Power or running":"Effekt eller drift","Turn on":"Slå \
på","Cheapest {0} to {1}, {2} {cur}":"Billigst kl. {0} til {1}, {2} {cur}","Same price all day":"Samme pris hele døgnet","Covered by":"Dekket av","from {0} to":"kl. {0} til",spot:"spot",at:"kl.",Average:"Snitt","Cheapest{0} {1} to {2}, {3} {cur} on average":"Billigst{0} kl. {1} til {2}, {3} {cur} i snitt","Same price all day with Norgespris.":"Samme pris hele døgnet med Norgespris.",Details:"Detaljer","Power now":"Strøm nå","{sub}/kWh":"{sub}/kWh","New price":"Ny pris","Valid from":"Gjelder\
 fra","Waste collection":"Søppeltømming","Mail delivery":"Post i postkassen",Off:"Av",Floors:"Etasjer","Sort by":"Sorter etter",Run:"Kjør",battery:"batteri","Show in Home Assistant":"Vis i Home Assistant","done around":"ferdig ca. kl.",Zones:"Soner",Zone:"Sone","Usage per day":"Forbruk per dag","Recent runs":"Siste kjøringer","No runs in the last week.":"Ingen kjøringer siste uke.","runs in the last week":"kjøringer siste uke",Settings:"Innstillinger","Stop the program":"Stopp programmet",
Add:"Legg til","Showing 60 of {0}. Search to find more.":"Viser 60 av {0}. Søk for å finne flere.",Locate:"Finn",Twice:"To ganger",Clear:"Nullstill","Could not load the rooms from":"Fikk ikke hentet rommene fra",Weather:"Vær","The numbers below the hours are precipitation in mm.":"Tallene under timene er nedbør i mm.","Turn off indoors":"Slå av inne","Next 24 hours":"Neste døgn",Home:"Hjem","Empty sections, such as “Now playing” when nothing is playing, are not shown.":"Tomme seksjoner\
, som «Spilles nå» når ingenting spilles, vises ikke.",Lights:"Lys","Change the order of the rooms on Home.":"Rekkefølgen på rommene endrer du på Hjem.",Humidity:"Luftfuktighet","Last 24 hours":"Siste 24 timer","The same order is used on Home and Lights.":"Samme rekkefølge brukes på Hjem og Lys.","One tap opens to {0}%, three taps open fully.":"Ett trykk åpner til {0} %, tre trykk åpner helt.",Total:"Sum","Same usage with":"Samme forbruk med","Supplier markup":"Påslag fra strømselskap\
et","Not set":"Ikke lagt inn",Set:"Legg inn","Calculating the cost.":"Regner ut kostnaden.","Average of the three peaks":"Snitt av de tre toppene","Tier {0} to {1} kW, {2} {cur}/month":"Trinn {0} til {1} kW, {2} {cur}/mnd","A new daily peak of {0} kWh/h adds {1} {cur}":"En ny døgntopp på {0} kWh/h gir {1} {cur} mer","Capacity tier limit":"Grense for effekttrinnet","Open doors are always shown first.":"Åpne dører vises alltid øverst.","Also sets the order of the quick actions on Home.":"Styr\
er også rekkefølgen på hurtigvalgene på Hjem.","“Done” sets the date to today and restarts the count.":"«Utført» setter datoen til i dag og starter tellingen på nytt.","Done|task":"Utført","Only shown to administrators.":"Vises bare for administratorer.",Show:"Vis","Add device":"Legg til enhet",Undo:"Angre",Close:"Lukk","Indoor climate, {0}":"Inneklima, {0}",Period:"Periode","Change name or room, {0}":"Endre navn eller rom, {0}","Move {0} up":"Flytt {0} opp","Move {0} down":"Flytt {\
0} ned","Trend in {0}":"Utvikling i {0}","Turn {0} {1}":"Slå {0} {1}","{0} in Home Assistant":"{0} i Home Assistant","{0}, position":"{0}, åpning","{0} percent open":"{0} prosent åpen","Open all blinds to {0} percent. Tap three times to open fully.":"Åpne alle rullegardiner til {0} prosent. Trykk tre ganger for å åpne helt.","Close all blinds":"Lukk alle rullegardiner","Temperature over time":"Temperatur over tid","Previous day":"Forrige døgn","Lower temperature, {0}":"Senk temperatur, {0\
}","Raise temperature, {0}":"Øk temperatur, {0}","Operating mode":"Driftsmodus","Lower temperature":"Senk temperatur","Raise temperature":"Øk temperatur","Electricity price per hour":"Strømpris per time","{0}: {1} {cur}":"kl. {0}: {1} {cur}","Delete grid tariff from {0}":"Slett nettleie fra {0}","Government scheme":"Statlig ordning","Open {0}":"Åpne {0}","Lights in {0}":"Lys i {0}",Previous:"Forrige","Play or pause":"Spill eller pause",Next:"Neste","Choose view":"Velg visning",Less:"Mindre",
More:"Mer","{0}, {1}. Show details":"{0}, {1}. Vis detaljer","{0}, power":"{0}, strøm","Volume, {0}":"Volum, {0}","{0}. Show details":"{0}. Vis detaljer","Previous, {0}":"Forrige, {0}","Next, {0}":"Neste, {0}","Search by name or ID":"Søk på navn eller ID","Add {0}":"Legg til {0}","Weather: {0}":"Vær: {0}",Back:"Tilbake","Map of {0}, open full size":"Kart over {0}, åpne i full størrelse",Rooms:"Rom","Hour by hour":"Time for time","Next 24 hours, hour by hour":"Neste døgn, time for time","{\
0}, menu{1}":"{0}, meny{1}","Profile menu":"Profilmeny","Show {0} on Home":"Vis {0} på Hjem","Filter lights":"Filtrer lys","All lights, {0}":"Alle lys, {0}","Show indoor climate over time, {0}":"Vis inneklima over tid, {0}","Remove {0}":"Fjern {0}","Filter by status":"Filtrer på status","All lights in {0}":"Alle lys i {0}","Main menu":"Hovedmeny","{0}, from Home Assistant":"{0}, fra Home Assistant","{0} is hidden":"{0} er skjult","{0} was added":"{0} er lagt til","{0} is shown again":"{0} vise\
s igjen","{0} was removed":"{0} er fjernet","Opening the blinds to {0}%":"Åpner rullegardinene til {0} %","{0}% open":"{0} % åpen","To {0}%":"Til {0} %","{0}":"kl. {0}","target {0}°":"ønsket {0}°","24 hours to {0} {1}":"Døgnet til {0} kl. {1}","{0} hours":"{0} timer","{0} min":"{0} min","{0} {cur}":"{0} {cur}",", now {0}°":", {0}° nå","{0} to {1}":"Kl. {0} til {1}","{0} covers":"{0} dekker","Lowest, {0}":"Lavest, kl. {0}","Highest, {0}":"Høyest, kl. {0}","Delete the grid tariff valid f\
rom {0}?":"Slette nettleien som gjelder fra {0}?","Tier {0} to {1} kW":"Trinn {0} til {1} kW","In {0} days":"Om {0} dager","Electricity {0} {cur} per kilowatt hour{1}":"Strøm {0} {cur} per kilowattime{1}","Next mail: {0}":"Neste post: {0}","Waste collection {0}: {1}":"Søppeltømming {0}: {1}","{0} is cleaning":"{0} støvsuger","{0} doors or windows open":"{0} dører eller vinduer åpne","{0} lights on":"{0} lys på","{0} low battery":"{0} lavt batteri","{0} on":"{0} på","{0} is on":"{0} er på",
"Weather, {0}":"Været: {0}","{0} degrees":"{0} grader","{0} {cur}/kWh":"{0} {cur}/kWh","Using {0} W now":"Bruker {0} W nå","Unlock {0}?":"Låse opp {0}?","Open {0}?":"Åpne {0}?","Close {0}?":"Lukke {0}?","Shut {0}?":"Stenge {0}?","now {0}°":"{0}° nå","On, {0}%":"På, {0} %","On, target {0}%":"På, ønsket {0} %","{0} h {1} min left":"{0} t {1} min igjen","{0} min left":"{0} min igjen","Turn off {0}?":"Slå av {0}?","{0} h{1}":"{0} t{1}"," of {0}°":" av {0}°"," to {0}":" til {0}","Stop th\
e program on {0}?":"Stoppe programmet på {0}?","{0} h {1} min":"{0} t {1} min","done around {0}":"ferdig ca. {0}","{0} {1} in use":"{0} {1} i bruk","{0} kWh last 24 hours":"{0} kWh siste døgn","since {0}":"siden {0}","ink {0}%":"blekk {0} %","Used in {0} {1}":"Brukes i {0} {1}","Add to {0}":"Legg til i {0}","{0}° to {1}°":"{0}° til {1}°","Gusts {0} m/s":"Vindkast {0} m/s","Dry {0}":"Opphold {0}","{0} and {1}":"{0} og {1}","{0}{1}":"kl. {0}{1}","{0} until around {1}":"{0} til ca. {1}","{0} \
from around {1}":"{0} fra ca. {1}","Start {0} in the whole house?":"Starte {0} i hele huset?","Vacuum {0}{1}?":"Støvsuge {0}{1}?","Start in {0} rooms":"Start i {0} rom","{0} hours left":"{0} timer igjen",", {0}° outside":", {0}° ute","{0} of {1} on":"{0} av {1} på","{0}{1} {cur}":"{0}{1} {cur}","{0} kWh, {1} {sub} on average":"{0} kWh, {1} {sub} i snitt","{0}, {1} {sub}/kWh including taxes":"{0}, {1} {sub}/kWh med avgifter","{0} {1}":"{0} kl. {1}","Since {0}{1}":"Siden {0}{1}","Last changed \
by {0}":"Sist endret av {0}","Open: {0}":"Åpen: {0}","{0}: set to today":"{0}: satt til i dag","{0} days ago":"{0} dager siden","Turn on {0}?{1}":"Slå på {0}?{1}","Unavailable ({0})":"Uten kontakt ({0})","Hidden devices ({0})":"Skjulte enheter ({0})","Hidden with the eye in Edit. Press Show to choose where a device is shown again. Nothing is hidden in Home Assistant.":"Skjult med øyet i Rediger. Trykk Vis for å velge hvor en enhet skal vises igjen. Ingenting er skjult i Home Assistant.",Change:"\
Endre","Choose pages":"Velg sider","Shown as":"Vises som","Input field":"Skrivefelt","Plus and minus":"Pluss og minus",Overview:"Oversikt","Measures the power of":"Måler strømmen til","Only itself":"Bare seg selv","Power is measured by":"Strømmen måles av",Nothing:"Ingenting","Show the switch of the plug":"Vis bryteren til pluggen","Add to Locks":"Legg til i Låser","Anything that locks or closes something. Search to find all devices.":"Alt som låser eller stenger noe. Søk for å finne alle e\
nheter.","Counts as unlocked":"Teller som ulåst","Turn off {0} lights? Lights left out under Edit on Lights, such as outdoor lights, stay on.":"Slå av {0} lys? Lys som er holdt utenfor under Rediger på Lys, som utelys, blir stående på.","Garage doors and gates":"Garasjeporter og porter","Without a device":"Uten enhet","Not shown ({0})":"Ikke vist ({0})","Husly shows the main thing about each device. The rest is here, and can be shown in the room. Settings and diagnostics are found with Add \
device.":"Husly viser det viktigste ved hver enhet. Resten ligger her og kan vises i rommet. Innstillinger og diagnostikk finner du med Legg til enhet.","Sensors that look like doors or windows, but that Husly has left out.":"Sensorer som ligner på dører eller vinduer, men som Husly har utelatt.","Does not belong to a device":"Hører ikke til en enhet","Shown with the appliance":"Vises sammen med apparatet","Outdoor temperature":"Utetemperatur","Electricity price":"Strømpris","Whole house, po\
wer":"Hele huset, effekt","Only sensors in a format Husly can read are listed.":"Bare sensorer i et format Husly kan lese, vises her.",Sources:"Kilder","What Husly has found, or what you have chosen. Everything else is changed with the pencil on each page.":"Det Husly har funnet, eller det du har valgt. Alt annet endrer du med blyanten på hver side.","Not found":"Ikke funnet","From the weather service, {0}°":"Fra værtjenesten, {0}°","Find automatically":"Finn automatisk","The lights that are\
 turned off by “Turn off indoors”.":"Lysene som slås av med «Slå av inne».",Outdoors:"Utvendig","Outdoor shades are a group of their own, and are not part of “Open all” and “Close all”.":"Utvendig skjerming er en egen gruppe og er ikke med i «Åpne alle» og «Lukk alle».","No doors or windows are shown.":"Ingen dører eller vinduer vises.","Add to Usage":"Legg til i Forbruk","Power sensors are listed. Search to find other devices too.":"Effektmålere vises her. Søk for å finne \
andre enheter også.","Nothing more was found.":"Fant ikke flere.","Everything else":"Annet","Devices ({0})":"Enheter ({0})","Devices, {0} W":"Enheter, {0} W","No devices that measure power were found.":"Fant ingen enheter som måler effekt.","The order is used when you sort by “Custom order”.":"Rekkefølgen brukes når du sorterer etter «Egen rekkefølge».","Not chosen":"Ikke valgt",Choose:"Velg","Choose {0}":"Velg {0}","Only shown on {0}":"Vises bare på {0}","Where {0} is shown":"Hvor {\
0} vises","Choose where it is shown":"Velg hvor den vises","The room page":"Romsiden","Show {0} on {1}":"Vis {0} på {1}","Hide everywhere":"Skjul overalt","Show everywhere":"Vis overalt",Climate:"Klima",Energy:"Strøm",Security:"Sikkerhet","Clear|weather":"Klart",Sunny:"Sol","Partly cloudy":"Delvis skyet",Cloudy:"Skyet",Fog:"Tåke",Wind:"Vind","Windy and cloudy":"Vind og skyer",Rain:"Regn","Heavy rain":"Kraftig regn",Snow:"Snø",Sleet:"Sludd",Hail:"Hagl",Thunder:"Torden","Rain and thunder":"Reg\
n og torden","Extreme weather":"Ekstremvær","Electricity support":"Strømstøtte",Norgespris:"Norgespris",None:"Ingen","Now playing":"Spilles nå",Tomorrow:"I morgen","Power peaks this month":"Effekttopper denne måneden","Doors and security":"Dører og sikkerhet","Audio and video":"Lyd og bilde","Lowest first":"Lavest først","No smoke":"Ingen røyk",Smoke:"Røyk","Dry|surface":"Tørt","Water leak":"Vannlekkasje","No gas":"Ingen gass",Gas:"Gass","No CO":"Ingen CO","Carbon monoxide":"Kullos",Ready:"\
Klar","Delayed start":"Utsatt start",Running:"Kjører",Pause:"Pause","Needs attention":"Trenger tilsyn",Done:"Ferdig",Error:"Feil",Aborting:"Avbryter",Prewash:"Forvask","Pre-rinsing":"Forskyller","Main wash":"Hovedvask",Rinsing:"Skyller","Final rinse":"Siste skylling",Drying:"Tørker",Preheating:"Forvarmer","Auto 35 to 45°":"Auto 35 til 45°","Auto 45 to 65°":"Auto 45 til 65°","Auto 65 to 75°":"Auto 65 til 75°","Eco 50°":"Eco 50°","Intensive 70°":"Intensiv 70°","Short 60°":"Kort 60°",
"Quick 45°":"Hurtig 45°","Quick 65°":"Hurtig 65°","Glass 40°":"Glass 40°","Night wash":"Nattvask","Machine care":"Maskinpleie","Pre-rinse":"Forskylling","Hot air":"Varmluft","Hot air eco":"Varmluft eco","Hot air grilling":"Varmluftsgrill","Top and bottom heat":"Over- og undervarme","Top and bottom heat eco":"Over- og undervarme eco","Bottom heat":"Undervarme",Pizza:"Pizza","Large grill":"Stor grill","Small grill":"Liten grill",Preheat:"Forvarming","Slow cook":"Langtidssteking","Keep warm":"\
Holde varm",Defrost:"Tining","Intensive heat":"Intensivvarme",Microwave:"Mikrobølger",Docked:"I ladestasjonen",Vacuum:"Støvsuger","Returning to dock":"På vei til laderen",Idle:"Står stille","Needs help":"Trenger hjelp",Quiet:"Stille",Gentle:"Skånsom",Normal:"Normal",Turbo:"Turbo",Max:"Maks","Low|water":"Lite",Medium:"Middels","High|water":"Mye",Custom:"Tilpasset","The laser is blocked":"Laseren er blokkert","The bumper is stuck":"Støtfangeren sitter fast","The wheels are off the ground":"H\
julene er i løse luften","Clean the cliff sensors":"Rengjør fallsensorene","The main brush is stuck":"Hovedbørsten sitter fast","The side brush is stuck":"Sidebørsten sitter fast","The wheels are stuck":"Hjulene sitter fast",Stuck:"Sitter fast","The dustbin is missing":"Støvbeholderen mangler","The filter is wet or clogged":"Filteret er vått eller tett","The filter is clogged":"Filteret er tett","Low battery":"Lavt batteri","Not charging":"Lader ikke",Tilted:"Står skjevt","Cannot find the\
 dock":"Finner ikke laderen","In a no-go zone":"Står i en sperret sone","At a virtual wall":"Står ved en virtuell vegg","Clean the wall sensor":"Rengjør veggsensoren",Heating:"Varme",Heat:"Varme",Upkeep:"Vedlikehold",Offline:"Frakoblet",Cool:"Kjøle",Auto:"Auto","Dry|hvac":"Tørk",Fan:"Vifte",Disarmed:"Alarm av","Armed home":"Skallsikring på","Armed away":"Alarm på","Armed night":"Nattalarm på",Arming:"Alarm aktiveres","Waiting for code":"Venter på kode","Alarm triggered":"Alarm utløst",
Open:"Åpen",Closed:"Lukket",Opening:"Åpner",Closing:"Lukker",Locked:"Låst",Unlocked:"Ulåst",Locking:"Låser",Unlocking:"Låser opp",Jammed:"Blokkert",on:"på",Other:"Annet","Could not save the setup":"Fikk ikke lagret oppsettet","Using name and room from Home Assistant":"Henter navn og rom fra Home Assistant",Saved:"Lagret","Same as Home Assistant":"Som i Home Assistant","24 h":"24 t","7 d":"7 d","Could not change the label in Home Assistant":"Fikk ikke endret labelen i Home Assistant","No a\
rea":"Uten område",Now:"Nå","Loading history":"Henter historikk","No history stored for this period.":"Ingen lagret historikk for denne perioden.",On:"På","Opening the blinds fully":"Åpner rullegardinene helt",Stop:"Stopp",Blinds:"Rullegardiner","Closing the blinds":"Lukker rullegardinene","Outdoor shades":"Utvendig",running:"i drift","Use the arrow keys to read values":"Bruk piltastene for å lese av","This day":"Dette døgnet","Last 24 h":"Siste døgn",Outside:"Ute","Low and high":"Lavest \
og høyest",Runtime:"I drift","Approx.":"Omtrent","Heating|action":"Varmer",Cooling:"Kjøler",Defrosting:"Avriming",Low:"Lav","Medium low":"Middels lav","Medium high":"Middels høy",High:"Høy",Powerful:"Kraftig","Frost protection":"Frostsikring",Eco:"Øko",Away:"Borte","Idle|heating":"I ro",Program:"Program","electricity support":"strømstøtte","Spot price":"Spotpris","Spot price now":"Spotpris nå","Now, ":"Nå, "," ahead":" fremover","Norgespris, adjustment":"Norgespris, justering","Grid tar\
iff":"Nettleie",Markup:"Påslag","Choose the date the price is valid from":"Velg datoen prisen gjelder fra","All prices must be numbers":"Alle priser må være tall",Delete:"Slett",Current:"Gjelder nå","Energy charge":"Energiledd","{cur}/month":"{cur}/mnd","Your electricity contract":"Strømavtalen din","Fixed fee":"Fastbeløp","cheap compared to the rest of the day":"billig i forhold til resten av dagen","expensive compared to the rest of the day":"dyr i forhold til resten av dagen","about the\
 same as today's average":"omtrent som snittet i dag",Today:"I dag","No date":"Ingen dato","Cheap now":"Billig nå","Normal price":"Vanlig pris","Expensive now":"Dyrt nå","Per kWh":"Per kWh",", Norgespris":", Norgespris",Mail:"Post"," and ":" og ",Waste:"Søppel","needs help":"trenger hjelp","blind open":"gardin åpen","blinds open":"gardiner åpne","Heating now":"Varmer nå","Cooling now":"Kjøler nå"," high":" høy",Cameras:"Kameraer","Weather|card":"Været","around ":"ca. ","Nothing to show\
 here.":"Ingenting å vise her.",Motion:"Bevegelse","No motion":"Ingen bevegelse",Unavailable:"Uten kontakt",Unlock:"Lås opp",Lock:"Lås",Since:"Siden",since:"siden",Shut:"Stengt",Shutting:"Stenger","Shut|verb":"Steng",Mowing:"Klipper",Paused:"Satt på pause","Returning to dock|mower":"På vei til lading",Dock:"Til lading",Start:"Start",Electric:"Elektrisk","Heat pump":"Varmepumpe","High demand":"Høyt behov","door is open":"døren er åpen",Inactive:"Inaktiv","Turn off":"Slå av","Active|runni\
ng":"I gang","Selected program":"Valgt program",Door:"Dør",Salt:"Salt","Rinse aid":"Glansemiddel",Full:"Fullt","Nearly empty":"Snart tomt",Empty:"Tomt","Power now|appliance":"Effekt nå","Last 7 days":"Siste 7 dager",Yesterday:"I går","In progress":"Pågår","In use":"I bruk","Residual heat":"Restvarme","Refill salt":"Fyll på salt","Refill rinse aid":"Fyll på glansemiddel",zone:"sone",zones:"soner","Close|question":"Lukke",Printing:"Skriver ut",Stopped:"Stoppet","Sleep mode":"Hvilemodus",Processing:"\
Arbeider","Out of paper":"Tomt for papir","Water left":"Vann igjen","CO₂":"CO₂",Particulates:"Svevestøv","Not in use":"Ikke i bruk",Playing:"Spiller","Playing now":"Spiller nå",Play:"Spill","Checking automations":"Sjekker automasjoner",automation:"automasjon",automations:"automasjoner","Not used in any automations":"Brukes ikke i noen automasjoner",Active:"Aktiv",Disabled:"Deaktivert","Unavailable|state":"Utilgjengelig","No matches.":"Ingen treff.","Everything in this room is already shown\
.":"Alt i dette rommet vises allerede.","May be slippery":"Kan bli glatt","through tomorrow":"til og med i morgen","for the rest of the day":"resten av dagen",Precipitation:"Nedbør"," tomorrow":" i morgen",Charging:"Lader","To dock":"Til laderen",Resume:"Fortsett","Whole house":"Hele huset","The vacuum is unavailable.":"Støvsugeren er uten kontakt."," and $1":" og $1"," twice":" to ganger","Replace soon":"Bør byttes","Main brush":"Hovedbørste","Side brush":"Sidebørste",Sensors:"Sensorer","C\
lean soon":"Bør rengjøres","the house":"huset","Choose rooms":"Velg rom",Busy:"Opptatt nå","Choose rooms first":"Velg rom først",Suction:"Sugekraft","Mop water":"Vann på moppen","Last run":"Siste runde",Maintenance:"Vedlikehold","Nothing added yet. Use Add to show any entity from Home Assistant here.":"Ingenting er lagt til. Trykk Legg til for å vise en hvilken som helst enhet fra Home Assistant her.","No weather service found in Home Assistant.":"Fant ingen værtjeneste i Home Assistant.",
"Humidity|short":"Fukt",Sunrise:"Sol opp",Sunset:"Sol ned","tomorrow ":"i morgen ","Waiting for the forecast.":"Venter på prognosen."," Forecast from MET Norway.":" Værvarsel fra met.no, Meteorologisk institutt.","Coming days":"Dagene fremover","This dashboard is edited in its YAML file":"Dette dashboardet redigeres i YAML-filen",Sidebar:"Sidemeny",Notifications:"Varslinger","Profile settings":"Profilinnstillinger","Edit YAML":"Rediger YAML",Profile:"Profil",notification:"varsel",notifications:"\
varsler","Good night":"God natt","Good morning":"God morgen",Hello:"God dag","Good evening":"God kveld","Weather, energy, mail and waste":"Vær, strøm og post",Alerts:"Varsler","Mode and quick actions":"Modus og hurtigvalg","Alarm and locks":"Alarm og låser","Disarm the alarm?":"Slå av alarmen?","Home|alarm":"Hjemme","Arm home?":"Slå på skallsikring?","Arm the whole house?":"Slå på alarmen for hele huset?",Night:"Natt","Arm for the night?":"Slå på nattalarmen?",Alarm:"Alarm","Locks and \
garage":"Låser og port",Sections:"Seksjoner","Not shown":"Vises ikke"," On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below.":" På stor skjerm ligger varsler, vær, strøm, post, søppel og hurtigvalg alltid øverst, noen seksjoner til høyre for rommene, og strøm under.",All:"Alle","All lights are off.":"Alle lys er av.","No lights here.":"Ingen lys her.",Heaters:"Panelovner","Floor h\
eating":"Varmekabler","Main heating":"Hovedvarme",Heater:"Panelovn",Shades:"Solskjerming","Cost today":"Kostnad i dag","This month":"Denne måneden","Cost this month":"Kostnad måned",Usage:"Forbruk",Name:"Navn","Custom order":"Egen rekkefølge","Price and usage":"Pris og forbruk",Price:"Pris","Controlled by the electricity price":"Styres av strømprisen","Overridden, controlled manually":"Overstyrt, styres manuelt",Meter:"Måler","Cost so far":"Kostnad så langt","Your bill so far":"Regningen s\
å langt","Electricity at spot price":"Strøm til spotpris","Markup and fixed fee":"Påslag og fastbeløp","Grid tariff, energy":"Nettleie, energiledd","Grid tariff, capacity":"Nettleie, kapasitetsledd","Close to the next tier":"Nær neste trinn","To the next tier":"Til neste trinn",Contract:"Avtale",today:"i dag",yesterday:"i går","The door is open":"Døren er åpen","The door is closed":"Døren er lukket","Open the garage door?":"Åpne garasjeporten?","Close the garage door?":"Lukke garasjepo\
rten?",Status:"Status",Doors:"Dører",Detectors:"Varslere",Mode:"Modus",Modes:"Moduser","Add mode":"Legg til modus","No modes added.":"Ingen moduser er lagt til.",Scenes:"Stemninger",Tasks:"Oppgaver","Not recorded":"Ikke registrert",Batteries:"Batterier",Critical:"Kritisk","Low|battery":"Lavt",OK:"OK",batteries:"batterier","Lowest level":"Lavest nivå","Highest level":"Høyest nivå","No batteries with this status.":"Ingen batterier med denne statusen.",Added:"Lagt til","Add to Other":"Legg til \
i Annet",Groups:"Grupper",Admin:"Admin",Tools:"Verktøy","Add to Admin":"Legg til i Admin"," The Zigbee network will be opened to new devices.":" Zigbee-nettet åpnes for nye enheter.","Does not exist in Home Assistant":"Finnes ikke i Home Assistant",Appliances:"Apparater",Camera:"Kamera",Devices:"Enheter",Trend:"Utvikling","Brightness outside":"Lysstyrke ute",Remove:"Fjern",Hide:"Skjul",Filter:"Filter",off:"av","No grid tariff added":"Ingen nettleie lagt inn","Prices are shown without grid tari\
ff.":"Prisene vises uten nettleie.","Enter the prices including VAT.":"Skriv inn prisene med mva.","Hide {0}? Husly will no longer warn you if it goes off.":"Skjule {0}? Husly varsler deg ikke lenger hvis den slår ut.","Alert on Home":"Varsle på Hjem","Edit page":"Rediger siden",Hidden:"Skjult",Room:"Rom","Nothing is hidden.":"Ingenting er skjult.","Unlocked locks":"Ulåste låser","Open doors and windows":"Åpne dører og vinduer","Lights that are on":"Lys som er på","Armed alarm":"Alarm som\
 er på","Show alert: {0}":"Vis varsel: {0}","Name, icon and room":"Navn, ikon og rom","Change {0}":"Endre {0}",Section:"Seksjon","Nothing here yet. Choose Edit page to add devices.":"Ingenting her ennå. Velg Rediger siden for å legge til enheter.","No devices yet.":"Ingen enheter ennå.","Add section":"Legg til seksjon","New section":"Ny seksjon","Change section":"Endre seksjon","For example Garden or Pets":"For eksempel Hage eller Kjæledyr","The name of the room is the name of the area in H\
ome Assistant.":"Romnavnet er navnet på området i Home Assistant.","The section was removed":"Seksjonen er fjernet",Icon:"Ikon",Suggestions:"Forslag","Show {0}":"Vis {0}",Locks:"Låser","Garage door":"Garasjeport","Smoke, water and gas":"Røyk, vann og gass","Turn off alerts for {0}? Husly will no longer warn you on Home.":"Slå av varsler for {0}? Husly varsler deg ikke lenger på Hjem.","{0} of {1} devices":"{0} av {1} enheter","All {0} devices":"Alle {0} enheter","Press a type to choose dev\
ice by device.":"Trykk på en type for å velge enhet for enhet.","{0} unlocked":"{0} ulåst","1 window open":"1 vindu åpent","{0} windows open":"{0} vinduer åpne","1 door open":"1 dør åpen","{0} doors open":"{0} dører åpne","Included in the alert":"Med i varselet","None right now.":"Ingen akkurat nå.","Choose devices":"Velg enheter","Show all":"Vis alle","{0} detectors triggered":"{0} varslere utløst","Open blinds and screens":"Åpne gardiner og skjermer","1 screen open":"1 skjerm åpen",
"{0} screens open":"{0} skjermer åpne","{0} blinds and screens open":"{0} gardiner og skjermer åpne","Lock all":"Lås alle","Turn off all":"Slå av alle","Grid tariff saved":"Nettleien er lagret","Choose the date the contract is valid from":"Velg datoen avtalen gjelder fra","Contract saved":"Avtalen er lagret","Change grid tariff from {0}":"Endre nettleie fra {0}","markup {0} {sub}/kWh":"påslag {0} {sub}/kWh","fixed fee {0} {cur}/month":"fastbeløp {0} {cur}/mnd","New contract":"Ny avtale","t\
he beginning":"starten","Change contract from {0}":"Endre avtale fra {0}","Delete contract from {0}":"Slett avtale fra {0}","Delete the contract {0}, valid from {1}?":"Slette avtalen {0}, gjeldende fra {1}?","Empty means from the beginning.":"Tom betyr fra starten.","Contracts and grid tariffs apply from their date until the next one, so earlier months are calculated with what you had then.":"Avtaler og nettleie gjelder fra datoen sin til den neste, så tidligere måneder regnes ut med det du hadd\
e da.",Cost:"Kostnad","Per day":"Per dag","Compared with {0}":"Mot {0}","{0} of {1} hours are missing in the history.":"{0} av {1} timer mangler i historikken.","There are no spot prices in the history for this month. The cost is still right with Norgespris.":"Historikken har ingen spotpriser for denne måneden. Kostnaden stemmer likevel med Norgespris.","The spot price is missing for {0} hours. That does not change the cost with Norgespris.":"Spotprisen mangler for {0} timer. Det endrer ikke ko\
stnaden med Norgespris.","The spot price is missing for {0} hours, which are calculated with the average price of the month.":"Spotprisen mangler for {0} timer, som er beregnet med snittprisen for måneden.","Electricity with Norgespris":"Strøm med Norgespris","No grid tariff has been added for this month.":"Det er ikke lagt inn nettleie for denne måneden.","No contract has been added for this month, so electricity support is used.":"Det er ikke lagt inn avtale for denne måneden, så strømstøtt\
e er brukt.","Previous month":"Forrige måned","Next month":"Neste måned","Loading the month.":"Henter måneden.","There is no usage in the history for this month.":"Det finnes ikke forbruk i historikken for denne måneden.","Add it":"Legg inn","Day by day":"Dag for dag","Month by month":"Måned for måned","Usage per month":"Forbruk per måned","The bill":"Regningen","Calculated from hourly usage and price. Your bill may differ slightly.":"Beregnet fra forbruk og pris per time. Regningen din k\
an avvike litt.","Power peaks":"Effekttopper","Choose month":"Velg måned","Choose month, {0}":"Velg måned, {0}",Year:"År","Open|month":"Åpne","{0} to {1}|dates":"{0} til {1}","Until {0}":"Til {0}","From {0}":"Fra {0}",now:"nå","{0} {sub} with taxes":"{0} {sub} med avgifter","{0} to {1} {sub} with taxes":"{0} til {1} {sub} med avgifter",Supplier:"Leverandør",Optional:"Valgfritt","Enter the prices from your grid company including VAT, without the public taxes below.":"Skriv inn prisene fra n\
ettselskapet med mva, uten de offentlige avgiftene under.","Electricity tax":"Forbruksavgift","Changed during the period":"Endret i perioden","Energy fund (Enova)":"Energifondet (Enova)","Sum with taxes":"Sum med avgifter",Updates:"Oppdateringer","Shortcuts in the menu":"Snarveier i menyen","Choose what is shown in the menu under your picture. Each user only sees the pages they have access to.":"Velg hva som vises i menyen under bildet ditt. Hver bruker ser bare sidene de har tilgang til.",Shortcuts:"\
Snarveier","{0} of {1}":"{0} av {1}","Change shortcuts":"Endre snarveier","Add your own shortcut":"Legg til egen snarvei","New shortcut":"Ny snarvei","Change shortcut":"Endre snarvei","The shortcut was removed":"Snarveien er fjernet",Address:"Adresse","For example Router":"For eksempel Ruter","Opens {0}":"Åpner {0}","A web address, or a page in Home Assistant that starts with /. Web addresses open in a new tab.":"En nettadresse, eller en side i Home Assistant som starter med /. Nettadresser åpn\
es i ny fane.","This address can not be opened. Use a web address, or a page in Home Assistant that starts with /.":"Denne adressen kan ikke åpnes. Bruk en nettadresse, eller en side i Home Assistant som starter med /.",Dashboards:"Dashboard","Apps and integrations":"Apper og integrasjoner","Other pages in the sidebar":"Andre sider i sidemenyen","Devices and automations":"Enheter og automasjoner",System:"System","Developer tools":"Utviklerverktøy",Connections:"Tilkoblinger",Calendar:"Kalender",
History:"Historikk",Activity:"Aktivitet",Map:"Kart",Media:"Medier","To-do lists":"Gjøremål",Entities:"Entiteter",Helpers:"Hjelpere",Integrations:"Integrasjoner",Automations:"Automasjoner",Scripts:"Skript",Blueprints:"Maler",Areas:"Områder",Labels:"Etiketter",Logs:"Logger",Repairs:"Reparasjoner",Backups:"Sikkerhetskopier",Apps:"Apper",People:"Personer",Network:"Nettverk",Storage:"Lagring",Hardware:"Maskinvare",About:"Om",States:"Tilstander",Actions:"Handlinger",Templates:"Jinja-maler",Events:"\
Hendelser",Statistics:"Statistikk","Taxes include VAT and come from Public rates below.":"Avgiftene er med mva og kommer fra Offentlige satser under.","Choose the date the rates are valid from":"Velg datoen satsene gjelder fra","Rates saved":"Satsene er lagret","Public rates":"Offentlige satser","New rates":"Nye satser","These rates are from {0}. Check if they have changed.":"Satsene er fra {0}. Sjekk om de er endret.","Electricity tax {0}, Enova {1}":"Forbruksavgift {0}, Enova {1}","Support abo\
ve {0}":"Strømstøtte over {0}","Norgespris {0}":"Norgespris {0}","Entered by you":"Lagt inn selv","Change rates from {0}":"Endre satser fra {0}","Delete rates from {0}":"Slett satser fra {0}","Delete the rates valid from {0}?":"Slette satsene som gjelder fra {0}?","Enter the rates including VAT. Some sources show them without, and then you multiply by 1.25.":"Skriv inn satsene med mva. Noen kilder viser dem uten, og da ganger du med 1,25.","Support above":"Strømstøtte over","Covers 90% above\
 this":"Dekker 90 % over dette","Hide earlier rates":"Skjul tidligere satser","Show earlier rates":"Vis tidligere satser","In øre per kWh including VAT. New rates come with updates of Husly, or you can enter them yourself.":"I øre per kWh med mva. Nye satser kommer med oppdateringer av Husly, eller du kan legge dem inn selv.","Sources:":"Kilder:"}});function as(_,t){let e=[ht,xe,kt,Wt].join(),s=String(t??_?.language??"en").toLowerCase(),a=s.split("-")[0];ht=ti[is[a]??a]?is[a]??a:"en",xe=ht==="en"?_?.config?.country==="US"?"en-US":"en-GB":ht==="nb"?"nb-NO":s;let r=_?.config?.currency??"EUR";return kt=["NOK","SEK","DKK"].includes(r)?"kr":new Intl.NumberFormat("en",{style:"currency",currency:r,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(n=>n.type==="currency")?.value??r,ss=Hs[r]??"ct",Wt=_?.locale?.time_format==="12",e!==[ht,xe,kt,Wt].
join()}function i(_,...t){let e=ti[ht]?.[_]??_.split("|")[0];return(rs()?e.replace(/(\{\d+\}) \{cur\}/g,"{cur}$1"):e).replace(/\{(\d+|cur|sub)\}/g,(s,a)=>a==="cur"?kt:a==="sub"?ss:t[a]??"")}function ns(_){for(let[t,e]of Object.entries(ti[ht]??{}))if(e===_)return t.split("|")[0];return _}var ti,is,Hs,ht,xe,kt,ss,Wt,rs,V,vt,_t,rt,Qt,It,Tt,nt,Dt,ei=at(()=>{es();ti={nb:ts},is={no:"nb",nn:"nb"},Hs={NOK:"øre",SEK:"öre",DKK:"øre",EUR:"ct",USD:"¢",GBP:"p"},ht="en",xe="en-GB",kt="kr",ss="øre",Wt=!1;
rs=()=>ht==="en"&&kt!=="kr";V=()=>xe,vt=()=>kt,_t=_=>rs()?`${kt}${_}`:`${_} ${kt}`,rt=()=>ht==="nb"?" %":"%",Qt=_=>ht===_,It=_=>String(_).padStart(2,"0"),Tt=(_,t)=>Wt?`${_%12||12}:${It(t)} ${_<12?"am":"pm"}`:`${It(_)}${ht==="nb"?".":":"}${It(t)}`,nt=_=>Wt?`${_%12||12} ${_%24<12?"am":"pm"}`:ht==="nb"?It(_):`${It(_)}:00`,Dt=_=>Wt?`${_%12||12}${_%24<12?"a":"p"}`:It(_)});function ci(){ke=[["home",i("Home"),"mdi:home-variant"],["lights",i("Lights"),"mdi:lightbulb-variant"],["climate",i("Climate"),"mdi:thermometer"],["energy",i("Energy"),"mdi:lightning-bolt"],["security",i("Security"),"mdi:shield-home"],["more",i("More"),"mdi:dots-horizontal"]],wt={"clear-night":[i("Clear|weather"),"mdi:weather-night"],sunny:[i("Sunny"),"mdi:weather-sunny","sun"],partlycloudy:[i("Partly cloudy"),"mdi:weather-partly-cloudy","sun"],cloudy:[i("Cloudy"),"mdi:weather-cloudy"],fog:[i("F\
og"),"mdi:weather-fog"],windy:[i("Wind"),"mdi:weather-windy"],"windy-variant":[i("Windy and cloudy"),"mdi:weather-windy-variant"],rainy:[i("Rain"),"mdi:weather-rainy","wet"],pouring:[i("Heavy rain"),"mdi:weather-pouring","wet"],snowy:[i("Snow"),"mdi:weather-snowy","wet"],"snowy-rainy":[i("Sleet"),"mdi:weather-snowy-rainy","wet"],hail:[i("Hail"),"mdi:weather-hail","wet"],lightning:[i("Thunder"),"mdi:weather-lightning","sun"],"lightning-rainy":[i("Rain and thunder"),"mdi:weather-lightning-rainy","\
wet"],exceptional:[i("Extreme weather"),"mdi:alert-outline","sun"]},Ut={support:i("Electricity support"),norgespris:i("Norgespris"),none:i("None")},ai={[i("Rooms")]:"mdi:floor-plan",[i("Lights")]:"mdi:lightbulb-outline",[i("Heating")]:"mdi:radiator",[i("Shades")]:"mdi:roller-shade",[i("Trend")]:"mdi:chart-line",[i("Now playing")]:"mdi:music",[i("Vacuum")]:"mdi:robot-vacuum",[i("Cameras")]:"mdi:cctv",[i("Heaters")]:"mdi:radiator",[i("Floor heating")]:"mdi:heating-coil",[i("Blinds")]:"mdi:roller-s\
hade",[i("Tomorrow")]:"mdi:calendar-arrow-right",[i("Power peaks this month")]:"mdi:chart-bar",[i("Devices")]:"mdi:devices",[i("Doors and security")]:"mdi:shield-home-outline",[i("Appliances")]:"mdi:power-plug-outline",[i("Sensors")]:"mdi:motion-sensor",[i("Audio and video")]:"mdi:speaker",[i("Camera")]:"mdi:cctv",[i("Lowest first")]:"mdi:sort-ascending"},ot={smoke:[i("No smoke"),i("Smoke"),"mdi:smoke-detector-variant"],moisture:[i("Dry|surface"),i("Water leak"),"mdi:water-alert"],gas:[i("No gas"),
i("Gas"),"mdi:gas-cylinder"],carbon_monoxide:[i("No CO"),i("Carbon monoxide"),"mdi:molecule-co"]},ie={inactive:i("Off"),ready:i("Ready"),delayedstart:i("Delayed start"),run:i("Running"),pause:i("Pause"),actionrequired:i("Needs attention"),finished:i("Done"),error:i("Error"),aborting:i("Aborting")},Oe={prewash:i("Prewash"),prerinse:i("Pre-rinsing"),mainwash:i("Main wash"),rinse:i("Rinsing"),intermediaterinse:i("Rinsing"),finalrinse:i("Final rinse"),drying:i("Drying"),preheat:i("Preheating")},ri={
auto1:i("Auto 35 to 45°"),auto2:i("Auto 45 to 65°"),auto3:i("Auto 65 to 75°"),eco50:i("Eco 50°"),intensiv70:i("Intensive 70°"),kurz60:i("Short 60°"),quick45:i("Quick 45°"),quick65:i("Quick 65°"),glas40:i("Glass 40°"),nightwash:i("Night wash"),machinecare:i("Machine care"),prerinse:i("Pre-rinse"),hotair:i("Hot air"),hotaireco:i("Hot air eco"),hotairgrilling:i("Hot air grilling"),topbottomheating:i("Top and bottom heat"),topbottomheatingeco:i("Top and bottom heat eco"),bottomheating:i("Bo\
ttom heat"),pizzasetting:i("Pizza"),grilllargearea:i("Large grill"),grillsmallarea:i("Small grill"),preheating:i("Preheat"),slowcook:i("Slow cook"),keepwarm:i("Keep warm"),defrost:i("Defrost"),intensiveheat:i("Intensive heat"),microwave:i("Microwave")},ni={docked:i("Docked"),cleaning:i("Vacuum"),returning:i("Returning to dock"),paused:i("Pause"),idle:i("Idle"),error:i("Needs help")},oi={quiet:i("Quiet"),gentle:i("Gentle"),balanced:i("Normal"),turbo:i("Turbo"),max:i("Max"),off:i("Off"),low:i("Low\
|water"),medium:i("Medium"),high:i("High|water"),custom_water_flow:i("Custom")},li={lidar_blocked:i("The laser is blocked"),bumper_stuck:i("The bumper is stuck"),wheels_suspended:i("The wheels are off the ground"),cliff_sensor_error:i("Clean the cliff sensors"),main_brush_jammed:i("The main brush is stuck"),side_brush_jammed:i("The side brush is stuck"),wheels_jammed:i("The wheels are stuck"),robot_trapped:i("Stuck"),no_dustbin:i("The dustbin is missing"),strainer_error:i("The filter is wet or c\
logged"),filter_blocked:i("The filter is clogged"),low_battery:i("Low battery"),charging_error:i("Not charging"),robot_tilted:i("Tilted"),return_to_dock_fail:i("Cannot find the dock"),nogo_zone_detected:i("In a no-go zone"),invisible_wall_detected:i("At a virtual wall"),wall_sensor_dirty:i("Clean the wall sensor")},pt={off:[i("Off"),"mdi:power"],heat:[i("Heat"),"mdi:fire"],cool:[i("Cool"),"mdi:snowflake"],heat_cool:[i("Auto"),"mdi:autorenew"],auto:[i("Auto"),"mdi:autorenew"],dry:[i("Dry|hvac"),"\
mdi:water-percent"],fan_only:[i("Fan"),"mdi:fan"]},ae={disarmed:i("Disarmed"),armed_home:i("Armed home"),armed_away:i("Armed away"),armed_night:i("Armed night"),arming:i("Arming"),pending:i("Waiting for code"),triggered:i("Alarm triggered")},zt={open:i("Open"),closed:i("Closed"),opening:i("Opening"),closing:i("Closing")},re={locked:i("Locked"),unlocked:i("Unlocked"),locking:i("Locking"),unlocking:i("Unlocking"),jammed:i("Jammed")}}var ke,te,wt,Se,ee,Ae,Ut,ii,si,W,$,E,Ne,os,ai,ls,Ee,ot,Q,Ft,ie,Ls,
Oe,ri,se,ni,oi,li,ut,Vt,Z,cs,pt,ae,zt,re,hs,ds=at(()=>{_e();ei();te=["unavailable","unknown"],Se=[{from:"2027-01-01",norgespris:.5625,threshold:.9875,tax:.0915},{from:"2026-01-01",norgespris:.5,threshold:.9625,tax:.0891},{from:"2025-10-01",norgespris:.5,threshold:.9375,tax:.1566},{from:"2025-04-01",threshold:.9375,tax:.2116},{from:"2025-01-01",threshold:.9375,tax:.1224},{from:"2024-04-01",threshold:.9125,tax:.2055},{from:"2024-01-01",threshold:.9125,tax:.1189},{from:"2023-09-01",threshold:.875,tax:.198},
{from:"2023-06-01",threshold:.875,monthly:!0,tax:.198},{from:"2023-04-01",threshold:.875,monthly:!0,support:.8,tax:.198},{from:"2023-01-01",threshold:.875,monthly:!0,tax:.1145},{from:"2022-09-01",threshold:.875,monthly:!0,tax:.1926},{from:"2022-04-01",threshold:.875,monthly:!0,support:.8,tax:.1926},{from:"2022-01-01",threshold:.875,monthly:!0,support:.8,tax:.1114},{from:"2021-12-01",threshold:.875,monthly:!0,support:.55,tax:.2086},{from:"2021-01-01",tax:.2086}],ee=.0125,Ae=5e3,ii=[[/^auto/i,"mdi\
:home-automation"],[/syk|sick/i,"mdi:emoticon-sick-outline"],[/hjemmekontor|home office/i,"mdi:laptop"],[/ferie|holiday|vacation/i,"mdi:palm-tree"],[/borte|away/i,"mdi:home-export-outline"],[/hjemme|\bhome\b/i,"mdi:home-account"],[/natt|sov|night|sleep/i,"mdi:weather-night"],[/gjest|besøk|guest/i,"mdi:account-group"],[/fest|party/i,"mdi:party-popper"],[/film|kino|movie|cinema/i,"mdi:movie-open"]],si=_=>ii.find(([t])=>t.test(_))?.[1]??"mdi:circle-medium",W=(_,t=0)=>{let e=new Date(_);return e.setDate(
e.getDate()+t),`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},$=_=>_==null?[]:Array.isArray(_)?_:[_],E=(_,t=1)=>Number(_).toLocaleString(V(),{minimumFractionDigits:t,maximumFractionDigits:t}),Ne=_=>_.state!=="on"?0:_.attributes.brightness==null?100:Math.max(1,Math.round(_.attributes.brightness/2.55)),os=[[/stue|living|lounge/i,"mdi:sofa"],[/kjøkken|kitchen/i,"mdi:silverware-fork-knife"],[/barnerom|nursery|kids|child/i,"mdi:teddy-bear"],[/soverom|bedroom/i,
"mdi:bed-king"],[/kontor|office|study/i,"mdi:desk"],[/^bad|baderom|bathroom|toilet|\bwc\b/i,"mdi:shower-head"],[/vaskerom|laundry|utility/i,"mdi:washing-machine"],[/loft|attic/i,"mdi:home-roof"],[/kjeller|basement|cellar/i,"mdi:stairs-down"],[/garasje|garage/i,"mdi:garage-variant"],[/gang|entré|entre|hall|entrance/i,"mdi:coat-rack"],[/^ute|outdoor|outside|garden|patio|terrace/i,"mdi:tree"]],ls={indoor:"mdi:home-thermometer",heating:"mdi:radiator",temperature:"mdi:thermometer",humidity:"mdi:wate\
r-percent",shades:"mdi:roller-shade",price:"mdi:chart-bar",contract:"mdi:file-document-edit-outline",meter:"mdi:gauge",usage:"mdi:power-plug",status:"mdi:shield-home",doors:"mdi:door",detectors:"mdi:smoke-detector-variant",cameras:"mdi:cctv",mode:"mdi:tune-variant",maintenance:"mdi:wrench-clock",other:"mdi:shape-outline",batteries:"mdi:battery-70",admin:"mdi:shield-key"},Ee=_=>_>=95?"mdi:battery":_<10?"mdi:battery-alert-variant-outline":`mdi:battery-${Math.floor(_/10)*10}`,Q=l`<i><ha-icon class="off" .icon=${"\
mdi:power-off"}></ha-icon><ha-icon class="on" .icon=${"mdi:power-on"}></ha-icon></i>`,Ft=["motion","occupancy","presence","moving"],Ls=[[/oppvask|dishwasher/i,"mdi:dishwasher"],[/kombi|mikro|microwave/i,"mdi:microwave"],[/topp|\bhob\b|cooktop/i,"mdi:pot-steam"],[/ovn|\boven\b/i,"mdi:stove"],[/tørke|dryer/i,"mdi:tumble-dryer"],[/vask|wash/i,"mdi:washing-machine"],[/kjøl|frys|fridge|freezer/i,"mdi:fridge"],[/ps\d|playstation|xbox/i,"mdi:controller"],[/vifte|\bfan\b/i,"mdi:fan"],[/skriver|print/i,
"mdi:printer"],[/vannskål|water bowl/i,"mdi:cup-water"],[/lad(er|ing)|charg/i,"mdi:battery-charging"],[/bereder|vannstank|boiler|water heater/i,"mdi:water-boiler"]],se=(_,t)=>Ls.find(([e])=>e.test(_))?.[1]??t,ut=["door","window","opening","garage_door"],Vt=["garage","gate","door"],Z=(_,t)=>$(t).some(e=>e===_||e.includes("*")&&new RegExp("^"+e.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")+"$").test(_)),cs=/[\s_-]+(battery level|battery|batteri(nivå)?|contact|kontakt|door|dør|window|vindu|opening|åpning|smoke|røyk|water leak|moisture)$/i;
hs="sofa bed bed-king teddy-bear desk stove fridge shower toilet washing-machine garage car door gate window-closed-variant stairs flower tree-outline grill hot-tub lightbulb-outline lamp floor-lamp radiator fan air-conditioner power-plug-outline solar-power battery thermometer water-outline fire television speaker music controller paw cat dog fish baby-carriage account-outline shield-home-outline lock-outline cctv bell-outline calendar cart-outline tools server wifi star-outline heart-outline".
split(" ").map(_=>"mdi:"+_)});var ps,Ce,ms=at(()=>{ps=_=>typeof _!="function"&&(_===null||typeof _!="object"||Object.values(_).every(ps)),Ce=class{constructor(t,e,s){Object.assign(this,{card:t,name:e,fields:s}),this.hide=()=>this.save(),this.show=()=>document.hidden?this.save():this.ready&&this.clear()}get key(){return`${this.name}-draft:${location.pathname}`}listen(){this.ready&&this.clear(),window.addEventListener("pagehide",this.hide),document.addEventListener("visibilitychange",this.show)}stop(){this.save(),window.removeEventListener(
"pagehide",this.hide),document.removeEventListener("visibilitychange",this.show)}clear(){try{localStorage.removeItem(this.key)}catch{}}save(){if(!this.ready)return;let t=this.card,e=Object.fromEntries(this.fields.map(s=>[s,t[s]]).filter(([,s])=>s&&ps(s)));if(!Object.keys(e).length)return this.clear();try{localStorage.setItem(this.key,JSON.stringify({at:Date.now(),user:t._hass?.user?.id,hash:location.hash,y:window.scrollY,state:e}))}catch{}}restore(){if(this.ready)return;this.ready=!0;let t=this.
card,e=null;try{e=JSON.parse(localStorage.getItem(this.key))}catch{}if(this.clear(),!(!e?.state||Date.now()-e.at>18e5||e.user!==t._hass.user?.id||!t._canEdit)&&!(location.hash&&location.hash!==e.hash)){!location.hash&&e.hash&&(history.replaceState(history.state,"",e.hash),t._readHash());for(let s of this.fields)e.state[s]&&(t[s]=e.state[s]);t.requestUpdate(),t.updateComplete.then(()=>requestAnimationFrame(()=>window.scrollTo(0,e.y)))}}}});var Rs=ws(()=>{_e();Gi();qi();Ji();Qi();ei();ds();ms();if(!document.getElementById("husly-font-inter")){let _=document.createElement("style");_.id="husly-font-inter",_.textContent=`@font-face{font-family:"Husly Inter";src:url(${Xi}) format("woff2");font-weight:100 900;font-display:swap}`,document.head.append(_)}ci();var js=["Sections","Alerts","Own sections","Groups","Name"],Bt=_=>!!_&&typeof _=="object"&&!Array.isArray(_),Ps=`
  div:not(.edit-mode) > .header { display: none !important; }
  div:not(.edit-mode) > #view { padding-top: calc(var(--safe-area-inset-top, 0px) + var(--view-container-padding-top, 0px)) !important; }
  div:not(.edit-mode) > #view { --husly-top: max(9px, 18px - var(--safe-area-inset-top, 0px)); }
`,hi=class extends yt{static properties={_wattHistory:{state:!0},_coverDrag:{state:!0},_heatHistory:{state:!0},_mailOpen:{state:!0},_vsel:{state:!0},_vrep:{state:!0},_vm:{state:!0},_mapInfo:{state:!0},_tab:{state:!0},_room:{state:!0},_filter:{state:!0},_all:{state:!0},_hist:{state:!0},_ask:{state:!0},_dragLight:{state:!0},_temp:{state:!0},_sub:{state:!0},_sel:{state:!0},_contractDraft:{state:!0},_rateDraft:{state:!0},_allRates:{state:!0},_month:{state:!0},_daySel:{state:!0},_monthSel:{state:!0},
_yearPick:{state:!0},_edit:{state:!0},_dnd:{state:!0},_undo:{state:!0},_placesFor:{state:!0},_menu:{state:!0},_alertView:{state:!0},_alertPick:{state:!0},_alertOpen:{state:!0},_look:{state:!0},_hiddenOpen:{state:!0},_linkEdit:{state:!0},_nt:{state:!0},_wasteOpen:{state:!0},_pick:{state:!0},_rel:{state:!0},_msg:{state:!0},_range:{state:!0},_week:{state:!0},_histErr:{state:!0},_size:{reflect:!0,attribute:"size"},_dark:{type:Boolean,reflect:!0,attribute:"dark"}};constructor(){super(),this._tab="hom\
e",this._room=null,this._filter="on",this._all=!1,this._hist={},this._ask=null,this._dragLight=null,this._temp={},this._sub=null,this._sel=null,this._range="d",this._rel={},this._week={},this._histErr=!1,this._size="s",this._draft=new Ce(this,"husly",["_edit","_look","_override","_linkEdit","_contractDraft","_rateDraft"]),this._seen=new Set,this._timers={},this._onHash=()=>this._readHash()}static getStubConfig(){return{}}setConfig(t){if(t.rooms!=null&&!Array.isArray(t.rooms))throw new Error('hus\
ly: "rooms" must be a list');this._base={auto_rooms:!0,battery_threshold:20,night_from:21,...t,rooms:$(t.rooms)},this._rebuild(),this._applyKiosk(),this.requestUpdate()}_season(t){return t.filter(e=>!e.months||e.months.includes(new Date().getMonth()+1))}_order(t){let e=n=>String(n).trim().toLowerCase(),s=$(this._pref?.rooms).map(e),a=$(this._base.room_order).map(e);a.forEach((n,o)=>{s.includes(n)||s.splice(s.indexOf(a.slice(0,o).reverse().find(h=>s.includes(h)))+1,0,n)});let r=n=>{let o=s.indexOf(
e(n.name));return o<0?s.length:o};return t.filter(n=>!this._pref?.hiddenRooms?.[n.name]).map((n,o)=>[n,o]).sort((n,o)=>r(n[0])-r(o[0])||n[1]-o[1]).map(n=>n[0])}floors(){let t=new Map;this._c.rooms.forEach(a=>{let r=a.floor??i("Other");t.has(r)||t.set(r,{name:r,level:a.level,rooms:[]}),t.get(r).rooms.push(a)});let e=$(this._pref?.floors),s=a=>{let r=e.indexOf(a.name);return r>=0?r-1e3:a.name===i("Other")?999:a.level==null?500:a.level<0?100-a.level:a.level};return[...t.values()].sort((a,r)=>s(a)-s(
r))}get admin(){return!!this._hass?.user?.is_admin}async _loadPref(){this._loadGrid();let t=this._hass.connection,e=(a,r)=>{this[a==="system"?"_shared":"_own"]=r??{},this._mergePref(),this._shared&&this._own&&this._draft.restore()};if(this._prefSub)return;let s=this._prefSub=["system","user"].map(async a=>{try{return await t.subscribeMessage(r=>e(a,r.value),{type:`frontend/subscribe_${a}_data`,key:"husly"})}catch{try{e(a,(await this._hass.callWS({type:`frontend/get_${a}_data`,key:"husly"}))?.value)}catch(r){
console.warn(`husly: could not load preferences (${a})`,r)}}});await Promise.all(s)}_mergePref(){let t=this._shared??{},e=this._own??{},s=this.admin?{...e,...t}:{...t,...e};if(!this.admin)for(let r in e)Bt(e[r])&&Bt(t[r])&&(s[r]={...t[r],...e[r]});if(JSON.stringify(s)===JSON.stringify(this._pref??{}))return;let a=this._pref??{};this._pref=s,["overrides","hidden","hiddenRooms","roomIcons","power","shown","sources","belongs"].some(r=>JSON.stringify(a[r])!==JSON.stringify(s[r]))||JSON.stringify(a.lister?.["\
security-own"])!==JSON.stringify(s.lister?.["security-own"])?this._rebuild():this._c=this._full={...this._full,rooms:this._order($(this._full?.rooms))},this.requestUpdate()}_setPref(t){let e=this.admin?"_shared":"_own",s={...this[e]};for(let[a,r]of Object.entries(t)){let n=this.admin?void 0:this._shared?.[a],o=(h,d)=>JSON.stringify(h)===JSON.stringify(d);Bt(r)&&Bt(n)?s[a]=Object.fromEntries(Object.entries(r).filter(([h,d])=>!o(d,n[h]))):n!==void 0&&o(r,n)?delete s[a]:s[a]=r}this[e]=s,this._mergePref(),
this._hass.callWS({type:`frontend/set_${this.admin?"system":"user"}_data`,key:"husly",value:s}).catch(a=>this._toast(i("Could not save the setup"),a))}get _canEdit(){return this.admin||this._base?.edit!=="admin"}_isHidden(t){return this._pref?.hidden?.[t]===!0}_places(t){let e=t.split(".")[0],s=this.st(t)?.attributes.device_class,a=e==="cover"&&Vt.includes(s),r=e==="light"?["home","lights"]:e==="climate"||e==="cover"&&!a?["home","climate"]:a||["lock","alarm_control_panel"].includes(e)||e==="bina\
ry_sensor"&&(ut.includes(s)||ot[s])?["home","security"]:e==="camera"?["home","security"]:s==="battery"||e==="scene"?["home","more"]:e==="switch"?["energy"]:["media_player","vacuum"].includes(e)?["home"]:[];return this._isGuard(t)&&r.push(...["home","security"].filter(n=>!r.includes(n))),!r.includes("energy")&&this._measured().some(n=>[n.id,n.power].includes(t))&&r.push("energy"),this.areaName(t)&&!["scene","alarm_control_panel"].includes(e)&&s!=="battery"?[...r,"room"]:r}_placeName(t,e){return t===
"room"?this.areaName(e):{home:i("Home"),lights:i("Lights"),climate:i("Climate"),energy:i("Energy"),security:i("Security"),more:i("More")}[t]}_shownAt(t){let e=this._pref?.hidden?.[t];return Array.isArray(e)?this._places(t).filter(s=>!e.includes(s)):e||this.admin&&this._tagged(this._lb("hide")).includes(t)?[]:this._places(t)}_setShownAt(t,e){let s=this._places(t),a=s.filter(n=>!e.includes(n)),r=()=>{this._setPref({hidden:{...this._pref?.hidden,[t]:a.length?a.length===s.length?!0:a:!1}}),a.length<
s.length&&this.admin&&$(this._hass.entities?.[t]?.labels).includes(this._lb("hide"))&&this._label(t,this._lb("hide"),!1)};ot[this.st(t)?.attributes.device_class]&&a.includes("home")&&this._shownAt(t).includes("home")?this.ask(i("Hide {0}? Husly will no longer warn you if it goes off.",this.name(t)),i("Hide"),r):r()}_scope(){let t=this._room?"room":["weather","robot"].includes(this._tab)?"home":this._tab,e=this._pref?.hidden,s=this._scoped;if(s&&s.p===t&&s.full===this._full&&s.H===e)return s.c;let a=Object.
values(e??{}).some(Array.isArray)?this._visible(this._full,t):this._full;return this._scoped={p:t,H:e,full:this._full,c:a},a}_hide(t,e=!0){let s=()=>{let a=this.name(t);this._setPref({hidden:{...this._pref?.hidden,[t]:e}}),e?this._toast(i("{0} is hidden",a),void 0,()=>this._hide(t,!1),this._places(t).length>1?[i("Choose pages"),()=>this._placesFor=t]:null):this.admin&&$(this._hass.entities?.[t]?.labels).includes(this._lb("hide"))?this._label(t,this._lb("hide"),!1):this._toast(i("{0} is shown aga\
in",a))};e&&ot[this.st(t)?.attributes.device_class]?this.ask(i("Hide {0}? Husly will no longer warn you if it goes off.",this.name(t)),i("Hide"),s):s()}_hideRoom(t,e=!0){this._setPref({hiddenRooms:{...this._pref?.hiddenRooms,[t]:e}}),this._toast(e?i("{0} is hidden",t):i("{0} is shown again",t),void 0,e?()=>this._hideRoom(t,!1):void 0)}_hiddenList(){let t=Object.entries(this._pref?.hiddenRooms??{}).filter(([,s])=>s).map(([s])=>s),e=Object.entries(this._pref?.hidden??{}).filter(([s,a])=>a&&this._hass.
states[s]).map(([s])=>s);return{rooms:t,devices:[...new Set([...e,...this.admin?this._tagged(this._lb("hide")):[]])]}}eye(t,e){return l`<button class="rnd" aria-label="${i("Hide")} ${t}" @click=${e}>${this.ic("mdi:eye-off-outline")}</button>`}_withSources(t){let e=this._pref?.sources??{},s=Object.fromEntries(Object.entries(e).filter(([,a])=>a));return this._pref?.power&&!("power"in e)&&(s.power=this._pref.power),{...t,...s}}_visible(t,e){let s=Object.entries(this._pref?.hidden??{}).filter(([,h])=>h===
!0||e&&Array.isArray(h)&&h.includes(e)).map(([h])=>h),a=new Set(s),r=h=>typeof h=="string"&&a.has(h),n=h=>Array.isArray(h)?h.filter(d=>!r(d)):r(h)?[]:h,o={...t};if(!s.length)return o;r(o.main_climate)&&delete o.main_climate;for(let h of["alarm","garage_door","locks","doors","cameras","media","vacuum","modes","admin","maintenance","batteries"])o[h]!=null&&(o[h]=n(o[h]));return o.quick_actions&&(o.quick_actions=$(o.quick_actions).filter(h=>!r(h.entity))),o.devices&&(o.devices=$(o.devices).filter(h=>!r(
h.switch))),o.other&&(o.other=$(o.other).map(h=>({...h,entities:n($(h.entities))}))),o.rooms=$(o.rooms).map(h=>{let d={...h};for(let c of["lights","blinds","climate","devices"])d[c]!=null&&(d[c]=n($(d[c])));if(d.auto){d.auto={...d.auto};for(let c of["security","appliances","sensors","media","cameras"])d.auto[c]=n($(d.auto[c]))}return d}),o.hide=[...$(t.hide),...s],o}_rebuild(){let t=this._visible(this._withSources(this._base));this._c=this._full={...t,rooms:this._order(this._season(t.rooms))},this.
_reg=null,this._hass&&this._resolve(this._hass)}_toast(t,e,s,a){e&&console.warn("husly:",t,e),this._msg=t,this._undo=s??null,this._more=a??null,clearTimeout(this._mt),this._mt=setTimeout(()=>{this._msg=null,this._undo=null},s?8e3:4e3)}_ord(t,e,s=a=>a){let a=$(this._pref?.lister?.[t]),r=n=>{let o=a.indexOf(s(n));return o<0?a.length:o};return $(e).map((n,o)=>[n,o]).sort((n,o)=>r(n[0])-r(o[0])||n[1]-o[1]).map(n=>n[0])}_saveList(t,e){this._setPref({lister:{...this._pref?.lister,[t]:e}})}_saveRooms(t){
let e=new Set(t),s=[...t];this._setPref({rooms:[...this._c.rooms.map(a=>e.has(a.name)?s.shift():a.name),...this._hiddenList().rooms]})}_ui(t,e){return this._uiC??=(()=>{try{return JSON.parse(localStorage.getItem("husly-dashboard")??"{}")}catch{return{}}})(),this._uiC[t]??e}_setUi(t,e){this._ui(t),this._uiC={...this._uiC,[t]:e};try{localStorage.setItem("husly-dashboard",JSON.stringify(this._uiC))}catch{}this.requestUpdate()}_editEntity(t){let e=this._pref?.overrides?.[t]??{};this._msg=null;let s=this.
_pref?.belongs?.[t];this._override={e:t,icon:e.icon??"",name:e.name??"",room:e.room??"",to:s?.to??"",control:!!(s??this._link(t))?.control,plug:this._link(t)?.plug??""},this.requestUpdate()}_link(t){let[e,s]=Object.entries(this._pref?.belongs??{}).find(([a,r])=>r?.to===t&&this._hass.states[a])??[];return e?{plug:e,power:this._measured().find(a=>a.switch===e)?.power,switch:s.control?e:void 0,control:s.control}:null}_isLinked(t){let e=this._pref?.belongs?.[t]?.to;return!!e&&!!this._hass.states[e]}_linkText(t){
let e=this._w(this._link(t)?.power);return e>=1?`, ${E(e,0)} W`:""}_targets(t){let e=this.areaName(t);return $(this._full?.rooms).flatMap(s=>[...$(s.auto?.appliances),...$(s.auto?.media)].map(a=>({id:a,room:s.name,name:this._roomName(s,a),full:!!s.auto.info[a]}))).filter(s=>s.id!==t&&!this._isLinked(s.id)).sort((s,a)=>(a.room===e)-(s.room===e)||`${s.room} ${s.name}`.localeCompare(`${a.room} ${a.name}`,V()))}linkFields(t){let e=this._measured(),s=e.some(c=>c.switch===t.e&&t.e.startsWith("switch.")),
a=c=>this._override={...this._override,...c},r=this._targets(t.e),n=$(this._full?.rooms).some(c=>[...$(c.auto?.appliances),...$(c.auto?.media)].includes(t.e)),o=e.filter(c=>c.switch?.startsWith("switch.")&&c.switch!==t.e&&(c.switch===t.plug||!this._isLinked(c.switch))),h=(c,p,u,m,v)=>l`<label class="fe"
        ><span>${c}</span
        ><select @change=${g=>v(g.target.value)}>
          <option value="" ?selected=${!p}>${m}</option>
          ${u.map(([g,x])=>l`<option value=${g} ?selected=${g===p}>${x}</option>`)}
        </select></label
      >`,d=t.to?r.find(c=>c.id===t.to)?.full:this._full?.rooms.some(c=>c.auto?.info[t.e]);return l`${s&&r.length?h(i("Measures the power of"),t.to,r.map(c=>[c.id,`${c.name}, ${c.room}`]),i("Only itself"),c=>a({to:c})):!s&&n&&o.length?h(i("Power is measured by"),t.plug,o.map(c=>[c.switch,[c.name??this.name(c.switch),this.areaName(c.switch)].filter(Boolean).join(", ")]),i("Nothing"),c=>a({plug:c})):f}${(t.to||t.plug)&&d?l`<div class="fe sw">
            <span>${i("Show the switch of the plug")}</span
            ><button
              class="tog"
              role="switch"
              aria-checked=${t.control}
              aria-label="${i("Show the switch of the plug")}"
              @click=${()=>a({control:!t.control})}
            >
              ${Q}
            </button>
          </div>`:f}`}_saveOverride(t){let{e,name:s,room:a,icon:r}=this._override,{[e]:n,...o}=this._pref?.overrides??{},h=t?{}:{...s.trim()?{name:s.trim()}:{},...a?{room:a}:{},...r?.trim()?{icon:r.trim()}:{}},d=this._pref?.belongs??{},{to:c,control:p,plug:u}=this._override,m=this._link(e)?.plug,v={...d};(c||d[e])&&(v[e]=c?{to:c,control:p}:null),m&&m!==u&&(v[m]=null),u&&(v[u]={to:e,control:p}),this._override=null,this._setPref({overrides:Object.keys(h).length?{...o,[e]:h}:o,...!t&&JSON.stringify(
v)!==JSON.stringify(d)?{belongs:v}:{}}),this._toast(t?i("Using name and room from Home Assistant"):i("Saved"))}overrideDialog(){let t=this._override;if(!t)return f;let e=this._hass,s=()=>{this._override=null,this.requestUpdate()},a=this.st(t.e)?.attributes.friendly_name??t.e,r=e.entities?.[t.e],n=r?.area_id,o=e.devices?.[r?.device_id];for(let c=0;!n&&o&&c<5;c++)n=o.area_id,o=e.devices[o.parent_device_id];let h=c=>String(c).toLowerCase(),d=Object.values(e.areas??{}).filter(c=>!$(this._c.exclude_areas).
some(p=>h(p)===h(c.name))).sort((c,p)=>c.name.localeCompare(p.name,V()));return l`<div class="scrim top" @click=${s} @keydown=${c=>c.key==="Escape"&&s()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label="${i("Name, icon and room")}" @click=${c=>c.stopPropagation()}>
        <header>
          <span class="an"><b>${i("Name, icon and room")}</b><span>${a}</span></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${s}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          <label class="fe"
            ><span>${i("Name here")}</span
            ><input
              type="text"
              autocomplete="off"
              enterkeyhint="done"
              placeholder=${a}
              .value=${t.name}
              @input=${c=>this._override={...this._override,name:c.target.value}}
              @keydown=${c=>c.key==="Enter"&&this._saveOverride()}
          /></label>
          ${this.iconField(t.icon,this.st(t.e)?.attributes.icon,c=>this._override={...this._override,icon:c})}
          <label class="fe"
            ><span>${i("Room here")}</span
            ><select @change=${c=>this._override={...this._override,room:c.target.value}}>
              <option value="" ?selected=${!t.room}>
                ${n&&e.areas[n]?i("{0}, from Home Assistant",e.areas[n].name):i("Same as Home Assistant")}
              </option>
              ${d.filter(c=>c.area_id!==n).map(c=>l`<option value=${c.area_id} ?selected=${t.room===c.area_id}>${c.name}</option>`)}
            </select></label
          >
          ${$(this._c.locks).includes(t.e)||this._isGuard(t.e)||$(this._c.garage_door).includes(t.e)||this.doors().includes(t.e)||t.e.startsWith("vacuum.")?l`<div class="fe sw">
                  <span>${i("Alert on Home")}</span
                  ><button
                    class="tog"
                    role="switch"
                    aria-checked=${!this._alertOff(t.e)}
                    aria-label="${i("Alert on Home")}"
                    @click=${()=>this._setAlert(t.e,!this._alertOff(t.e))}
                  >
                    ${Q}
                  </button>
                </div>`:f}
          ${this.linkFields(t)}
          ${/^(input_)?number\./.test(t.e)?l`<div class="fe">
                  <span>${i("Shown as")}</span>
                  <div class="opts" role="group" aria-label="${i("Shown as")}">
                    ${[["field",i("Input field")],["step",i("Plus and minus")]].map(([c,p])=>l`<button
                          aria-pressed=${c==="field"===this._asField(t.e)}
                          @click=${()=>this._setPref({numbers:{...this._pref?.numbers,[t.e]:c}})}
                        >
                          ${p}
                        </button>`)}
                  </div>
                </div>`:f}
          ${this._isGuard(t.e)&&this._statesOf(t.e).length?l`<div class="fe">
                  <span>${i("Counts as unlocked")}</span>
                  <div class="opts tick" role="group" aria-label="${i("Counts as unlocked")}">
                    ${this._statesOf(t.e).map(([c,p])=>{let u=$(this._pref?.counts?.[t.e]),m=u.includes(c);return l`<button
                        aria-pressed=${m}
                        @click=${()=>this._setPref({counts:{...this._pref?.counts,[t.e]:m?u.filter(v=>v!==c):[...u,c]}})}
                      >
                        ${m?this.ic("mdi:check"):f}${p}
                      </button>`})}
                  </div>
                </div>`:f}
          <p class="ak">${i("Only affects this dashboard. Leave the name empty to use the one from Home Assistant.")}</p>
          <span class="kn2"
            >${this._pref?.overrides?.[t.e]?l`<button class="pill" @click=${()=>this._saveOverride(!0)}>${i("Reset")}</button>`:l`<button class="pill" @click=${s}>${i("Cancel")}</button>`}<button
              class="pill pri"
              @click=${()=>this._saveOverride()}
            >
              ${i("Save")}
            </button></span
          >
        </section>
      </section>
    </div>`}climateDialog(){let t=this._climateRoom&&this._c.rooms.find(a=>a.name===this._climateRoom);if(!t)return f;let e=()=>{this._climateRoom=null,this.requestUpdate()},s=[[t.temperature,i("Temperature")],[t.humidity,i("Humidity")]].filter(([a])=>this.val(a)!=null);return l`<div class="scrim" @click=${e} @keydown=${a=>a.key==="Escape"&&e()}>
      <section class="sheet appv broad" role="dialog" aria-modal="true" aria-label="${i("Indoor climate, {0}",t.name)}" @click=${a=>a.stopPropagation()}>
        <header>
          <span class="fi">${this.ic(t.icon??"mdi:home-thermometer")}</span><span class="an"><b>${t.name}</b><span>${i("Indoor climate")}</span></span>
          <div class="filter mini" role="group" aria-label="${i("Period")}">
            ${[["d",i("24 h")],["u",i("7 d")]].map(([a,r])=>l`<button aria-pressed=${this._range===a} @click=${()=>this._setRange(a,[t.temperature,t.humidity])}>${r}</button>`)}
          </div>
          <button class="rnd" aria-label="${i("Close")}" @click=${e}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${this.climate(t)}
          ${s.map(([a,r])=>l`<button
                class="link"
                @click=${()=>{e(),this.info(a)}}
              >
                ${r} ${i("in Home Assistant")} ${this.ic("mdi:chevron-right")}
              </button>`)}<button
            class="pill"
            @click=${()=>{e(),this._go("room-"+t.name)}}
          >
            ${this.ic(t.icon??"mdi:door")}${i("Open|verb")} ${t.name}
          </button>
        </section>
      </section>
    </div>`}sorter(t,e,s,a){let r=this._dnd?.key===t?this._dnd:null,n=!!s&&e.length>1,o=e.map(u=>u.id),h=(u,m)=>{let v=[...o];v.splice(m,0,v.splice(u,1)[0]),s(v)},d=(u,m)=>{u.preventDefault();let v=u.currentTarget,g=[...v.closest(".sorter").children].map(D=>D.getBoundingClientRect()),x=u.clientY+window.scrollY,k=g[m].height,y=g.map(D=>D.top+D.height/2),b=m;v.setPointerCapture(u.pointerId),this._dnd={key:t,i:m,t:m,dy:0,H:k};let S=u.clientY,A=S,O=0,z=()=>{let D=A+window.scrollY-x,T=y[m]+D;b=y.filter(
(w,H)=>H!==m&&w<T).length,this._dnd={key:t,i:m,t:b,dy:D,H:k}},I=()=>{let D=A<110&&A<S-4?-8:A>window.innerHeight-110&&A>S+4?8:0;D&&(window.scrollBy(0,D),z()),O=requestAnimationFrame(I)};O=requestAnimationFrame(I);let U=D=>{A=D.clientY,z()},G=D=>{cancelAnimationFrame(O),v.removeEventListener("pointermove",U),v.removeEventListener("pointerup",G),v.removeEventListener("pointercancel",G),this._dnd=null,D.type==="pointerup"&&b!==m&&h(m,b)};v.addEventListener("pointermove",U),v.addEventListener("pointe\
rup",G),v.addEventListener("pointercancel",G)},c=u=>r?u===r.i?r.dy:u>r.i&&u<=r.t?-r.H:u<r.i&&u>=r.t?r.H:0:0,p=u=>{let m=typeof a=="function"?a(u.id):null;return m&&m!==f?m:this._hass.states[u.id]?this.eye(u.name,()=>this._hide(u.id)):f};return l`<div class="card list sorter ${r?"drag":""}">
      ${it(e,u=>u.id,(u,m)=>l`<div class="row ${r?.i===m?"held":""}" style="transform:translateY(${c(m)}px)">
            ${n?l`<span class="grip" aria-hidden="true" @pointerdown=${v=>d(v,m)}>${this.ic("mdi:drag-horizontal-variant")}</span>`:f}${this._hass.states[u.id]?l`<button class="grow" aria-label="${i("Change name or room, {0}",u.name)}" @click=${()=>this._editEntity(u.id)}><b>${u.name}${this.ic("mdi:pencil-outline")}</b>${u.sub?l`<span>${u.sub}</span>`:f}</button>`:u.edit?l`<button class="grow" aria-label="${i("Change {0}",u.name)}" @click=${u.edit}><b>${u.name}${this.ic("mdi:pencil-outline")}</b>${u.
sub?l`<span>${u.sub}</span>`:f}</button>`:l`<div class="grow"><b>${u.name}</b>${u.sub?l`<span>${u.sub}</span>`:f}</div>`}
            ${n?l`<div class="seg"><button aria-label="${i("Move {0} up",u.name)}" ?disabled=${m===0} @click=${()=>h(m,m-1)}>${this.ic("mdi:chevron-up")}</button><button aria-label="${i("Move {0} down",u.name)}" ?disabled=${m===e.length-1} @click=${()=>h(m,m+1)}>${this.ic("mdi:chevron-down")}</button></div>`:f}${p(u)}
          </div>`)}
    </div>`}sortEnt(t,e,s=r=>this.name(r),a){return this.sorter(t,this._ord(t,e).map(r=>({id:r,name:s(r),sub:this.areaName(r)})),r=>this._saveList(t,r),a)}corner(t=!0){return this._edit&&t?l`<button class="tb fin" aria-pressed="true" @click=${()=>this._edit=!1}>${this.ic("mdi:check")}${i("Done")}</button>`:l`<div class="crn">
          ${t&&this._canEdit?l`<button class="rnd" aria-label="${i("Edit page")}" @click=${()=>this._startEdit()}>${this.ic("mdi:pencil-outline")}</button>`:f}
          ${this.avatar()}
        </div>`}_startEdit(){this._edit=!0,window.scrollTo(0,0)}areaName(t){let e=this._hass,s=e.entities?.[t],a=this._pref?.overrides?.[t]?.room;if(a&&e.areas?.[a])return e.areas[a].name;let r=s?.area_id,n=e.devices?.[s?.device_id];for(let o=0;!r&&n&&o<5;o++)r=n.area_id,n=e.devices[n.parent_device_id];return r?e.areas?.[r]?.name:void 0}placed(t,e){let s=this.areaName(t),a=this.name(t);if(!s||this._c.names?.[t])return a;let r=a.replace(e,"").replace(new RegExp(s.replace(/[^\p{L}\p{N} ]/gu,"."),"\
i"),"").trim();return[s,r].filter(Boolean).join(", ")}async _label(t,e,s){let a=r=>this._hass.callWS(r);try{s&&!(await a({type:"config/label_registry/list"})).some(n=>n.label_id===e)&&await a({type:"config/label_registry/create",name:e,icon:"mdi:view-dashboard-outline"});let r=$((await a({type:"config/entity_registry/get",entity_id:t})).labels);await a({type:"config/entity_registry/update",entity_id:t,labels:s?[...new Set([...r,e])]:r.filter(n=>n!==e)}),this._toast(s?e===this._lb("hide")?i("{0} \
is hidden",this.name(t)):i("{0} was added",this.name(t)):e===this._lb("hide")?i("{0} is shown again",this.name(t)):i("{0} was removed",this.name(t)))}catch(r){this._toast(i("Could not change the label in Home Assistant"),r)}}_lb(t){return this._base?.labels?.[t]??`husly_${t}`}_tagged(t){let e=this._hass;return Object.keys(e.entities??{}).filter(s=>$(e.entities[s].labels).includes(t)&&e.states[s]&&(t===this._lb("hide")||!this._isHidden(s)))}_sorted(t,e){let s=$(this._pref?.roomPrefs?.[t.name]?.order),
a=r=>{let n=s.indexOf(r);return n<0?s.length:n};return $(e).map((r,n)=>[r,n]).sort((r,n)=>a(r[0])-a(n[0])||r[1]-n[1]).map(r=>r[0])}_saveIn(t,e){this._roomPref(t,{order:[...$(this._pref?.roomPrefs?.[t.name]?.order).filter(s=>!e.includes(s)),...e]})}_roomPref(t,e){let s=this._pref?.roomPrefs??{};this._setPref({roomPrefs:{...s,[t.name]:{...s[t.name],...e}}})}_move(t,e,s){let a=[...t];return[a[e],a[e+s]]=[a[e+s],a[e]],a}_resolve(t){let e=this._base&&this._visible(this._withSources(this._base)),s=Object.
keys(t.states).length,a=this._reg;if(!e||!e.auto_rooms&&!e.rooms.some(N=>N.areas||N.label)||!t.areas||!t.entities||a&&a.a===t.areas&&a.e===t.entities&&a.d===t.devices&&a.f===t.floors&&a.n===s)return;this._reg={a:t.areas,e:t.entities,d:t.devices,f:t.floors,n:s};let r=N=>String(N).trim().toLowerCase(),n=Object.values(t.areas),o=N=>n.find(M=>r(M.name)===r(N)||M.area_id===N),h=new Set(e.rooms.flatMap(N=>["lights","blinds","climate"].flatMap(M=>$(N[M]))));[...h].forEach(N=>$(t.states[N]?.attributes.entity_id).
forEach(M=>h.add(M)));let d=this._pref?.overrides??{},c=Object.fromEntries(Object.entries(d).filter(([,N])=>N.name).map(([N,M])=>[N,M.name])),p=new Map;Object.keys(c).length&&(e={...e,names:{...e.names,...c},devices:$(e.devices).map(N=>c[N.switch]?{...N,name:c[N.switch]}:N)});let u=N=>{let M=[],P=t.devices?.[t.entities[N]?.device_id];for(;P&&!M.includes(P);)M.push(P),P=t.devices[P.parent_device_id];return M},m=N=>u(N).at(-1)?.id,v=N=>[...$(t.entities[N]?.labels),...u(N).flatMap(M=>$(M.labels)),...this.
_isHidden(N)?[this._lb("hide")]:[]],g=N=>(t.areas[d[N]?.room]?d[N].room:null)??p.get(m(N))??t.entities[N]?.area_id??u(N).find(M=>M.area_id)?.area_id??null;for(let[N,M]of Object.entries(d))M.room&&t.areas[M.room]&&/^(binary_)?sensor\./.test(N)&&m(N)&&p.set(m(N),M.room);let x=N=>!!this._pref?.shown?.[N],k=(N,M,P)=>{let B=C=>m(C)??C,st=new Set(Object.keys(t.states).filter(C=>C.startsWith(N)&&Z(C,M)).map(B));return Object.keys(t.states).filter(C=>{let F=t.entities[C],R=g(C);return C.startsWith(N)&&!F?.
hidden&&!F?.entity_category&&!st.has(B(C))&&!Z(C,e.hide)&&!v(C).includes(this._lb("hide"))&&!$(e.exclude_areas).some(q=>r(q)===r(t.areas[R]?.name))&&P(C,B(C))})},y=(N,M)=>Object.keys(t.states).filter(P=>P.startsWith(N)&&!t.entities[P]?.hidden&&!Z(P,e.hide)&&!v(P).includes(this._lb("hide"))&&M(t.states[P].attributes,P)),b=(N,M)=>y(N,M)[0],S={alarm:e.alarm??y("alarm_control_panel.",()=>!0),locks:e.locks??y("lock.",(N,M)=>!t.entities[M]?.entity_category),main_climate:e.main_climate??b("climate.",N=>$(
N.hvac_modes).includes("cool")),garage_door:e.garage_door??y("cover.",N=>Vt.includes(N.device_class)),electricity_price:e.electricity_price??b("sensor.",N=>Array.isArray(N.raw_today)),...this._house(t,e),mail:e.mail??b("sensor.",(N,M)=>/posten.*_next_relative$/.test(M))};e={...e,...Object.fromEntries(Object.entries(S).filter(([,N])=>N!=null))};let A=N=>Object.keys(t.states).filter(M=>m(M)===N),O=[],z=(N,M)=>{if(!ut.includes(t.states[N].attributes.device_class))return!1;if(x(N))return!0;let P=t.entities[N]?.
device_id?A(M).some(B=>/^(climate|fan)\./.test(B)||$(t.states[B].attributes.options).includes("finished")||/oven|stekeovn|fridge|freezer|kjol|frys/.test(B))?"appliance":null:"device";return P&&O.push([N,P]),!P};e={...e,doors:[...$(e.doors),...k("binary_sensor.",e.doors,z)]},this._omittedDoors=O,e={...e,cameras:[...$(e.cameras),...k("camera.",e.cameras,()=>!0)]};let I=e.rooms.map(N=>N.label).filter(Boolean),U=new Map,G=new Map,D=(N,M,P)=>(N.get(M)??N.set(M,[]).get(M)).push(P);for(let N of Object.
keys(t.states)){if(!/^(light|cover|climate|sensor)\./.test(N)||Z(N,e.hide)||t.entities[N]?.hidden||t.entities[N]?.entity_category||h.has(N))continue;let M=v(N);if(M.includes(this._lb("hide")))continue;let P=I.find(B=>M.includes(B));P?D(G,P,N):D(U,g(N),N)}let T=new Map;for(let N of Object.keys(t.entities))t.states[N]&&$(t.entities[N].labels).includes(this._lb("show"))&&!$(t.entities[N].labels).includes(this._lb("hide"))&&D(T,g(N),N);for(let N of Object.keys(this._pref?.shown??{}))x(N)&&t.states[N]&&
!v(N).includes(this._lb("hide"))&&D(T,g(N),N);let w=N=>N==null?N:$(N).filter(M=>!v(M).includes(this._lb("hide"))),H=N=>{let M=R=>t.states[R].attributes.device_class,P={};P.lights=N.filter(R=>R.startsWith("light.")),P.blinds=N.filter(R=>R.startsWith("cover.")&&!Vt.includes(M(R))),P.climate=N.filter(R=>R.startsWith("climate.")&&R!==e.main_climate);let B=new Map;N.filter(R=>R.startsWith("sensor.")).forEach(R=>D(B,m(R)??R,R));let st=(R,q)=>R.find($t=>M($t)===q),C=R=>Object.keys(t.states).filter(q=>m(
q)===R),F=[...B].filter(([,R])=>st(R,"temperature")&&st(R,"humidity")).sort((R,q)=>!!st(C(q[0]),"battery")-!!st(C(R[0]),"battery"))[0]?.[1];if(!F){let R=N.find(q=>M(q)==="temperature"&&N.some($t=>M($t)==="humidity"&&$t.replace(/_[^_]+$/,"")===q.replace(/_[^_]+$/,"")));R&&(P.temperature=R,P.humidity=N.find(q=>M(q)==="humidity"&&q.replace(/_[^_]+$/,"")===R.replace(/_[^_]+$/,"")))}return F&&(P.temperature=st(F,"temperature"),P.humidity=st(F,"humidity")),P},L=(N,M)=>{let P=[...M.flatMap(J=>U.get(J.area_id)??
[]),...N.label?G.get(N.label)??[]:[]],B=H(P),st=J=>J&&t.states[J]&&!te.includes(t.states[J].state),C=M.find(J=>st(J.temperature_entity_id));C&&(B.temperature=C.temperature_entity_id);let F=M.find(J=>st(J.humidity_entity_id));F&&(B.humidity=F.humidity_entity_id);let R=t.floors?.[M.find(J=>J.floor_id)?.floor_id],q={...B,floor:R?.name,level:R?.level,...N,icon:this._pref?.roomIcons?.[N.name]??N.icon??M.find(J=>J.icon)?.icon??os.find(([J])=>J.test(N.name))?.[1]??"mdi:door"},$t=M.flatMap(J=>T.get(J.area_id)??
[]);return q.areaIds=M.map(J=>J.area_id),N.lights&&(M.length||N.label)&&(q.lights=[...new Set([...$(N.lights),...B.lights])]),["lights","blinds","climate"].forEach(J=>q[J]=w(q[J])),q.devices=[...new Set([...$(N.devices),...$t])].filter(J=>!["lights","blinds","climate"].some(ne=>$(q[ne]).includes(J))),q.auto=this._auto(t,e,q,m,v,g),q},K=new Set,X=e.rooms.map(N=>{let M=$(N.areas??(e.auto_rooms?N.name:[])).map(o).filter(Boolean);return M.forEach(P=>K.add(P.area_id)),L(N,M)});if(e.auto_rooms){let N=P=>t.
floors?.[P.floor_id]?.level??0;n.filter(P=>!K.has(P.area_id)&&!$(e.exclude_areas).some(B=>r(B)===r(P.name))&&!$(P.labels).includes(this._lb("hide"))).sort((P,B)=>N(B)-N(P)||P.name.localeCompare(B.name,V())).forEach(P=>{let B=L({name:P.name},[P]);(B.lights.length||B.blinds.length||B.climate.length||B.temperature||B.devices.length||B.auto.count)&&X.push(B)});let M=H(U.get(null)??[]);(M.lights.length||M.blinds.length||M.climate.length)&&X.push({name:i("No area"),icon:"mdi:map-marker-question-outlin\
e",lights:M.lights,blinds:M.blinds,climate:M.climate})}this._c=this._full={...e,rooms:this._order(this._season(X))};let tt=((N,M)=>Object.keys(t.states).filter(P=>P.startsWith(M)&&v(P).includes(N)))(this._lb("door"),"binary_sensor.").filter(N=>ut.includes(t.states[N].attributes.device_class));tt.length&&(this._c.doors=[...new Set([...$(e.doors),...tt])]);let dt=Object.keys(t.entities).filter(N=>v(N).includes(this._lb("hide")));dt.length&&(this._c.hide=[...$(e.hide),...dt]),a&&this._loadHist(),this.
requestUpdate()}_auto(t,e,s,a,r,n){let o={security:[],appliances:[],sensors:[],media:[],cameras:[],name:{},info:{}},h=new Set(s.areaIds),d=new Map;if(h.size)for(let y of Object.keys(t.states)){let b=t.entities[y];if(!b||b.hidden||b.entity_category||Z(y,e.hide)||!h.has(n(y)))continue;let S=a(y)??y;(d.get(S)??d.set(S,[]).get(S)).push(y)}let c=y=>t.states[y].attributes.device_class,p=new Set(["lights","blinds","climate","devices"].flatMap(y=>$(s[y]))),u=y=>r(y).includes(this._lb("hide")),m=(y,b,S,A)=>{
p.has(b)||u(b)||this._isLinked(b)||(o[y].push(b),S&&!e.names?.[b]&&(o.name[b]=S),A&&(o.info[b]={...A,icon:this._ownIcon(b)??A.icon}))},v=$(e.devices).filter(y=>!y.switch.startsWith("climate.")&&t.states[y.switch]&&h.has(n(y.switch))),g=new Set,x=y=>String(y??"").trim().toLowerCase();for(let[y,b]of d){let S=t.devices?.[y],A=S?.name_by_user||S?.name,O=T=>b.filter(w=>w.startsWith(T+".")),z=O("binary_sensor");O("lock").forEach(T=>m("security",T)),O("cover").filter(T=>Vt.includes(c(T))).forEach(T=>m(
"security",T)),z.filter(T=>ot[c(T)]).forEach(T=>m("security",T,A));let I=O("sensor").find(T=>{let w=$(t.states[T].attributes.options);return w.includes("run")&&w.includes("finished")});if(I){let T=v.find(H=>x(H.name)===x(A));T&&g.add(T),T??=this._link(I)??void 0;let w=(H,L,K)=>H.find(X=>L.test(`${t.entities[X]?.translation_key??""} ${X}`)&&(!K||c(X)===K));m("appliances",I,A,{c:T,prog:I,icon:T?.icon??se(A??"","mdi:washing-machine"),remaining:w(O("sensor"),/remaining|tid_igjen/,"duration"),progress:w(
O("sensor"),/progress|fremdrift/),door:z.find(H=>c(H)==="door")});continue}z.filter(T=>ut.includes(c(T))&&(Z(T,e.doors)||r(T).includes(this._lb("door")))).forEach(T=>m("security",T)),O("media_player").forEach(T=>m("media",T,A&&x(A)!==x(s.name)?A:S?.model)),O("camera").filter(T=>Z(T,e.cameras)).forEach(T=>m("cameras",T));let U=["light","climate","camera","media_player","cover","lock"].some(T=>O(T).length),G=O("switch").filter(T=>!v.some(w=>w.switch===T));if(U||G.filter(T=>!/child_?lock|barnesikring|_led|indicat|do_not_disturb/.
test(T)).forEach(T=>m("appliances",T,G.length===1?A:void 0,{c:((w,H)=>(w||H?.power)&&{switch:H?.switch??T,power:w??H.power})(O("sensor").find(w=>c(w)==="power"),this._link(T)),icon:t.states[T].attributes.icon??se(A??T,"mdi:power-plug")})),["fan","humidifier","vacuum","water_heater","lawn_mower","valve"].forEach(T=>O(T).forEach(w=>m("appliances",w))),U||!S||O("switch").length||O("fan").length)continue;let D=[["temperature"],["humidity"],["illuminance"],Ft,["carbon_dioxide"],["pm25"],["volume"],["\
enum"]].map(T=>b.find(w=>/^(binary_)?sensor\./.test(w)&&T.includes(c(w)))).filter(Boolean);b.includes(s.temperature)&&!D.some(T=>[...Ft,"illuminance","carbon_dioxide","pm25"].includes(c(T)))||D.length&&!u(D[0])&&m("sensors",D[0],A,{s:D.filter(T=>!u(T)),icon:D.some(T=>Ft.includes(c(T)))?"mdi:motion-sensor":se(A??"",c(D[0])==="temperature"?"mdi:thermometer":"mdi:information-outline")})}v.filter(y=>!g.has(y)).reverse().forEach(y=>{m("appliances",y.switch,y.name,{c:y,icon:y.icon}),o.appliances.at(-1)===
y.switch&&o.appliances.unshift(o.appliances.pop())});for(let y of $(this._pref?.lister?.["security-own"]))t.states[y]&&h.has(n(y))&&!Z(y,e.hide)&&!o.security.includes(y)&&m("security",y);let k=y=>y.startsWith("lock.")?$(e.locks).includes(y)?0:3:y.startsWith("cover.")?1:ut.includes(c(y))?2:4;return o.security.sort((y,b)=>k(y)-k(b)),o.count=["security","appliances","sensors","media","cameras"].reduce((y,b)=>y+o[b].length,0),o}getCardSize(){return 20}getGridOptions(){return{columns:"full"}}set hass(t){
let e=this._hass;this._hass=t,as(t,this._base?.language)&&(ci(),this._reg=null,this.requestUpdate()),this._resolve(t),this._dark=this._c?.theme==="dark"||this._c?.theme!=="light"&&!!t.themes?.darkMode,(!e||Object.keys(e.states).length!==Object.keys(t.states).length||[...this._seen].some(s=>e.states[s]!==t.states[s]))&&this.requestUpdate(),e||(this._loadHist(),this._loadPref()),this._subWx(),this._subNt(),this._applyKiosk()}get hass(){return this._hass}_applyKiosk(t=this.isConnected){let e=this._base?.
kiosk,s=typeof e=="string"&&e.includes("."),a=t&&!!e&&(!s||this._hass?.states[e]?.state==="on"),r=a&&e!=="sidebar",n=a&&e!=="header";if(r!==!!this._kioskStyle?.isConnected){if(this._kioskStyle?.remove(),this._kioskStyle=null,r){let o=this;for(;o&&o.localName!=="hui-root";)o=o.assignedSlot??o.parentNode??o.host;o?.shadowRoot&&(this._kioskStyle=document.createElement("style"),this._kioskStyle.textContent=Ps,o.shadowRoot.append(this._kioskStyle))}requestAnimationFrame(()=>this._measure())}n!==!!this.
_kioskSidebar&&(this._kioskSidebar||!this._hass?.kioskMode)&&(this._kioskSidebar=n,window.dispatchEvent(new CustomEvent("hass-kiosk-mode",{detail:{enable:n}})))}_onView=()=>{let t=window.visualViewport;this.style.setProperty("--free",Math.round(t.height)+"px"),this.style.setProperty("--free-top",Math.max(0,Math.round(t.offsetTop))+"px"),this._reveal()};_reveal(){let t=this.shadowRoot?.activeElement;if(!t?.matches("input, textarea, select, ha-icon-picker"))return;let e=t.parentElement;for(;e&&!(/auto|scroll/.
test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight);)e=e.parentElement;if(!e)return;let s=t.getBoundingClientRect(),a=e.getBoundingClientRect(),r=a.top+34;(s.top<r||s.bottom>Math.min(a.bottom,window.visualViewport.offsetTop+window.visualViewport.height)-12)&&(e.scrollTop+=s.top-r)}_onFocus=this.addEventListener("focusin",()=>setTimeout(()=>this._reveal(),350));_sides(){let t=getComputedStyle(this),e=v=>parseFloat(t.getPropertyValue(`--safe-area-inset-${v}`))||0,s=e("left"),a=e("r\
ight"),r=window.orientation??screen.orientation?.angle,n=s>0&&s===a,o={l:n&&(r===-90||r===270)?Math.min(s,14):s,r:n&&r===90?Math.min(a,14):a},h=()=>{let v=this.getBoundingClientRect();return{l:Math.max(0,Math.round(v.left)),r:Math.max(0,Math.round(document.documentElement.clientWidth-v.right))}},d=(v,g)=>this.style.getPropertyValue(v)!==g+"px"&&this.style.setProperty(v,g+"px"),c=(v,g)=>g>0&&Math.abs(v-g)<=1;d("--pull-l",0),d("--pull-r",0);let p=h(),u={l:c(p.l,s),r:c(p.r,a)};for(let v of["l","r"])
u[v]&&d(`--pull-${v}`,Math.max(0,p[v]-o[v]));let m=h();for(let v of["l","r"])d(`--s${v}`,Math.max(0,o[v]-m[v])),d(`--strip-${v}`,u[v]?m[v]:0)}_measure(){if(!this.isConnected)return;this._sides();let t=Math.max(0,Math.round(this.getBoundingClientRect().top+window.scrollY));t!==this._topOffset&&t<200&&(this._topOffset=t,this.style.setProperty("--top",t+"px"))}updated(){this._measure()}connectedCallback(){super.connectedCallback(),this._draft.listen(),this._resizeObserver=new ResizeObserver(([t])=>{
let e=t.contentRect.width;this._size=e>=1080?"l":e>=680?"m":"s"}),this._resizeObserver.observe(this),this._clock=setInterval(()=>{this._subWx(),this.requestUpdate()},6e4),this._hTimer=setInterval(()=>this._loadHist(),6e5),window.visualViewport?.addEventListener("resize",this._onView),window.visualViewport?.addEventListener("scroll",this._onView),window.addEventListener("popstate",this._onHash),window.addEventListener("hashchange",this._onHash),this._readHash(),[100,600,2e3].forEach(t=>setTimeout(
()=>this._measure(),t)),this._applyKiosk(),window.addEventListener("resize",this._onSize??=()=>this._measure()),window.addEventListener("orientationchange",this._onSize),this._hass&&(this._loadHist(),this._loadPref(),this._subWx(),this._subNt())}disconnectedCallback(){super.disconnectedCallback(),this._draft.stop(),this._applyKiosk(!1),window.removeEventListener("resize",this._onSize),window.removeEventListener("orientationchange",this._onSize),this._unWx(),this._ntSub?.p?.then(t=>t?.()).catch(()=>{}),
this._ntSub=null,this._prefSub?.forEach(t=>t.then(e=>e?.()).catch(()=>{})),this._prefSub=null,this._menu=!1,this._resizeObserver.disconnect(),clearInterval(this._clock),clearInterval(this._hTimer),window.visualViewport?.removeEventListener("resize",this._onView),window.visualViewport?.removeEventListener("scroll",this._onView),window.removeEventListener("popstate",this._onHash),window.removeEventListener("hashchange",this._onHash)}get wxE(){return this._c.weather??Object.keys(this._hass.states).
find(t=>t.startsWith("weather.")&&!this._hass.entities?.[t]?.hidden)}_outTemp(){let t=this._c.outdoor_temperature,e=s=>{let a=parseFloat(s&&this.ok(s)?.attributes.temperature);return Number.isNaN(a)?void 0:a};return(t?.startsWith("weather.")?e(t):this.val(t))??e(this.wxE)}_subWx(){let t=this._c&&this.isConnected&&this.wxE,e=t&&(this._hass.states[t]?.attributes.supported_features??0),s=this._hass?.connection;if(!e||!s?.subscribeMessage||this._wxS?.e===t)return;this._unWx();let a=this._wxS={e:t,un:[]};
this._wx??={};for(let[r,n]of[[2,"hourly"],[1,"daily"]])e&r&&a.un.push(s.subscribeMessage(o=>{this._wx={...this._wx,[n]:$(o.forecast)},this.requestUpdate()},{type:"weather/subscribe_forecast",entity_id:t,forecast_type:n}).catch(o=>{console.warn("husly: could not load the weather forecast",o),this._wxS===a&&setTimeout(()=>{this._wxS===a&&(this._wxS=null)},6e4)}))}_unWx(){$(this._wxS?.un).forEach(t=>t.then(e=>e?.()).catch(()=>{})),this._wxS=null}_readHash(){let t=decodeURIComponent(location.hash.slice(
1));if(t.startsWith("room-")){this._room=t.slice(5),this._sel=null,this._range="d";return}this._room=null,this._sel=null;let[e,s]=t.split("/");this._tab=["weather","robot"].includes(e)||ke.some(a=>a[0]===e)?e:"home",this._sub=s??null}_go(t){this._edit=!1,t!==decodeURIComponent(location.hash.slice(1))&&history.pushState(null,"","#"+encodeURIComponent(t)),this._readHash(),window.scrollTo({top:0})}st(t){if(t)return this._seen.add(t),this._hass.states[t]}ok(t){let e=this.st(t);return e&&!te.includes(
e.state)?e:void 0}val(t){let e=this.ok(t),s=e?parseFloat(e.state):NaN;return Number.isNaN(s)?void 0:s}_ownIcon(t){return this._pref?.overrides?.[t]?.icon}name(t){return this._c.names?.[t]??this.st(t)?.attributes.friendly_name??t}short(t){let e=this.name(t),s=e.replace(cs,"").trim();return this._c.names?.[t]??(s&&s!==this.areaName(t)?s:e)}cableName(t){let e=this._pref?.overrides?.[t]?.name;if(e)return e;let s=this.heaterName(t).replace(/varmekab(el|ler)|gulvvarme|(under)?floor heating|heating cables?/gi,
"").trim();return s?s[0].toUpperCase()+s.slice(1):this.areaName(t)??this.name(t)}heaterName(t){return this._c.names?.[t]??this._c.rooms.find(e=>$(e.climate).includes(t))?.name??this.name(t)}byDomain(t,e=()=>!0,s){return Object.keys(this._hass.states).filter(a=>a.startsWith(t+".")&&!Z(a,this._c.hide)&&(!s||Z(a,s))&&!this._hass.entities?.[a]?.hidden&&this.ok(a)&&e(this.st(a)))}on(t){return $(t).filter(e=>this.ok(e)?.state==="on")}lights(){return[...new Set(this._c.rooms.flatMap(t=>$(t.lights)))]}_outdoor(t){
let e=this._pref?.outdoor?.[t];return e??(this.st(t)?.attributes.device_class==="awning"||Z(t,this._c.outdoor_covers??["cover.*zipscreen*","cover.*markise*","cover.*awning*","cover.*pergola*"]))}covers(){return this._c.rooms.flatMap(t=>$(t.blinds))}batt(t){return t<=(this._c.battery_critical??5)?"crit":t<=this._c.battery_threshold?"warn":"good"}batteries(){return this.byDomain("sensor",t=>t.attributes.device_class==="battery"&&t.attributes.unit_of_measurement==="%",this._c.batteries)}lowBatteries(){
return this.byDomain("sensor",t=>t.attributes.device_class==="battery"&&t.attributes.unit_of_measurement==="%"&&parseFloat(t.state)<=this._c.battery_threshold,this._c.batteries)}doors(){let t=this._c.doors,e=s=>ut.includes(this.st(s)?.attributes.device_class);return t?Object.keys(this._hass.states).filter(s=>s.startsWith("binary_sensor.")&&!Z(s,this._c.hide)&&($(t).includes(s)||Z(s,t)&&e(s))):this.byDomain("binary_sensor",s=>ut.includes(s.attributes.device_class))}dangers(){return Object.keys(this.
_hass.states).filter(t=>t.startsWith("binary_sensor.")&&!Z(t,this._c.hide)&&ot[this.st(t)?.attributes.device_class])}openings(){return this.doors().filter(t=>this.ok(t)?.state==="on")}dead(){let t=this._c,e=new Set;return t.rooms.forEach(s=>["lights","blinds","climate","temperature","humidity","lux"].forEach(a=>$(s[a]).forEach(r=>e.add(r)))),$(t.devices).forEach(s=>{e.add(s.switch),s.power&&e.add(s.power)}),[t.electricity_price,t.power,...$(t.locks),...$(t.garage_door),...$(t.alarm),t.main_climate,
...$(t.maintenance)].forEach(s=>s&&e.add(s)),[...e].filter(s=>!this.ok(s)&&!(this.st(s)?.state==="unknown"&&s.startsWith("input_")))}async _loadHist(){if(!this._hass||!this._c||this._loading)return;let t=this._c.rooms.flatMap(r=>[r.temperature,r.humidity]).filter(r=>r&&this._hass.states[r]);if(!t.length)return;this._loading=!0;let e={},s=!1;try{let r=await this._hass.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-864e5).toISOString(),entity_ids:t,minimal_response:!0,
no_attributes:!0});for(let[n,o]of Object.entries(r))e[n]=o.map(h=>[(h.lu??h.lc)*1e3,parseFloat(h.s)]).filter(h=>!Number.isNaN(h[1]))}catch(r){s=!0,console.warn("husly: could not load history",r)}let a=t.filter(r=>(e[r]?.length??0)<2);if(a.length)try{for(let[r,n]of Object.entries(await this._stats(a,1)))n.length>(e[r]?.length??0)&&(e[r]=n)}catch(r){console.warn("husly: could not load statistics",r)}t.forEach(r=>e[r]??=[]),this._hist=e,this._histErr=s,this._loading=!1}async _stats(t,e){let s=await this.
_hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.now()-e*864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});return Object.fromEntries(Object.entries(s).map(([a,r])=>[a,r.filter(n=>n.mean!=null).map(n=>[typeof n.start=="number"?n.start:Date.parse(n.start),n.mean])]))}async _setRange(t,e){this._range=t,this._sel=null;let s=e.filter(r=>r&&!this._week[r]);if(t!=="u"||!s.length)return;let a={};try{a=await this._stats(s,7)}catch(r){console.warn("husly: c\
ould not load statistics",r)}this._week={...this._week,...Object.fromEntries(s.map(r=>[r,a[r]??[]]))}}climate(t){let e=this._range==="u",s=(e?7:1)*864e5,a=Date.now(),r=a-s,n="climate-"+t.name,o=4,h=[[t.temperature,i("Temperature"),"°","tmp"],[t.humidity,i("Humidity"),rt(),"hum"]].filter(([b])=>this.val(b)!=null).map(([b,S,A,O])=>{let z=e?this._week[b]:this._hist[b],I=this.val(b),U=(z??[]).map(([L,K])=>[Math.max(L,r),K]);if(U.length&&U.push([a,I]),U.length<2)return{e:b,title:S,unit:A,cls:O,cur:I,
d:U,load:!z&&!this._histErr};let G=U.map(L=>L[1]),D=Math.min(...G),T=Math.max(...G),w=[.1,.2,.5,1,2,5,10,20,25].find(L=>Math.floor(D/L+1e-9)*L+o*L>=T-1e-9)??50,H=Math.floor(D/w+1e-9)*w;return{e:b,title:S,unit:A,cls:O,cur:I,d:U,lo:D,hi:T,ch:G.at(-1)-G[0],step:w,a:H,Y:L=>100-(L-H)/(o*w)*100}});if(!h.length)return f;let d=h.filter(b=>b.Y),c=b=>(b-r)/s*100,p=this._sel?.k===n?this._sel.t:null,u=b=>b.reduce((S,A)=>Math.abs(A[0]-p)<Math.abs(S[0]-p)?A:S),m=b=>new Date(b).toLocaleString(V(),e?{weekday:"s\
hort",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"}),v=b=>{let S=b.currentTarget.getBoundingClientRect();this._sel={k:n,t:r+Math.min(1,Math.max(0,(b.clientX-S.left)/S.width))*s}},g=b=>{let S={ArrowRight:1,ArrowLeft:-1}[b.key];S&&(b.preventDefault(),this._sel={k:n,t:Math.min(a,Math.max(r,(p??a)+S*s/24))})},x=[],k=new Date(r);k.setMinutes(0,0,0),e&&k.setHours(0);for(let b=k;b.getTime()<=a;e?b.setDate(b.getDate()+1):b.setHours(b.getHours()+1))b.getTime()>=r&&(e||b.getHours()%6===
0)&&x.push([b.getTime(),e?b.toLocaleDateString(V(),{weekday:"short"}).replace(".",""):Dt(b.getHours())]);let y=b=>p!=null&&b.Y?u(b.d)[1]:b.cur;return l`<section class="card chart">
      <div class="leg">
        ${h.map(b=>l`<button class=${b.cls} @click=${()=>this.info(b.e)}>
              <span><i></i>${b.title}</span><b>${E(y(b))}${b.unit}</b>
            </button>`)}<em aria-live="polite">${p==null?i("Now"):m(p)}</em>
      </div>
      ${d.length?l` <div class="plot ${d.length>1?"two":""}">
                <div class="grid">
                  ${Array.from({length:o+1},(b,S)=>l`<span style="bottom:${S/o*100}%">${d.map((A,O)=>l`<em class="${A.cls} ${O?"right":""}">${E(A.a+S*A.step,A.step<1?1:0)}</em>`)}</span>`)}
                </div>
                <div
                  class="line"
                  role="slider"
                  tabindex="0"
                  aria-label="${i("Trend in {0}",t.name)}"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow=${Math.round(p==null?100:c(p))}
                  aria-valuetext="${p==null?i("Now"):m(p)}: ${d.map(b=>`${b.title} ${E(y(b))}${b.unit}`).join(", ")}"
                  @keydown=${g}
                  @pointerdown=${v}
                  @pointermove=${b=>(b.buttons||b.pointerType==="mouse")&&v(b)}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${d.map(b=>{let S=Math.ceil(b.d.length/200);return qe`<polyline class=${b.cls} points=${b.d.filter((A,O)=>O%S===0||O===b.d.length-1).map(([A,O])=>`${c(A).toFixed(2)},${b.Y(O).toFixed(2)}`).join(" ")} />`})}
                  </svg>
                  ${p==null?f:l`<i class="cur" style="left:${c(p)}%"></i>${d.map(b=>{let S=u(b.d);return l`<i class="pt ${b.cls}" style="left:${c(S[0])}%;top:${b.Y(S[1])}%"></i>`})}`}
                </div>
              </div>
              <div class="marks ${d.length>1?"two":""}">${x.map(([b,S])=>l`<span style="left:${c(b)}%">${S}</span>`)}</div>
              <table>
                <thead>
                  <tr>
                    <td></td>
                    <th scope="col">${i("Lowest")}</th>
                    <th scope="col">${i("Highest")}</th>
                    <th scope="col">${i("Change|noun")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${d.map(b=>l`<tr>
                        <th scope="row">${b.title}</th>
                        <td>${E(b.lo)}${b.unit}</td>
                        <td>${E(b.hi)}${b.unit}</td>
                        <td>${b.ch>0?"+":""}${E(b.ch)}${b.unit}</td>
                      </tr>`)}
                </tbody>
              </table>`:l`<p class="wait">${h.some(b=>b.load)?i("Loading history"):i("No history stored for this period.")}</p>`}
    </section>`}call(t,e,s,a){return window.dispatchEvent(new CustomEvent("haptic",{detail:"light"})),this._hass.callService(t,e,s,a?{entity_id:a}:void 0)}info(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}ask(t,e,s){this._ask={text:t,label:e,run:s}}toggleLights(t){let e=t.filter(s=>this.ok(s));e.length&&this.call("light",this.on(e).length?"turn_off":"turn_on",{},e)}setTemp(t,e){let s=this.ok(t),a=s.attributes,r=a.target_temp_step||.5,n=Math.
min(a.max_temp??30,Math.max(a.min_temp??7,(this._temp[t]??a.temperature??20)+e*r));this._temp={...this._temp,[t]:n},clearTimeout(this._timers[t]),this._timers[t]=setTimeout(async()=>{try{await this.call("climate","set_temperature",{temperature:n},t)}finally{setTimeout(()=>{let{[t]:o,...h}=this._temp;this._temp=h},1500)}},700)}_setNum(t,e){let s=new Intl.NumberFormat(V()).formatToParts(12345).find(n=>n.type==="group")?.value,a=e.value.replace(/\s/g,""),r=parseFloat((s===","&&/,\d{3}(\D|$)/.test(a)?
a.replaceAll(",",""):s==="."&&a.includes(",")?a.replaceAll(".",""):a).replace(",","."));Number.isNaN(r)?e.value=Number(this.st(t).state).toLocaleString(V(),{maximumFractionDigits:2}):this._putNum(t,r)}_putNum(t,e){let s=this.st(t).attributes;this.call(t.split(".")[0],"set_value",{value:Math.min(s.max??1/0,Math.max(s.min??-1/0,e))},t)}_asField(t){let e=this._pref?.numbers?.[t];return e?e==="field":Z(t,this._c.number_fields)||this.st(t)?.attributes.mode==="box"}_down(t,e){!t.target.closest(".ico")&&
this._dimmable(this.st(e))&&this._pull(t,e,Ne(this.st(e)),s=>this._bright(e,s))}_roomLevel(t){let e=t.filter(a=>this._dimmable(this.st(a))),s=e.reduce((a,r)=>a+Ne(this.st(r)),0);return e.length?s&&Math.max(1,Math.round(s/e.length)):t.length?Math.round(this.on(t).length/t.length*100):0}_downRoom(t,e,s,a){let r=s.filter(n=>this._dimmable(this.st(n)));t.target.closest(".tog")||!r.length||this._pull(t,e,a,n=>{if(n===a)return;if(n<1)return this.call("light","turn_off",{},s);let o=this.on(r),h=r.filter(
p=>!o.includes(p)),d=n*r.length,c=(p,u)=>this.call("light","turn_on",{brightness_pct:Math.min(100,Math.max(1,Math.round(u)))},p);o.length&&c(o,d/o.length),h.length&&d>o.length*100&&c(h,(d-o.length*100)/h.length)})}_pull(t,e,s,a){let r=t.currentTarget,n=t.clientX,o=r.offsetWidth,h=!1,d=s,c=u=>{!h&&Math.abs(u.clientX-n)<8||(h||(h=!0,r.setPointerCapture(t.pointerId),this._noClick=Date.now()),d=Math.round(Math.min(100,Math.max(0,s+(u.clientX-n)/o*100))),this._dragLight={e,v:d})},p=u=>{r.removeEventListener(
"pointermove",c),r.removeEventListener("pointerup",p),r.removeEventListener("pointercancel",p),h&&u.type==="pointerup"?(a(d),this._noClick=Date.now(),setTimeout(()=>this._dragLight=null,900)):this._dragLight=null};r.addEventListener("pointermove",c),r.addEventListener("pointerup",p),r.addEventListener("pointercancel",p)}_bright(t,e){e<1?this.call("light","turn_off",{},t):this.call("light","turn_on",{brightness_pct:e},t)}_dimmable(t){return!!t&&(t.attributes.supported_color_modes??["brightness"]).
some(e=>e!=="onoff")}ic(t){return l`<ha-icon .icon=${t}></ha-icon>`}head(t,e,s=ai[t]){let a=ns(t),r=this._pref?.headings?.[a],n=r?.name||t,o=r?.icon||s,h=this._edit&&!js.includes(a)&&!this._c.rooms.some(d=>d.name===t);return l`<div class="head">
      <h2>
        ${o?this.ic(o):f}${n}${h?l`<button
                class="rnd pen"
                aria-label="${i("Change {0}",n)}"
                @click=${()=>this._look={heading:a,name:r?.name??"",icon:r?.icon??"",orig:t,from:s}}
              >
                ${this.ic("mdi:pencil-outline")}
              </button>`:f}
      </h2>
      ${e??f}
    </div>`}_page(){return this._room?"room-"+this._room:["home","lights"].includes(this._tab)?this._tab:`${this._tab}/${this._subNow??""}`}_ownSections(t){let e=Object.entries(this._pref?.sections??{}).filter(([s,a])=>a&&s.startsWith(t+"|")).map(([s,a])=>({id:s,...a,items:$(a.items)}));return this._ord("own-"+t,e,s=>s.id)}_setSection(t,e){let s={...this._pref?.sections};s[t]=e?{name:"",items:[],...s[t],...e}:null,this._setPref({sections:s})}ownSection(t){let e=t.items.filter(r=>this.st(r)&&!this.
_isHidden(r)),s=r=>r.startsWith("light.")?"light":r.startsWith("camera.")?"camera":"row",a=r=>e.filter(n=>s(n)===r);return l`<section class="u own">
      ${this.head(t.name||i("Section"),void 0,t.icon||"mdi:shape-outline")}
      ${a("light").length?l`<div class="lights">
              ${it(a("light"),r=>r,r=>this.light(r,!0))}
            </div>`:f}
      ${a("camera").length?l`<div class="cams">${a("camera").map(r=>l`<button class="cam" @click=${()=>this.info(r)}><img src=${this.st(r).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(r)}</span></button>`)}</div>`:f}
      ${a("row").length?l`<div class="card list">
              ${it(a("row"),r=>r,r=>this.anyRow(r))}
            </div>`:f}
      ${e.length?f:l`<p class="hint lead">${i("Nothing here yet. Choose Edit page to add devices.")}</p>`}
    </section>`}anyRow(t){let e=t.split(".")[0],s=this.ok(t),a=this.st(t)?.attributes.device_class;return s?e==="cover"?Vt.includes(a)?this.safetyRow({},t):this.cover(t,void 0,!0):e==="climate"?this.heater(t,!1,this.name(t)):e==="lock"||e==="binary_sensor"&&(ut.includes(a)||ot[a])?this.safetyRow({},t):e==="media_player"?this.player({},t):e==="vacuum"?this.robotRow(t,this._page()):e==="input_datetime"&&s.attributes.has_date?this.taskRow(t):e==="select"||e==="input_select"?this.choice(t):this.item(
t):l`<div class="row">
        <span class="ri">${this.ic("mdi:help-circle-outline")}</span
        ><button class="grow" @click=${()=>this.info(t)}><b>${this.name(t)}</b><span>${i("Unavailable")}</span></button>
      </div>`}choice(t){let e=this.ok(t),s=$(e?.attributes.options);if(!e||s.length<2||s.length>4)return this.item(t);let a=o=>this._hass.formatEntityState?.(e,o)??o,r=this.areaName(t),n=Math.max(...s.map(o=>a(o).length))*s.length>28;return l`<div class="chc ${this._isOpen(t)?"isopen":""}">
      <div class="row">
        <button class="ri" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??e.attributes.icon??"mdi:form-select")}</button
        ><button class="grow" @click=${()=>this.info(t)}><b>${this.name(t)}</b>${r?l`<span>${r}</span>`:f}</button>
      </div>
      <div class="opts ${n?"":"one"}" style="--n:${s.length}" role="group" aria-label=${this.name(t)}>
        ${s.map(o=>l`<button aria-pressed=${o===e.state} @click=${()=>o!==e.state&&this.call(t.split(".")[0],"select_option",{option:o},t)}>${a(o)}</button>`)}
      </div>
    </div>`}_guards(){let t=this._c;return $(this._pref?.lister?.["security-own"]).filter(e=>this._hass.states[e]&&!$(t.locks).includes(e)&&!Z(e,t.hide))}_isGuard(t){return $(this._pref?.lister?.["security-own"]).includes(t)}_isOpen(t){let e=this.ok(t);return!!e&&(t.startsWith("lock.")?e.state!=="locked":$(this._pref?.counts?.[t]).includes(e.state))}_statesOf(t){let e=this.st(t);return t.startsWith("lock.")?[]:Array.isArray(e?.attributes.options)?e.attributes.options.map(s=>[s,this._hass.formatEntityState?.(
e,s)??s]):t.startsWith("cover.")?[["open",i("Open")],["closed",i("Closed")]]:[["on",i("On")],["off",i("Off")]]}_addGuard(){let t=()=>new Set([...$(this._c.locks),...$(this._pref?.lister?.["security-own"])]);this._pick={title:i("Add to Locks"),hint:i("Anything that locks or closes something. Search to find all devices."),ids:e=>Object.keys(this._hass.states).filter(s=>!t().has(s)&&(e||/^(lock|select|input_select)\./.test(s))&&!this._hass.entities?.[s]?.entity_category),run:e=>{let s=this._pref?.hidden??
{};this._setPref({lister:{...this._pref?.lister,"security-own":[...$(this._pref?.lister?.["security-own"]),e]},...s[e]?{hidden:{...s,[e]:!1}}:{}})}}}_isGrouped(t){return t.startsWith("room-")||["security/status","climate/shades"].includes(t)}withOwn(t,e){let s=this._ownSections(t),a=this._isGrouped(t);return this._edit?l`${a?e:this._ownOrder(t,s).map((r,n,o)=>r.id==="main"?e:this.ownBlock(r,this.arrows(r.name||i("Section"),n,o.length,h=>this._saveList("own-"+t,this._move(o.map(d=>d.id),n,h)))))}${this.
addSection(t)}`:!s.length||a?e:l`<div class="ownwrap">
      ${it(this._ownOrder(t,s),r=>r.id,r=>r.id==="main"?l`<div>${e}</div>`:l`<div>${this.ownSection(r)}</div>`)}
    </div>`}_ownOrder(t,e){return this._ord("own-"+t,[{id:"main"},...e],s=>s.id)}_withOwnGroups(t,e,s){let a=this._ownOrder(e,this._ownSections(e)),r=a.findIndex(o=>o.id==="main"),n=o=>[o.id,o.name||i("Section"),o.icon||"mdi:shape-outline",[],o];return this._ord(t,[...a.slice(0,r).map(n),...s,...a.slice(r+1).map(n)],o=>o[0])}_ownAround(){let t=s=>s.findIndex(a=>!a[4]),e=s=>s.filter(a=>a[4]).map(a=>this.ownSection(a[4]));return[s=>e(t(s)<0?[]:s.slice(0,t(s))),s=>e(t(s)<0?s:s.slice(t(s)))]}addSection(t){
return l`<button
      class="pill add wide sect"
      @click=${()=>this._look={section:`${t}|${Date.now().toString(36)}`,name:"",icon:"",fresh:!0}}
    >
      ${this.ic("mdi:plus")}${i("Add section")}
    </button>`}ownBlock(t,e){let s=t.name||i("Section");return l`<div class="grp2">
      <div class="head">
        <h2>
          ${this.ic(t.icon||"mdi:shape-outline")}${s}<button
            class="rnd pen"
            aria-label="${i("Change {0}",s)}"
            @click=${()=>this._look={section:t.id,name:t.name??"",icon:t.icon??""}}
          >
            ${this.ic("mdi:pencil-outline")}
          </button>
        </h2>
        ${e??f}
      </div>
      ${t.items.length?this.sorter("items-"+t.id,t.items.filter(a=>this.st(a)).map(a=>({id:a,name:this.name(a),sub:this.areaName(a)})),a=>this._setSection(t.id,{items:a}),a=>l`<button
                  class="rnd"
                  aria-label="${i("Remove")} ${this.name(a)}"
                  @click=${()=>this._setSection(t.id,{items:t.items.filter(r=>r!==a)})}
                >
                  ${this.ic("mdi:close")}
                </button>`):l`<p class="hint lead">${i("No devices yet.")}</p>`}
      <button class="pill add wide" @click=${()=>this._pick={section:t.id,title:i("Add to {0}",s)}}>
        ${this.ic("mdi:plus")}${i("Add device")}
      </button>
    </div>`}lookDialog(){let t=this._look;if(!t)return f;let e=()=>this._look=null,s=n=>this._look={...this._look,...n},a=()=>{let{name:n,icon:o}=this._look,h={name:n.trim(),icon:(o??"").trim()};if(t.section){if(!h.name)return;this._setSection(t.section,h)}else t.room?this._setPref({roomIcons:{...this._pref?.roomIcons,[t.room]:h.icon}}):this._setPref({headings:{...this._pref?.headings,[t.heading]:h.name||h.icon?h:{}}});e(),t.fresh&&(this._pick={section:t.section,title:i("Add to {0}",h.name)})},r=t.
fresh?i("New section"):t.room?t.room:t.section?i("Change section"):t.orig;return l`<div class="scrim top" @click=${e} @keydown=${n=>n.key==="Escape"&&e()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label=${r} @click=${n=>n.stopPropagation()}>
        <header>
          <span class="an"><b>${r}</b></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${e}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${t.room?f:l`<label class="fe"
                  ><span>${i("Name")}</span
                  ><input
                    type="text"
                    autocomplete="off"
                    enterkeyhint="done"
                    placeholder=${t.orig??i("For example Garden or Pets")}
                    .value=${t.name}
                    @input=${n=>s({name:n.target.value})}
                    @keydown=${n=>n.key==="Enter"&&a()}
                /></label>`}
          ${this.iconField(t.icon,t.from,n=>s({icon:n}))}
          ${t.room?l`<p class="ak">${i("The name of the room is the name of the area in Home Assistant.")}</p>`:f}
          <span class="kn2"
            >${t.section&&!t.fresh?l`<button
                    class="pill"
                    @click=${()=>{let n=this._pref.sections[t.section];this._setSection(t.section,null),e(),this._toast(i("The section was removed"),void 0,()=>this._setSection(t.section,n))}}
                  >
                    ${this.ic("mdi:delete-outline")}${i("Remove")}
                  </button>`:l`<button class="pill" @click=${e}>${i("Cancel")}</button>`}<button class="pill pri" ?disabled=${!!t.section&&!t.name.trim()} @click=${a}>${t.fresh?i("Next"):i("Save")}</button></span
          >
        </section>
      </section>
    </div>`}iconField(t,e,s){this._loadIconPicker();let a=!!customElements.get("ha-icon-picker");return l`<div class="fe">
      <span>${i("Icon")}</span>
      ${a?l`<ha-icon-picker
              .hass=${this._hass}
              .value=${t||""}
              .placeholder=${e??""}
              @value-changed=${r=>{r.stopPropagation(),s(r.detail.value??"")}}
            ></ha-icon-picker>`:l`<span class="icf"
              >${this.ic(/^[\w-]+:[\w-]+$/.test(t??"")?t:e??"mdi:shape-outline")}<input
                type="text"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder=${e??"mdi:flower"}
                aria-label="${i("Icon")}"
                .value=${t??""}
                @change=${r=>s(r.target.value.trim())}
            /></span>`}
      <div class="icg" role="group" aria-label="${i("Suggestions")}">
        ${hs.map(r=>l`<button aria-pressed=${t===r} aria-label=${r.slice(4)} @click=${()=>s(t===r?"":r)}>${this.ic(r)}</button>`)}
      </div>
    </div>`}async _loadIconPicker(){if(!(this._iconLoad||customElements.get("ha-icon-picker"))){this._iconLoad=!0;try{if(await(await(await window.loadCardHelpers?.())?.createCardElement({type:"button",entity:Object.keys(this._hass.states)[0]}))?.constructor.getConfigElement?.(),!customElements.get("ha-icon-picker")&&customElements.get("ha-selector")){let s=document.createElement("ha-selector");s.hass=this._hass,s.selector={icon:{}},s.style.display="none",this.renderRoot.append(s),await Promise.race(
[customElements.whenDefined("ha-icon-picker"),new Promise(a=>setTimeout(a,3e3))]),s.remove()}}catch(t){console.warn("husly: the icon picker of Home Assistant is not available",t)}this.requestUpdate()}}empty(t){return l`<p class="empty">${t}</p>`}light(t,e){let s=this.st(t),a=this._dragLight?.e===t?this._dragLight.v:Ne(s),r=a>0,n=this._dimmable(s);return l`<div
      class="light ${r?"on":""} ${this._dragLight?.e===t?"drag":""}"
      style="--v:${a}%"
      @pointerdown=${o=>this._down(o,t)}
      role=${n?"slider":f}
      tabindex=${n?0:f}
      aria-label=${this.name(t)}
      aria-valuenow=${n?a:f}
      aria-valuemin=${n?0:f}
      aria-valuemax=${n?100:f}
      @keydown=${o=>{if(o.target!==o.currentTarget||!n)return;let h={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[o.key];h&&(o.preventDefault(),this._bright(t,Math.min(100,Math.max(0,a+h))))}}
    >
      <button class="ico" aria-label="${i("Turn {0} {1}",r?i("off"):i("on"),this.name(t))}" @click=${()=>this.call("light","toggle",{},t)}>
        ${this.ic(this._ownIcon(t)??s.attributes.icon??(r?"mdi:lightbulb-on":"mdi:lightbulb-off-outline"))}
      </button>
      <button class="txt" @click=${()=>Date.now()-(this._noClick??0)>300&&this.info(t)}>
        <b>${this.name(t)}</b><span>${r?n?a+rt():i("On"):i("Off")}${e&&this.areaName(t)?", "+this.areaName(t):""}</span>
      </button>
    </div>`}_openAll(t){let e=Date.now(),s=this._c.blind_partial??75;this._taps=e-(this._tapT??0)<900?this._taps+1:1,this._tapT=e;let a=this._taps===1?s:this._taps===3?100:null;if(a==null)return;a===100&&(this._taps=0);let r=t.filter(o=>(this.st(o).attributes.supported_features??0)&4),n=t.filter(o=>!r.includes(o));r.length&&this.call("cover","set_cover_position",{position:a},r),n.length&&this.call("cover","open_cover",{},n),this._toast(a===100?i("Opening the blinds fully"):i("Opening the blinds \
to {0}%",a))}cover(t,e,s){let a=this.st(t),r=a.attributes.current_position,n=this._size!=="l"&&!!((a.attributes.supported_features??0)&4),o="g"+t;return l`<div class="row">
        <button class="ri ${a.state==="open"?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(a.state==="closed"?"mdi:roller-shade-closed":"mdi:roller-shade"))}</button
        ><button class="grow" aria-expanded=${n?this._expanded===o:f} @click=${()=>n?this._toggleExpanded(o):this.info(t)}>
          <b>${e??this.name(t)}</b
          ><span
            >${s&&this.areaName(t)?`${this.areaName(t)}, `:""}${(h=>s&&this.areaName(t)?h.toLowerCase():h)(a.state==="open"&&r!=null&&r<100?i("{0}% open",r):zt[a.state]??a.state)}${n?this._chevron(o):f}</span
          >
        </button>
        <div class="seg">
          ${[["open_cover","mdi:chevron-up",i("Open|verb")],["stop_cover","mdi:stop",i("Stop")],["close_cover","mdi:chevron-down",i("Close")]].map(([h,d,c])=>l`<button aria-label="${c} ${this.name(t)}" @click=${()=>this.call("cover",h,{},t)}>${this.ic(d)}</button>`)}
        </div>
      </div>
      ${n&&this._expanded===o?l`<div class="expanded">
              ${this._blindWindow(t,e??this.name(t))}
              <p class="src">${i("Drag the blind to set its height.")}</p>
              <button class="link" @click=${()=>this.info(t)}>${i("More settings")} ${this.ic("mdi:chevron-right")}</button>
            </div>`:f}`}_dragCover(t,e,s,a){if(t.button)return;let r=t.currentTarget,n=r.getBoundingClientRect().height,o=t.clientY,h=!1,d=s;r.setPointerCapture(t.pointerId);let c=u=>{let m=u.clientY-o;!a||!h&&Math.abs(m)<5||(h=!0,d=Math.max(0,Math.min(100,Math.round((s-m/n*100)/5)*5)),this._coverDrag={e,p:d})},p=u=>{if(["pointermove","pointerup","pointercancel"].forEach((m,v)=>r.removeEventListener(m,v?p:c)),!h){u.type==="pointerup"&&this.info(e);return}u.type==="pointerup"&&d!==s?(this.call("c\
over","set_cover_position",{position:d},e),setTimeout(()=>this._coverDrag=null,1200)):this._coverDrag=null};r.addEventListener("pointermove",c),r.addEventListener("pointerup",p),r.addEventListener("pointercancel",p)}_blindWindow(t,e){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),r=this._coverDrag?.e===t?this._coverDrag.p:a,n=!!((s.attributes.supported_features??0)&4);return l`<div
      class="vin ${this._coverDrag?.e===t?"drag":""}"
      role="slider"
      tabindex="0"
      aria-label="${i("{0}, position",e)}"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${r}
      aria-valuetext="${i("{0} percent open",r)}"
      @pointerdown=${o=>this._dragCover(o,t,a,n)}
      @keydown=${o=>{let h={ArrowUp:10,ArrowDown:-10}[o.key];o.key==="Enter"?this.info(t):h&&n&&(o.preventDefault(),this.call("cover","set_cover_position",{position:Math.max(0,Math.min(100,a+h))},t))}}
    >
      <i style="height:${100-r}%">${n?l`<u>${this.ic("mdi:unfold-more-horizontal")}</u>`:f}</i>
    </div>`}blindTile(t,e){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),r=this._coverDrag?.e===t?this._coverDrag.p:a;return l`<div class="card gf">
      ${this._blindWindow(t,e)}
      <div class="gn">
        <b>${e}</b><span>${r!==a?i("To {0}%",r):s.state==="open"&&a<100?i("{0}% open",a):zt[s.state]??s.state}</span>
      </div>
      <div class="seg">
        ${[["open_cover","mdi:chevron-up",i("Open|verb")],["stop_cover","mdi:stop",i("Stop")],["close_cover","mdi:chevron-down",i("Close")]].map(([n,o,h])=>l`<button aria-label="${h} ${e}" @click=${()=>this.call("cover",n,{},t)}>${this.ic(o)}</button>`)}
      </div>
    </div>`}blinds(t,e,s,a){let r=this._c,n=r.blind_partial??75;return l`<div class="gx">
      ${e.length?l`<section style="flex:${e.length} 1 ${Math.min(e.length,4)*212}px">
              ${this.head(i("Blinds"),l`<div class="tools">
                  <button
                    class="pill"
                    aria-label="${i("Open all blinds to {0} percent. Tap three times to open fully.",n)}"
                    @click=${()=>this._openAll(e)}
                  >
                    ${this.ic("mdi:chevron-double-up")}${i("Open all")}</button
                  ><button
                    class="pill"
                    aria-label="${i("Close all blinds")}"
                    @click=${()=>{this._taps=0,this.call("cover","close_cover",{},e),this._toast(i("Closing the blinds"))}}
                  >
                    ${this.ic("mdi:chevron-double-down")}${i("Close all")}
                  </button>
                </div>`)}
              <div class="gg">${e.map(o=>this.blindTile(o,s(o)))}</div>
              <p class="src">${i("Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.",n)}</p>
            </section>`:f}${t.length?l`<section
              style="order:${a?-1:0};flex:${t.length} 1 ${Math.min(t.length,4)*212}px;max-width:${t.length*360}px"
            >
              ${this.head(i("Outdoor shades"),void 0,"mdi:weather-sunny")}
              <div class="gg">${t.map(o=>this.blindTile(o,this.name(o)))}</div>
            </section>`:f}
    </div>`}_heatKey(t){return this._heatDay?`${t}|${this._heatDay}`:t}async _loadHeat(t){let e=this._heatDay??0,s=p=>e?`${p}|${e}`:p,a=Date.now()-e*864e5;if(this._heatLoadedAt??={},t=t.filter(p=>Date.now()-(this._heatLoadedAt[s(p)]??0)>3e5),this._heatLoading||!t.length)return;this._heatLoading=!0,t.forEach(p=>this._heatLoadedAt[s(p)]=Date.now()),await null;let r=t.map(p=>this._watt(p)).filter(Boolean),n=a-864e5,o={},h=p=>typeof p=="number"?p<1e11?p*1e3:p:+new Date(p),[d,c]=await Promise.all([this.
_hass.callWS({type:"history/history_during_period",start_time:new Date(n).toISOString(),end_time:new Date(a).toISOString(),entity_ids:t,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).catch(p=>(console.warn("husly: could not load climate history",p),{})),r.length?this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(n).toISOString(),end_time:new Date(a).toISOString(),statistic_ids:r,period:"hour",types:["mean"]}).catch(()=>({})):{}]);for(let p of t){let u=$(
d?.[p]).map(x=>({t:Math.max(n,h(x.lu??x.lc??x.last_updated)),a:x.a??x.attributes??{}})),m=new Map,v=[];u.forEach(x=>{let k=Number(x.a.current_temperature);if(x.a.current_temperature==null||Number.isNaN(k))return;let y=Math.floor((x.t-n)/6e5),b=m.get(y)??[0,0];m.set(y,[b[0]+k,b[1]+1])}),u.forEach((x,k)=>{let y=x.a.hvac_action;if(!["heating","cooling","preheating"].includes(y))return;let b=u[k+1]?.t??a,S=v.at(-1);S&&S.g===y&&x.t-S.b<1e3?S.b=b:v.push({a:x.t,b,g:y})});let g=$(c?.[this._watt(p)]).filter(
x=>x.mean!=null).map(x=>[h(x.start),x.mean]);o[s(p)]={start:n,end:a,temp:[...m].sort((x,k)=>x[0]-k[0]).map(([x,[k,y]])=>[n+(x+.5)*6e5,k/y]),target:u.filter(x=>x.a.temperature!=null).map(x=>[x.t,Number(x.a.temperature)]).filter((x,k,y)=>!k||y[k-1][1]!==x[1]),active:v,watt:g,kwh:g.length?g.reduce((x,k)=>x+k[1],0)/1e3:null}}this._heatHistory={...this._heatHistory,...o},this._heatLoading=!1,this.requestUpdate()}_watt(t){return $(this._c.devices).find(e=>e.switch===t)?.power}heatChart(t,e){if(!e)return l`<div class="wait">${i(
"Loading history.")}</div>`;if(e.temp.length<2)return l`<div class="wait">${i("No history stored for this day.")}</div>`;let s=[...e.temp.map(y=>y[1]),...e.target.map(y=>y[1])],a=Math.floor(Math.min(...s)),r=Math.ceil(Math.max(...s));r-a<2&&(r++,a=r-a<2?a-1:a);let n=y=>(y-e.start)/(e.end-e.start)*100,o=y=>100-(y-a)/(r-a)*100,h=Math.max(...e.watt.map(y=>y[1]),1),d=[];for(let y=0;y<e.target.length;y++){let[b,S]=e.target[y];d.push(`${n(b).toFixed(2)},${o(S).toFixed(1)}`,`${n(e.target[y+1]?.[0]??e.end).
toFixed(2)},${o(S).toFixed(1)}`)}let c=[],p=new Date(e.start);p.setMinutes(0,0,0);for(let y=0;y<26;y++)p.setHours(p.getHours()+1),p.getHours()%6===0&&+p<e.end&&c.push([n(+p),Dt(p.getHours())]);let u=this._heatCursor,m=u==null?null:(()=>{let y=e.start+u*(e.end-e.start),b=e.temp.reduce((z,I)=>Math.abs(I[0]-y)<Math.abs(z[0]-y)?I:z),S=e.target.filter(z=>z[0]<=y).at(-1),A=e.watt.find(z=>y>=z[0]&&y<z[0]+36e5),O=new Date(y);return{n:Math.abs(b[0]-y)<36e5?b:null,m:S,w:A,running:!e.watt.length&&e.active.
some(z=>y>=z.a&&y<=z.b),kl:`${Tt(O.getHours(),O.getMinutes())}`}})(),v=y=>{let b=y.currentTarget.getBoundingClientRect();this._heatCursor=Math.min(1,Math.max(0,(y.clientX-b.left)/b.width)),this.requestUpdate()},g=()=>{this._heatCursor=null,this.requestUpdate()},x=y=>{let b={ArrowRight:1,ArrowLeft:-1}[y.key];b?(y.preventDefault(),this._heatCursor=Math.min(1,Math.max(0,(this._heatCursor??1)+b/96)),this.requestUpdate()):y.key==="Escape"&&g()},k=m&&[i("{0}",m.kl),m.n&&`${E(m.n[1])}°`,m.m&&i("target\
 {0}°",E(m.m[1],m.m[1]%1?1:0)),m.w&&`${E(m.w[1],0)} W`,m.running&&i("running")].filter(Boolean);return l`<div class="kg">
      <div class="ky"><em>${r}°</em><em>${a}°</em></div>
      <div
        class="kp"
        role="slider"
        tabindex="0"
        aria-label="${i("Temperature over time")}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${Math.round((u??1)*100)}
        aria-valuetext=${k?k.join(", "):i("Use the arrow keys to read values")}
        @pointerdown=${v}
        @pointermove=${v}
        @pointerleave=${y=>y.pointerType==="mouse"&&g()}
        @pointercancel=${g}
        @blur=${g}
        @keydown=${x}
      >
        ${e.watt.length?e.watt.map(([y,b])=>l`<i style="left:${Math.max(0,n(y))}%;width:${Math.max(.5,36e5/864e5*100-.6)}%;height:${b/h*45}%"></i>`):e.active.map(y=>l`<s class=${y.g} style="left:${n(y.a)}%;width:${Math.max(.3,n(y.b)-n(y.a))}%"></s>`)}<svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            class="ar"
            points="${n(e.temp[0][0]).toFixed(2)},100 ${e.temp.map(y=>`${n(y[0]).toFixed(2)},${o(y[1]).toFixed(1)}`).join(" ")} ${n(e.temp.at(-1)[0]).toFixed(2)},100"
          />
          <polyline class="ml" points=${d.join(" ")} />
          <polyline class="tp" points=${e.temp.map(y=>`${n(y[0]).toFixed(2)},${o(y[1]).toFixed(1)}`).join(" ")} /></svg
        >${m?l`<b class="kv1" style="left:${u*100}%"></b>${m.n?l`<b class="kpt" style="left:${u*100}%;top:${o(m.n[1])}%"></b>`:f}`:f}
      </div>
      <div class="kx">
        ${m?l`<p style="left:${u*100}%;transform:translateX(${-u*100}%)">${k.map((y,b)=>l`<span class=${b===1&&m.n?"t":""}>${y}</span>`)}</p>`:c.map(([y,b])=>l`<span style="left:${y}%">${b}</span>`)}
      </div>
    </div>`}heatLegend(){let t=this._heatDay??0,e=r=>()=>{this._heatDay=Math.min(9,Math.max(0,t+r)),this._heatCursor=null,this.requestUpdate()},s=new Date(Date.now()-t*864e5),a=t?i("24 hours to {0} {1}",s.toLocaleDateString(V(),{weekday:"short",day:"numeric",month:"short"}).replace(/\./g,"").replace(/^(\S+) (\d+)/,"$1 $2."),nt(s.getHours())):i("Last 24 hours");return l`<div class="kl">
      <span class="tp"><i></i>${i("Temperature")}</span><span class="ml"><i></i>${i("Target")}</span
      ><span class="wt2"><i></i>${i("Power or running")}</span>
      <div class="kd">
        <button aria-label="${i("Previous day")}" ?disabled=${t>=9} @click=${e(1)}>${this.ic("mdi:chevron-left")}</button
        ><em aria-live="polite">${a}</em
        ><button aria-label="${i("Next 24 hours")}" ?disabled=${!t} @click=${e(-1)}>${this.ic("mdi:chevron-right")}</button>
      </div>
    </div>`}_heatFacts(t){let e=this._heatHistory?.[this._heatKey(t)],s=t===this._c.main_climate,a=s?this._outTemp():null,r=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null,n=this._heatDay?i("This day"):i("Last 24 h"),o=e&&!e.watt.length?e.active.reduce((d,c)=>d+c.b-c.a,0)/6e4:0,h=s||this._size!=="l"?$(e?.temp).map(d=>d[1]):[];return[a!=null&&[i("Outside"),`${E(a,0)}°`],h.length>1&&[i("Low and high"),`${E(Math.min(...h))}° / ${E(Math.max(...h))}°`],o>=1&&[i("Runtime"),o>=60?i(
"{0} hours",E(o/60,1)):i("{0} min",E(o,0))],e?.kwh!=null&&[n,`${E(e.kwh,1)} kWh`],e?.kwh!=null&&r!=null&&!this._heatDay&&[i("Approx."),i("{0} {cur}",E(e.kwh*r,e.kwh*r<10?2:0))]].filter(Boolean)}_heatNumbers(t,e){let s=this.st(t)?.attributes.current_temperature;return l`<div class="kn"><strong>${s==null?"–":E(s)+"°"}</strong>${e.map(([a,r])=>l`<div><b>${r}</b><span>${a}</span></div>`)}</div>`}_toggleExpanded(t){this._expanded=this._expanded===t?null:t,this._heatCursor=null,this.requestUpdate()}_heatExpanded(t){
return this._size==="l"||this._expanded!=="v"+t?f:(this._loadHeat([t]),l`<div class="expanded">
      <div class="kn">${this._heatFacts(t).map(([e,s])=>l`<div><b>${s}</b><span>${e}</span></div>`)}</div>
      ${this.heatChart(t,this._heatHistory?.[this._heatKey(t)])}${this.heatLegend()}<button class="link" @click=${()=>this.info(t)}>
        ${i("More settings")} ${this.ic("mdi:chevron-right")}
      </button>
    </div>`)}_chevron(t){return this._size==="l"?f:this._turn(this._expanded===t)}_turn(t){return l`<svg class="pil ${t?"flipped":""}" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>`}heatCard(t,e,s){let a=this.ok(t);if(!a)return f;let r=a.attributes,n=a.state==="off",o=t===this._c.main_climate,h={heating:i("Heating|action"),preheating:i("Heating|action"),cooling:i("Cooling"),defrosting:i("Defrosting")}[r.hvac_action],d=this._heatHistory?.[this._heatKey(t)],c=this.val(this.
_watt(t)),p=this._temp[t]??r.temperature,u=this._heatFacts(t),m={Auto:i("Auto"),Low:i("Low"),LowMid:i("Medium low"),Mid:i("Medium"),HighMid:i("Medium high"),High:i("High"),none:i("Normal"),quiet:i("Quiet"),powerful:i("Powerful"),heat_8_15:i("Frost protection"),eco:i("Eco"),boost:i("Powerful"),away:i("Away"),auto:i("Auto"),low:i("Low"),medium:i("Medium"),high:i("High")},v=(x,k,y,b,S,A)=>k.length>1&&y!=null?l`<label title=${x}
              >${this.ic(A)}<select aria-label="${x}, ${e}" @change=${O=>this.call("climate",b,{[S]:O.target.value},t)}>
                ${k.map(O=>l`<option value=${O} ?selected=${O===y}>${m[O]??O}</option>`)}
              </select></label
            >`:f,g=o?[...$(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),a.state].filter((x,k,y)=>pt[x]&&y.indexOf(x)===k&&($(r.hvac_modes).includes(x)||x===a.state)):[];return l`<section class="card vkk ${o?"main":""}">
      <div class="vs">
        <div class="row">
          <button
            class="ri ${h===i("Heating|action")?"hot":h===i("Cooling")?"cold":""}"
            aria-label="${i("{0} in Home Assistant",this.name(t))}"
            @click=${()=>this.info(t)}
          >
            ${this.ic(h===i("Heating|action")?"mdi:fire":h===i("Cooling")?"mdi:snowflake":o?"mdi:heat-pump-outline":/varmekab|gulvvarme|floor heating|heating cable/i.test(`${s} ${e}`)?"mdi:heating-coil":"mdi:radiator")}</button
          ><button class="grow" @click=${()=>this.info(t)}>
            <b>${e}</b
            ><span class=${h===i("Heating|action")?"hot":""}
              >${n?i("Off"):h??i("Idle|heating")}${c>=1?`, ${E(c,0)} W`:""}</span
            >
          </button>
          ${n||p==null?l`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${i("Turn on")}</button>`:l`<div class="step"><button aria-label="${i("Lower temperature, {0}",e)}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${E(p,p%1?1:0)}°</b><button aria-label="${i("Raise temperature, {0}",e)}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
        </div>
        ${o?l`<div class="kv">
                <div class="km" role="group" aria-label="${i("Operating mode")}">
                  ${g.map(x=>l`<button aria-pressed=${a.state===x} aria-label=${pt[x][0]} title=${pt[x][0]} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:x},t)}>${this.ic(pt[x][1])}<span>${pt[x][0]}</span></button>`)}
                </div>
                ${v(i("Fan"),$(r.fan_modes),r.fan_mode,"set_fan_mode","fan_mode","mdi:fan")}${v(i("Program"),$(r.preset_modes),r.preset_mode,"set_preset_mode","preset_mode","mdi:tune-variant")}
              </div>`:f}
        ${this._heatNumbers(t,u)}
      </div>
      <div class="vg">${this.heatChart(t,d)}</div>
    </section>`}heater(t,e,s){let a=this.st(t),r=a.attributes,n=a.state==="off",o=r.hvac_action==="heating";return l`<div class="row">
        <button class="ri ${o?"hot":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(o?"mdi:fire":e?"mdi:heating-coil":n?"mdi:radiator-off":"mdi:radiator"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?f:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${s??(e?this.cableName(t):this.heaterName(t))}</b
          ><span class=${o?"hot":""}
            >${n?i("Off"):o?i("Heating|action"):pt[a.state]?.[0]??a.state}${r.current_temperature!=null?i(", now {0}°",E(r.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${n||r.temperature==null?l`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${i("Turn on")}</button>`:l`<div class="step"><button aria-label="${i("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${E(this._temp[t]??r.temperature,(this._temp[t]??r.temperature)%1?1:0)}°</b><button aria-label="${i("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      ${this._heatExpanded(t)}`}dial(t){let e=this.ok(t);if(!e)return f;let s=e.attributes,a=e.state==="off",r=this._temp[t]??s.temperature,n={heating:i("Heating|action"),preheating:i("Heating|action"),cooling:i("Cooling"),defrosting:i("Defrosting")}[s.hvac_action],o=n===i("Heating|action"),h=n===i("Cooling"),d=[...$(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),e.state].filter((c,p,u)=>pt[c]&&u.indexOf(c)===p&&($(s.hvac_modes).includes(c)||c===e.state));return l`<section class="card hp">
      <div class="row">
        <button class="ri ${o?"hot":h?"cold":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(o?"mdi:fire":h?"mdi:snowflake":"mdi:heat-pump-outline"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?f:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${this.name(t)}</b
          ><span class=${o?"hot":""}
            >${a?i("Off"):n??i("Idle|heating")}${s.current_temperature!=null?i(", now {0}°",E(s.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${a||r==null?f:l`<div class="step"><button aria-label="${i("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${E(r,r%1?1:0)}°</b><button aria-label="${i("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      <div class="hpm" role="group" aria-label="${i("Operating mode")}">
        ${d.map(c=>l`<button aria-pressed=${e.state===c} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:c},t)}>${this.ic(pt[c][1])}${pt[c][0]}</button>`)}
      </div>
      ${this._heatExpanded(t)}
    </section>`}spark(t,e=""){let s=this._hist[t];if(!s||s.length<3)return f;let a=Date.now()-864e5,r=s.map(p=>p[1]),n=Math.min(...r),o=Math.max(...r),h=Math.max(o-n,1),d=Math.ceil(s.length/60),c=s.filter((p,u)=>u%d===0||u===s.length-1).map(([p,u])=>`${Math.max(0,(p-a)/864e5*100).toFixed(1)},${(26-(u-n)/h*22).toFixed(1)}`);return l`<svg class="spark ${e}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points=${c.join(" ")} /></svg>`}spark2(t){let e=(s,a)=>{let r=this.
_hist[s];if(!r||r.length<3)return f;let n=Date.now()-864e5,o=r.map(p=>p[1]),h=Math.min(...o),d=Math.max(Math.max(...o)-h,1),c=Math.ceil(r.length/60);return qe`<polyline class=${a} points=${r.filter((p,u)=>u%c===0||u===r.length-1).map(([p,u])=>`${Math.max(0,(p-n)/864e5*100).toFixed(1)},${(32-(u-h)/d*28).toFixed(1)}`).join(" ")} />`};return l`<svg class="spark duo2" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
      ${e(t.humidity,"hum")}${e(t.temperature,"tmp")}
    </svg>`}hours(t){let e=this.ok(this._c.electricity_price)?.attributes[t];if(!Array.isArray(e))return[];let s=new Map;return e.forEach(a=>{if(typeof a.value!="number")return;let r=new Date(a.start).getHours();s.set(r,[...s.get(r)??[],a.value])}),[...s].sort((a,r)=>a[0]-r[0]).map(([a,r])=>({h:a,v:r.reduce((n,o)=>n+o,0)/r.length}))}cheapest(t,e=3){let s;for(let a=0;a+e<=t.length;a++){let r=t.slice(a,a+e);if(r[e-1].h-r[0].h!==e-1)continue;let n=r.reduce((o,h)=>o+h.v,0)/e;(!s||n<s.s)&&(s={s:n,a:r[0].
h,b:r[e-1].h+1})}return s}bars(t,e,s){let a=Math.max(...t.map(b=>b.v)),r=Math.max(...t.map(b=>b.v+(b.g??0))),n=a-Math.min(...t.map(b=>b.v))<.005,o=Math.min(...t.map(b=>b.v)),h=[.1,.2,.25,.5,1,2,5,10].find(b=>Math.max(r,.05)/b<=4)??20,d=Math.max(h,Math.ceil(r/h-1e-9)*h),c=new Date().getHours(),p=n?null:this.cheapest(e?t.filter(b=>b.h>=c):t),u=e?"t":"m",m=t.find(b=>b.v===a),v=t.find(b=>b.v===o),g=t.find(b=>this._sel?.k===u&&b.h===this._sel.h)??(e?t.find(b=>b.h===c):m)??t[0],x=b=>{let S=b.currentTarget.
getBoundingClientRect(),A=Math.min(t.length-1,Math.max(0,Math.floor((b.clientX-S.left)/S.width*t.length)));this._sel={k:u,h:t[A].h}},k=b=>{let S={ArrowRight:1,ArrowLeft:-1}[b.key],A=t.indexOf(g)+(S??0);S&&t[A]&&(b.preventDefault(),this._sel={k:u,h:t[A].h})},y=Array.from({length:Math.round(d/h)+1},(b,S)=>S*h);if(s){let b=this._sel?.k===u,S=r>a+.005?this.scheme()==="norgespris"?i("Norgespris"):i("electricity support"):null,A=t.find(z=>z.h===c)??g,O=b?[[i("{0} to {1}",nt(g.h),nt(g.h+1)),i("{0} {cur\
}",E(g.v,2))],[i("Spot price"),i("{0} {cur}",E(g.spot,2))]]:n?[[i("Spot price now"),i("{0} {cur}",E(A.spot,2))],S&&[i("{0} covers",S),i("{0} {cur}",E(A.g,2))]]:[[i("Lowest, {0}",nt(v.h)),i("{0} {cur}",E(o,2))],[i("Highest, {0}",nt(m.h)),i("{0} {cur}",E(a,2))]];return l`<div class="mt">
          ${s}
          <div class="mf" aria-live="polite">${O.filter(Boolean).map(([z,I])=>l`<div><span>${z}</span><b>${I}</b></div>`)}</div>
        </div>
        <div class="mb">
          <div
            class="bars"
            role="slider"
            tabindex="0"
            aria-label="${i("Electricity price per hour")}"
            aria-valuemin=${t[0].h}
            aria-valuemax=${t.at(-1).h}
            aria-valuenow=${g.h}
            aria-valuetext="${i("{0}: {1} {cur}",nt(g.h),E(g.v,2))}"
            @keydown=${k}
            @pointerdown=${x}
            @pointermove=${z=>(z.buttons||z.pointerType==="mouse")&&x(z)}
            @pointerleave=${z=>{z.pointerType==="mouse"&&(this._sel=null)}}
          >
            ${t.map(z=>l`<i class="${z.h<c?"past":""} ${p&&z.h>=p.a&&z.h<p.b?"cheap":""} ${z===g?"sel":""}">${z.g?l`<s style="height:${z.g/r*100}%"></s>`:f}<u style="height:${Math.max(3,z.v/r*100)}%"></u></i>`)}
          </div>
          <div class="axis">${t.map(z=>l`<span>${z.h%6===0?Dt(z.h):""}</span>`)}</div>
        </div>
        <div class="mn">
          ${p?l`<p><i class="dot"></i>${i("Cheapest {0} to {1}, {2} {cur}",nt(p.a),nt(p.b),E(p.s,2))}</p>`:n?l`<p>${i("Same price all day")}</p>`:f}${S?l`<p><i class="dot gh"></i>${i("Covered by")} ${S}</p>`:f}
        </div>`}return l`<div class="read" aria-live="polite">
        <span>${e&&g.h===c?i("Now, "):""}${i("from {0} to",nt(g.h))} ${nt(g.h+1)}</span
        ><b>${g.g?l`<em>${i("spot")} ${E(g.spot,2)}</em>`:f}${_t(E(g.v,2))}</b>
      </div>
      <div class="plot">
        <div class="grid">
          ${y.map(b=>l`<span style="bottom:${b/d*100}%"><em>${E(b,h===.25?2:h<1?1:0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label="${i("Electricity price per hour")}"
          aria-valuemin=${t[0].h}
          aria-valuemax=${t.at(-1).h}
          aria-valuenow=${g.h}
          aria-valuetext="${i("{0}: {1} {cur}",nt(g.h),E(g.v,2))}"
          @keydown=${k}
          @pointerdown=${x}
          @pointermove=${b=>(b.buttons||b.pointerType==="mouse")&&x(b)}
        >
          ${t.map(b=>l`<i class="${e&&b.h<c?"past":""} ${p&&b.h>=p.a&&b.h<p.b?"cheap":""} ${b===g?"sel":""}">${b.g?l`<s style="height:${b.g/d*100}%"></s>`:f}<u style="height:${Math.max(2,b.v/d*100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${t.map(b=>l`<span>${b.h%6===0?Dt(b.h):""}</span>`)}</div>
      ${n?f:l`<div class="facts">
              <div><span>${i("Lowest")}</span><b>${_t(E(o,2))}</b><em>${i("at")} ${nt(v.h)}</em></div>
              <div><span>${i("Highest")}</span><b>${_t(E(a,2))}</b><em>${i("at")} ${nt(m.h)}</em></div>
              <div><span>${i("Average")}</span><b>${_t(E(t.reduce((b,S)=>b+S.v,0)/t.length,2))}</b></div>
            </div>`}
      ${p?l`<p class="note"><i class="dot"></i>${i("Cheapest{0} {1} to {2}, {3} {cur} on average",e?i(" ahead"):"",nt(p.a),nt(p.b),E(p.s,2))}</p>`:n?l`<p class="note">${i("Same price all day with Norgespris.")}</p>`:f}${r>a+.005?l`<p class="note"><i class="dot gh"></i>${i("Covered by")} ${this.scheme()==="norgespris"?i("Norgespris"):i("electricity support")}</p>`:f}`}power(t){let e=this.priceNow(),s=this._w(this._c.power),a=this.mine("raw_today"),r=this.scheme();if(!e&&s==null)return f;let n=e&&
[[i("Spot price"),e.spot],[r==="norgespris"?i("Norgespris, adjustment"):i("Electricity support"),e.adj],[i("Grid tariff"),e.gridCost],[i("Markup"),e.markup]].filter(([,c])=>Math.abs(c)>=5e-4),o=t?l`<button class="link" @click=${()=>this._go("energy")}>${i("Details")} ${this.ic("mdi:chevron-right")}</button>`:f,h=this._size==="l",d=l`<div class="nums">
      ${s==null?f:l`<button @click=${()=>this.info(this._c.power)}><strong>${E(s,0)}</strong><span>W</span></button>`}${e?l`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${E(e.v,2)}</strong><span>${vt()}/kWh</span></button>`:f}
    </div>`;return t?l`${h?this.head(i("Power now"),o,"mdi:lightning-bolt"):f}
        <section class="hero mini">
          ${h?f:l`<div class="heroTop"><span>${i("Power now")}</span>${o}</div>`}${a.length?this.bars(a,!0,d):d}
        </section>`:l`${h?this.head(i("Power now"),o,"mdi:lightning-bolt"):f}
      <section class="hero">
        ${h?f:l`<div class="heroTop"><span>${i("Power now")}</span>${o}</div>`}
        <div class="nums">
          ${s==null?f:l`<button @click=${()=>this.info(this._c.power)}><strong>${E(s,0)}</strong><span>W</span></button>`}${e?l`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${E(e.v,2)}</strong><span>${vt()}/kWh</span></button>`:f}
        </div>
        ${e&&!t?l`<div class="brk">${n.map(([c,p])=>l`<div><span>${c}</span><b class=${p<0?"minus":""}>${p<0?"−":""}${_t(E(Math.abs(p),2))}</b></div>`)}</div>`:f}
        ${a.length?this.bars(a,!0):f}
      </section>`}get _norway(){return this._hass?.config?.country==="NO"}contracts(){let t=this._pref?.energy??{};return(Array.isArray(t.contracts)?t.contracts:[{from:"",scheme:t.scheme,markup:t.markup,fixed:t.fixed}]).map(s=>({...s,from:s.from??"",scheme:s.scheme??"support"})).sort((s,a)=>s.from<a.from?1:-1)}contractAt(t=W(new Date)){return this.contracts().find(e=>t>=e.from)}rate(t){let e=this.rates();return e.find(s=>t>=s.from)??e.at(-1)}rates(){let t=this._pref?.energy?.rates;return $(t).length?
(this._ratesOf!==t&&(this._ratesOf=t,this._ratesL=[...t.map(e=>({...Se.find(s=>e.from>=s.from),...e,own:!0})),...Se.filter(e=>!t.some(s=>s.from===e.from))].sort((e,s)=>e.from<s.from?1:-1)),this._ratesL):Se}scheme(t=W(new Date)){if(!this._norway)return"none";let e=this.contractAt(t)?.scheme??"support",s=this.rate(t);return e==="none"||e==="norgespris"&&s.norgespris?e:s.threshold?"support":"none"}_setEnergy(t){this._setPref({energy:{...this._pref?.energy,...t}})}tariffs(){let t=$(this._pref?.energy?.
grid_tariffs);return[...t,...$(this._c.grid_tariffs).filter(e=>!t.some(s=>s.from===e.from))].map(e=>({...e,from:e.from??"",energy:e.energy??0,tiers:$(e.tiers)})).sort((e,s)=>e.from<s.from?1:-1)}grid(t){return this.tariffs().find(e=>t>=e.from)}_until(t,e){let s=t[t.findIndex(a=>a.from===e.from)-1];return s?W(new Date(+s.from.slice(0,4),+s.from.slice(5,7)-1,+s.from.slice(8)-1)):null}_period(t,e){let s=o=>o.split("-").reverse().join("."),a=W(new Date),r=this._until(t,e),n=e.from>a;return e.from?n&&
!r?i("From {0}",s(e.from)):i("{0} to {1}|dates",s(e.from),r?s(r):i("now")):r?i("Until {0}",s(r)):i("Current")}_withTax(t,e){if(!this._norway)return"";let s=W(new Date),a=this._until(t,e),r=s>=e.from&&(!a||s<=a),n=r?[s]:[e.from||a,...this.rates().map(c=>c.from).filter(c=>c>e.from&&a&&c<=a)],o=n.map(c=>this.kwh(0,c).gridCost*100),h=E(Math.min(...o),2),d=E(Math.max(...o),2);return h===d?i("{0} {sub} with taxes",h):i("{0} to {1} {sub} with taxes",h,d)}_taxRows(t,e){let s=W(new Date),a=t.from||s,r=e.
filter(m=>m.from>a&&m.from!==t.was).at(-1)?.from,n=r??(a>s?a:s),o=[this.rate(a),...this.rates().filter(m=>m.from>a&&(r?m.from<n:m.from<=n))],h=o.map(m=>m.tax*100),d=o.map(m=>(m.fee??ee)*100),c=this._num2(t.energy),p=m=>{let v=E(Math.min(...m),2),g=E(Math.max(...m),2);return v===g?v:`${v}–${g}`},u=(m,v,g)=>l`<div class="row">
          <span class="grow"><b>${m}</b>${g?l`<span>${g}</span>`:f}</span
          ><span class="inn"><output aria-label=${m}>${v}</output><em>${i("{sub}/kWh")}</em></span>
        </div>`;return l`${u(i("Electricity tax"),p(h),new Set(h).size>1?i("Changed during the period"):"")}${u(i("Energy fund (Enova)"),p(d))}${c==null||Number.isNaN(c)?f:u(i("Sum with taxes"),p(h.map((m,v)=>m+d[v]+c)))}`}_newTariff(t){let e=t??this.tariffs()[0]??{energy:0,tiers:this._norway?[5,10,15,20,25].map(a=>[a,0]):[]},s=a=>Qt("nb")?a.toFixed(2).replace(".",","):a.toFixed(2);this._tariffDraft={from:t?.from??"",was:t?.from,name:e.name,energy:s(e.energy*100),tiers:e.tiers.slice(0,5).map(([a,
r])=>[a,s(r)])},this.requestUpdate()}_saveTariff(){let t=this._tariffDraft,e=this.tariffs().find(n=>n.from===t.was)??this.tariffs()[0]??{name:i("Grid tariff"),tiers:[]},s=n=>{let o=String(n).replace(/\s/g,"").replace(",",".");return o!==""&&+o>=0?+o:NaN},a=s(t.energy),r=t.tiers.map(([n,o])=>[n,s(o)]);if(!/^\d{4}-\d\d-\d\d$/.test(t.from))return this._toast(i("Choose the date the price is valid from"));if([a,...r.map(n=>n[1])].some(Number.isNaN))return this._toast(i("All prices must be numbers"));
this._setEnergy({grid_tariffs:[...$(this._pref?.energy?.grid_tariffs).filter(n=>n.from!==t.from&&n.from!==t.was),{from:t.from,name:e.name,energy:a/100,tiers:[...r,...e.tiers.slice(5)]}]}),this._tariffDraft=null,this._toast(i("Grid tariff saved"))}_num2(t){let e=String(t??"").replace(/\s/g,"").replace(",",".");return e===""?null:+e>=0?+e:NaN}_editContract(t){let e=a=>a==null?"":String(a).replace(".",Qt("nb")?",":"."),s=t??this.contracts()[0];this._contractDraft={was:t?.from,from:t?.from??"",scheme:s.
scheme,supplier:t?.supplier??"",markup:e(s.markup),fixed:e(s.fixed)}}_saveContract(){let t=this._contractDraft,e=this._num2(t.markup),s=this._num2(t.fixed);if(!t.from&&t.was!=="")return this._toast(i("Choose the date the contract is valid from"));if(Number.isNaN(e)||Number.isNaN(s))return this._toast(i("All prices must be numbers"));this._setEnergy({contracts:[...this.contracts().filter(a=>a.from!==t.from&&a.from!==t.was),{from:t.from,scheme:t.scheme,...t.supplier.trim()&&{supplier:t.supplier.trim()},
markup:e,fixed:s}]}),this._contractDraft=null,this._toast(i("Contract saved"))}_editRate(t){let e=t??this.rates()[0],s=a=>a?(a*100).toFixed(2).replace(".",Qt("nb")?",":"."):"";this._rateDraft={from:t?.from??"",orig:t?.from,was:t?.own?t.from:void 0,tax:s(e.tax),fee:s(e.fee??ee),threshold:s(e.threshold),norgespris:s(e.norgespris)}}_saveRate(){let t=this._rateDraft,e=Object.fromEntries(["tax","fee","threshold","norgespris"].map(a=>[a,this._num2(t[a])]));if(!/^\d{4}-\d\d-\d\d$/.test(t.from))return this.
_toast(i("Choose the date the rates are valid from"));if(Object.values(e).some(Number.isNaN)||e.tax==null||e.fee==null)return this._toast(i("All prices must be numbers"));let s=a=>a==null?null:Math.round(a*100)/1e4;this._setEnergy({rates:[...$(this._pref?.energy?.rates).filter(a=>a.from!==t.from&&a.from!==t.was),{from:t.from,tax:s(e.tax),fee:s(e.fee),threshold:s(e.threshold),norgespris:s(e.norgespris)}]}),this._rateDraft=null,this._toast(i("Rates saved"))}ratesView(){let t=W(new Date),e=this.rates(),
s=this._rateDraft,a=this.rate(t),r=e.filter(p=>(this._allRates||p.own||p.from>=a.from)&&(!s?.orig||p.from!==s.orig)),n=p=>p.split("-").reverse().join("."),o=p=>E(p*100,2),h=a.from.slice(0,4)<t.slice(0,4)&&!e.some(p=>p.from>t),d=p=>this._rateDraft={...this._rateDraft,...p},c=(p,u,m)=>l`<label class="row"
          ><span class="grow"><b>${u}</b>${m?l`<span>${m}</span>`:f}</span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${s[p]} aria-label=${u} @input=${v=>d({[p]:v.target.value})} /><em
              >${i("{sub}/kWh")}</em
            ></span
          ></label
        >`;return l`${this.head(i("Public rates"),this.admin&&!s?l`<button class="pill" @click=${()=>this._editRate()}>${this.ic("mdi:plus")}${i("New rates")}</button>`:void 0,"mdi:bank-outline")}
      <div class="card contract">
        ${h?l`<p class="hint warnt">${i("These rates are from {0}. Check if they have changed.",a.from.slice(0,4))}</p>`:f}
        <div class="list">
          ${r.map(p=>l`<div class="row">
                <span class="grow"
                  ><b>${this._period(e,p)}</b><span>${i("Electricity tax {0}, Enova {1}",o(p.tax),o(p.fee??ee))}</span
                  ><span
                    >${[p.threshold&&i("Support above {0}",o(p.threshold)),p.norgespris&&i("Norgespris {0}",o(p.norgespris))].filter(Boolean).join(", ").replace(/ (?=\d)/g," ")}</span
                  >${p.own?l`<span>${i("Entered by you")}</span>`:f}</span
                >${this.admin&&!s?l`<button class="rnd" aria-label="${i("Change rates from {0}",n(p.from))}" @click=${()=>this._editRate(p)}>${this.ic("mdi:pencil-outline")}</button>`:f}${this.admin&&!s&&p.own?l`<button
                        class="rnd"
                        aria-label="${i("Delete rates from {0}",n(p.from))}"
                        @click=${()=>this.ask(i("Delete the rates valid from {0}?",n(p.from)),i("Delete"),()=>this._setEnergy({rates:$(this._pref?.energy?.rates).filter(u=>u.from!==p.from)}))}
                      >
                        ${this.ic("mdi:trash-can-outline")}
                      </button>`:f}
              </div>`)}
        </div>
        ${s?l`<div class="newtariff">
                <p class="hint">${i("Enter the rates including VAT. Some sources show them without, and then you multiply by 1.25.")}</p>
                <div class="list">
                  <label class="row"
                    ><span class="grow"><b>${i("Valid from")}</b></span
                    ><span class="inn dw ${s.from?"":"blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${s.from}
                        aria-label="${i("Valid from")}"
                        @input=${p=>d({from:p.target.value})} /></span></label
                  >${c("tax",i("Electricity tax"))}${c("fee",i("Energy fund (Enova)"))}${c("threshold",i("Support above"),i("Covers 90% above this"))}${c("norgespris",i("Norgespris"))}
                </div>
                <div class="both">
                  <button class="pill" @click=${()=>this._rateDraft=null}>${i("Cancel")}</button
                  ><button class="pill pri" @click=${()=>this._saveRate()}>${i("Save")}</button>
                </div>
              </div>`:l`<button class="link" aria-expanded=${!!this._allRates} @click=${()=>this._allRates=!this._allRates}>
                ${this._allRates?i("Hide earlier rates"):i("Show earlier rates")}${this._turn(!!this._allRates)}
              </button>`}
      </div>
      <p class="src">
        ${i("In øre per kWh including VAT. New rates come with updates of Husly, or you can enter them yourself.")} ${i("Sources:")}
        <a class="lnk" href="https://www.skatteetaten.no/satser/elektrisk-kraft/" target="_blank" rel="noopener">Skatteetaten</a>,
        <a class="lnk" href="https://www.regjeringen.no/no/tema/energi/strom/regjeringens-stromtiltak/id2900232/" target="_blank" rel="noopener"
          >regjeringen.no</a
        >
      </p>`}gridTariffView(){let t=W(new Date),e=this.grid(t),s=this._tariffDraft,a=c=>c.split("-").reverse().join("."),r=$(this._pref?.energy?.grid_tariffs),n=(c,p)=>{this._tariffDraft={...this._tariffDraft,[c]:p},this.requestUpdate()},o=(c,p,u,m)=>l`<label class="row"
          ><span class="grow"><b>${c}</b></span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${p} aria-label="${c}, ${u}" @input=${v=>m(v.target.value)} /><em>${u}</em></span
          ></label
        >`,h=this.tariffs(),d=c=>l`<div class="row">
        <span class="grow"
          ><b>${E(c.energy*100,2)} ${i("{sub}/kWh")}</b
          ><span>${[this._period(h,c),c.name!==i("Grid tariff")&&c.name].filter(Boolean).join(", ")}</span
          >${this._norway?l`<span>${this._withTax(h,c)}</span>`:f}</span
        >${this.admin&&!s?l`<button class="rnd" aria-label="${i("Change grid tariff from {0}",a(c.from))}" @click=${()=>this._newTariff(c)}>${this.ic("mdi:pencil-outline")}</button>`:f}${this.admin&&r.some(p=>p.from===c.from)?l`<button class="rnd" aria-label="${i("Delete grid tariff from {0}",a(c.from))}" @click=${()=>this.ask(i("Delete the grid tariff valid from {0}?",a(c.from)),i("Delete"),()=>this._setEnergy({grid_tariffs:r.filter(p=>p.from!==c.from)}))}>${this.ic("mdi:trash-can-outline")}</button>`:
f}
      </div>`;return l`${this.head(i("Grid tariff"),this.admin&&!s?l`<button class="pill" @click=${()=>this._newTariff()}>${this.ic("mdi:plus")}${i("New price")}</button>`:void 0,"mdi:transmission-tower")}
      <div class="card contract">
        <div class="list">
          ${e?f:l`<div class="row">
                  <span class="grow"><b>${i("No grid tariff added")}</b><span>${i("Prices are shown without grid tariff.")}</span></span>
                </div>`}${h.filter(c=>!s||c.from!==s.was).map(c=>d(c))}
        </div>
        ${s?l`<div class="newtariff">
                <p class="hint">
                  ${this._norway?i("Enter the prices from your grid company including VAT, without the public taxes below."):i("Enter the prices including VAT.")}
                </p>
                <div class="list">
                  <label class="row"
                    ><span class="grow"><b>${i("Valid from")}</b></span
                    ><span class="inn dw ${s.from?"":"blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${s.from}
                        aria-label="${i("Valid from")}"
                        @input=${c=>n("from",c.target.value)} /></span></label
                  >${o(i("Energy charge"),s.energy,i("{sub}/kWh"),c=>n("energy",c))}${this._norway?this._taxRows(s,h):f}${s.tiers.map(([c,p],u)=>o(i("Tier {0} to {1} kW",u?s.tiers[u-1][0]:0,c),p,i("{cur}/month"),m=>n("tiers",this._tariffDraft.tiers.map((v,g)=>g===u?[c,m]:v))))}
                </div>
                ${this._norway?l`<p class="hint">${i("Taxes include VAT and come from Public rates below.")}</p>`:f}
                <div class="both">
                  <button
                    class="pill"
                    @click=${()=>{this._tariffDraft=null,this.requestUpdate()}}
                  >
                    ${i("Cancel")}</button
                  ><button class="pill pri" @click=${()=>this._saveTariff()}>${i("Save")}</button>
                </div>
              </div>`:f}
      </div>`}kwh(t,e=W(new Date),s=this.scheme(e),a=0,r=t){let n=this.rate(e),o=this.grid(e),h=a>=Ae,d=h||s==="none"||!n.threshold?0:s==="norgespris"&&n.norgespris?n.norgespris-t:-(n.support??.9)*Math.max(0,(n.monthly?r:t)-n.threshold),c=o?o.energy+(this._norway?n.tax+(n.fee??ee):0):0,p=(this.contractAt(e)?.markup??0)/100;return{spot:t,adj:d,gridCost:c,markup:p,sum:t+d+c+p}}mine(t,e=0){let s=W(new Date,e),a=this._c.meter?this.val(`${this._c.meter}_monthuse`)??0:0;return this.hours(t).map(r=>{let n=this.
kwh(r.v,s,void 0,a);return{...n,h:r.h,v:n.sum,g:Math.max(0,-n.adj)}})}priceNow(){let t=new Date().getHours(),e=this.mine("raw_today").find(a=>a.h===t),s=this.val(this._c.electricity_price);return e??(s==null?null:(()=>{let a=this.kwh(s);return{...a,v:a.sum,g:Math.max(0,-a.adj)}})())}_monthKey(t=0){let e=new Date;return W(new Date(e.getFullYear(),e.getMonth()-t,1)).slice(0,7)}_hourly2(t,e){return(this._isEnergy(t)?Math.max(0,e.change??0):e.mean??0)*(/^(W|Wh)$/.test(this.st(t)?.attributes.unit_of_measurement)?
.001:1)}_isEnergy(t){return/Wh$/.test(this.st(t)?.attributes.unit_of_measurement??"")}get _usageStat(){return this._c.power??this._gridEnergy}async _loadMonth(t){let e=this._c.electricity_price,s=this._usageStat,a=this._months??=new Map,r=a.get(t),n=t===this._monthKey();if(!s||r?.busy||r&&(!n||Date.now()-r.at<6e5)&&r.W===s&&r.P===e)return;a.set(t,{...r,busy:!0,at:Date.now(),W:s,P:e});let[o,h]=t.split("-").map(Number),d=new Date(o,h-1,1),c=new Date(o,h,1),p=m=>typeof m=="number"?m:+new Date(m),u=null;
try{let m=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:d.toISOString(),end_time:c.toISOString(),statistic_ids:[e,s].filter(Boolean),period:"hour",types:["mean","state","change"]}),v=new Map($(m[e]).map(g=>[p(g.start),g.state??g.mean]));u=$(m[s]).filter(g=>p(g.start)>=+d&&p(g.start)<+c).map(g=>({d:new Date(p(g.start)),q:this._hourly2(s,g),p:v.get(p(g.start))??null}))}catch(m){console.warn("husly: could not load hourly usage",m)}a.set(t,{t:u,at:Date.now(),W:s,P:e,hours:Math.
round((Math.min(+c,Date.now())-d)/36e5)}),this.requestUpdate()}async _loadYears(){let t=this._usageStat;if(!(!t||this._years?.W===t)){this._years={W:t,m:new Map};try{let e=new Date;e.setFullYear(e.getFullYear()-5);let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:[t],period:"day",types:["mean","change"]}),a=new Map;for(let r of $(s[t])){let n=W(new Date(typeof r.start=="number"?r.start:+new Date(r.start))).slice(0,7),o=a.get(n)??{q:0,
n:0};o.q+=this._hourly2(t,r)*(this._isEnergy(t)?1:24),o.n++,a.set(n,o)}this._years={W:t,m:a}}catch(e){console.warn("husly: could not load monthly usage",e)}this.requestUpdate()}}bill(t,e,s=this._monthKey()){let a=this._months?.get(s)?.t,r=s===this._monthKey(),n=r&&this.priceNow();if(!a)return null;let o={estimated:0,hours:0,kwh:0,spot:0,adj:0,grid:0,markup:0,by:{}},h=0,d=a.filter(g=>g.p!=null),c=d.length?d.reduce((g,x)=>g+x.p,0)/d.length:void 0,p=g=>c??(h<Ae&&(t??this.scheme(g))==="norgespris"?this.
rate(g).norgespris:void 0),u=(g,x,k)=>{o.hours++;let y=t??this.scheme(k);o.by[y]=(o.by[y]??0)+g*x.adj,o.kwh+=g,o.spot+=g*x.spot,o.adj+=g*x.adj,o.grid+=g*x.gridCost,o.markup+=g*x.markup};for(let g of a){let x=W(g.d);if(!e||x===e){let k=g.p??p(x);k!=null&&u(g.q,this.kwh(k,x,t,h,c),x),g.p==null&&k!=null&&o.estimated++}h+=g.q}let m=W(new Date),v=Math.max(0,(this.val(`${this._c.meter}_dayuse`)??0)-a.filter(g=>W(g.d)===m).reduce((g,x)=>g+x.q,0));return n&&v<15&&(!e||e===m)&&u(v,this.kwh(n.spot,m,t,h),
m),o.hours?(o.average=c,o.sum=o.spot+o.adj+o.grid+o.markup,o):null}_fixed(t){let e=new Date(+t.slice(0,4),+t.slice(5),0).getDate();return Array.from({length:e},(s,a)=>this.contractAt(`${t}-${String(a+1).padStart(2,"0")}`)?.fixed??0).reduce((s,a)=>s+a,0)/e}_peaksOf(t){let e=new Map;for(let s of $(this._months?.get(t)?.t))e.set(W(s.d),Math.max(e.get(W(s.d))??0,s.q));return[...e].sort((s,a)=>a[1]-s[1]).slice(0,3)}columns(t,e,s,a,r){let n=Math.max(...t.map(m=>m.v??0),.1),o=[1,2,5,10,20,25,50,100,200,
250,500,1e3,2e3,2500,5e3,1e4].find(m=>n/m<=4)??2e4,h=Math.ceil(n/o-1e-9)*o,d=t.findIndex(m=>m.k===e),c=m=>m?.v!=null&&m.k!==e&&s(m.k),p=m=>{let v=m.currentTarget.getBoundingClientRect();c(t[Math.min(t.length-1,Math.max(0,Math.floor((m.clientX-v.left)/v.width*t.length)))])},u=m=>{let v={ArrowRight:1,ArrowLeft:-1}[m.key];v&&(m.preventDefault(),c(v>0?t.find((g,x)=>x>d&&g.v!=null):t.findLast((g,x)=>x<d&&g.v!=null)))};return l`<div class="plot">
        <div class="grid">
          ${Array.from({length:Math.round(h/o)+1},(m,v)=>v*o).map(m=>l`<span style="bottom:${m/h*100}%"><em>${E(m,0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label=${a}
          aria-valuemin="1"
          aria-valuemax=${t.length}
          aria-valuenow=${d+1}
          aria-valuetext="${t[d]?.t}, ${E(t[d]?.v??0,0)} kWh"
          @keydown=${u}
          @pointerdown=${p}
          @pointermove=${m=>(m.buttons||r&&m.pointerType==="mouse")&&p(m)}
        >
          ${t.map(m=>l`<i class=${m.k===e?"sel":""}><u style="height:${m.v==null?0:Math.max(1.5,m.v/h*100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${t.map(m=>l`<span>${m.l}</span>`)}</div>`}_tier(t,e){let s=this.grid(t),a=e.filter(o=>o>0),r=a.length?a.reduce((o,h)=>o+h,0)/a.length:null,n=r==null||!s?-1:s.tiers.findIndex(([o])=>r<o);return{n:s,average:r,ti:n,T:s?.tiers[n],N:s?.tiers[n+1]}}_monthSum(t){let e=this.bill(void 0,void 0,t),s=`${t}-${new Date(+t.slice(0,4),+t.slice(5),0).getDate()}`,{T:a}=this._tier(s,this._peaksOf(t).map(r=>r[1]));return e&&e.sum+(a?.[1]??0)+this._fixed(t)}_openMonth(t){this._month=t===this.
_monthKey()?null:t,this._daySel=this._monthSel=null}monthDialog(){if(!this._yearPick)return f;let t=()=>this._yearPick=null,e=this._years?.m??new Map,s=this._monthKey(),a=[...new Set([...e.keys(),s].map(r=>r.slice(0,4)))].sort();return l`<div class="scrim" @click=${t} @keydown=${r=>r.key==="Escape"&&t()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${i("Choose month")}" @click=${r=>r.stopPropagation()}>
        <header>
          <p>${i("Choose month")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="filter years" role="group" aria-label="${i("Year")}">
          ${a.map(r=>l`<button aria-pressed=${r===this._yearPick} @click=${()=>this._yearPick=r}>${r}</button>`)}
        </div>
        <div class="months">
          ${Array.from({length:12},(r,n)=>`${this._yearPick}-${String(n+1).padStart(2,"0")}`).map((r,n)=>l`<button
                aria-pressed=${r===(this._month??s)}
                ?disabled=${!e.has(r)&&r!==s}
                @click=${()=>{this._openMonth(r),t()}}
              >
                ${new Date(2026,n,1).toLocaleDateString(V(),{month:"long"}).replace(/^./,o=>o.toUpperCase())}
              </button>`)}
        </div>
      </div>
    </div>`}contract(){let t=this._contractDraft,e=this.contracts(),s=n=>[n.supplier&&this._norway?Ut[n.scheme]:null,n.markup?i("markup {0} {sub}/kWh",E(n.markup,2)):null,n.fixed?i("fixed fee {0} {cur}/month",E(n.fixed,0)):null].filter(Boolean).join(", ").replace(/^./,o=>o.toUpperCase()),a=n=>this._contractDraft={...this._contractDraft,...n},r=(n,o,h)=>l`<label class="row"
          ><span class="grow"><b>${o}</b></span
          ><span class="inn"
            ><input
              type="text"
              inputmode="decimal"
              placeholder="0"
              .value=${t[n]}
              aria-label="${o}, ${h}"
              @input=${d=>a({[n]:d.target.value})}
            /><em>${h}</em></span
          ></label
        >`;return l`${this.head(i("Your electricity contract"),this.admin&&!t?l`<button class="pill" @click=${()=>this._editContract()}>${this.ic("mdi:plus")}${i("New contract")}</button>`:void 0,"mdi:file-document-outline")}
      <div class="card contract">
        <div class="list">
          ${e.filter(n=>!t||n.from!==t.was).map(n=>{let o=n.supplier||(this._norway?Ut[n.scheme]:i("Contract")),h=n.from||i("the beginning");return l`<div class="row">
              <span class="grow"><b>${o}</b><span>${this._period(e,n)}</span>${s(n)?l`<span>${s(n)}</span>`:f}</span
              >${this.admin&&!t?l`<button class="rnd" aria-label="${i("Change contract from {0}",h)}" @click=${()=>this._editContract(n)}>${this.ic("mdi:pencil-outline")}</button>`:f}${this.admin&&!t&&e.length>1?l`<button
                      class="rnd"
                      aria-label="${i("Delete contract from {0}",h)}"
                      @click=${()=>this.ask(i("Delete the contract {0}, valid from {1}?",o,h),i("Delete"),()=>this._setEnergy({contracts:e.filter(d=>d!==n)}))}
                    >
                      ${this.ic("mdi:trash-can-outline")}
                    </button>`:f}
            </div>`})}
        </div>
        ${t?l`<div class="newtariff">
                ${this._norway?l`<div class="filter mini3" role="group" aria-label="${i("Government scheme")}">
                        ${Object.entries(Ut).map(([n,o])=>l`<button aria-pressed=${t.scheme===n} @click=${()=>a({scheme:n})}>${o}</button>`)}
                      </div>`:f}
                <div class="list">
                  <label class="row"
                    ><span class="grow"
                      ><b>${i("Valid from")}</b>${t.was===""?l`<span>${i("Empty means from the beginning.")}</span>`:f}</span
                    ><span class="inn dw ${t.from?"":"blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${t.from}
                        aria-label="${i("Valid from")}"
                        @input=${n=>a({from:n.target.value})} /></span></label
                  ><label class="row"
                    ><span class="grow"><b>${i("Supplier")}</b><span>${i("Optional")}</span></span
                    ><span class="inn supplier"
                      ><input
                        type="text"
                        autocomplete="off"
                        .value=${t.supplier}
                        aria-label="${i("Supplier")}"
                        @input=${n=>a({supplier:n.target.value})} /></span></label
                  >${r("markup",i("Markup"),i("{sub}/kWh"))}${r("fixed",i("Fixed fee"),i("{cur}/month"))}
                </div>
                <div class="both">
                  <button class="pill" @click=${()=>this._contractDraft=null}>${i("Cancel")}</button
                  ><button class="pill pri" @click=${()=>this._saveContract()}>${i("Save")}</button>
                </div>
              </div>`:f}
      </div>
      <p class="src">${i("Contracts and grid tariffs apply from their date until the next one, so earlier months are calculated with what you had then.")}</p>
      ${this.gridTariffView()}${this._norway?this.ratesView():f}`}priceLevel(){let t=this.mine("raw_today"),e=this.priceNow()?.v;if(e==null||t.length<2)return null;let s=t.reduce((r,n)=>r+n.v,0)/t.length,a=.1*Math.abs(s);return e<=s-a?["low",i("cheap compared to the rest of the day")]:e>=s+a?["high",i("expensive compared to the rest of the day")]:["mid",i("about the same as today's average")]}pickups(t=0){let e=this._c,s=this._hass.states,a=W(new Date,t),r=a.split("-").reverse().join("."),n=(d,c)=>Array.
isArray(d.pickup_days)?d.pickup_days.some(p=>String(p).startsWith(a)):(d.formatted_date??c)===r,o=d=>/mat|food|organic|bio/i.test(d)?"mdi:food-apple":/papp|papir|paper|cardboard/i.test(d)?"mdi:package-variant":/plast/i.test(d)?"mdi:bottle-soda-outline":/glass|metal/i.test(d)?"mdi:bottle-wine-outline":"mdi:trash-can-outline",h=Object.keys(s).filter(d=>d.startsWith("sensor.")&&s[d].attributes.fraction_id!=null);return h.length?h.filter(d=>n(s[d].attributes,s[d].state)).sort((d,c)=>this._wasteRank(
d)-this._wasteRank(c)).map(d=>{let c=e.names?.[d]??s[d].attributes.fraction_name??this.name(d);return{e:d,name:c,picture:s[d].attributes.entity_picture??s[d].attributes.fraction_icon,icon:o(c)}}):e.pickups&&!t?this.byDomain("binary_sensor",d=>d.state==="on",e.pickups).map(d=>{let c=(e.names?.[d]??this.name(d)).replace(/^pickup[\s:_-]*/i,"");return{e:d,name:c,icon:o(c)}}):[]}_when(t){let e=Math.round((new Date(t+"T12:00")-new Date(W(new Date)+"T12:00"))/864e5);return e===0?i("Today"):e===1?i("Tom\
orrow"):e>1&&e<7?new Date(t+"T12:00").toLocaleDateString(V(),{weekday:"long"}).replace(/^./,s=>s.toUpperCase()):new Date(t+"T12:00").toLocaleDateString(V(),{day:"numeric",month:"short"}).replace(/\.$/,"")}wimg(t){return t.picture&&!this._noImg?.has(t.picture)?l`<span class="rd"
          ><img
            src=${t.picture}
            alt=""
            @error=${()=>{(this._noImg??=new Set).add(t.picture),this.requestUpdate()}}
        /></span>`:this.ic(t.icon)}_wasteRank(t){let e=`${t} ${this.st(t)?.attributes.fraction_name??""}`,s=[/rest|residual|general/i,/mat|food|organic|bio/i,/papp|papir|paper|cardboard/i,/plast/i,/glass|metal/i].findIndex(a=>a.test(e));return s<0?9:s}waste(){let t=this._hass.states,e=W(new Date,new Date().getHours()>=18?1:0);return Object.keys(t).filter(s=>s.startsWith("sensor.")&&t[s].attributes.fraction_id!=null).map(s=>{let a=t[s].attributes,r=(Array.isArray(a.pickup_days)?a.pickup_days.map(
o=>String(o).slice(0,10)):[String(a.formatted_date??t[s].state).split(".").reverse().join("-")]).filter(o=>/^\d{4}-\d\d-\d\d$/.test(o)&&o>=e).sort(),n=this._c.names?.[s]??a.fraction_name??this.name(s);return{e:s,name:n,days:r,picture:a.entity_picture??a.fraction_icon,icon:"mdi:trash-can-outline"}}).sort((s,a)=>(s.days[0]??"9").localeCompare(a.days[0]??"9")||this._wasteRank(s.e)-this._wasteRank(a.e))}wasteDialog(){if(!this._wasteOpen)return f;let t=()=>{this._wasteOpen=!1},e=(a,r)=>new Date(a+"T1\
2:00").toLocaleDateString(V(),r),s=a=>a.replace(/^./,r=>r.toUpperCase());return l`<div class="scrim" @click=${t} @keydown=${a=>a.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${i("Waste collection")}" @click=${a=>a.stopPropagation()}>
        <header>
          <p>${i("Waste collection")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.waste().map(a=>{let r=a.days[0],n=r?Math.round((new Date(r+"T12:00")-new Date(W(new Date)+"T12:00"))/864e5):null;return l`<div class="row">
              <span class="tic">${this.wimg(a)}</span>
              <div class="grow"><b>${a.name}</b><span>${r?s(e(r,{weekday:"long",day:"numeric",month:"long"})):i("No date")}</span></div>
              ${n==null?f:l`<span class="when ${n<2?"near":""}">${n===0?i("Today"):n===1?i("Tomorrow"):i("In {0} days",n)}</span>`}
            </div>`})}
        </div>
      </div>
    </div>`}nextPickup(){for(let t=new Date().getHours()>=18?1:0;t<60;t++){let e=this.pickups(t);if(e.length)return{iso:W(new Date,t),P:e}}return null}mailDays(){let t=String(this._c.mail??"").replace(/_next_relative$|_relative$|_next$/,""),e=W(new Date),s=[t,t+"_next"].map(a=>this.ok(a)).filter(Boolean);return[...new Set(s.flatMap(a=>JSON.stringify([a.state,a.attributes]).match(/\b20\d\d-\d\d-\d\d\b/g)??[]))].filter(a=>a>=e).sort().slice(0,10)}mailDialog(){if(!this._mailOpen)return f;let t=()=>{
this._mailOpen=!1};return l`<div class="scrim" @click=${t} @keydown=${e=>e.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${i("Mail delivery")}" @click=${e=>e.stopPropagation()}>
        <header>
          <p>${i("Mail delivery")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.mailDays().map(e=>{let s=new Date(e+"T12:00"),a=Math.round((s-new Date(W(new Date)+"T12:00"))/864e5);return l`<div class="row">
              <span class="ri ${a<2?"act":""}">${this.ic(a===0?"mdi:email":"mdi:email-outline")}</span>
              <div class="grow">
                <b>${s.toLocaleDateString(V(),{weekday:"long"}).replace(/^./,r=>r.toUpperCase())}</b
                ><span>${s.toLocaleDateString(V(),{day:"numeric",month:"long"})}</span>
              </div>
              <span class="when ${a<2?"near":""}">${a===0?i("Today"):a===1?i("Tomorrow"):i("In {0} days",a)}</span>
            </div>`})}
        </div>
      </div>
    </div>`}today(){let t=this._c,e=[],s=h=>h===i("Today")||h===i("Tomorrow"),a=(h,d,c,p,u,m)=>e.push(l`<button class="tl ${h}" aria-label=${u} @click=${m}><span class="tic">${d}</span><b>${c}</b></button>`);if(this.val(t.electricity_price)!=null){let h=this.priceLevel(),d=E(this.priceNow().v,2),c=this.scheme()==="norgespris";a(h?"p-"+h[0]:"",this.ic("mdi:lightning-bolt"),i("{0} {cur}",d),c?i("Norgespris"):h?{low:i("Cheap now"),mid:i("Normal price"),high:i("Expensive now")}[h[0]]:i("Per kWh"),i(
"Electricity {0} {cur} per kilowatt hour{1}",d,c?i(", Norgespris"):h?`, ${h[1]}`:""),()=>this._go("energy"))}let r=this.ok(t.mail);if(r){let h=this.ok(String(t.mail).replace(/_relative$/,""))?.state,d=/^\d{4}-\d\d-\d\d/.test(h??"")?this._when(h.slice(0,10)):r.state;a(s(d)?"near":"",this.ic(d===i("Today")?"mdi:email":"mdi:email-outline"),d,i("Mail"),i("Next mail: {0}",d),()=>this.mailDays().length?this._mailOpen=!0:this.info(t.mail))}let n=this.nextPickup();if(n){let h=this._when(n.iso),d=n.P.map(
p=>p.name.toLowerCase()),c=d.length>1?d.slice(0,-1).join(", ")+i(" and ")+d.at(-1):d[0];a(`waste ${s(h)?"near":""}`,n.P.map(p=>this.wimg(p)),h,i("Waste"),i("Waste collection {0}: {1}",h.toLowerCase(),c),()=>this.waste().length?this._wasteOpen=!0:this.info(n.P[0].e))}let o=this.wx();return e.length||o!==f?l`<div class="card now">${o}${e.length?l`<div class="tls">${e}</div>`:f}</div>`:f}alerts(){let t=this._c,e=c=>this._alertOff(c),s=e("vacuum")?[]:this.vacs().filter(c=>!e(c)),a=[],r=(c,p,u,m)=>a.
push(l`<button class="chip ${c}" @click=${m}>${this.ic(p)}${u}</button>`),n=$(t.alarm).filter(c=>this.ok(c)),o=n.find(c=>this.st(c).state==="triggered"),h=n.filter(c=>this.st(c).state.startsWith("armed"));!e("triggered")&&o&&r("bad","mdi:alarm-light",i("Alarm triggered"),()=>this.info(o));let d=(c,p,u,m)=>{let v=this._active(c);v.length&&r(typeof p=="function"?p(v):p,typeof u=="function"?u(v):u,m(v.length,v),()=>this._alertView=c)};if(d("hazards","bad",c=>ot[this.st(c[0]).attributes.device_class][2],
(c,p)=>c===1?`${ot[this.st(p[0]).attributes.device_class][1]}: ${this.areaName(p[0])??this.short(p[0])}`:i("{0} detectors triggered",c)),d("locks","bad","mdi:lock-open-variant",c=>i("{0} unlocked",c)),d("doors","bad","mdi:door-open",(c,p)=>{let u=p.filter(m=>this.st(m).attributes.device_class==="window").length;return u===c?c===1?i("1 window open"):i("{0} windows open",c):u?i("{0} doors or windows open",c):c===1?i("1 door open"):i("{0} doors open",c)}),s.filter(c=>this.st(c).state==="error").forEach(
c=>r("bad","mdi:robot-vacuum-alert",`${this.name(c)}: ${this.vac(c).error??i("needs help")}`,()=>this._go(`robot/${c.split(".")[1]}`))),s.filter(c=>this.st(c).state==="cleaning").forEach(c=>r("","mdi:robot-vacuum",i("{0} is cleaning",this.name(c)),()=>this._go(`robot/${c.split(".")[1]}`))),d("lights","warm","mdi:lightbulb-on",c=>i("{0} lights on",c)),d("blinds","","mdi:roller-shade",(c,p)=>{let u=p.filter(m=>this._outdoor(m)).length;return u===c?c===1?i("1 screen open"):i("{0} screens open",c):u?
i("{0} blinds and screens open",c):`${c} ${c===1?i("blind open"):i("blinds open")}`}),d("batteries",c=>c.some(p=>this.batt(this.val(p))==="crit")?"bad":"warn","mdi:battery-alert-variant-outline",c=>i("{0} low battery",c)),!e("armed"))for(let c of h)r("","mdi:shield-check",`${n.length>1?this.name(c)+": ":""}${ae[this.st(c).state]??i("Armed away")}`,()=>this._go("security"));return a.length?l`<div class="chips">${a}</div>`:f}_run(t){this.call(t.split(".")[0],"turn_on",{},t),this._ran=t,this.requestUpdate(),
setTimeout(()=>{this._ran=null,this.requestUpdate()},1500)}quick(){let t=new Date().getHours(),e=this._ord("scenes",$(this._c.quick_actions),h=>h.entity).filter(h=>{let d=this.st(h.entity),c=h.from??0,p=h.to??24;return d&&d.state!=="unavailable"&&(c<=p?t>=c&&t<p:t>=c||t<p)}),s=this.modes(),a=s.find(h=>h.startsWith("input_select.")),r=s.filter(h=>this.st(h).state==="on"),n=[...a?[[ii.some(([h])=>h.test(this.st(a).state))?si(this.st(a).state):"mdi:tune-variant",this.st(a).state,`${this.name(a)}: ${this.
st(a).state}`]]:[],...r.map(h=>[this._ownIcon(h)??this.st(h).attributes.icon??"mdi:tune-variant",i("{0} on",this.name(h)),i("{0} is on",this.name(h))])].map(([h,d,c])=>l`<button class="chip act" aria-label=${c} @click=${()=>this._go("more/mode")}>${this.ic(h)}${d}</button>`),o=t>=this._c.night_from||t<4?this.offBtn("chip","mdi:weather-night"):f;return e.length||n.length||o!==f?l`<div class="chips quick">
          ${o}${n}${e.map(h=>l`<button class="chip ${this._ran===h.entity?"ran":""}" @click=${()=>this._run(h.entity)}>${this.ic(this._ran===h.entity?"mdi:check":h.icon??"mdi:palette")}${h.name??this.name(h.entity)}</button>`)}
        </div>`:f}hvac(t){let e=this._c.main_climate,s=[...$(t.climate),...e&&!$(t.climate).includes(e)&&this.areaName(e)&&[t.name,...$(t.areas)].includes(this.areaName(e))?[e]:[]],a=s.map(r=>this.ok(r)?.attributes.hvac_action);return a.some(r=>r==="heating"||r==="preheating")?["heat","mdi:fire",i("Heating now")]:a.includes("cooling")?["cool","mdi:snowflake",i("Cooling now")]:null}room(t){let e=$(t.lights).filter(p=>this.ok(p)),s=this.on(e).length,a=this.val(t.temperature),r=this.val(t.humidity),
n=this.hvac(t);if(!e.length&&a==null&&!$(t.climate).some(p=>this.ok(p))&&!t.auto?.count)return f;let o=this._roomLevel(e),h=this._dragLight?.e===t.name,d=h?this._dragLight.v:o,c=e.some(p=>this._dimmable(this.st(p)));return l`<div
      class="room ${d||s&&!h?"on":""} ${h?"drag":""}"
      style="--v:${d}%"
      @pointerdown=${p=>e.length&&this._downRoom(p,t.name,e,o)}
    >
      <button
        class="open"
        aria-label="${i("Open {0}",t.name)}"
        @click=${()=>Date.now()-(this._noClick??0)>300&&this._go("room-"+t.name)}
      ></button>
      <div class="rt">
        <span class="ri">${this.ic(t.icon??"mdi:door")}</span
        >${e.length?l`<button class="tog" role="switch" aria-checked=${!!s} aria-label="${i("Lights in {0}",t.name)}" @click=${()=>this.toggleLights(e)}>${Q}</button>`:f}
      </div>
      <b class="rn">${t.name}</b>
      <div class="rm">
        ${a==null?f:l`<span class="big-t">${this.ic("mdi:thermometer")}${n?l`<ha-icon class="hv ${n[0]}" .icon=${n[1]} role="img" aria-label=${n[2]}></ha-icon>`:f}${E(a)}°</span>`}${r==null?f:l`<span class="hu ${r>(this._c.humidity_limit??65)?"high":""}">${this.ic(r>(this._c.humidity_limit??65)?"mdi:water-alert":"mdi:water-percent")}${E(r,0)}${rt()}${r>(this._c.humidity_limit??65)?i(" high"):""}</span>`}${d&&c?l`<span class="li">${this.ic("mdi:lightbulb-on")}${d}${rt()}</span>`:s&&!h?l`<span class="li">${this.
ic("mdi:lightbulb-on")}${i("On")}</span>`:e.length?l`<span class="li">${this.ic("mdi:lightbulb-off-outline")}${i("Off")}</span>`:f}
      </div>
    </div>`}rooms(){let t=!!this._pref?.grouped,e=this.floors(),s=e.filter(o=>o.name!==i("Other")).length>0,a=this._edit,r=l`<div class="tools">
      ${s?l`<button class="tb" aria-pressed=${t} @click=${()=>this._setPref({grouped:!t})}>${this.ic("mdi:layers-outline")}${i("Floors")}</button>`:f}
    </div>`,n=(o,h)=>a?this.sorter("room-"+h,o.map(d=>({id:d.name,name:d.name,edit:()=>this._look={room:d.name,name:d.name,icon:this._pref?.roomIcons?.[d.name]??"",from:d.icon}})),d=>this._saveRooms(d),d=>this.eye(d,()=>this._hideRoom(d))):l`<div class="rooms">
            ${it(o,d=>d.name,d=>this.room(d))}
          </div>`;return l`${this.head(i("Rooms"),r)}${t&&a?l`<h3 class="lbl">${i("Floors")}</h3>
            ${this.sorter("floors",e.map(o=>({id:o.name,name:o.name})),o=>this._setPref({floors:o}))}`:f}${t?it(e,o=>o.name,o=>l`<div class="floor"><h3>${o.name}</h3></div>
                ${n(o.rooms,o.name)}`):n(this._c.rooms,"all")}`}media(){let t=this.byDomain("media_player",e=>["playing","paused"].includes(e.state),this._c.media);return t.length?l`${this.head(i("Now playing"))}
      <div class="stack">
        ${t.map(e=>{let s=this.st(e),a=s.attributes,r=n=>()=>this.call("media_player",n,{},e);return l`<div class="card media">
            ${a.entity_picture?l`<img src=${a.entity_picture} alt="" />`:l`<span class="art">${this.ic("mdi:music")}</span>`}<button
              class="grow"
              @click=${()=>this.info(e)}
            >
              <b>${a.media_title??this.name(e)}</b><span>${[a.media_artist,this.name(e)].filter(Boolean).join(", ")}</span>
            </button>
            <button class="rnd hide-s" aria-label="${i("Previous")}" @click=${r("media_previous_track")}>${this.ic("mdi:skip-previous")}</button
            ><button class="rnd pri" aria-label="${i("Play or pause")}" @click=${r("media_play_pause")}>
              ${this.ic(s.state==="playing"?"mdi:pause":"mdi:play")}</button
            ><button class="rnd" aria-label="${i("Next")}" @click=${r("media_next_track")}>${this.ic("mdi:skip-next")}</button>
          </div>`})}
      </div>`:f}cameras(t=!0){let e=this._ord("cameras",this.byDomain("camera",void 0,this._c.cameras));return e.length?l`${t?this.head(i("Cameras")):f}
      <div class="cams ${!t&&e.length<3?"large":""}">
        ${e.map(s=>l`<button class="cam" @click=${()=>this.info(s)}><img src=${this.st(s).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(s)}</span></button>`)}
      </div>`:f}sortBy(t,e,s){return l`<label class="sortby"
      ><span>${i("Sort by")}</span
      ><select aria-label="${i("Sort by")}" @change=${a=>this._setUi(t,a.target.value)}>
        ${s.map(([a,r])=>l`<option value=${a} ?selected=${a===e}>${r}</option>`)}
      </select></label
    >`}topCards(){let t=this._c,e=[],s=d=>d===i("Today")||d===i("Tomorrow"),a=d=>d.replace(/^./,c=>c.toUpperCase()),r=(d,c,p,u,m,v,g)=>e.push(l`<button class="card tk ${d}" aria-label=${g??`${p}: ${u}`} @click=${v}>
            <span class="tki">${c}</span><span class="tkt"><span>${p}</span><b>${u}</b><em>${m}</em></span>
          </button>`),n=this.ok(this.wxE);if(n){let d=this._outTemp(),c=this.outlook(),p=(wt[n.state]??[n.state])[0],u=c?.tags??[];r("vr2",this.wxi(n.state,new Date),i("Weather|card"),l`${d==null?"":`${E(Math.round(d)||0,0)}°, `}${p.toLowerCase()}`,l`${c?c.text.replace(i("around "),""):""}${u.map(([m,v])=>l`<i>${this.ic(m)}${v}</i>`)}`,()=>this._go("weather"),i("Weather, {0}",[d==null?"":i("{0} degrees",E(Math.round(d)||0,0)),p,c?.text,...u.map(m=>m[1])].filter(Boolean).join(", ")))}if(this.val(
t.electricity_price)!=null){let d=this.priceLevel(),c=this._w(t.power),p=E(this.priceNow().v,2);r(d?"p-"+d[0]:"",this.ic("mdi:lightning-bolt"),i("Energy"),i("{0} {cur}/kWh",p),c==null?this.scheme()==="norgespris"?i("Norgespris"):d?{low:i("Cheap now"),mid:i("Normal price"),high:i("Expensive now")}[d[0]]:i("Per kWh"):i("Using {0} W now",E(c,0)),()=>this._go("energy"))}let o=this.ok(t.mail);if(o){let d=this.mailDays()[0],c=d?this._when(d):o.state;r(s(c)?"near":"",this.ic(c===i("Today")?"mdi:email":
"mdi:email-outline"),i("Mail"),c,d?new Date(d+"T12:00").toLocaleDateString(V(),{day:"numeric",month:"long"}):"",()=>d?this._mailOpen=!0:this.info(t.mail))}let h=this.nextPickup();if(h){let d=this._when(h.iso),c=h.P.map(u=>u.name.toLowerCase()),p=c.length>1?c.slice(0,-1).join(", ")+i(" and ")+c.at(-1):c[0];r(`waste ${s(d)?"near":""}`,h.P.map(u=>this.wimg(u)),i("Waste"),d,a(p),()=>this.waste().length?this._wasteOpen=!0:this.info(h.P[0].e),i("Waste collection {0}: {1}",d.toLowerCase(),p))}return e.
length?l`<div class="tkk">${e}</div>`:f}_tabs(){let t=this._c,e=$(t.rooms),s={climate:()=>this.ok(t.main_climate)||e.some(a=>$(a.climate).length||$(a.blinds).length||a.temperature||a.humidity),energy:()=>this.ok(t.electricity_price)||this.ok(t.power)||t.meter||this._energyDevices().length,security:()=>$(t.alarm).length||$(t.locks).length||$(t.garage_door).length||this.doors().length||this.dangers().length||this.byDomain("camera",void 0,t.cameras).length};return ke.filter(([a])=>!s[a]||s[a]())}_house(t,e){
let s=e.meter??Object.keys(t.states).find(a=>/^sensor\..+_monthuse$/.test(a)&&t.states[a.replace(/_monthuse$/,"_dayuse")]&&!t.entities[a]?.hidden)?.replace(/_monthuse$/,"");return{meter:s,power:e.power??[s&&`${s}_w`,this._gridPower].find(a=>a&&t.states[a])}}async _loadGrid(){try{let t=await this._hass.callWS({type:"energy/get_prefs"}),e=$(t?.energy_sources).filter(d=>d.type==="grid"),s={rate:[],from:[]},a=d=>d&&typeof d=="object"&&Object.entries(d).forEach(([c,p])=>typeof p=="string"?c==="stat_r\
ate"?s.rate.push(p):c==="stat_energy_from"?s.from.push(p):0:a(p));a(e);let r=this._hass,n=s.from.map(d=>r.entities?.[d]?.device_id).filter(Boolean),o=s.from.find(d=>r.states[d]),h=s.rate.find(d=>r.states[d])??Object.keys(r.states).find(d=>this._isPower(d)&&n.includes(r.entities?.[d]?.device_id));if(this._gridEnergy=o,!h||h===this._gridPower)return o&&this.requestUpdate();this._gridPower=h,this._rebuild(),this.requestUpdate()}catch{}}_isPower(t){let e=this._hass.states[t]?.attributes;return t.startsWith(
"sensor.")&&(e?.device_class==="power"||e?.device_class===void 0)&&["W","kW"].includes(e?.unit_of_measurement)}_w(t){let e=this.val(t);return e==null?void 0:e*(this.st(t).attributes.unit_of_measurement==="kW"?1e3:1)}_measured(){let t=this._hass,e=Object.keys(t.states).length,s=this._measuredC;if(s&&s.e===t.entities&&s.d===t.devices&&s.n===e)return s.l;let a=h=>{let d=t.devices?.[t.entities?.[h]?.device_id];for(let c=0;d&&t.devices[d.parent_device_id]&&c<5;c++)d=t.devices[d.parent_device_id];return d},
r=new Map,n=["climate","water_heater","humidifier","fan","switch","light"];for(let h of Object.keys(t.states)){let d=t.entities?.[h],c=h.split(".")[0];if(!d||d.hidden||d.entity_category||c!=="sensor"&&!n.includes(c))continue;let p=a(h);if(!p)continue;let u=r.get(p.id)??r.set(p.id,{name:p.name_by_user||p.name,power:[],control:[]}).get(p.id);this._isPower(h)?u.power.push(h):c!=="sensor"&&!/child_?lock|barnesikring|_led|indicat|do_not_disturb/.test(h)&&u.control.push(h)}let o=[...r.values()].filter(
h=>h.power.length).map(h=>{let d=u=>(te.includes(t.states[u].state)?10:0)+n.indexOf(u.split(".")[0]),c=h.control.sort((u,m)=>d(u)-d(m))[0],p=h.control.filter(u=>u.startsWith("switch.")).map(u=>[u,h.power.find(m=>m.split(".")[1].startsWith(u.split(".")[1]+"_"))]);return p.length>1&&p.every(([,u])=>u)?p.map(([u,m])=>({id:u,switch:u,power:m})):[{id:c??h.power[0],switch:c,power:h.power[0],sensors:h.power,name:h.name}]}).flat();return this._measuredC={e:t.entities,d:t.devices,n:e,l:o},o}_energyDevices(){
let t=this._c,e=this._hass.entities?.[t.power]?.device_id,s=o=>{let h=this._pref?.overrides?.[o.id]??{},d=(o.switch??o.id).split(".")[0],c=h.name||this._base?.names?.[o.id]||o.name||this.short(o.id);return{...o,name:c,icon:this._ownIcon(o.id)??this._hass.states[o.id]?.attributes.icon??se(c,{climate:"mdi:radiator",light:"mdi:lightbulb-outline",sensor:"mdi:flash",fan:"mdi:fan",water_heater:"mdi:water-boiler"}[d]??"mdi:power-plug")}},a=this._measured(),r=this._base?.devices?$(t.devices).map(o=>({...o,
id:o.switch})):a.filter(o=>o.switch&&o.power!==t.power&&!(e&&this._hass.entities?.[o.power]?.device_id===e)).map(s);for(let o of $(this._pref?.lister?.["usage-own"])){if(!this._hass.states[o]||r.some(c=>c.id===o||c.power===o))continue;let h=a.find(c=>c.id===o||c.power===o),d=o.startsWith("sensor.");r.push({...s(h&&!r.some(c=>c.id===h.id)?{...h,id:o}:{id:o,switch:d?void 0:o,power:d?o:void 0}),own:!0})}let n=o=>{let h=this._isLinked(o.id)&&this._pref.belongs[o.id],d=h&&this._full.rooms.find(c=>[...$(
c.auto?.appliances),...$(c.auto?.media)].includes(h.to));return h?{...o,name:d?this._roomName(d,h.to):this.name(h.to),switch:h.control?o.switch:void 0,power:o.power??this._link(h.to)?.power}:o};return r.map(n).filter(o=>!Z(o.id,t.hide)&&!(o.power&&Z(o.power,t.hide)))}_addUsage(){let t=new Set(this._energyDevices().flatMap(e=>[e.id,e.switch,e.power]));this._pick={title:i("Add to Usage"),ids:e=>Object.keys(this._hass.states).filter(s=>!t.has(s)&&s!==this._c.power&&(this._isPower(s)||e&&/^(switch|climate|light|fan|water_heater|humidifier|input_boolean)\./.
test(s))),hint:i("Power sensors are listed. Search to find other devices too."),run:e=>{t.add(e);let s=this._pref?.hidden??{},a=this._measured().find(n=>n.power===e||n.id===e),r=[e,a?.id].filter(n=>n&&s[n]);r.length&&this._setPref({hidden:{...s,...Object.fromEntries(r.map(n=>[n,!1]))}}),this._energyDevices().some(n=>n.id===e||n.power===e)||this._saveList("usage-own",[...$(this._pref?.lister?.["usage-own"]),e])}}}subs(t,e){let s=e.filter(n=>n&&n[2]),a=s.find(n=>n[0]===this._sub)??s[0];this._subNow=
a?.[0];let r=this._edit&&a?.[3];return l`<header>
        <h1>${t}</h1>
        ${this.corner(!!a)}
      </header>
      ${s.length>1?l`<div class="filter subs" role="group" aria-label="${i("Choose view")}">${s.map(([n,o])=>l`<button aria-pressed=${a[0]===n} @click=${()=>this._go(`${this._tab}/${n}`)}>${this.ic(ls[n]??"mdi:circle-small")}<span>${o}</span></button>`)}</div>`:f}
      ${a?l`<div class="subpage">${this.withOwn(this._page(),this._edit?r?l`<div class="narrow">${a[3]()}</div>`:f:a[2]())}</div>`:this.empty(i("Nothing to show here."))}`}item(t,e){let s=this.ok(t),a=t.split(".")[0];if(!s)return f;let r=Number.isNaN(Number(s.state))?void 0:s.attributes.unit_of_measurement,n=Number.isNaN(Number(s.state))||s.state===""?this._hass.formatEntityState?.(s)??s.state:Number(s.state).toLocaleString(V(),{maximumFractionDigits:2}),o=a==="input_number"||a==="number",h=o&&this.
_asField(t),d=p=>o?this._putNum(t,Math.round((Number(s.state)+p*(s.attributes.step??1))*1e6)/1e6):this.call(a,p>0?"increment":"decrement",{},t),c=!h&&(o||a==="counter");return l`<div class="row">
      <button class="ri" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(this._ownIcon(t)??s.attributes.icon??{counter:"mdi:counter",input_number:"mdi:numeric",number:"mdi:numeric",input_select:"mdi:form-select",select:"mdi:form-select",fan:"mdi:fan",media_player:"mdi:speaker",vacuum:"mdi:robot-vacuum",scene:"mdi:palette",script:"mdi:script-text-outline",automation:"mdi:robot",switch:"mdi:toggle-switch-outline",input_boolean:"mdi:toggle-switch-outline"}[a]??"mdi:information-outline")}</button
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b
        >${c||h||a==="input_select"||a==="select"?f:l`<span>${a==="binary_sensor"?this._text(t):{on:i("On"),off:i("Off")}[s.state]??n}${r==="%"?rt():r?" "+r:""}</span>`}
      </button>
      ${h?l`<label class="field"
              ><input
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                aria-label=${this.name(t)}
                .value=${Qe(Number(s.state).toLocaleString(V(),{maximumFractionDigits:2}))}
                @focus=${p=>p.target.select()}
                @keydown=${p=>p.key==="Enter"&&p.target.blur()}
                @change=${p=>this._setNum(t,p.target)}
              />${r?l`<span>${r}</span>`:f}</label
            >`:c?l`<div class="step">
                <button aria-label="${i("Less")}" @click=${()=>d(-1)}>${this.ic("mdi:minus")}</button
                ><b>${n}${r?l`<small>${r==="%"?rt():` ${r}`}</small>`:f}</b
                ><button aria-label="${i("More")}" @click=${()=>d(1)}>${this.ic("mdi:plus")}</button>
              </div>`:a==="input_select"||a==="select"?l`<select aria-label=${this.name(t)} @change=${p=>this.call(a,"select_option",{option:p.target.value},t)}>
                  ${s.attributes.options.map(p=>l`<option ?selected=${p===s.state}>${p}</option>`)}
                </select>`:["scene","script","button","input_button"].includes(a)?l`<button class="pill" @click=${()=>this.call(a,a.includes("button")?"press":"turn_on",{},t)}>
                    ${this.ic("mdi:play")}${i("Run")}
                  </button>`:["switch","input_boolean","fan","humidifier","siren","automation","light"].includes(a)?l`<button
                      class="tog"
                      role="switch"
                      aria-checked=${s.state==="on"}
                      aria-label=${this.name(t)}
                      @click=${()=>{let p=()=>this.call("homeassistant","toggle",{},t);e&&s.state!=="on"?this.ask(e,i("Turn on"),p):p()}}
                    >
                      ${Q}
                    </button>`:f}
    </div>`}_ownName(t){let e=this._pref?.overrides?.[t]?.name;return e||t.startsWith("cover.")?e??this.name(t):this.st(t)?.attributes.friendly_name??this.name(t)}_roomName(t,e){return this._c.names?.[e]??t.auto?.name[e]??(e.startsWith("binary_sensor.")?this.short(e):this.name(e))}_text(t){let e=this.ok(t);if(!e)return;let s=e.attributes.device_class,a=e.attributes.unit_of_measurement,r=Number(e.state);return t.startsWith("binary_sensor.")?Ft.includes(s)?e.state==="on"?i("Motion"):i("No motion"):
e.state==="on"?i("On"):i("Off"):e.state===""||Number.isNaN(r)?this._hass.formatEntityState?.(e)??e.state:s==="temperature"?`${E(r)}°`:`${E(r,0)}${a==="%"?rt():a?" "+({lx:"lux",mL:"ml"}[a]??a):""}`}safetyRow(t,e){if(!/^(lock|cover|binary_sensor)\./.test(e))return this.anyRow(e);let s=this.ok(e),a=s?.attributes,r=this._roomName(t,e),n=e.split(".")[0],o=n!=="lock"||$(this._c.locks).includes(e),h="mdi:help-circle-outline",d=i("Unavailable"),c=!s,p=f;if(n==="lock"){let x=s?.state==="locked";h=x?"mdi\
:lock":"mdi:lock-open-variant",d=s?re[s.state]??s.state:d,c=!s||o&&!x||s.state==="jammed",s&&(p=l`<button
          class="pill"
          aria-label="${x?i("Unlock"):i("Lock")} ${r}"
          @click=${()=>x?this.ask(i("Unlock {0}?",r.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},e)):this.call("lock","lock",{},e)}
        >
          ${this.ic(x?"mdi:lock-open-variant":"mdi:lock")}${x?i("Unlock"):i("Lock")}
        </button>`)}else if(n==="cover"){let x=s?.state==="closed";h=x?"mdi:garage-variant":"mdi:garage-open-variant",d=s?zt[s.state]??s.state:d,c=!x,s&&(p=l`<button
          class="pill"
          aria-label="${x?i("Open|verb"):i("Close")} ${r}"
          @click=${()=>this.ask(x?i("Open {0}?",r.toLowerCase()):i("Close {0}?",r.toLowerCase()),x?i("Open|verb"):i("Close"),()=>this.call("cover",x?"open_cover":"close_cover",{},e))}
        >
          ${this.ic(x?"mdi:arrow-up":"mdi:arrow-down")}${x?i("Open|verb"):i("Close")}
        </button>`)}else if(s){let x=ot[a.device_class];c=s.state==="on",h=x?x[2]:c?"mdi:door-open":"mdi:door-closed",d=x?x[c?1:0]:c?i("Open"):i("Closed")}else h=ot[this.st(e)?.attributes.device_class]?.[2]??"mdi:help-circle-outline";let u=this._batteryOf(e),m=c&&s&&!ot[a.device_class]?this.changedAt(e):null,v=[t.name?null:this.areaName(e),p===f?null:t.name||!this.areaName(e)?d:d.toLowerCase(),m?`${p===f&&(t.name||!this.areaName(e))?i("Since"):i("since")} ${m}`:null].filter(Boolean).join(", "),g=u!=
null&&Number(u)<=(this._c.battery_threshold??20);return l`<div class="row ${c?"isopen":""}">
      <button
        class="ri ${!c&&o&&(n==="lock"||n==="cover")?"safe":""}"
        aria-label="${i("{0} in Home Assistant",this.name(e))}"
        @click=${()=>this.info(e)}
      >
        ${this.ic(h)}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${r}</b
        >${v||g?l`<span>${v}${g?l`${v?", ":""}<em class="lowbatt">${i("battery")} ${E(Number(u),0)}${rt()}</em>`:f}</span>`:f}</button
      >${p===f?l`<span class="tag ${c?"bad":""}">${d}</span>`:p}
    </div>`}type(t,e){let s=this.ok(e),a=e.split(".")[0],r=this._roomName(t,e),n=s?.attributes??{},o=s?.state,h=(c,p,u,m)=>({l:c,i:p,go:()=>m?this.ask(m,c,()=>this.call(a,u,{},e)):this.call(a,u,{},e)}),d=r.toLowerCase();return a==="valve"?{icon:o==="closed"?"mdi:valve-closed":"mdi:valve-open",runtime:o==="open",text:{open:i("Open"),closed:i("Shut"),opening:i("Opening"),closing:i("Shutting")}[o]??i("Unavailable"),button:s?o==="closed"?h(i("Open|verb"),"mdi:valve-open","open_valve",i("Open {0}?",d)):
h(i("Shut|verb"),"mdi:valve-closed","close_valve",i("Shut {0}?",d)):null}:a==="lawn_mower"?{icon:"mdi:robot-mower-outline",runtime:o==="mowing",text:{mowing:i("Mowing"),docked:i("Docked"),paused:i("Paused"),returning:i("Returning to dock|mower"),error:i("Error")}[o]??i("Unavailable"),button:s?o==="mowing"?h(i("Dock"),"mdi:home-import-outline","dock"):h(i("Start"),"mdi:play","start_mowing"):null}:a==="water_heater"?{icon:"mdi:water-boiler",runtime:!1,text:s?[{off:i("Off"),eco:i("Eco"),electric:i(
"Electric"),gas:i("Gas"),heat_pump:i("Heat pump"),high_demand:i("High demand"),performance:i("Powerful")}[o]??o,n.current_temperature!=null?i("now {0}°",E(n.current_temperature,0)):null,n.temperature!=null?i("target {0}°",E(n.temperature,0)):null].filter(Boolean).join(", "):i("Unavailable")}:a==="fan"?{icon:"mdi:fan",runtime:o==="on",switch:!0,text:o==="on"?n.percentage?i("On, {0}%",E(n.percentage,0)):i("On"):o==="off"?i("Off"):i("Unavailable")}:a==="humidifier"?{icon:n.device_class==="dehumid\
ifier"?"mdi:air-humidifier-off":"mdi:air-humidifier",runtime:o==="on",switch:!0,text:o==="on"?n.humidity?i("On, target {0}%",E(n.humidity,0)):i("On"):o==="off"?i("Off"):i("Unavailable")}:null}appliance(t,e){if(e.startsWith("vacuum."))return this.robotRow(e,"room-"+t.name);if(/^(valve|lawn_mower|water_heater)\./.test(e)){let v=this.type(t,e),g=this._roomName(t,e);return l`<div class="row">
        <button class="ri ${v.runtime?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
          ${this.ic(this._ownIcon(e)??v.icon)}</button
        ><button class="grow" @click=${()=>this.info(e)}><b>${g}</b><span>${v.text}${this._linkText(e)}</span></button
        >${v.button?l`<button class="pill" aria-label="${v.button.l}, ${g}" @click=${v.button.go}>${this.ic(v.button.i)}${v.button.l}</button>`:f}
      </div>`}let s=t.auto.info[e],a=this._roomName(t,e);if(!s)return this.item(e);let r=s.c,n=r?.switch??(s.prog?null:e),o=n&&this.ok(n),h=o?.state==="on",d=r&&this._w(r.power),c=s.prog&&this.ok(s.prog),p=c?.state,u=p==="run"||(d??0)>=5,m=[];if(c){if(m.push(ie[p]??this._hass.formatEntityState?.(c)??p),["run","pause"].includes(p)){let v=this.val(s.remaining),g=this.st(s.remaining)?.attributes.unit_of_measurement,x=v==null?null:Math.round(v*({h:60,min:1,s:1/60}[g]??1));x?m.push(x>=60?i("{0} h {1}\
 min left",Math.floor(x/60),x%60):i("{0} min left",x)):this.val(s.progress)!=null&&m.push(`${E(this.val(s.progress),0)}${rt()}`)}this.ok(s.door)?.state==="on"&&m.push(i("door is open"))}else m.push(h?d==null?i("On"):d>=1?`${E(d,0)} W`:i("Inactive"):i("Off"));return c&&d>=5&&m.push(`${E(d,0)} W`),l`<div class="row">
      <button class="ri ${u?"hot":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??s.icon??"mdi:power-plug")}</button
      ><button class="grow" @click=${()=>this._showAppliance(t,e)}>
        <b>${a}</b
        ><span>${m.join(", ")}</span
        >${["run","pause"].includes(p)&&this.val(s.progress)!=null?l`<i class="prog"><u style="width:${this.val(s.progress)}%"></u></i>`:f}
      </button>
      ${o?l`<button
              class="tog"
              role="switch"
              aria-checked=${h}
              aria-label=${a}
              @click=${()=>{let v=()=>this.call("homeassistant",h?"turn_off":"turn_on",{},n);h&&r?.confirm?this.ask(i("Turn off {0}?",a.toLowerCase()),i("Turn off"),v):v()}}
            >
              ${Q}
            </button>`:f}
    </div>`}async _loadWatts(t){let e=Date.now();if(this._wattLoadedAt??={},t=t.filter(s=>s&&e-(this._wattLoadedAt[s]??0)>3e5),!!t.length){t.forEach(s=>this._wattLoadedAt[s]=e),await null;try{let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(e-864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});this._wattHistory={...this._wattHistory,...Object.fromEntries(t.map(a=>[a,$(s?.[a]).filter(r=>r.mean!=null).map(r=>r.mean)]))}}catch(s){console.warn(
"husly: could not load appliance usage",s)}}}tile(t,{icon:e,name:s,text:a,right:r,cls:n="",fill:o,vis:h}){return l`<div class="fx ${n}" style=${o==null?f:`--v:${o}%`}>
      <button
        class="fo"
        aria-label="${i("{0}, {1}. Show details",s,[].concat(a??[]).filter(d=>typeof d=="string").join(", "))}"
        @click=${h??(()=>this.info(t))}
      ></button>
      <div class="f1">
        <button class="fi" aria-label="${i("{0} in Home Assistant",s)}" @click=${()=>this.info(t)}>${this.ic(e)}</button
        ><span class="fh2">${r??f}</span>
      </div>
      <b>${s}</b><span class="f2">${a}</span>
    </div>`}tiles(t,e){return l`<div class="fg">${it(t,s=>s,e)}</div>`}applianceTiles(t,e){return this._loadWatts(e.map(s=>t.auto.info[s]?.c?.power)),this.tiles(e,s=>s.startsWith("vacuum.")?this.robotTile(t,s):this.applianceTile(t,s))}robotTile(t,e){let s=this.vac(e),a=this.st(e).state;return this.tile(e,{icon:a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum",name:this.name(e),text:this.vacTxt(e,s),cls:a==="error"?"bad":a==="cleaning"?"act":"",right:this.vacBtns(e),vis:()=>{this._go(`robot\
/${e.split(".")[1]}`),this._from="room-"+t.name}})}_showAppliance(t,e){this._appliance={r:t.name,e},this._loadAppliance(e,t.auto.info[e]?.c?.power),this.requestUpdate()}async _loadAppliance(t,e){this._applianceHistory??={};let s=Date.now(),a=!!this._c.rooms.some(d=>d.auto?.info[t]?.prog);if(s-(this._applianceHistory[t]?.t??0)<12e4)return;let r=new Date(s-6*864e5);r.setHours(0,0,0,0);let n={t:s},[o,h]=await Promise.all([a?this._hass.callWS({type:"history/history_during_period",start_time:r.toISOString(),
entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).catch(()=>null):null,e?this._hass.callWS({type:"recorder/statistics_during_period",start_time:r.toISOString(),statistic_ids:[e],period:"hour",types:["mean"]}).catch(()=>null):null]);if(o){let d=[],c=null;for(let p of $(o[t])){let u=p.s??p.state,m=(p.lu??p.lc)*1e3||+new Date(p.last_changed);u==="run"&&!c?c={a:m}:c&&!["run","pause","unavailable","unknown"].includes(u)&&(c.b=m,d.push(c),c=null)}c&&d.push(c),n.runs=d.filter(
p=>!p.b||p.b-p.a>6e4).reverse()}if(h){let d=new Map;for(let c=0;c<7;c++)d.set(W(r,c),0);$(h[e]).forEach(c=>{let p=W(new Date(typeof c.start=="number"?c.start:+new Date(c.start)));d.has(p)&&c.mean!=null&&d.set(p,d.get(p)+c.mean/1e3)}),n.days=[...d]}this._applianceHistory={...this._applianceHistory,[t]:n},this.requestUpdate()}applianceDialog(){let t=this._appliance,e=t&&this._c.rooms.find(C=>C.name===t.r),s=t?.e;if(!e||!this.st(s))return f;let a=()=>{this._appliance=null,this.requestUpdate()},r=e.
auto?.info[s]??{},n=this._roomName(e,s),o=this._hass,h=o.entities?.[s]?.device_id,d=r.c,c=d&&this._w(d.power),p=r.prog&&this.ok(r.prog)?.state,u=["run","pause"].includes(p),m=d?.switch??(r.prog?null:s),v=m&&this.ok(m),g=v?.state==="on",x=r.prog&&h?Object.keys(o.entities).filter(C=>o.entities[C].device_id===h&&this.ok(C)):[],k=(C,F)=>x.find(R=>(!F||R.startsWith(F+"."))&&!/hob_zone|_sone_/.test(`${o.entities[R].translation_key} ${R}`)&&C.test(`${o.entities[R].translation_key??""} ${R}`)),y=C=>C&&this.
ok(C)?.state,b=C=>{let F=String(this.st(C)?.attributes.friendly_name??C);return F.toLowerCase().startsWith(n.toLowerCase()+" ")?F.slice(n.length+1).replace(/^./,R=>R.toUpperCase()):F},S=C=>{let F=y(C);return!F||["unknown","none","unavailable"].includes(F)?null:ri[F.split("_").at(-1)]??this._hass.formatEntityState?.(this.st(C))??F},A=C=>C>=60?i("{0} h{1}",Math.floor(C/60),C%60?` ${C%60} min`:""):i("{0} min",C),z=u?(C=>{let F=this.val(C);return F==null?0:Math.round(F*({h:60,min:1,s:1/60}[this.st(C).
attributes.unit_of_measurement]??1))})(r.remaining):0,I=u?this.val(r.progress):null,U=u&&Oe[String(y(k(/program_phase|programfase/))).toLowerCase()],G=new Date(Date.now()+z*6e4),D=r.prog?p?ie[p]??p:i("Unavailable"):v?g?c>=5?i("Active|running"):i("On"):i("Off"):i("Unavailable"),T=this._applianceHistory?.[s],w=[],H=S(k(/active_program|aktivt_program/))??(r.prog?S(k(/select_program|valgt_program/)):null);H&&w.push([u?i("Program"):i("Selected program"),H]),this.ok(r.door)&&w.push([i("Door"),y(r.door)===
"on"?i("Open"):i("Closed")]);let L=k(/oven_current_temperature|ovn_temperatur$/,"sensor"),K=k(/setpoint_temperature|innstilt_temperatur/,"number");L&&w.push([i("Temperature"),`${E(this.val(L),0)}°${u&&this.val(K)!=null?i(" of {0}°",E(this.val(K),0)):""}`]);for(let[C,F]of[[/sensor_salt|_salt$/,i("Salt")],[/rinse_aid|glansemiddel/,i("Rinse aid")]]){let R=y(k(C,"sensor"));R&&w.push([F,{full:i("Full"),nearly_empty:i("Nearly empty"),empty:i("Empty")}[R]??R,/empty/.test(R)])}c!=null&&w.push([i("Powe\
r now|appliance"),`${E(c,0)} W`]);let X=T?.days?.reduce((C,F)=>C+F[1],0),et=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null;X>=.05&&(w.push([i("Last 7 days"),`${E(X,1)} kWh`]),et!=null&&w.push([i("Approx."),i("{0} {cur}",E(X*et,X*et<10?2:0))]));let tt=x.filter(C=>/hob_zone_state|sone_\d+_tilstand/.test(`${o.entities[C].translation_key} ${C}`)).map(C=>({q:C,z:C.match(/(\d+)_[a-z]+$/)?.[1],t:y(C)})).filter(C=>["active","residuelheat"].includes(C.t)),dt=x.filter(C=>C.startsWith("b\
inary_sensor.")&&this.st(C).attributes.device_class==="problem"&&y(C)==="on"),N=x.filter(C=>C.startsWith("switch.")&&!o.entities[C].entity_category&&!/power_state|_av_pa$/.test(`${o.entities[C].translation_key} ${C}`)),M=u&&r.prog&&Object.keys(o.entities).find(C=>C.startsWith("button.")&&o.entities[C].device_id===h&&/abort_program|_avbryt$/.test(`${o.entities[C].translation_key} ${C}`)&&o.states[C]&&o.states[C].state!=="unavailable"),P=C=>{let F=new Date(C),R=Math.round((new Date(W(new Date)+"T1\
2:00")-new Date(W(F)+"T12:00"))/864e5);return R===0?i("Today"):R===1?i("Yesterday"):F.toLocaleDateString(V(),{weekday:"long"}).replace(/^./,q=>q.toUpperCase())},B=C=>{let F=new Date(C);return`${Tt(F.getHours(),F.getMinutes())}`},st=Math.max(.01,...$(T?.days).map(C=>C[1]));return l`<div class="scrim" @click=${a} @keydown=${C=>C.key==="Escape"&&!this._ask&&a()}>
      <section class="dlg appv" role="dialog" aria-modal="true" aria-label=${n} @click=${C=>C.stopPropagation()}>
        <header>
          <span class="fi ${u||c>=5?"paa":""}">${this.ic(r.icon??"mdi:power-plug")}</span
          ><span class="an"><b>${n}</b><span>${[D,U].filter(Boolean).join(", ")}</span></span
          >${v?l`<button
                  class="tog"
                  role="switch"
                  aria-checked=${g}
                  aria-label="${i("{0}, power",n)}"
                  @click=${()=>{let C=()=>this.call("homeassistant",g?"turn_off":"turn_on",{},m);g&&d?.confirm?this.ask(i("Turn off {0}?",n.toLowerCase()),i("Turn off"),C):C()}}
                >
                  ${Q}
                </button>`:f}<button class="rnd" aria-label="${i("Close")}" @click=${a}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${u?l`<section class="ag">
                  <p>
                    <strong>${z?A(z):i("In progress")}</strong
                    >${z&&p==="run"?l`<span>${i("done around")} ${B(G)}</span>`:f}
                  </p>
                  ${I!=null?l`<i class="prog"><u style="width:${I}%"></u></i>`:f}
                </section>`:f}
          ${dt.map(C=>l`<p class="av">${this.ic("mdi:alert-outline")}${b(C)}</p>`)}
          ${w.length?l`<dl>
                  ${w.map(([C,F,R])=>l`<span class=${R?"obs":""}
                        ><dt>${C}</dt>
                        <dd>${F}</dd></span
                      >`)}
                </dl>`:f}
          ${tt.length?l`<h3>${i("Zones")}</h3>
                  ${tt.map(C=>l`<p class="al"><b>${i("Zone")} ${C.z}</b><span>${C.t==="active"?i("In use"):i("Residual heat")}</span></p>`)}`:f}
          ${T?.days&&X>=.05?l`<h3>${i("Usage per day")}</h3>
                  <section class="ad">
                    ${T.days.map(([C,F])=>l`<span><em>${F>=.05?E(F,1):""}</em><i style="height:${Math.max(3,F/st*72)}px"></i><small>${new Date(C+"T12:00").toLocaleDateString(V(),{weekday:"short"}).replace(".","")}</small></span>`)}
                  </section>`:f}
          ${r.prog?l`<h3>${i("Recent runs")}</h3>
                  ${T?T.runs?.length?l`${T.runs.slice(0,5).map(C=>l`<p class="al"><b>${P(C.a)}</b><span>${i("at")} ${B(C.a)}${C.b?i(" to {0}",B(C.b)):""}</span><em>${C.b?A(Math.max(1,Math.round((C.b-C.a)/6e4))):i("In progress")}</em></p>`)}${T.runs.length>5?l`<p class="ak">${T.runs.length} ${i("runs in the last week")}</p>`:f}`:l`<p class="ak">${i("No runs in the last week.")}</p>`:l`<p class="ak">${i("Loading history.")}</p>`}`:f}
          ${N.length?l`<h3>${i("Settings")}</h3>
                  ${N.map(C=>l`<p class="al"><b>${b(C)}</b><button class="tog" role="switch" aria-checked=${y(C)==="on"} aria-label=${b(C)} @click=${()=>this.call("switch",y(C)==="on"?"turn_off":"turn_on",{},C)}>${Q}</button></p>`)}`:f}
          ${M?l`<button class="pill" @click=${()=>this.ask(i("Stop the program on {0}?",n.toLowerCase()),i("Stop"),()=>this.call("button","press",{},M))}>${this.ic("mdi:stop")}${i("Stop the program")}</button>`:f}
          <button
            class="link"
            @click=${()=>{a(),this.info(s)}}
          >
            ${i("Show in Home Assistant")} ${this.ic("mdi:chevron-right")}
          </button>
        </section>
      </section>
    </div>`}applianceTile(t,e){let s=!t.auto.info[e]?.c&&this.type(t,e);if(s){let w=this._roomName(t,e),H=this.ok(e)?.state==="on";return this.tile(e,{icon:s.icon,name:w,text:s.text+this._linkText(e),cls:s.runtime?"act":"",right:s.button?l`<button class="pill" aria-label="${s.button.l}, ${w}" @click=${s.button.go}>${this.ic(s.button.i)}${s.button.l}</button>`:s.switch&&this.ok(e)?l`<button
                class="tog"
                role="switch"
                aria-checked=${H}
                aria-label=${w}
                @click=${()=>this.call("homeassistant",H?"turn_off":"turn_on",{},e)}
              >
                ${Q}
              </button>`:f})}let a=t.auto.info[e]??{},r=this._roomName(t,e),n=this._hass,o=a.c,h=o?.switch??(a.prog?null:e),d=h&&this.ok(h),c=d?.state==="on",p=o&&this._w(o.power),u=a.prog&&this.ok(a.prog),m=u?.state,v=["run","pause"].includes(m),g=m==="run"||(p??0)>=5,x=[],k=n.entities?.[e]?.device_id,y=u&&k?Object.keys(n.entities).filter(w=>n.entities[w].device_id===k&&this.ok(w)):[],b=w=>y.find(H=>n.entities[H].translation_key===w||H.endsWith("_"+w)),S=u?ie[m]??this._hass.formatEntityState?.(
u)??m:c?p==null?i("On"):p>=5?i("Active|running"):i("Ready"):i("Off"),A="",O;if(v){let w=this.st(a.remaining)?.attributes.unit_of_measurement,H=this.val(a.remaining),L=H==null?0:Math.round(H*({h:60,min:1,s:1/60}[w]??1)),K=new Date(Date.now()+L*6e4),X=this.val(a.progress);X!=null&&(O=X);let et=this.ok(b("sensor_program_phase")??b("programfase"))?.state,tt=Oe[String(et).toLowerCase()];tt&&m==="run"&&(S=tt),L&&(A=L>=60?i("{0} h {1} min",Math.floor(L/60),L%60):i("{0} min",L),m==="run"&&x.push(i("done\
 around {0}",Tt(K.getHours(),K.getMinutes()))))}let z=null;for(let[w,H,L]of[["sensor_salt","salt",i("Refill salt")],["sensor_rinse_aid","glansemiddel",i("Refill rinse aid")]])/empty/.test(this.ok(b(w)??b(H))?.state??"")&&(z??=L);let I=$(o&&this._wattHistory?.[o.power]),U=I.reduce((w,H)=>w+H,0)/1e3,G=this.val(y.find(w=>/oven_current_temperature|stekeovn_temperatur|kombiovn_temperatur/.test(`${n.entities[w].translation_key} ${w}`))),D=y.filter(w=>/hob_zone_power_level/.test(n.entities[w].translation_key??
"")&&!["off","unknown","0"].includes(this.st(w).state)).length;D&&x.push(i("{0} {1} in use",D,D===1?i("zone"):i("zones"))),v||(this.ok(a.door)?.state==="on"&&x.push(i("door is open")),p>=5?x.push(`${E(p,0)} W`):U>=.05&&x.push(i("{0} kWh last 24 hours",E(U,1))));let T=d?l`<button
          class="tog"
          role="switch"
          aria-checked=${c}
          aria-label=${r}
          @click=${()=>{let w=()=>this.call("homeassistant",c?"turn_off":"turn_on",{},h);c&&o?.confirm?this.ask(i("Turn off {0}?",r.toLowerCase()),i("Turn off"),w):w()}}
        >
          ${Q}
        </button>`:f;return this.tile(e,{vis:()=>this._showAppliance(t,e),icon:a.icon??"mdi:power-plug",name:r,cls:`${g?"hot":""} ${v?"running":""}`,fill:O,text:z?l`<em class="refill">${z}</em>`:[S,...x].join(", "),right:l`${A?l`<strong>${A}</strong>`:G>=40?l`<strong>${E(G,0)}°</strong>`:f}${T}`})}_batteryOf(t){let e=this._hass,s=e.entities?.[t]?.device_id;return this.ok(t)?.attributes.battery_level??this.val(s&&Object.keys(e.entities).find(a=>e.entities[a].device_id===s&&a.startsWith("sensor.")&&
this.ok(a)?.attributes.device_class==="battery"))}safetyTile(t,e){if(!/^(lock|cover|binary_sensor)\./.test(e))return l`<div class="card list">${this.anyRow(e)}</div>`;let s=this.ok(e),a=this._roomName(t,e),r=e.split(".")[0],n=r!=="lock"||$(this._c.locks).includes(e),o=this.changedAt(e),h=this._batteryOf(e),d=ot[this.st(e)?.attributes.device_class]?.[2]??"mdi:help-circle-outline",c=i("Unavailable"),p=!s,u=!1,m=f,v=(g,x,k)=>l`<button class="pill" aria-label="${g} ${a}" @click=${k}>${this.ic(x)}${g}</button>`;
if(r==="lock"&&s){let g=s.state==="locked";d=g?"mdi:lock":"mdi:lock-open-variant",c=re[s.state]??s.state,p=n&&!g||s.state==="jammed",u=n&&g,m=g?v(i("Unlock"),"mdi:lock-open-variant",()=>this.ask(i("Unlock {0}?",a.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},e))):v(i("Lock"),"mdi:lock",()=>this.call("lock","lock",{},e))}else if(r==="cover"&&s){let g=s.state==="closed";d=g?"mdi:garage-variant":"mdi:garage-open-variant",c=zt[s.state]??s.state,p=!g,u=g,m=v(g?i("Open|verb"):i("Close"),
g?"mdi:arrow-up":"mdi:arrow-down",()=>this.ask(`${g?i("Open|verb"):i("Close|question")} ${a.toLowerCase()}?`,g?i("Open|verb"):i("Close"),()=>this.call("cover",g?"open_cover":"close_cover",{},e)))}else if(s){let g=ot[s.attributes.device_class];p=s.state==="on",u=!p,d=g?g[2]:p?"mdi:door-open":"mdi:door-closed",c=g?g[p?1:0]:p?i("Open"):i("Closed")}return this.tile(e,{icon:d,name:a,cls:p?"bad":u?"ok":"",text:[c,o&&!ot[this.st(e)?.attributes.device_class]?i("since {0}",o):null].filter(Boolean).join("\
, "),right:m!==f?m:h!=null?l`<small>${this.ic(Ee(Number(h)))}${E(Number(h),0)}${rt()}</small>`:f})}sensorTile(t,e){let s=t.auto.info[e],a=m=>this.st(m)?.attributes.device_class,r=s.s.find(m=>Ft.includes(a(m))),n=["carbon_dioxide","temperature","volume","humidity","pm25"].map(m=>s.s.find(v=>a(v)===m&&this.ok(v))).find(Boolean),o=r&&this.ok(r)?.state==="on",h=this._hass,d=h.entities?.[e]?.device_id,c={idle:i("Ready"),printing:i("Printing"),stopped:i("Stopped"),in_power_save:i("Sleep mode"),ready:i(
"Ready"),processing:i("Processing"),tray_empty:i("Out of paper"),off:i("Off")},p=d?Object.keys(h.entities).filter(m=>h.entities[m].device_id===d&&this.ok(m)?.attributes.marker_type).map(m=>this.val(m)).filter(m=>m!=null):[],u=s.s.filter(m=>m!==n).map(m=>(a(m)==="enum"&&this.ok(m)?c[this.st(m).state]:null)??this._text(m)).filter(Boolean);return p.length&&u.push(i("ink {0}%",E(Math.min(...p),0))),this.tile(e,{icon:s.icon,name:this._roomName(t,e),cls:o?"act":"",right:n?l`<strong>${this._text(n)}</strong>`:
f,text:(u.length?u.map((m,v)=>v&&/(bevegelse|motion)$/i.test(m)?m.toLowerCase():m):[n?{volume:i("Water left"),temperature:i("Temperature"),humidity:i("Humidity"),carbon_dioxide:i("CO₂"),pm25:i("Particulates")}[a(n)]??"":i("Unavailable")]).join(", ")})}playerTile(t,e){let s=this.st(e),a=s.attributes,r=this._roomName(t,e),n=s.state==="playing",o=n||s.state==="paused",h=a.supported_features??0,d=a.device_class==="tv"||/tv/i.test(e),c=a.volume_level==null?null:Math.round(a.volume_level*100),p=m=>()=>this.
call("media_player",m,{},e),u=c!=null&&h&4?l`<label class="vol"
            >${this.ic(a.is_volume_muted?"mdi:volume-off":c<35?"mdi:volume-low":"mdi:volume-high")}<input
              type="range"
              min="0"
              max="100"
              .value=${Qe(String(c))}
              style="--w:${c}%"
              aria-label="${i("Volume, {0}",r)}"
              @input=${m=>m.target.style.setProperty("--w",m.target.value+"%")}
              @change=${m=>this.call("media_player","volume_set",{volume_level:Number(m.target.value)/100},e)}
          /></label>`:f;return o?l`<div class="fx sp">
      ${a.entity_picture?l`<img src=${a.entity_picture} alt="" />`:l`<span class="art">${this.ic(d?"mdi:television":"mdi:music")}</span>`}
      <div class="sm">
        <button class="grow" aria-label="${i("{0}. Show details",r)}" @click=${()=>this.info(e)}>
          <small>${r}</small><b>${a.media_title??a.source??(n?i("Playing"):i("Pause"))}</b
          ><span>${a.media_artist??a.app_name??(n?i("Playing now"):i("Paused"))}</span>
        </button>
        <div class="sk">
          ${h&16?l`<button class="rnd" aria-label="${i("Previous, {0}",r)}" @click=${p("media_previous_track")}>${this.ic("mdi:skip-previous")}</button>`:f}<button
            class="rnd pri"
            aria-label="${n?i("Pause"):i("Play")}, ${r}"
            @click=${p("media_play_pause")}
          >
            ${this.ic(n?"mdi:pause":"mdi:play")}</button
          >${h&32?l`<button class="rnd" aria-label="${i("Next, {0}",r)}" @click=${p("media_next_track")}>${this.ic("mdi:skip-next")}</button>`:f}${u}
        </div>
      </div>
    </div>`:this.tile(e,{icon:d?"mdi:television":"mdi:speaker",name:r,text:({off:i("Off"),standby:i("Off"),idle:i("Not in use"),on:i("On")}[s.state]??s.state)+this._linkText(e)})}sensorRow(t,e){let s=t.auto.info[e],a=s.s.map(n=>this._text(n)).filter(Boolean),r=s.s.some(n=>n.startsWith("binary_")&&this.ok(n)?.state==="on");return l`<div class="row">
      <button class="ri ${r?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??s.icon)}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${this._roomName(t,e)}</b
        ><span>${a.length?a.map((n,o)=>o&&/(bevegelse|motion)$/i.test(n)?n.toLowerCase():n).join(", "):i("Unavailable")}</span>
      </button>
    </div>`}player(t,e){let s=this.st(e),a=s.attributes,r=s.state==="playing",n=r||s.state==="paused";return l`<div class="row">
      <button class="ri ${r?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??(a.device_class==="tv"||/tv/i.test(e)?"mdi:television":"mdi:speaker"))}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${this._roomName(t,e)}</b
        ><span
          >${n?[a.media_title,a.media_artist].filter(Boolean).join(", ")||(r?i("Playing"):i("Pause")):{off:i("Off"),standby:i("Off"),idle:i("Not in use"),on:i("On")}[s.state]??s.state}${this._linkText(e)}</span
        ></button
      >${n?l`<button class="rnd" aria-label="${r?i("Pause"):i("Play")} ${this._roomName(t,e)}" @click=${()=>this.call("media_player","media_play_pause",{},e)}>${this.ic(r?"mdi:pause":"mdi:play")}</button>`:f}
    </div>`}mode(t){let e=this.ok(t);if(!e)return f;let s=t.split(".")[0],a=this._rel[t];a||this._related(t);let r=$(a?.automation).filter(c=>this.st(c)),n=r.length,o=e.state==="on",h=a?n?i("Used in {0} {1}",n,n===1?i("automation"):i("automations")):i("Not used in any automations"):i("Checking automations"),d=l`<span class="ri ${o?"act":""}"
        >${this.ic(s==="input_select"&&/form-/.test(e.attributes.icon??"form-")?"mdi:tune-variant":e.attributes.icon??"mdi:tune-variant")}</span
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b><span>${s==="input_select"?e.state:o?i("On"):i("Off")}</span>
      </button>`;return l`<section class="card mode">
      ${s==="input_select"?l`<div class="row">${d}</div>
              <div class="opts" role="group" aria-label=${this.name(t)}>
                ${e.attributes.options.map(c=>l`<button aria-pressed=${c===e.state} @click=${()=>this.call(s,"select_option",{option:c},t)}>${this.ic(si(c))}${c}</button>`)}
              </div>`:l`<div class="row">
              ${d}<button
                class="tog"
                role="switch"
                aria-checked=${o}
                aria-label=${this.name(t)}
                @click=${()=>this.ask(`${o?i("Turn off"):i("Turn on")} ${this.name(t)}? ${n?h+".":""}`,o?i("Turn off"):i("Turn on"),()=>this.call("homeassistant",o?"turn_off":"turn_on",{},t))}
              >
                ${Q}
              </button>
            </div>`}
      ${n?l`<details>
              <summary>${this.ic("mdi:robot")}${h}</summary>
              ${r.map(c=>{let p=this.st(c);return l`<button class="auto" @click=${()=>this.info(c)}>
                  <span>${this.name(c)}</span><em>${p.state==="on"?i("Active"):p.state==="off"?i("Disabled"):i("Unavailable|state")}</em>
                </button>`})}
            </details>`:l`<p class="hint">${h}</p>`}
    </section>`}async _related(t){if(this._relQ??=new Set,this._relQ.has(t))return;this._relQ.add(t);let e={};try{e=await this._hass.callWS({type:"search/related",item_type:"entity",item_id:t})}catch(s){console.warn("husly: could not load automations",s)}this._rel={...this._rel,[t]:e}}modes(){return[...new Set([...$(this._c.modes),...this._tagged(this._lb("mode"))])].filter(t=>this.ok(t))}picker(){let t=this._pick;if(!t)return f;let e=this._hass,s=(t.q??"").trim().toLowerCase(),a=t.rooms,r=c=>{let p=e.
entities[c],u=e.devices?.[p?.device_id];if(p?.area_id)return p.area_id;for(let m=0;u&&m<5;m++){if(u.area_id)return u.area_id;u=e.devices[u.parent_device_id]}return null},n=new Set(a?[...$(a.lights),...$(a.blinds),...$(a.climate),...$(a.devices),...["security","appliances","sensors","media","cameras"].flatMap(c=>$(a.auto?.[c])),a.temperature,a.humidity]:t.section?$(this._pref?.sections?.[t.section]?.items):this._tagged(t.label)),o=c=>t.run?(t.run(c),this._pick=t.single?null:{...this._pick}):a?this.
_show(c):t.section?this._setSection(t.section,{items:[...$(this._pref?.sections?.[t.section]?.items),c]}):this._label(c,t.label,!0),h=(t.ids?t.ids(s):Object.keys(t.section?e.states:e.entities)).filter(c=>e.states[c]&&!e.entities[c]?.hidden&&(t.ids||!n.has(c))&&(!a||$(a.areaIds).includes(r(c)))&&(s?`${this.name(c)} ${e.states[c].attributes.friendly_name??""} ${this.areaName(c)??""} ${c}`.toLowerCase().includes(s):t.ids||!e.entities[c]?.entity_category)).sort((c,p)=>this.name(c).localeCompare(this.
name(p),V())),d=()=>this._pick=null;return l`<div class="scrim top" @click=${d} @keydown=${c=>c.key==="Escape"&&d()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${i("Add device")}" @click=${c=>c.stopPropagation()}>
        <header>
          <p>${a?i("Add to {0}",a.name):t.title}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${d}>${this.ic("mdi:close")}</button>
        </header>
        <label class="search"
          >${this.ic("mdi:magnify")}<input
            type="search"
            placeholder="${i("Search by name or ID")}"
            aria-label="${i("Search by name or ID")}"
            .value=${t.q??""}
            @input=${c=>this._pick={...t,q:c.target.value}}
        /></label>
        <div class="res">
          ${t.hint&&!s?l`<p class="hint">${t.hint}</p>`:f}
          ${h.slice(0,60).map(c=>l`<div class="row">
                <div class="grow">
                  <b>${this.name(c)}</b
                  ><span>${[this.areaName(c),t.ids&&(this._isPower(c)?`${E(this._w(c)??0,0)} W`:t.value?.(c)),c].filter(Boolean).join(", ")}</span>
                </div>
                <button class="pill" aria-label="${t.single?i("Choose {0}",this.name(c)):i("Add {0}",this.name(c))}" @click=${()=>o(c)}>
                  ${t.single?i("Choose"):l`${this.ic("mdi:plus")}${i("Add")}`}
                </button>
              </div>`)}${h.length>60?l`<p class="hint">${i("Showing 60 of {0}. Search to find more.",h.length)}</p>`:h.length?f:this.empty(s?i("No matches."):t.ids?i("Nothing more was found."):i("Everything in this room is already shown."))}
        </div>
      </div>
    </div>`}_night(t){let e=this.st("sun.sun")?.attributes,s=r=>{let n=new Date(r);return n.getHours()*60+n.getMinutes()};if(!e?.next_rising)return t.getHours()<7||t.getHours()>=20;let a=s(t);return a<s(e.next_rising)||a>=s(e.next_setting)}wxi(t,e){let s=wt[t]??[t,"mdi:weather-cloudy"],a=e&&this._night(e);return l`<ha-icon
      class="wi ${a&&t==="partlycloudy"?"":s[2]??""}"
      .icon=${a&&t==="partlycloudy"?"mdi:weather-night-partly-cloudy":a&&t==="sunny"?"mdi:weather-night":s[1]}
    ></ha-icon>`}_hourly(){let t=Date.now()-36e5;return $(this._wx?.hourly).map(e=>({...e,d:new Date(e.datetime)})).filter(e=>e.d>t)}outlook(){let t=new Date,e=t.getHours()>=18,s=W(t),a=W(t,1),r=this._hourly().filter(O=>W(O.d)===s||e&&W(O.d)===a);if(!r.length)return null;let n=O=>(O.precipitation??0)>=.1||O.precipitation==null&&wt[O.condition]?.[2]==="wet",o=r.findIndex(n),h=e?r.filter(O=>W(O.d)===a):r,d=(h.length?h:r).map(O=>O.temperature),c=O=>E(Math.round(O)||0,0),p=i("{0}° to {1}°",c(Math.
min(...d)),c(Math.max(...d))),u=r.some((O,z)=>n(O)&&r.slice(Math.max(0,z-3),z+4).some(I=>I.temperature<=.5)),m=Math.max(0,...r.map(O=>O.wind_gust_speed??0))/(this._ms()??3.6),v=[u&&["mdi:snowflake-alert",i("May be slippery")],m>=15&&["mdi:weather-windy",i("Gusts {0} m/s",E(m,0))]].filter(Boolean);if(o<0)return{text:i("Dry {0}",e?i("through tomorrow"):i("for the rest of the day")),span:p,eve:e,tags:v};let g=o;for(let O=o;O<r.length&&O-g<=3;O++)n(r[O])&&(g=O);let x=r.slice(o,g+1).filter(n),k=[...new Set(
x.map(O=>wt[O.condition]?.[2]==="wet"?wt[O.condition][0]:O.temperature<=0?i("Snow"):i("Precipitation")))].filter((O,z,I)=>O!==i("Rain")||!I.includes(i("Heavy rain"))).slice(0,2),y=k.length>1?i("{0} and {1}",k[0],k[1].toLowerCase()):k[0],b=x.reduce((O,z)=>O+(z.precipitation??0),0),S=(O,z=0)=>{let I=new Date(+O+z*36e5);return i("{0}{1}",nt(I.getHours()),e&&W(O)===a?i(" tomorrow"):"")};return{text:o===0?g>=r.length-1?`${y} ${e?i("through tomorrow"):i("for the rest of the day")}`:i("{0} until around\
 {1}",y,S(r[g].d,1)):i("{0} from around {1}",y,S(r[o].d)),span:p,eve:e,tags:v,mm:b}}_ms(){let t=this.st(this.wxE)?.attributes.wind_speed_unit;return{"km/h":3.6,"m/s":1,mph:2.237,kn:1.944}[t]}wx(){let t=this.wxE,e=this.ok(t);if(!e)return f;let s=this._outTemp(),a=this.outlook(),r=(wt[e.state]??[e.state])[0],n=a?a.text.replace(i("around "),"").replace(/fra (kl\. \d\d) i morgen/,"i morgen $1"):r,o=a?.tags??[],h=s==null?"":`${E(Math.round(s)||0,0)}°`;return l`<button
      class="wl"
      aria-label="${i("Weather: {0}",[h,r.toLowerCase(),a?.text,...o.map(d=>d[1])].filter(Boolean).join(", "))}"
      @click=${()=>this._go("weather")}
    >
      ${this.wxi(e.state,new Date)}${h?l`<b>${h}</b>`:f}<span>${n}</span>${o.map(([d])=>l`<ha-icon class="wtag" .icon=${d}></ha-icon>`)}${this.ic("mdi:chevron-right")}
    </button>`}vacs(){return this.byDomain("vacuum",void 0,this._c.vacuum)}vac(t){let e=this._hass,s=e.entities?.[t]?.device_id,a=s?Object.keys(e.entities).filter(d=>e.entities[d].device_id===s&&e.states[d]):[],r=(d,c)=>a.find(p=>p.startsWith(d+".")&&e.entities[p].translation_key===c)??a.find(p=>p.startsWith(d+".")&&p.endsWith("_"+c)),n=this.ok(r("sensor","vacuum_error"))?.state,o=a.find(d=>d.startsWith("sensor.")&&e.states[d].attributes.device_class==="battery"),h=this.st(t);return{f:r,bat:this.
val(o)??h.attributes.battery_level,rooms:this.ok(r("sensor","current_room"))?.state,error:n&&!["none","unknown","dock"].includes(n)?li[n]??this._hass.formatEntityState?.(this.st(r("sensor","vacuum_error")))??n:void 0,map:a.find(d=>d.startsWith("image."))}}vacTxt(t,e){let s=this.st(t).state;return[s==="error"&&e.error?e.error:s==="docked"&&e.bat<100?i("Charging"):ni[s]??s,s==="cleaning"&&e.rooms,e.bat!=null&&`${E(e.bat,0)}${rt()}`].filter(Boolean).join(", ")}_vacAll(t){this.ask(i("Start {0} in th\
e whole house?",this.name(t)),i("Start"),()=>this.call("vacuum","start",{},t))}vacBtns(t,e){let s=this.st(t).state,a=this.name(t),r=(o,h,d,c)=>e?l`<button class="pill ${c?"pri":""}" @click=${()=>this.call("vacuum",d,{},t)}>${this.ic(h)}${o}</button>`:l`<button class="rnd ${c?"pri":""}" aria-label="${o}, ${a}" @click=${()=>this.call("vacuum",d,{},t)}>${this.ic(h)}</button>`,n=r(i("To dock"),"mdi:home-import-outline","return_to_base");return s==="cleaning"?l`${r(i("Pause"),"mdi:pause","pause",1)}${n}`:
s==="paused"?l`${r(i("Resume"),"mdi:play","start",1)}${n}`:s==="returning"?r(i("Stop"),"mdi:stop","stop"):l`<button class="pill ${e?"pri":""}" @click=${()=>this._vacAll(t)}>
        ${this.ic("mdi:play")}${e?i("Whole house"):i("Start")}</button
      >${s==="docked"?f:n}`}robots(t){let e=this.vacs();return e.length?l`${this.head(i("Vacuum"))}
          <div class="card list">${e.map(s=>this.robotRow(s,t))}</div>`:f}robotRow(t,e){let s=this.vac(t),a=this.st(t).state;return l`<div class="row ${a==="error"?"isopen":""}">
      <button class="ri ${a==="cleaning"?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(this._ownIcon(t)??(a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"))}</button
      ><button
        class="grow"
        aria-label="${i("Open {0}",this.name(t))}"
        @click=${()=>{this._go(`robot/${t.split(".")[1]}`),this._from=e}}
      >
        <b>${this.name(t)}</b><span>${this.vacTxt(t,s)}</span></button
      >${this.vacBtns(t)}
    </div>`}async _loadVac(t){if(!(this._vm?.[t]||this._hass.entities?.[t]?.platform!=="roborock")){this._vm={...this._vm,[t]:{rooms:[]}},await null;try{let e=await this._hass.callWS({type:"call_service",domain:"roborock",service:"get_maps",target:{entity_id:t},return_response:!0});this._vm={...this._vm,[t]:{rooms:$(e.response?.[t]?.maps).map(s=>({name:s.name,rooms:Object.entries(s.rooms??{}).map(([a,r])=>({id:Number(a),name:r}))}))}}}catch(e){console.warn("husly: could not load rooms from the v\
acuum",e),this._vm={...this._vm,[t]:{error:!0,rooms:[]}}}this.requestUpdate()}}_crop(t){if(!t||this._mapUrl===t)return;this._mapUrl=t;let e=new Image;e.onload=()=>{try{let s=Math.min(1,460/e.width),a=document.createElement("canvas");a.width=Math.round(e.width*s),a.height=Math.round(e.height*s);let r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0,a.width,a.height);let n=r.getImageData(0,0,a.width,a.height).data,o=a.width,h=a.height,d=0,c=0;for(let v=0;v<a.height;v++)for(let g=0;g<a.
width;g++)n[(v*a.width+g)*4+3]>20&&(g<o&&(o=g),g>d&&(d=g),v<h&&(h=v),v>c&&(c=v));if(d<=o)return void(this._mapInfo={src:t});let p=document.createElement("canvas"),u=(d-o+1)/s,m=(c-h+1)/s;p.width=Math.round(u),p.height=Math.round(m),p.getContext("2d").drawImage(e,o/s,h/s,u,m,0,0,p.width,p.height),this._mapInfo={src:p.toDataURL()}}catch{this._mapInfo={src:t}}this.requestUpdate()},e.src=t}pRobot(){let t=this.vacs(),e=t.find(w=>w.split(".")[1]===this._sub)??t[0],s=(w,H)=>l`<header class="rh">
          <button
            class="rnd"
            aria-label="${i("Back")}"
            @click=${()=>{let L=this._from;this._from=null,this._go(L??"home")}}
          >
            ${this.ic("mdi:chevron-left")}
          </button>
          <div class="grow">
            <h1>${w}</h1>
            ${H?l`<div class="sum"><span>${H}</span></div>`:f}
          </div>
          ${e?l`<button class="tb" @click=${()=>this.call("vacuum","locate",{},e)}>${this.ic("mdi:map-marker-radius-outline")}${i("Locate")}</button>`:f}${this.corner(!1)}
        </header>`;if(!e)return l`${s(i("Vacuum"))}${this.empty(i("The vacuum is unavailable."))}`;this._loadVac(e);let a=this.vac(e),r=this.st(e),n=r.attributes,o=this._vm?.[e],h=this.ok(a.f("select","selected_map"))?.state,d=(o?.rooms.find(w=>w.name===h)??o?.rooms[0])?.rooms??[],c=(this._vsel??[]).filter(w=>d.some(H=>H.id===w)),p=this._vrep===2,u=this.name(e),m=["cleaning","returning"].includes(r.state),v=this.st(a.map)?.attributes.entity_picture;this._crop(v);let g=()=>this.ask(i("Vacuum {0}{\
1}?",c.map(w=>d.find(H=>H.id===w).name.toLowerCase()).join(", ").replace(/, ([^,]*)$/,i(" and $1")),p?i(" twice"):""),i("Start"),()=>{this.call("vacuum","send_command",{command:"app_segment_clean",params:[{segments:c,repeat:p?2:1}]},e),this._vsel=[]}),x=(w,H,L,K,X)=>l`<div class="vset">
        <span>${w}</span>
        <div class="opts" role="group" aria-label=${w}>
          ${L.map(et=>l`<button aria-pressed=${et===K} @click=${()=>X(et)}>${oi[et]??et}</button>`)}
        </div>
      </div>`,k=this.ok(a.f("binary_sensor","mop_attached"))?.state==="on",y=a.f("select","mop_intensity"),b=["quiet","gentle","balanced","turbo","max"],S=$(n.fan_speed_list),A=[...b.filter(w=>S.includes(w)),...S.filter(w=>!b.includes(w)&&w!=="off")],O=w=>{let H=a.f("sensor",w),L=this.val(H),K=this.st(H)?.attributes.unit_of_measurement;return L==null?null:L*({s:1,min:60,h:3600,d:86400}[K]??1)},z=this.ok(a.f("sensor","last_clean_end"))?.state,I=this.val(a.f("sensor","cleaning_area")),U=O("cleanin\
g_time"),G=[[i("Filter"),"filter_time_left",150,i("Replace soon")],[i("Main brush"),"main_brush_time_left",300,i("Replace soon")],[i("Side brush"),"side_brush_time_left",200,i("Replace soon")],[i("Sensors"),"sensor_time_left",30,i("Clean soon")]].map(([w,H,L,K])=>({l:w,h:O(H)==null?null:O(H)/3600,max:L,t:K})).filter(w=>w.h!=null),D=z&&new Date(z),T=D?Math.round((new Date(W(new Date)+"T12:00")-new Date(W(D)+"T12:00"))/864e5):0;return l`${s(u,this.vacTxt(e,a))}
      <div class="narrow mas">
        <section class="u">
          ${r.state==="error"?l`<div class="card list">
                  <div class="row isopen">
                    <span class="ri">${this.ic("mdi:robot-vacuum-alert")}</span>
                    <div class="grow"><b>${a.error??i("Needs help")}</b></div>
                  </div>
                </div>`:f}
          <div class="vb">${this.vacBtns(e,!0)}</div>
          ${this._mapInfo&&v?l`<button class="card vkart" aria-label="${i("Map of {0}, open full size",h??i("the house"))}" @click=${()=>this.info(a.map)}><img src=${this._mapInfo.src} alt="" /></button>`:f}
        </section>
        ${d.length?l`<section class="u">
                ${this.head(i("Choose rooms"),c.length?l`<button class="tb" @click=${()=>this._vsel=[]}>${i("Clear")}</button>`:f,"mdi:floor-plan")}
                <div class="card vr">
                  <div class="opts vrom" role="group" aria-label="${i("Rooms")}">
                    ${d.map(w=>l`<button aria-pressed=${c.includes(w.id)} @click=${()=>this._vsel=c.includes(w.id)?c.filter(H=>H!==w.id):[...c,w.id]}>${w.name}</button>`)}
                  </div>
                  <div class="vgo">
                    <button class="tb" aria-pressed=${p} @click=${()=>this._vrep=p?1:2}>${this.ic("mdi:repeat")}${i("Twice")}</button
                    ><button class="pill pri" ?disabled=${!c.length||m} @click=${g}>
                      ${this.ic("mdi:play")}${m?i("Busy"):c.length?i("Start in {0} rooms",c.length):i("Choose rooms first")}
                    </button>
                  </div>
                </div>
              </section>`:o?.error?l`<p class="hint">${i("Could not load the rooms from")} ${u}.</p>`:f}
        ${A.length||k&&y?l`<section class="u">
                ${this.head(i("Settings"),void 0,"mdi:tune-variant")}
                <div class="card vr">
                  ${A.length?x(i("Suction"),e,A,n.fan_speed,w=>this.call("vacuum","set_fan_speed",{fan_speed:w},e)):f}${k&&this.ok(y)?x(i("Mop water"),y,$(this.st(y).attributes.options).filter(w=>w!=="custom_water_flow"),this.st(y).state,w=>this.call("select","select_option",{option:w},y)):f}
                </div>
              </section>`:f}
        ${D?l`<section class="u">
                ${this.head(i("Last run"),void 0,"mdi:history")}
                <div class="card list">
                  <div class="row">
                    <div class="grow">
                      <b
                        >${T===0?i("Today"):T===1?i("Yesterday"):D.toLocaleDateString(V(),{weekday:"long",day:"numeric",month:"long"}).replace(/^./,w=>w.toUpperCase())}
                        ${i("at")} ${Tt(D.getHours(),D.getMinutes())}</b
                      ><span>${[U&&i("{0} min",E(U/60,0)),I&&`${E(I,0)} m²`].filter(Boolean).join(", ")}</span>
                    </div>
                  </div>
                </div>
              </section>`:f}
        ${G.length?l`<section class="u">
                ${this.head(i("Maintenance"),void 0,"mdi:wrench-clock")}
                <div class="card list">
                  ${G.map(w=>{let H=Math.max(0,Math.min(100,w.h/w.max*100)),L=w.h<=0;return l`<div class="row use ${L||H<10?"warn":"good"}" style="--w:${H}%">
                      <div class="grow"><b>${w.l}</b><i class="meter"></i></div>
                      <span class="tag">${L?w.t:i("{0} hours left",E(w.h,0))}</span>
                    </div>`})}
                </div>
              </section>`:f}
      </div>`}pWeather(){let t=this.wxE,e=this.ok(t),s=l`<header class="rh">
        <button class="rnd" aria-label="${i("Back")}" @click=${()=>this._go("home")}>${this.ic("mdi:chevron-left")}</button>
        <div class="grow"><h1>${i("Weather")}</h1></div>
        ${this.corner(!1)}
      </header>`;if(!e)return l`${s}${this.empty(i("No weather service found in Home Assistant."))}`;let a=e.attributes,r=this._outTemp(),n=this.outlook(),o=this._hourly().slice(0,24),h=$(this._wx?.daily).map(A=>({...A,d:new Date(A.datetime)})),d=this._ms(),c=this.st("sun.sun")?.attributes,p=A=>{let O=new Date(A);return`${Tt(O.getHours(),O.getMinutes())}`},u=A=>E(Math.round(A)||0,0),m=Math.min(...h.map(A=>A.templow??A.temperature)),v=Math.max(...h.map(A=>A.temperature)),g=Math.max(v-m,1),x=A=>A>=
.1?E(A,1):"",k=[["mdi:weather-windy",a.wind_speed!=null&&d&&`${E(a.wind_speed/d,0)} m/s`,i("Wind")],["mdi:water-percent",a.humidity!=null&&`${E(a.humidity,0)}${rt()}`,i("Humidity|short")],["mdi:weather-sunset-up",c?.next_rising&&p(c.next_rising),i("Sunrise")],["mdi:weather-sunset-down",c?.next_setting&&p(c.next_setting),i("Sunset")]].filter(A=>A[1]),y=l`<div class="card wxn">
        ${this.wxi(e.state,new Date)}
        <div class="grow"><strong>${u(r??a.temperature)}°</strong><span>${(wt[e.state]??[e.state])[0]}</span></div>
        ${n?l`<p>${n.text}, ${n.eve&&!n.text.includes(i("tomorrow ").trim())?i("tomorrow "):""}${n.span}.</p>
                ${n.tags.length?l`<div class="wt">${n.tags.map(([A,O])=>l`<em>${this.ic(A)}${O}</em>`)}</div>`:f}`:f}
        <div class="wf">${k.map(([A,O,z])=>l`<div>${this.ic(A)}<b>${O}</b><span>${z}</span></div>`)}</div>
      </div>`,b=l`${!o.length&&!h.length?this.empty(i("Waiting for the forecast.")):f}
        <p class="src">
          ${i("The numbers below the hours are precipitation in mm.")}${/met\.no/i.test(a.attribution??"")?i(" Forecast from MET Norway."):a.attribution?` ${a.attribution}`:""}
        </p>`,S=A=>{let O=W(A.d);return O===W(new Date)?i("Today"):O===W(new Date,1)?i("Tomorrow"):A.d.toLocaleDateString(V(),{weekday:"long"})};return this._size==="l"?l`${s}
        <div class="wxl ${o.length>1?"":"solo"}">${y}${o.length>1?this.wxGraf(o,x,u):f}</div>
        ${h.length?l`${this.head(i("Coming days"),void 0,"mdi:calendar-week")}
                <div class="wdl">
                  ${h.map(A=>l`<div class="card">
                        <b>${S(A)}</b>${this.wxi(A.condition)}<span class="tt"
                          ><strong>${u(A.temperature)}°</strong><i>${u(A.templow??A.temperature)}°</i></span
                        ><em>${A.precipitation>=.1?l`${this.ic("mdi:water")}${E(A.precipitation,1)} mm`:i("Dry|surface")}</em>
                      </div>`)}
                </div>`:f}${b}`:l`${s}${y}
    ${o.length?l`${this.head(i("Next 24 hours"),void 0,"mdi:clock-outline")}
            <div class="card wh" tabindex="0" role="group" aria-label="${i("Hour by hour")}">
              ${o.map((A,O)=>l`<div><span>${O&&A.d.getHours()===0?A.d.toLocaleDateString(V(),{weekday:"short"}).replace(".",""):Dt(A.d.getHours())}</span>${this.wxi(A.condition,A.d)}<b>${u(A.temperature)}°</b><em>${x(A.precipitation)}</em></div>`)}
            </div>`:f}
    ${h.length?l`${this.head(i("Coming days"),void 0,"mdi:calendar-week")}
            <div class="card list wd">
              ${h.map(A=>{let O=A.templow??A.temperature,z=W(A.d);return l`<div class="row">
                  <b
                    >${z===W(new Date)?i("Today"):z===W(new Date,1)?i("Tomorrow"):A.d.toLocaleDateString(V(),{weekday:"long"})}</b
                  >${this.wxi(A.condition)}<em>${A.precipitation>=.1?`${E(A.precipitation,1)} mm`:""}</em><span>${u(O)}°</span
                  ><i><u style="left:${(O-m)/g*100}%;right:${(v-A.temperature)/g*100}%"></u></i><b class="hi">${u(A.temperature)}°</b>
                </div>`})}
            </div>`:f}
    ${b}`}_inside(t){let e=$(this._c.light_exceptions??["Outdoors","Outside","Garden","Utendørs","Ute","Hage","Christmas","Jul"]),s=o=>String(o??"").trim().toLowerCase(),a=e.map(s),r=new Set(e.filter(o=>String(o).startsWith("light.")));for(let o of[...$(this._base.rooms),...this._c.rooms])if(a.includes(s(o.name)))for(let h of $(o.lights))r.add(h);for(let o of this._tagged(this._lb("christmas")))r.add(o);if(!this._c.light_exceptions||a.some(o=>["jul","christmas"].includes(o)))for(let o of Object.
keys(this._hass.states))/^light\.(jul|christmas|xmas)/.test(o)&&r.add(o);for(let o of[...r])for(let h of $(this.st(o)?.attributes.entity_id))r.add(h);let n=this._pref?.indoor??{};for(let[o,h]of Object.entries(n))r[h?"delete":"add"](o);return t.filter(o=>n[o]??(!r.has(o)&&!a.includes(s(this.areaName(o)))&&!$(this.st(o)?.attributes.entity_id).some(h=>r.has(h))))}offBtn(t,e){let s=this._inside(this.on(this.lights()));return s.length?l`<button
          class=${t||"pill"}
          @click=${()=>this.ask(i("Turn off {0} lights? Lights left out under Edit on Lights, such as outdoor lights, stay on.",s.length),i("Turn off"),()=>this.call("light","turn_off",{},s))}
        >
          ${this.ic(e)}${i("Turn off indoors")}
        </button>`:f}wxGraf(t,e,s){let a=t.map(u=>u.temperature),r=Math.min(...a),n=Math.max(Math.max(...a)-r,3),o=u=>88-(u-r)/n*58,h=t.length,d=u=>(u+.5)/h*100,c=Math.max(2,...t.map(u=>u.precipitation??0)),p=t.map((u,m)=>`${d(m).toFixed(2)},${o(u.temperature).toFixed(1)}`);return l`<div class="card wg" role="group" aria-label="${i("Next 24 hours, hour by hour")}" style="--n:${h}">
      <h2>${this.ic("mdi:clock-outline")}${i("Next 24 hours")}</h2>
      <div class="wr">
        ${t.map((u,m)=>l`<div><span>${m&&u.d.getHours()===0?u.d.toLocaleDateString(V(),{weekday:"short"}).replace(".",""):Dt(u.d.getHours())}</span>${this.wxi(u.condition,u.d)}</div>`)}
      </div>
      <div class="wp">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="${d(0)},100 ${p.join(" ")} ${d(h-1)},100" />
          <polyline points=${p.join(" ")} /></svg
        >${t.map((u,m)=>l`<b style="left:${d(m)}%;top:${o(u.temperature)}%">${s(u.temperature)}°</b>`)}
      </div>
      <div class="wr regn">
        ${t.map(u=>l`<div><i style="height:${(u.precipitation??0)/c*100}%"></i><em>${e(u.precipitation)}</em></div>`)}
      </div>
    </div>`}_fire(t){this.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:{}}))}_nav(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}get _lovelace(){for(let t=this;t;t=t.assignedSlot??t.parentNode??t.host)if(t!==this&&t.lovelace?.enableFullEditMode)return t.lovelace;return null}_editYaml(){let t=this._lovelace;t?.mode==="storage"?t.enableFullEditMode():t?this._toast(i("This dashboard is edited in its YAML file")):this.
_nav(`${location.pathname}?edit=1&disable_km`)}_subNt(){let t=this._hass?.connection;if(!this.isConnected||!t?.subscribeMessage||this._ntSub)return;let e=this._ntSub={},s={};e.p=t.subscribeMessage(a=>{if(a.type==="current")s={...a.notifications};else if(a.type==="removed"){s={...s};for(let r in a.notifications)delete s[r]}else s={...s,...a.notifications};this._nt=Object.keys(s).length},{type:"persistent_notification/subscribe"}),e.p.catch(a=>console.warn("husly: could not subscribe to notificati\
ons",a))}_closeMenu(t){this._menu=!1,t&&this.renderRoot.querySelector(".ava")?.focus()}async _openMenu(){this._menu=!0,await this.updateComplete,this.renderRoot.querySelector(".menu button")?.focus({preventScroll:!0})}avatar(){let t=this._hass.user,e=this._hass.states,s=Object.keys(e).find(m=>m.startsWith("person.")&&t?.id&&e[m].attributes.user_id===t.id),a=s&&e[s].attributes.entity_picture,r=this._nt??0,n=String(t?.name??"?").trim().split(/\s+/).map(m=>m[0]).filter((m,v,g)=>v===0||v===g.length-
1).join("").toUpperCase(),o=a&&this._picErr!==a?l`<img
              src=${a}
              alt=""
              @error=${()=>{this._picErr=a,this.requestUpdate()}}
            />`:l`<span>${n}</span>`,h=this._hiddenList(),d=h.rooms.length+h.devices.length,c=this.admin?Object.keys(e).filter(m=>m.startsWith("update.")&&e[m].state==="on").length:0,p=[["Home Assistant",[["mdi:bell-outline",i("Notifications"),()=>this._fire("hass-show-notifications"),r],(this.admin||!this._lovelace?.config?.kiosk_mode?.non_admin_settings?.kiosk)&&["mdi:menu",i("Sidebar"),()=>this._fire("hass-toggle-menu")],this.admin&&["mdi:cog-outline",i("Settings"),()=>this._nav("/config")],c&&
["mdi:update",i("Updates"),()=>this._nav("/config/updates"),c,"quiet"]]],[i("Shortcuts"),this._shortcuts().map(m=>m.url&&[m.icon,m.name,()=>this._openLink(m.url),this._isExternal(m.url)&&"↗","quiet"])],["Husly",[d&&this._canEdit&&["mdi:eye-off-outline",i("Hidden"),()=>{this._msg=null,this._hiddenOpen=!0},d,"quiet"],this.admin&&["mdi:link-variant",i("Change shortcuts"),()=>this._editShortcuts()],this.admin&&["mdi:code-braces",i("Edit YAML"),()=>this._editYaml()]]]].map(([m,v])=>[m,v.filter(Boolean)]).
filter(([,m])=>m.length),u=m=>{let v=[...this.renderRoot.querySelectorAll(".menu button")],g=v.indexOf(this.renderRoot.activeElement);m.key==="Escape"?this._closeMenu(!0):m.key==="Tab"?this._closeMenu():(m.key==="ArrowDown"||m.key==="ArrowUp")&&(m.preventDefault(),v[(g+(m.key==="ArrowDown"?1:v.length-1))%v.length].focus())};return l`<div class="avw">
      <button
        class="ava"
        aria-haspopup="menu"
        aria-expanded=${!!this._menu}
        aria-label="${i("{0}, menu{1}",t?.name??i("Profile"),r?`, ${r} ${r===1?i("notification"):i("notifications")}`:"")}"
        @click=${()=>this._menu?this._closeMenu():this._openMenu()}
      >
        ${o}</button
      >${r?l`<i class="bdg" aria-hidden="true">${r>9?"9+":r}</i>`:f}
      ${this._menu?l`<div class="away" @click=${()=>this._closeMenu()}></div>
              <div class="menu" role="menu" aria-label="${i("Profile menu")}" @keydown=${u}>
                <button
                  class="who"
                  role="menuitem"
                  aria-label="${i("Profile settings")}"
                  @click=${()=>{this._closeMenu(),this._nav("/profile")}}
                >
                  <i class="pic">${o}</i><span><b>${t?.name??i("Profile")}</b><small>${i("Profile settings")}</small></span
                  >${this.ic("mdi:chevron-right")}
                </button>
                ${p.map(([m,v])=>l`<div role="group" aria-label=${m}>
                      ${v.map(([g,x,k,y,b])=>l`<button
                            role="menuitem"
                            @click=${()=>{this._closeMenu(),k()}}
                          >
                            ${this.ic(g)}<span>${x}</span>${y?l`<em class=${b??""}>${y}</em>`:f}
                          </button>`)}
                    </div>`)}
              </div>`:f}
    </div>`}pHome(){let t=new Date,e=t.getHours(),s=e<5?i("Good night"):e<10?i("Good morning"):e<18?i("Hello"):i("Good evening");return this._edit?l`<header>
          <h1>${i("Home")}</h1>
          ${this.corner()}
        </header>
        ${this.homeBody()}`:l`<header>
        <div>
          <h1>${s}${this._hass.user?.name?` ${this._hass.user.name.trim().split(/\s+/)[0]}`:""}</h1>
          <p>
            ${t.toLocaleDateString(V(),{weekday:"long",day:"numeric",month:"long"})}${this.wxE||this._outTemp()==null?"":i(", {0}° outside",E(this._outTemp(),0))}
          </p>
        </div>
        ${this._size==="l"&&!this._homeOff().includes("alerts")?this.alerts():f}${this.corner()}
      </header>
      ${this._size==="l"&&!this._homeOff().includes("now")?this.topCards():f} ${this.homeBody()}`}homeSections(){let t=[["now",i("Weather, energy, mail and waste"),()=>this.today()],["alerts",i("Alerts"),()=>this.alerts()],["quick",i("Mode and quick actions"),()=>this.quick()],["rom",i("Rooms"),()=>this.rooms()],["locks",i("Alarm and locks"),()=>this.locksSection(),1],["media",i("Now playing"),()=>this.media(),1],["cameras",i("Cameras"),()=>this.cameras(),1],["energy",i("Power now"),()=>this.power(
!0),1],this.ok(this._c.main_climate)&&["heat_pump",i("Heat pump"),()=>this.dial(this._c.main_climate),1],...this._ownSections("home").map(a=>[a.id,a.name||i("Section"),()=>this.ownSection(a),0,1]),this.vacs().length&&["robot",i("Vacuum"),()=>this.robots(),1]].filter(Boolean),e=[...$(this._pref?.lister?.home)],s=t.map(a=>a[0]);return e.length&&s.forEach((a,r)=>{e.includes(a)||e.splice(e.indexOf(s.slice(0,r).reverse().find(n=>e.includes(n)))+1,0,a)}),e.length?t.sort((a,r)=>e.indexOf(a[0])-e.indexOf(
r[0])):t}_homeOff(){return this._pref?.lister?.["home-off"]??["heat_pump","robot"]}alarmCard(t){let e=this.ok(t);if(!e)return f;let s=e.attributes,a=s.supported_features??0,r=this.name(t),n=e.state==="disarmed",o=e.state==="triggered",h=[["disarmed",i("Off"),"mdi:shield-off-outline","alarm_disarm",i("Disarm the alarm?"),0],["armed_home",i("Home|alarm"),"mdi:shield-home","alarm_arm_home",i("Arm home?"),1],["armed_away",i("Away"),"mdi:shield-lock","alarm_arm_away",i("Arm the whole house?"),2],["ar\
med_night",i("Night"),"mdi:shield-moon","alarm_arm_night",i("Arm for the night?"),4]].filter(c=>!c[5]||a&c[5]),d=c=>s.code_format&&(c==="disarmed"||s.code_arm_required!==!1);return l`<section class="card hp">
      <div class="row ${o?"isopen":""}">
        <button class="ri ${!n&&!o?"safe":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(o?"mdi:alarm-light":n?"mdi:shield-off-outline":"mdi:shield-check"))}</button
        ><button class="grow" @click=${()=>this.info(t)}>
          <b>${r}</b><span>${ae[e.state]??e.state}${s.changed_by?`, ${String(s.changed_by).split(" ")[0]}`:""}</span>
        </button>
      </div>
      <div class="hpm" role="group" aria-label=${r}>
        ${h.map(([c,p,u,m,v])=>l`<button aria-pressed=${e.state===c} @click=${()=>e.state!==c&&(d(c)?this.info(t):this.ask(v,c==="disarmed"?i("Turn off"):i("Turn on"),()=>this.call("alarm_control_panel",m,{},t)))}>${this.ic(u)}${p}</button>`)}
      </div>
    </section>`}_securityGroups(t=!1){let e=this._c,s=[["alarm",i("Alarm"),"mdi:shield-home-outline",$(e.alarm)],["locks",i("Locks"),"mdi:lock-outline",[...$(e.locks),...this._guards()]],["garage",$(e.garage_door).length>1?i("Garage doors and gates"):i("Garage door"),"mdi:garage-variant",$(e.garage_door)]].map(([a,r,n,o])=>[a,r,n,this._ord("security",o.filter(h=>this.ok(h)))]).filter(a=>a[3].length||a[0]==="locks"&&this._edit);return t?this._withOwnGroups("security-groups","security/status",s):this.
_ord("security-groups",s,a=>a[0])}arrows(t,e,s,a){return l`<div class="seg">
      <button aria-label="${i("Move {0} up",t)}" ?disabled=${e===0} @click=${()=>a(-1)}>${this.ic("mdi:chevron-up")}</button
      ><button aria-label="${i("Move {0} down",t)}" ?disabled=${e===s-1} @click=${()=>a(1)}>${this.ic("mdi:chevron-down")}</button>
    </div>`}groupEdit(t,e,s=n=>n,a,r=()=>f){return e.map(([n,o,h,d,c],p)=>{let u=e.length>1?this.arrows(o,p,e.length,m=>this._saveList(t,this._move(e.map(v=>v[0]),p,m))):void 0;return c?this.ownBlock(c,u):l`${this.head(o,u,h)}${this.sortEnt(s(n),d,void 0,a)}${r(n)}`})}securityEdit(){return this.groupEdit("security-groups",this._securityGroups(!0),()=>"security",t=>this._isGuard(t)?l`<button
              class="rnd"
              aria-label="${i("Remove {0}",this.name(t))}"
              @click=${()=>this._saveList("security-own",$(this._pref?.lister?.["security-own"]).filter(e=>e!==t))}
            >
              ${this.ic("mdi:close")}
            </button>`:f,t=>t==="locks"?l`<button class="pill add wide" @click=${()=>this._addGuard()}>${this.ic("mdi:plus")}${i("Add device")}</button>`:f)}locksSection(){let t=$(this._c.alarm).some(s=>this.ok(s)),e=[...$(this._c.locks),...this._guards(),...$(this._c.garage_door)].filter(s=>this.ok(s));return t||e.length?l`${this.head(t?e.length?i("Alarm and locks"):i("Alarm"):i("Locks and garage"),void 0,t?"mdi:shield-home-outline":"mdi:lock-outline")}
          <div class="stack">
            ${this._securityGroups().reduce((s,[a,,,r])=>(a!=="alarm"&&s.at(-1)?.[0]==="rows"?s.at(-1)[1].push(...r):s.push([a==="alarm"?"alarm":"rows",[...r]]),s),[]).map(([s,a])=>s==="alarm"?a.map(r=>this.alarmCard(r)):l`<div class="card list">${a.map(r=>this.safetyRow({},r))}</div>`)}
          </div>`:f}fold(t,e,s,a){return l`<section class="u">
      <details class="card fold ${a??""}">
        <summary>
          ${this.ic(e)}
          <h2>${t}</h2>
        </summary>
        <div class="list">${s}</div>
      </details>
    </section>`}choices(t,e,s,a,r,n){return this.fold(t,e,l`<p class="hint">${s}</p>
        ${a.map(o=>{let h=r(o),d=this.areaName(o);return l`<div class="row">
            <div class="grow"><b>${this.name(o)}</b>${d?l`<span>${d}</span>`:f}</div>
            <button
              class="tog"
              role="switch"
              aria-checked=${h}
              aria-label="${t}: ${[this.name(o),d].filter(Boolean).join(", ")}"
              @click=${()=>this._setPref({[n]:{...this._pref?.[n],[o]:!h}})}
            >
              ${Q}
            </button>
          </div>`})}`)}_show(t,e=!0){let s=this._pref?.hidden??{};this._setPref({shown:{...this._pref?.shown,[t]:e},...e&&s[t]?{hidden:{...s,[t]:!1}}:{}}),this._toast(e?i("{0} was added",this.name(t)):i("{0} was removed",this.name(t)),void 0,()=>this._show(t,!e))}notShown(t){let e=this._hass,s=new Set($(t.areaIds)),a=new Set([...s].map(h=>e.areas?.[h]?.name)),r=new Set([t.temperature,t.humidity,t.lux,this._c.main_climate]);for(let h of["lights","blinds","climate","devices"])$(t[h]).forEach(d=>r.
add(d));for(let h of["security","appliances","sensors","media","cameras"])$(t.auto?.[h]).forEach(d=>r.add(d));for(let h of Object.values(t.auto?.info??{}))$(h.s).forEach(d=>r.add(d));for(let[h,d]of Object.entries(this._pref?.belongs??{}))d&&r.has(d.to)&&r.add(h);let n=new Map;for(let h of Object.keys(e.states)){let d=e.entities?.[h];if(!d||d.hidden||d.entity_category||r.has(h)||this._pref?.hidden?.[h]||Z(h,this._c.hide)||/^(scene|automation|script|event|update)\./.test(h))continue;let c=this.areaName(
h);if(!c||!a.has(c))continue;let p=e.devices?.[d.device_id],u=p?.name_by_user||p?.name||i("Without a device");(n.get(u)??n.set(u,[]).get(u)).push(h)}let o=[...n.values()].reduce((h,d)=>h+d.length,0);return o?this.fold(i("Not shown ({0})",o),"mdi:playlist-remove",l`<p class="hint">
          ${i("Husly shows the main thing about each device. The rest is here, and can be shown in the room. Settings and diagnostics are found with Add device.")}
        </p>
        ${[...n].sort((h,d)=>h[0].localeCompare(d[0],V())).map(([h,d])=>l`<details class="sub">
                <summary>${h} (${d.length})</summary>
                ${d.sort((c,p)=>this.name(c).localeCompare(this.name(p),V())).map(c=>this._omittedRow(c,this._stateText(c)))}
              </details>`)}`):f}_stateText(t){let e=this.st(t);return te.includes(e.state)?i("Unavailable"):this._hass.formatEntityState?.(e)??`${e.state} ${e.attributes.unit_of_measurement??""}`.trim()}_omittedRow(t,e){return l`<div class="row">
      <div class="grow"><b>${this.name(t)}</b><span>${e}</span></div>
      <button class="pill" aria-label="${i("Show")} ${this.name(t)}" @click=${()=>this._show(t)}>${this.ic("mdi:eye-outline")}${i("Show")}</button>
    </div>`}doorsNotShown(){let t=$(this._omittedDoors).filter(([e])=>this.st(e)&&!this._pref?.hidden?.[e]);return t.length?this.fold(i("Not shown ({0})",t.length),"mdi:playlist-remove",l`<p class="hint">${i("Sensors that look like doors or windows, but that Husly has left out.")}</p>
            ${t.map(([e,s])=>this._omittedRow(e,s==="device"?i("Does not belong to a device"):i("Shown with the appliance")))}`):f}_sources(){let t=this._hass,e=s=>a=>a.startsWith("sensor.")&&s(t.states[a].attributes,t.states[a].state);return[["weather",i("Weather|card"),this.wxE,s=>s.startsWith("weather.")],["outdoor_temperature",i("Outdoor temperature"),this._c.outdoor_temperature,s=>s.startsWith("weather.")||e(a=>a.device_class==="temperature")(s),0,this._outTemp()],["electricity_price",i("El\
ectricity price"),this._c.electricity_price,e(s=>Array.isArray(s.raw_today)),1],["power",i("Whole house, power"),this._c.power,s=>this._isPower(s)],["main_climate",i("Main heating"),this._c.main_climate,s=>s.startsWith("climate.")],["mail",i("Mail delivery"),this._c.mail,e((s,a)=>/\b20\d\d-\d\d-\d\d\b/.test(JSON.stringify([a,s]))),1]]}_pickSource(t){let[,e,s,a,r]=this._sources().find(n=>n[0]===t);this._pick={title:e,ids:n=>Object.keys(this._hass.states).filter(o=>o!==s&&(a(o)||n&&!r&&t!=="weathe\
r"&&t!=="main_climate"&&o.startsWith("sensor."))),single:!0,value:n=>{let o=this.st(n),h=t==="outdoor_temperature"&&(n.startsWith("weather.")?o.attributes.temperature:this.val(n));return typeof h=="number"?`${E(h)}°`:null},hint:r?i("Only sensors in a format Husly can read are listed."):void 0,run:n=>this._setPref({sources:{...this._pref?.sources,[t]:n}})}}_since(t,e){let[s,a]=String(this._hass.config?.version??"").split(".").map(Number);return!s||s>t||s===t&&a>=e}_panels(){let t={calendar:i("Ca\
lendar"),climate:i("Climate"),energy:i("Energy"),history:i("History"),home:i("Overview"),light:i("Lights"),logbook:i("Activity"),maintenance:i("Maintenance"),map:i("Map"),marketplace:"Marketplace","media-browser":i("Media"),security:i("Security"),todo:i("To-do lists")};return Object.values(this._hass.panels??{}).filter(e=>e.title&&!["config","profile"].includes(e.url_path)&&!location.pathname.startsWith(`/${e.url_path}/`)).map(e=>({id:e.url_path,url:"/"+e.url_path,name:!Qt("en")&&t[e.url_path]||
this._hass.localize?.(`panel.${e.title}`)||t[e.url_path]||e.title,icon:e.icon||"mdi:view-dashboard-outline",kind:["lovelace","home","energy","light","climate","security","maintenance"].includes(e.component_name)?"dashboards":["app","custom","hassio","iframe","marketplace"].includes(e.component_name)?"apps":"pages"})).sort((e,s)=>e.name.localeCompare(s.name,V()))}_linkGroups(){let t=this._panels(),e=r=>$(this._hass.config?.components).includes(r),s=this._since(2026,8)?"config/tools":this._since(2026,
2)?"config/developer-tools":"developer-tools",a=r=>r.filter(Boolean).map(([n,o,h,d])=>({id:n,name:o,icon:h,url:"/"+(d??n)}));return[[i("Dashboards"),"mdi:view-dashboard-outline",t.filter(r=>r.kind==="dashboards")],[i("Apps and integrations"),"mdi:puzzle-outline",t.filter(r=>r.kind==="apps")],[i("Other pages in the sidebar"),"mdi:dock-left",t.filter(r=>r.kind==="pages")],...this.admin?[[i("Devices and automations"),"mdi:devices",a([["config/devices",i("Devices"),"mdi:devices"],["config/entities",
i("Entities"),"mdi:shape"],["config/helpers",i("Helpers"),"mdi:tools"],["config/integrations",i("Integrations"),"mdi:puzzle"],["config/automation",i("Automations"),"mdi:robot"],["config/scene",i("Scenes"),"mdi:palette"],["config/script",i("Scripts"),"mdi:script-text"],["config/blueprint",i("Blueprints"),"mdi:palette-swatch"],["config/areas",i("Areas"),"mdi:sofa"],["config/labels",i("Labels"),"mdi:label"]])],[i("System"),"mdi:cog-outline",a([["config/logs",i("Logs"),"mdi:text-box-outline"],["conf\
ig/repairs",i("Repairs"),"mdi:screwdriver"],["config/updates",i("Updates"),"mdi:update"],["config/backup",i("Backups"),"mdi:backup-restore"],e("hassio")&&["config/apps",i("Apps"),"mdi:puzzle",this._since(2026,2)?void 0:"hassio/dashboard"],["config/lovelace/dashboards",i("Dashboards"),"mdi:view-dashboard"],["config/person",i("People"),"mdi:account"],["config/network",i("Network"),"mdi:network"],["config/storage",i("Storage"),"mdi:database"],["config/hardware",i("Hardware"),"mdi:memory"],["config/\
system",i("System"),"mdi:cog"],["config/info",i("About"),"mdi:information-outline"]])],[i("Developer tools"),"mdi:hammer",a([["config/tools",i("Developer tools"),"mdi:hammer",s],["config/tools/yaml","YAML","mdi:code-braces",s+"/yaml"],["config/tools/state",i("States"),"mdi:format-list-bulleted",s+"/state"],["config/tools/action",i("Actions"),"mdi:play-circle-outline",s+"/action"],["config/tools/template",i("Templates"),"mdi:code-tags",s+"/template"],["config/tools/event",i("Events"),"mdi:broadca\
st",s+"/event"],["config/tools/statistics",i("Statistics"),"mdi:chart-line",s+"/statistics"]])],[i("Connections"),"mdi:access-point-network",a([e("bluetooth")&&["config/bluetooth","Bluetooth","mdi:bluetooth"],e("matter")&&["config/matter","Matter","mdi:hexagon-multiple-outline"],e("mqtt")&&["config/mqtt","MQTT","mdi:transit-connection-variant"],e("thread")&&["config/thread","Thread","mdi:access-point-network"],e("zha")&&["config/zha","Zigbee","mdi:zigbee"],e("zwave_js")&&["config/zwave_js","Z-Wa\
ve","mdi:z-wave"]])]]:[]].filter(r=>r[2].length)}_shortcuts(){let t=new Map(this._linkGroups().flatMap(([,,e])=>e.map(s=>[s.id,s])));return $(this._pref?.shortcuts).map(e=>{if(!Bt(e))return t.get(e)??{id:e,name:e,icon:"mdi:link-off"};let s=e.url.split(/[/?#]/)[1],a=this._isExternal(e.url)||s==="profile"||(s==="config"?this.admin:!this._hass.panels||s in this._hass.panels);return{...e,icon:e.icon||(this._isExternal(e.url)?"mdi:open-in-new":"mdi:link-variant"),url:a?e.url:void 0,own:e}})}_isExternal(t){
return!t.startsWith("/")}_openLink(t){this._isExternal(t)?window.open(t,"_blank","noopener"):this._nav(t)}_address(t){let e=t.trim();if(!e||/\s/.test(e))return null;try{if(e.startsWith("/")){let r=new URL(e,location.origin);return r.origin===location.origin?r.pathname+r.search+r.hash:null}if(/^[a-z][a-z\d+.-]*:(?!\d)/i.test(e)&&!/^https?:\/\//i.test(e))return null;let s=e.split(/[/:?#]/)[0],a=!s.includes(".")||/^[\d.]+$/.test(s)||/\.(local|lan|home|internal)$/i.test(s);return new URL(/^https?:/i.
test(e)?e:`${a?"http":"https"}://${e}`).href}catch{return null}}async _editShortcuts(){this._go("more/admin"),await this.updateComplete;let t=this.renderRoot.querySelector("details.shortcuts");t&&(t.open=!0,t.scrollIntoView({block:"start"}),t.querySelector("summary").focus({preventScroll:!0}))}shortcutsList(){let t=this._linkGroups(),e=$(this._pref?.shortcuts),s=h=>Bt(h)?h.id:h,a=e.map(s),r=h=>this._setPref({shortcuts:h}),n=t.flatMap(h=>h[2].map(d=>d.name)),o=this._shortcuts().map(h=>({id:h.id,name:h.
name,sub:h.own?h.own.url:h.url?t.find(d=>d[2].some(c=>c.id===h.id))[0]:i("Does not exist in Home Assistant"),edit:h.own&&(()=>this._linkEdit={...h.own})}));return this.fold(i("Shortcuts in the menu"),"mdi:link-variant",l`<p class="hint">${i("Choose what is shown in the menu under your picture. Each user only sees the pages they have access to.")}</p>
        ${o.length?this.sorter("shortcuts",o,h=>r(h.map(d=>e[a.indexOf(d)])),h=>l`<button
                    class="rnd"
                    aria-label="${i("Remove {0}",o.find(d=>d.id===h).name)}"
                    @click=${()=>{r(e.filter(d=>s(d)!==h)),this._toast(i("The shortcut was removed"),void 0,()=>r(e))}}
                  >
                    ${this.ic("mdi:close")}
                  </button>`):f}
        <button class="pill add wide" @click=${()=>this._linkEdit={fresh:!0,name:"",icon:"",url:""}}>
          ${this.ic("mdi:plus")}${i("Add your own shortcut")}
        </button>
        ${t.map(([h,d,c])=>{let p=c.filter(u=>a.includes(u.id)).length;return l`<details class="sub links">
            <summary>${this.ic(d)}<span>${h}</span><em>${p?i("{0} of {1}",p,c.length):c.length}</em></summary>
            ${c.map(u=>l`<div class="row">
                  <span class="ri">${this.ic(u.icon)}</span>
                  <div class="grow"><b>${u.name}</b>${n.filter(m=>m===u.name).length>1?l`<span>${u.url}</span>`:f}</div>
                  <button
                    class="tog"
                    role="switch"
                    aria-checked=${a.includes(u.id)}
                    aria-label=${u.name}
                    @click=${()=>r(a.includes(u.id)?e.filter(m=>s(m)!==u.id):[...e,u.id])}
                  >
                    ${Q}
                  </button>
                </div>`)}
          </details>`})}`,"shortcuts")}linkDialog(){let t=this._linkEdit;if(!t)return f;let e=()=>this._linkEdit=null,s=d=>this._linkEdit={...this._linkEdit,...d},a=this._address(t.url),r=!!t.name.trim()&&!!a,n=()=>{if(!r)return;let d={id:t.id??"own-"+Date.now().toString(36),name:t.name.trim(),icon:(this._linkEdit.icon??"").trim(),url:a},c=$(this._pref?.shortcuts);this._setPref({shortcuts:t.fresh?[...c,d]:c.map(p=>p?.id===d.id?d:p)}),e()},o=t.fresh?i("New shortcut"):i("Change shortcut"),h=(d,c,p)=>l`<label class="fe"
          ><span>${d}</span
          ><input
            type="text"
            autocomplete="off"
            enterkeyhint="done"
            autocapitalize=${c==="url"?"off":"sentences"}
            inputmode=${c==="url"?"url":"text"}
            placeholder=${p}
            .value=${t[c]}
            @input=${u=>s({[c]:u.target.value})}
            @keydown=${u=>u.key==="Enter"&&n()}
        /></label>`;return l`<div class="scrim top" @click=${e} @keydown=${d=>d.key==="Escape"&&e()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label=${o} @click=${d=>d.stopPropagation()}>
        <header>
          <span class="an"><b>${o}</b></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${e}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${h(i("Name"),"name",i("For example Router"))} ${h(i("Address"),"url","/config/devices")}
          <p class="ak">
            ${t.url.trim()&&!a?i("This address can not be opened. Use a web address, or a page in Home Assistant that starts with /."):a&&a!==t.url.trim()?i("Opens {0}",a):i("A web address, or a page in Home Assistant that starts with /. Web addresses open in a new tab.")}
          </p>
          ${this.iconField(t.icon,a&&this._isExternal(a)?"mdi:open-in-new":"mdi:link-variant",d=>s({icon:d}))}
          <span class="kn2"
            ><button class="pill" @click=${e}>${i("Cancel")}</button
            ><button class="pill pri" ?disabled=${!r} @click=${n}>${i("Save")}</button></span
          >
        </section>
      </section>
    </div>`}sourcesList(){let t=this._pref?.sources??{};return this.fold(i("Sources"),"mdi:transit-connection-variant",l`<p class="hint">${i("What Husly has found, or what you have chosen. Everything else is changed with the pencil on each page.")}</p>
        ${this._sources().map(([e,s,a,,,r])=>l`<div class="row">
              <div class="grow">
                <b>${s}</b
                ><span>${a?this.st(a)?this.name(a):a:r!=null?i("From the weather service, {0}°",E(r,0)):i("Not found")}</span>
              </div>
              ${t[e]?l`<button class="rnd" aria-label="${i("Find automatically")}: ${s}" @click=${()=>this._setPref({sources:{...t,[e]:""}})}>${this.ic("mdi:restore")}</button>`:f}
              <button class="pill" aria-label="${a?i("Change"):i("Choose")} ${s}" @click=${()=>this._pickSource(e)}>
                ${a?i("Change"):i("Choose")}
              </button>
            </div>`)}`)}_hiddenRow(t){let e=this.name(t),s=this._shownAt(t),a=s.map(n=>this._placeName(n,t)).join(", "),r=this._places(t);return l`<div class="row">
      <div class="grow"><b>${e}</b><span>${s.length?i("Only shown on {0}",a):this.areaName(t)??t}</span></div>
      <button
        class="pill"
        aria-label="${s.length?i("Change"):i("Show")} ${e}"
        @click=${()=>r.length>1?this._placesFor=t:this._hide(t,!1)}
      >
        ${this.ic(s.length?"mdi:tune-variant":"mdi:eye-outline")}${s.length?i("Change"):i("Show")}
      </button>
    </div>`}placesDialog(){let t=this._placesFor;if(!t)return f;let e=this._shownAt(t),s=this._places(t),a=this.name(t),r=()=>this._placesFor=null,n=e.length===s.length;return l`<div class="scrim" @click=${r} @keydown=${o=>o.key==="Escape"&&r()}>
      <section class="sheet appv avis" role="dialog" aria-modal="true" aria-label="${i("Where {0} is shown",a)}" @click=${o=>o.stopPropagation()}>
        <header>
          <span class="an"><b>${a}</b><span>${i("Choose where it is shown")}</span></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${r}>${this.ic("mdi:close")}</button>
        </header>
        <div class="avl">
          <div class="list">
            ${s.map(o=>{let h=e.includes(o),d=this._placeName(o,t);return l`<div class="row">
                <div class="grow"><b>${d}</b>${o==="room"?l`<span>${i("The room page")}</span>`:f}</div>
                <button
                  class="tog"
                  role="switch"
                  aria-checked=${h}
                  aria-label="${i("Show {0} on {1}",a,d)}"
                  @click=${()=>this._setShownAt(t,h?e.filter(c=>c!==o):[...e,o])}
                >
                  ${Q}
                </button>
              </div>`})}
          </div>
        </div>
        <span class="kn2"
          ><button class="pill" @click=${()=>this._setShownAt(t,n?[]:s)}>
            ${this.ic(n?"mdi:eye-off-outline":"mdi:eye-outline")}${n?i("Hide everywhere"):i("Show everywhere")}</button
          ><button class="pill pri" @click=${r}>${i("Done")}</button></span
        >
      </section>
    </div>`}hiddenDialog(){if(!this._hiddenOpen)return f;let{rooms:t,devices:e}=this._hiddenList(),s=()=>this._hiddenOpen=!1,a=(r,n)=>l`<button class="pill" aria-label="${i("Show")} ${r}" @click=${n}>${this.ic("mdi:eye-outline")}${i("Show")}</button>`;return l`<div class="scrim" @click=${s} @keydown=${r=>r.key==="Escape"&&s()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${i("Hidden")}" @click=${r=>r.stopPropagation()}>
        <header>
          <p>${i("Hidden")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${s}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${t.map(r=>l`<div class="row">
                <div class="grow"><b>${r}</b><span>${i("Room")}</span></div>
                ${a(r,()=>this._hideRoom(r,!1))}
              </div>`)}
          ${e.map(r=>this._hiddenRow(r))} ${t.length+e.length?f:l`<p class="hint">${i("Nothing is hidden.")}</p>`}
        </div>
      </div>
    </div>`}_alertKinds(){let t=this._c,e=s=>[...s].sort((a,r)=>`${this.areaName(a)??""} ${this.short(a)}`.localeCompare(`${this.areaName(r)??""} ${this.short(r)}`,V()));return[["locks",i("Unlocked locks"),e([...$(t.locks),...this._guards()])],["doors",i("Open doors and windows"),e([...new Set([...this.doors(),...$(t.garage_door)])])],["lights",i("Lights that are on"),e(this.lights())],["blinds",i("Open blinds and screens"),e(this.covers())],["batteries",i("Low battery"),e(this.batteries())],["v\
acuum",i("Vacuum"),this.vacs()],["armed",i("Armed alarm"),$(t.alarm)],["triggered",i("Alarm triggered"),$(t.alarm),1],["hazards",i("Smoke, water and gas"),e(this.dangers()),1]].filter(s=>s[2].length)}_alertSwitch(t,e,s){let a=this._alertOff(t),r=()=>{a&&$(this._c.garage_door).includes(t)&&this._pref?.alertsOff?.garage?this._setPref({alertsOff:{...this._pref.alertsOff,garage:!1,[t]:!1}}):this._setAlert(t,!a)};return l`<button
      class="tog"
      role="switch"
      aria-checked=${!a}
      aria-label="${i("Show alert: {0}",e)}"
      @click=${()=>!a&&s?this.ask(i("Turn off alerts for {0}? Husly will no longer warn you on Home.",e),i("Turn off"),r):r()}
    >
      ${Q}
    </button>`}_alertDevices(t,e){return t.map(s=>{let a=this.short(s),r=this.areaName(s);return l`<div class="row deep">
        <div class="grow"><b>${a}</b>${r?l`<span>${r}</span>`:f}</div>
        ${this._alertSwitch(s,[a,r].filter(Boolean).join(", "),e)}
      </div>`})}alertDialog(){let t=this._alertView;if(!t)return f;let e=this._alertKinds().find(h=>h[0]===t),s=this._active(t),a=()=>(this._alertView=null,this._alertPick=!1),r=t==="blinds"?s.filter(h=>!this._outdoor(h)):t==="locks"?s.filter(h=>h.startsWith("lock.")):s,n={locks:["mdi:lock",i("Lock all"),"lock","lock"],lights:["mdi:lightbulb-off-outline",i("Turn off all"),"light","turn_off"],blinds:["mdi:chevron-double-down",i("Close all blinds"),"cover","close_cover"]}[t],o={locks:"security/sta\
tus",doors:"security/doors",lights:"lights",blinds:"climate/shades",batteries:"more/batteries",hazards:"security/detectors"}[t];return e?l`<div class="scrim" @click=${a} @keydown=${h=>h.key==="Escape"&&a()}>
      <section class="sheet appv avis" role="dialog" aria-modal="true" aria-label=${e[1]} @click=${h=>h.stopPropagation()}>
        <header>
          <span class="an"><b>${this._alertPick?i("Included in the alert"):e[1]}</b></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${a}>${this.ic("mdi:close")}</button>
        </header>
        <div class="avl">
          ${this._alertPick?l`<div class="list">${this._alertDevices(e[2],e[3])}</div>`:s.length?t==="lights"?l`<div class="lights">
                      ${it(s,h=>h,h=>this.light(h,!0))}
                    </div>`:l`<div class="list">
                      ${it(s,h=>h,h=>this.anyRow(h))}
                    </div>`:l`<p class="ak">${i("None right now.")}</p>`}
        </div>
        ${n&&r.length>1&&!this._alertPick?l`<span class="kn2 alle"
                ><button class="pill pri" @click=${()=>this.call(n[2],n[3],{},r)}>${this.ic(n[0])}${n[1]}</button></span
              >`:f}
        <span class="kn2"
          >${this._canEdit?l`<button class="pill" @click=${()=>this._alertPick=!this._alertPick}>${this.ic(this._alertPick?"mdi:arrow-left":"mdi:tune-variant")}${this._alertPick?i("Back"):i("Choose devices")}</button>`:f}<button
            class="pill"
            @click=${()=>{a(),t==="lights"&&(this._filter="on"),this._go(o)}}
          >
            ${i("Show all")}${this.ic("mdi:chevron-right")}
          </button></span
        >
      </section>
    </div>`:f}alertsEdit(){return l`${this.head(i("Alerts"),void 0,"mdi:bell-ring-outline")}
      <div class="card list alst">
        ${this._alertKinds().map(([t,e,s,a])=>{let r=this._alertOff(t),n=this._alertOpen===t&&!r,o=s.length>1,h=s.filter(c=>!this._alertOff(c)).length,d=r?i("Not shown"):o&&h<s.length?i("{0} of {1} devices",h,s.length):o?i("All {0} devices",s.length):"";return l`<div class="row">
              ${o&&!r?l`<button class="grow" aria-expanded=${n} @click=${()=>this._alertOpen=n?null:t}>
                      <b>${e}${this._turn(n)}</b><span>${d}</span>
                    </button>`:l`<div class="grow"><b>${e}</b>${d?l`<span>${d}</span>`:f}</div>`}
              ${this._alertSwitch(t,e,a)}
            </div>
            ${n?this._alertDevices(s,a):f}`})}
      </div>
      <p class="hint">${i("Press a type to choose device by device.")}</p>`}_alertOff(t){let e=this._pref?.alertsOff;return!!(e?.[t]||t&&$(this._c.garage_door).includes(t)&&e?.garage)}_active(t){let e=this._c,s=r=>this._alertOff(r);return s(t)?[]:{locks:()=>[...$(e.locks),...this._guards()].filter(r=>this._isOpen(r)),doors:()=>[...this.openings().filter(r=>!$(e.garage_door).includes(r)),...$(e.garage_door).filter(r=>this.ok(r)&&!["closed","off"].includes(this.st(r).state))],lights:()=>this.on(this.
lights()),blinds:()=>this.covers().filter(r=>this.ok(r)?.state==="open"),batteries:()=>this.lowBatteries(),hazards:()=>this.dangers().filter(r=>this.ok(r)?.state==="on")}[t]().filter(r=>!s(r))}_setAlert(t,e){this._setPref({alertsOff:{...this._pref?.alertsOff,[t]:e}})}homeBody(){let t=this.homeSections(),e=this._homeOff(),s=t.filter(a=>!e.includes(a[0]));return this._edit?l`${this.head(i("Sections"),void 0,"mdi:view-agenda-outline")}${this.sorter("home",t.map(([a,r])=>({id:a,name:r,sub:e.includes(
a)?i("Not shown"):""})),a=>this._saveList("home",a),a=>a==="rom"?f:l`<button
                  class="tog"
                  role="switch"
                  aria-checked=${!e.includes(a)}
                  aria-label="${i("Show {0} on Home",t.find(r=>r[0]===a)[1])}"
                  @click=${()=>this._saveList("home-off",e.includes(a)?e.filter(r=>r!==a):[...e,a])}
                >
                  ${Q}
                </button>`)}
        <p class="hint">
          ${i("Empty sections, such as “Now playing” when nothing is playing, are not shown.")}${this._size==="l"?i(" On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below."):""}
        </p>
        ${e.includes("alerts")?f:this.alertsEdit()}
        ${this.rooms()}${this._ownSections("home").map(a=>this.ownBlock(a))}${this.addSection("home")}`:this._size!=="l"?l`<div class="sec">
        ${it(s,a=>a[0],a=>l`<div>${a[2]()}</div>`)}
      </div>`:l`${e.includes("quick")?f:this.quick()}
      <div class="cols">
        <div>${this.rooms()}${s.filter(a=>a[4]).map(a=>a[2]())}${s.filter(a=>a[0]==="energy").map(a=>a[2]())}</div>
        <aside>${s.filter(a=>a[3]&&a[0]!=="energy").map(a=>l`<div>${a[2]()}</div>`)}</aside>
      </div>`}pLights(){let t=this.lights().filter(o=>this.ok(o)),e=this.on(t),s=this._filter,a=o=>this.ok(o)&&(s==="all"||s==="on"==(this.st(o).state==="on")),r=this._c.rooms.map(o=>[o.name,this._sorted(o,o.lights).filter(a)]).filter(o=>o[1].length),n=this._edit;return l`<header>
        <h1>${i("Lights")}</h1>
        ${this.corner()}
      </header>
      ${this.withOwn("lights",n?l`<p class="hint lead">${i("Change the order of the rooms on Home.")}</p>
              ${this._c.rooms.filter(o=>$(o.lights).some(h=>this.ok(h))).map(o=>l`${this.head(o.name,void 0,o.icon)}${this.sorter("lights-"+o.name,this._sorted(o,$(o.lights).filter(h=>this.ok(h))).map(h=>({id:h,name:this.name(h)})),h=>this._saveIn(o,h))}`)}
              ${this.choices(i("Turn off indoors"),"mdi:lightbulb-off-outline",i("The lights that are turned off by “Turn off indoors”."),t,o=>this._inside([o]).length>0,"indoor")}`:l`<div class="frow">
                <div class="filter" role="group" aria-label="${i("Filter lights")}">
                  ${[["on",i("On"),e.length],["off",i("Off"),t.length-e.length],["all",i("All"),t.length]].map(([o,h,d])=>l`<button aria-pressed=${s===o} @click=${()=>this._filter=o}>${h}<em>${d}</em></button>`)}
                </div>
                ${this.offBtn("","mdi:lightbulb-off-outline")}
              </div>
              ${r.length&&this._size==="l"?l`<div class="lk">
                      ${it(r,o=>o[0],([o,h])=>{let d=this._c.rooms.find(u=>u.name===o),c=$(d?.lights).filter(u=>this.ok(u)),p=this.on(c);return l`<section class="card ${p.length?"":"off"}">
                            <header>
                              <button class="grow" aria-label="${i("Open {0}",o)}" @click=${()=>this._go("room-"+o)}>
                                ${this.ic(d?.icon??"mdi:floor-plan")}<b>${o}</b
                                ><span>${p.length?i("{0} of {1} on",p.length,c.length):i("Off")}</span></button
                              ><button
                                class="tog"
                                role="switch"
                                aria-checked=${p.length>0}
                                aria-label="${i("All lights, {0}",o)}"
                                @click=${()=>this.call("light",p.length?"turn_off":"turn_on",{},p.length?p:c)}
                              >
                                ${Q}
                              </button>
                            </header>
                            ${it(h,u=>u,u=>this.light(u))}
                          </section>`})}
                    </div>`:r.length?l`<div class="groups">
                        ${it(r,o=>o[0],([o,h])=>l`<section>
                              ${this.head(o,void 0,this._c.rooms.find(d=>d.name===o)?.icon)}
                              <div class="lights">
                                ${it(h,d=>d,d=>this.light(d))}
                              </div>
                            </section>`)}
                      </div>`:this.empty(s==="on"?i("All lights are off."):i("No lights here."))}`)}`}pClimate(){let t=this._c,e=[...new Set([...t.rooms.flatMap(k=>$(k.climate)),...$(t.climate)])].filter(k=>k!==t.main_climate&&this.ok(k)),s=k=>/kabel|kabler|gulv|floor|heating cable/i.test(`${k} ${this.name(k)}`),a=[["heaters",i("Heaters"),e.filter(k=>!s(k))],["floor_heating",i("Floor heating"),e.filter(s)]].filter(k=>k[2].length),r=this.covers().filter(k=>this.ok(k)),n=r.filter(k=>this._outdoor(
k)),o=r.filter(k=>!n.includes(k)),h=k=>this.placed(k,/rullegardin|roller (blind|shade)|blinds?|shades?|curtains?/i),[d,c]=this._ownAround(),p=this._withOwnGroups("shade-groups","climate/shades",[["outdoor_covers",i("Outdoor shades"),"mdi:weather-sunny",this._ord("outdoor_covers",n)],["blinds",i("Blinds"),"mdi:roller-shade",this._ord("blinds",o)]].filter(k=>k[3].length)),u=p.filter(k=>!k[4]),m=t.rooms.filter(k=>this.val(k.temperature)!=null||this.val(k.humidity)!=null),v=t.humidity_limit??65,g=this.
_size==="l",x=([k,y,b])=>l`${this.head(y)}
          <div class="card list">${this._ord(k,b).map(S=>this.heater(S,k==="floor_heating"))}</div>`;return g&&(!this._sub||this._sub==="heating"||!["indoor","shades"].includes(this._sub))&&this._loadHeat([t.main_climate,...e].filter(k=>this.ok(k))),this.subs(i("Climate"),[(e.length||this.ok(t.main_climate))&&["heating",i("Heating"),()=>g?l`${this.heatLegend()}
                <div class="vk">
                  ${[...this.ok(t.main_climate)?[[t.main_climate,this.name(t.main_climate),i("Main heating")]]:[],...a.flatMap(([k,y,b])=>this._ord(k,b).map(S=>[S,k==="floor_heating"?this.cableName(S):this.heaterName(S),k==="floor_heating"?i("Floor heating"):i("Heater")]))].map(k=>this.heatCard(...k))}
                </div>`:l`<div class="duo">
                <div>${this.dial(t.main_climate)}</div>
                <div>${a.map(x)}</div>
              </div>`,(a.length||this.ok(t.main_climate))&&(()=>[...this.ok(t.main_climate)?[l`${this.head(i("Main heating"),void 0,"mdi:heat-pump-outline")}${this.sortEnt("main_heating",[t.main_climate])}`]:[],...a.map(([k,y,b])=>l`${this.head(y)}${this.sortEnt(k,b,S=>k==="floor_heating"?this.cableName(S):this.heaterName(S))}`)])],m.length&&["indoor",i("Indoor climate"),()=>l`<div class="key">
              <span class="tmp"><i></i>${i("Temperature")}</span><span class="hum"><i></i>${i("Humidity")}</span><em>${i("Last 24 hours")}</em>
            </div>
            <div class="temps">
              ${m.map(k=>{let y=this.val(k.temperature),b=this.val(k.humidity),S=b>v;return l`<button
                  class="card temp"
                  aria-label="${i("Show indoor climate over time, {0}",k.name)}"
                  @click=${()=>{this._climateRoom=k.name,this._range==="u"&&this._setRange("u",[k.temperature,k.humidity]),this.requestUpdate()}}
                >
                  <span>${k.name}</span>
                  <div>
                    ${y==null?f:l`<strong>${E(y)}°</strong>`}${this.hvac(k)?l`<ha-icon class="hv ${this.hvac(k)[0]}" .icon=${this.hvac(k)[1]} role="img" aria-label=${this.hvac(k)[2]}></ha-icon>`:f}${b==null?f:l`<em class=${S?"high":""}>${this.ic(S?"mdi:water-alert":"mdi:water-percent")}${E(b,0)}${rt()}${S?i(" high"):""}</em>`}
                  </div>
                  ${this.spark2(k)}
                </button>`})}
            </div>`,()=>l`<p class="hint lead">${i("The same order is used on Home and Lights.")}</p>
            ${this.sorter("room-climate",m.map(k=>({id:k.name,name:k.name})),k=>this._saveRooms(k))}`],r.length&&["shades",i("Shades"),()=>g?l`${d(p)}${this.blinds(this._ord("outdoor_covers",n),this._ord("blinds",o),h,u.length>1&&u[0][0]==="outdoor_covers"&&!!this._pref?.lister?.["shade-groups"])}${c(p)}`:l`<div class="narrow">
                ${p.map(([k,y,b,S,A])=>A?this.ownSection(A):l`${this.head(y,void 0,b)}${k==="blinds"&&S.length>1?l`<div class="card grp">
                                <div class="both">
                                  <button
                                    class="pill"
                                    aria-label="${i("Open all blinds to {0} percent. Tap three times to open fully.",t.blind_partial??75)}"
                                    @click=${()=>this._openAll(o)}
                                  >
                                    ${this.ic("mdi:chevron-double-up")}${i("Open all")}</button
                                  ><button
                                    class="pill"
                                    aria-label="${i("Close all blinds")}"
                                    @click=${()=>{this._taps=0,this.call("cover","close_cover",{},o),this._toast(i("Closing the blinds"))}}
                                  >
                                    ${this.ic("mdi:chevron-double-down")}${i("Close all")}
                                  </button>
                                </div>
                                <p>${i("One tap opens to {0}%, three taps open fully.",t.blind_partial??75)}</p>
                              </div>`:f}
                        <div class="card list">${S.map(O=>this.cover(O,void 0,!0))}</div>`)}
              </div>`,()=>l`${this.groupEdit("shade-groups",p)}${this.choices(i("Outdoors"),"mdi:weather-sunny",i("Outdoor shades are a group of their own, and are not part of “Open all” and “Close all”."),r,k=>this._outdoor(k),"outdoor")}`]])}pEnergy(){let t=this.mine("raw_tomorrow",1),e=this._c.price_override,s=this._energyDevices().filter(b=>this.ok(b.switch??b.power)).map(b=>{let S=this.st(b.switch??b.power),A=b.switch?.startsWith("climate."),O=A?S.attributes.hvac_action==="heating":
S.state==="on",z=b.power?this._w(b.power):void 0;return{...b,s:S,on:!b.switch||S.state!=="off",known:z!=null||!!b.watt,w:z??(b.watt&&O?b.watt:0)}}),a=this._ui("usage","usage"),r=[...s].sort((b,S)=>S.w-b.w||S.on-b.on),n=a==="name"?[...s].sort((b,S)=>b.name.localeCompare(S.name,V())):a==="custom"?this._ord("usage",s,b=>b.id):r,o=this._w(this._c.power),h=s.reduce((b,S)=>b+S.w,0),d=Math.max(...s.map(b=>b.w),1),c=this._c.meter,p=b=>c?this.val(`${c}_${b}`):void 0,u=[[i("Today"),"dayuse","kWh",1],[i("C\
ost today"),"daycost",vt(),2],[i("This month"),"monthuse","kWh",0],[i("Cost this month"),"monthcost",vt(),0]].map(([b,S,A,O])=>[b,p(S),A,O,`${c}_${S}`]),m=["peaks0","peaks1","peaks2"].map(p).filter(b=>b>0),v=p("threshold"),g=this._size==="l",x=this._canEdit?l`<button class="pill add wide" @click=${()=>this._addUsage()}>${this.ic("mdi:plus")}${i("Add device")}</button>`:f,k=()=>l`<div class="narrow live">
          ${o!=null?l`<div class="card meterbox">
                  <div class="facts three">
                    <button @click=${()=>this.info(this._c.power)}><span>${i("Whole house")}</span><b>${E(o,0)} W</b></button>
                    <div><span>${i("Devices")}</span><b>${E(h,0)} W</b></div>
                    <div><span>${i("Everything else")}</span><b>${E(Math.max(0,o-h),0)} W</b></div>
                  </div>
                </div>`:f}
          ${this.head(o!=null?i("Devices ({0})",s.length):i("Devices, {0} W",E(h,0)),this.sortBy("usage",a,[["usage",i("Usage")],["name",i("Name")],["custom",i("Custom order")]]),"mdi:flash")}
          <div class="card list">
            ${n.map(S=>l`<div class="row use" style="--w:${S.w/d*100}%">
                  <span class="ri ${S.on&&S.w>=5?"hot":""}">${this.ic(S.icon??"mdi:power-plug")}</span
                  ><button class="grow" @click=${()=>this.info(S.switch??S.power)}>
                    <b>${S.name}</b
                    ><span
                      >${[this.areaName(S.id),S.on?S.w>=.5?E(S.w,0)+" W":S.known?i("Inactive"):i("On"):i("Off")].filter(Boolean).join(", ")}</span
                    ><i class="meter"></i>
                  </button>
                  ${S.switch?l`<button
                          class="tog"
                          role="switch"
                          aria-checked=${S.on}
                          aria-label=${[S.name,this.areaName(S.id)].filter(Boolean).join(", ")}
                          @click=${()=>{let A=()=>this.call(S.switch.split(".")[0],S.on?"turn_off":"turn_on",{},S.switch);S.on&&S.confirm?this.ask(i("Turn off {0}?",S.name.toLowerCase()),i("Turn off"),A):A()}}
                        >
                          ${Q}
                        </button>`:f}
                </div>`)}
          </div>
          ${s.length?f:l`<p class="hint">${i("No devices that measure power were found.")}</p>`}${x}
        </div>`,y=()=>l`<div class="card list">
            <div class="row">
              <div class="grow">
                <b>${i("Whole house")}</b
                ><span
                  >${this._c.power?[this.name(this._c.power),o==null?null:`${E(o,0)} W`].filter(Boolean).join(", "):i("Not chosen")}</span
                >
              </div>
              <button class="pill" @click=${()=>this._pickSource("power")}>${this._c.power?i("Change"):i("Choose")}</button>
            </div>
          </div>
          <p class="hint">${i("The order is used when you sort by “Custom order”.")}</p>
          ${this.sorter("usage",this._ord("usage",s,b=>b.id).map(b=>({id:b.id,name:b.name,sub:this.areaName(b.id)})),b=>{this._setUi("usage","custom"),this._saveList("usage",b)},b=>s.find(S=>S.id===b)?.own?l`<button
                    class="rnd"
                    aria-label="${i("Remove {0}",s.find(S=>S.id===b).name)}"
                    @click=${()=>this._saveList("usage-own",$(this._pref?.lister?.["usage-own"]).filter(S=>S!==b))}
                  >
                    ${this.ic("mdi:close")}
                  </button>`:f)}${x}`;return this.subs(i("Energy"),[["price",g&&s.length?i("Price and usage"):i("Price"),()=>{let b=l`${t.length?l`${this.head(i("Tomorrow"))}
                  <div class="card tm">${this.bars(t,!1)}</div>`:f}
          ${this.ok(e)?l`<div class="card list">
                  <div class="row">
                    <button class="grow" @click=${()=>this.info(e)}>
                      <b>${this.name(e)}</b
                      ><span>${this.st(e).state==="on"?i("Controlled by the electricity price"):i("Overridden, controlled manually")}</span></button
                    ><button
                      class="tog"
                      role="switch"
                      aria-checked=${this.st(e).state==="on"}
                      aria-label=${this.name(e)}
                      @click=${()=>this.call("homeassistant","toggle",{},e)}
                    >
                      ${Q}
                    </button>
                  </div>
                </div>`:f}`;return g&&s.length?l`<div class="duo">
                <div>${this.power(!1)}${b}</div>
                ${k()}
              </div>`:l`<div class="duo">
                <div>${this.power(!1)}</div>
                <div>${b}</div>
              </div>`},g&&y],(u.some(([,b])=>b!=null)||this._usageStat)&&["meter",i("Meter"),()=>{let b=this._monthKey(),S=this._month??b,A=S!==b;this._loadMonth(S),this._loadYears();let O=this._months?.get(S),z=$(O?.t),[I,U]=S.split("-").map(Number),G=new Date(I,U,0).getDate(),D=W(new Date),T=A?`${S}-${String(G).padStart(2,"0")}`:D,w=this.scheme(T),H=this.contractAt(T),L=this.bill(void 0,void 0,S),K=A?null:this.bill(void 0,D),X=A||!m.length?this._peaksOf(S):m.map(j=>[null,j]),et=X.map(j=>j[1]).
filter(j=>j>0),{n:tt,average:dt,ti:N,T:M,N:P}=this._tier(T,et),B=M?.[1]??0,st=this._fixed(S),C=L&&L.sum+B+st,F=w==="norgespris"?"support":"norgespris",R=this._norway&&w!=="none"&&!!this.rate(T).norgespris,q=L&&R&&this.bill(F,void 0,S),$t=q&&q.sum+B+st,J=j=>i("{0}{1} {cur}",j<0?"−":"",E(Math.abs(j),0)),ne=M?tt.tiers[N-1]?.[0]??0:0,di=[...et].sort((j,Y)=>Y-j).slice(0,2),pi=!A&&et.length===3&&M?3*M[0]-di[0]-di[1]:null,oe=z.reduce((j,Y)=>j+Y.q,0),us=j=>z.filter(Y=>W(Y.d)===j).reduce((Y,ct)=>Y+ct.q,
0),Te=(j,Y)=>new Date(+j.slice(0,4),+j.slice(5)-1,1).toLocaleDateString(V(),Y).replace(/^./,ct=>ct.toUpperCase()),mi=Te(S,{month:"long",year:"numeric"}),Mt=this._years?.m??new Map,gs=[...Mt.keys()][0]??b,ui=j=>this._openMonth(W(new Date(I,U-1+j,1)).slice(0,7)),gi=`${I-1}-${S.slice(5)}`,fi=j=>Mt.get(j)?.n>=new Date(+j.slice(0,4),+j.slice(5),0).getDate(),fs=A&&fi(S)&&fi(gi)?(Mt.get(S).q/Mt.get(gi).q-1)*100:null,De=(A?[[i("Usage"),z.length?oe:null,"kWh",0],[i("Cost"),C,vt(),0],[i("Per day"),z.length?
oe/Math.max(1,new Set(z.map(j=>W(j.d))).size):null,"kWh",0],[i("Compared with {0}",new Date(I-1,U-1,1).toLocaleDateString(V(),{month:"short",year:"numeric"})),fs,"%",0]]:[[i("Today"),p("dayuse")??(z.length?us(D):null),"kWh",1],[i("Cost today"),K?K.sum:null,vt(),K?.sum<100?2:0],[i("This month"),p("monthuse")??(z.length?oe:null),"kWh",0],[i("Cost so far"),C,vt(),0]]).filter(([,j])=>j!=null),Gt=(j,Y,ct)=>l`<div class="row">
                <div class="grow"><b>${j}</b>${ct?l`<span>${ct}</span>`:f}</div>
                <span class="tag ${Y<0?"minus":""}">${J(Y)}</span>
              </div>`,ze=Array.from({length:G},(j,Y)=>{let ct=`${S}-${String(Y+1).padStart(2,"0")}`,Lt=z.filter(je=>W(je.d)===ct);return{k:ct,v:Lt.length?Lt.reduce((je,_s)=>je+_s.q,0):null,l:Y%7===0?Y+1:"",t:new Date(I,U-1,Y+1).toLocaleDateString(V(),{weekday:"short",day:"numeric",month:"long"})}}),Ht=ze.find(j=>j.k===this._daySel)??ze.findLast(j=>j.v!=null),Me=Ht&&this.bill(void 0,Ht.k,S),bs=j=>(+b.slice(0,4)-+j.slice(0,4))*12+(+b.slice(5)-+j.slice(5)),vs=Math.max(0,bs(S)-11),He=Array.from({length:12},
(j,Y)=>this._monthKey(vs+11-Y)).map(j=>({k:j,v:Mt.get(j)?.q,l:Te(j,{month:"short"}).slice(0,3),t:Te(j,{month:"long",year:"numeric"})})),mt=He.find(j=>j.k===this._monthSel)??He.find(j=>j.k===S);mt.k!==S&&this._loadMonth(mt.k);let bi=mt.k===S?C:this._monthSum(mt.k),vi=O?.t?Math.max(0,O.hours-z.length-(A?0:1)):0,Le=z.filter(j=>j.p==null).length,le=L&&Object.keys(L.by).every(j=>j==="norgespris")&&oe<Ae,_i=[vi>2&&i("{0} of {1} hours are missing in the history.",vi,O.hours),Le>2&&L&&(L.average==null?le&&
i("There are no spot prices in the history for this month. The cost is still right with Norgespris."):le?i("The spot price is missing for {0} hours. That does not change the cost with Norgespris.",Le):i("The spot price is missing for {0} hours, which are calculated with the average price of the month.",Le)),A&&L&&!tt&&i("No grid tariff has been added for this month."),A&&L&&this._norway&&!H&&i("No contract has been added for this month, so electricity support is used.")].filter(Boolean);return l`<div class="narrow mal">
            <div class="mnav">
              <button class="rnd" aria-label="${i("Previous month")}" ?disabled=${S<=gs} @click=${()=>ui(-1)}>
                ${this.ic("mdi:chevron-left")}
              </button>
              <button class="mname" aria-haspopup="dialog" aria-label="${i("Choose month, {0}",mi)}" @click=${()=>this._yearPick=S.slice(0,4)}>
                ${mi}${this._turn(!1)}
              </button>
              <button class="rnd" aria-label="${i("Next month")}" ?disabled=${!A} @click=${()=>ui(1)}>${this.ic("mdi:chevron-right")}</button>
            </div>
            ${De.length?l`<div class="card meterbox">
                    <div class="facts">
                      ${De.map(([j,Y,ct,Lt])=>l`<div><span>${j}</span><b>${ct===vt()?_t(E(Y,Lt)):ct==="%"?`${Y>0?"+":Y<0?"−":""}${E(Math.abs(Y),Lt)} %`:`${E(Y,Lt)} ${ct}`}</b></div>`)}
                    </div>
                  </div>`:l`<p class="src">${O?.busy||!O?i("Loading the month."):i("There is no usage in the history for this month.")}</p>`}
            ${_i.length||A&&L&&(!tt||!H)?l`<p class="src">${_i.join(" ")}${A&&L&&!tt&&this.admin?l` <button class="lnk" @click=${()=>this._go("energy/contract")}>${i("Add it")}</button>`:f}</p>`:f}
            <div class="mas">
              ${Ht?l`<section class="u">
                      ${this.head(i("Day by day"),void 0,"mdi:chart-bar")}
                      <div class="card tm">
                        <div class="read" aria-live="polite">
                          <span>${Ht.t}</span><b>${Me?l`<em>${_t(E(Me.sum,Me.sum<100?2:0))}</em>`:f}${E(Ht.v??0,1)} kWh</b>
                        </div>
                        ${this.columns(ze,Ht.k,j=>this._daySel=j,i("Usage per day"),!0)}
                      </div>
                    </section>`:f}
              ${Mt.size>1?l`<section class="u">
                      ${this.head(i("Month by month"),void 0,"mdi:calendar-month-outline")}
                      <div class="card tm">
                        <div class="read" aria-live="polite">
                          <span
                            >${mt.t}${mt.k===S?f:l`<button class="lnk" aria-label="${i("Open {0}",mt.t)}" @click=${()=>this._openMonth(mt.k)}>
                                    ${i("Open|month")}
                                  </button>`}</span
                          ><b>${bi==null?f:l`<em>${_t(E(bi,0))}</em>`}${E(mt.v??0,0)} kWh</b>
                        </div>
                        ${this.columns(He,mt.k,j=>this._monthSel=j,i("Usage per month"))}
                      </div>
                    </section>`:f}
              <section class="u">
                ${L?l`${this.head(A?i("The bill"):i("Your bill so far"),void 0,"mdi:receipt-text-outline")}
                        <div class="card list bill">
                          ${Gt(L.average==null&&le?i("Electricity with Norgespris"):i("Electricity at spot price"),L.spot,i("{0} kWh, {1} {sub} on average",E(L.kwh,0),E(L.kwh?L.spot/L.kwh*100:0,0)))}${Object.entries(L.by).map(([j,Y])=>j==="none"||L.average==null&&le?f:Gt(Ut[j],Y))}${L.markup+st?Gt(i("Markup and fixed fee"),L.markup+st):l`<div class="row">
                                  <div class="grow"><b>${i("Supplier markup")}</b><span>${i("Not set")}</span></div>
                                  <button class="pill" @click=${()=>this._go("energy/contract")}>${i("Set")}</button>
                                </div>`}${tt?Gt(i("Grid tariff, energy"),L.grid,i("{0}, {1} {sub}/kWh including taxes",tt.name,E(this.kwh(0,T).gridCost*100,2))):f}${M?Gt(i("Grid tariff, capacity"),B,i("Tier {0} to {1} kW",ne,M[0])):f}
                          <div class="row tot">
                            <div class="grow"><b>${i("Total")}</b></div>
                            <b>${J(C)}</b>
                          </div>
                        </div>
                        <p class="src">
                          ${q?l`${i("Same usage with")} ${F==="support"?i("electricity support"):i("Norgespris")}: <b>${J($t)}</b>. `:f}${i("Calculated from hourly usage and price. Your bill may differ slightly.")}
                        </p>`:O?.busy&&De.length?l`<p class="src">${i("Calculating the cost.")}</p>`:f}
              </section>
              ${et.length?l`<section class="u">
                      ${this.head(i("Power peaks"),void 0,"mdi:chart-bell-curve")}
                      <div class="card list">
                        ${X.filter(j=>j[1]>0).map(([j,Y])=>l`<div class="row use" style="--w:${Y/Math.max(...et)*100}%">
                                <div class="grow">
                                  <b>${E(Y,2)} kWh/h</b
                                  >${j?l`<span>${new Date(j+"T12:00").toLocaleDateString(V(),{weekday:"long",day:"numeric",month:"long"})}</span>`:f}<i
                                    class="meter"
                                  ></i>
                                </div>
                              </div>`)}
                        ${M?l`<div class="row">
                                  <div class="grow">
                                    <b>${i("Average of the three peaks")}</b
                                    ><span>${i("Tier {0} to {1} kW, {2} {cur}/month",ne,M[0],E(B,0))}</span>
                                  </div>
                                  <span class="tag">${E(dt,2)} kW</span>
                                </div>
                                ${P&&pi!=null?l`<div class="row cap ${M[0]-dt<.5?"near":""}">
                                        ${this.ic("mdi:arrow-up-bold-circle-outline")}
                                        <div class="grow">
                                          <b>${M[0]-dt<.5?i("Close to the next tier"):i("To the next tier")}</b
                                          ><span>${i("A new daily peak of {0} kWh/h adds {1} {cur}",E(pi,2),E(P[1]-B,0))}</span>
                                        </div>
                                      </div>`:f}`:v==null||A?f:l`<div class="row">
                                  <div class="grow"><b>${i("Capacity tier limit")}</b></div>
                                  <span class="tag">${E(v,0)} kW</span>
                                </div>`}
                      </div>
                    </section>`:f}
            </div>
          </div>`}],!g&&(s.length||this._canEdit)&&["usage",i("Usage"),k,y],this.ok(this._c.electricity_price)&&["contract",i("Contract"),()=>l`<div class="narrow">${this.contract()}</div>`]])}changedAt(t){let e=this.st(t),s=Date.parse(e?.last_changed??"");if(!s||(this._rs??=new Map,this._rs.has(s)||this._rs.set(s,Object.values(this._hass.states).filter(n=>Math.abs(Date.parse(n.last_changed)-s)<15e3).length>100),this._rs.get(s)))return null;let a=new Date(s),r=Math.round((new Date(W(new Date)+"T\
12:00")-new Date(W(a)+"T12:00"))/864e5);return i("{0} {1}",r===0?i("today"):r===1?i("yesterday"):a.toLocaleDateString(V(),{day:"numeric",month:"long"}),Tt(a.getHours(),a.getMinutes()))}securityTile(t){if(!/^(lock|cover|alarm_control_panel)\./.test(t))return l`<section class="card list">${this.anyRow(t)}</section>`;let e=this.ok(t);if(!e)return f;let s=e.attributes,a=t.split(".")[0],r=this._hass,n=r.entities?.[t]?.device_id,o=n?Object.keys(r.entities).filter(k=>k!==t&&r.entities[k].device_id===n&&
this.ok(k)):[],h=s.battery_level??this.val(o.find(k=>this.st(k).attributes.device_class==="battery"&&k.startsWith("sensor."))),d=this.name(t),c=this.changedAt(t),p=s.changed_by&&a!=="cover"?String(s.changed_by).split(" ")[0]:null,u=[];c?u.push(["mdi:clock-outline",i("Since {0}{1}",c,p?`, ${p}`:"")]):p&&u.push(["mdi:account-outline",i("Last changed by {0}",p)]);let m,v,g=!0,x;if(a==="lock"){let k=e.state==="locked",y=o.find(b=>b.startsWith("binary_sensor.")&&ut.includes(this.st(b).attributes.device_class));
g=k,m=k?"mdi:lock":"mdi:lock-open-variant",v=re[e.state]??e.state,y&&u.unshift([this.st(y).state==="on"?"mdi:door-open":"mdi:door-closed",this.st(y).state==="on"?i("The door is open"):i("The door is closed"),this.st(y).state==="on"]),x=l`<button
        class="pill ${k?"":"pri"}"
        @click=${()=>k?this.ask(i("Unlock {0}?",d.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},t)):this.call("lock","lock",{},t)}
      >
        ${this.ic(k?"mdi:lock-open-variant":"mdi:lock")}${k?i("Unlock"):i("Lock")}
      </button>`}else if(a==="cover"){let k=e.state==="closed";g=k,m=k?"mdi:garage-variant":"mdi:garage-open-variant",v=zt[e.state]??e.state,x=l`<button
        class="pill ${k?"":"pri"}"
        @click=${()=>this.ask(k?i("Open the garage door?"):i("Close the garage door?"),k?i("Open|verb"):i("Close"),()=>this.call("cover",k?"open_cover":"close_cover",{},t))}
      >
        ${this.ic(k?"mdi:garage-open-variant":"mdi:garage-variant")}${k?i("Open|verb"):i("Close")}
      </button>`}else{let k=s.supported_features??0,y=[["disarmed",i("Off"),"mdi:shield-off-outline","alarm_disarm",i("Disarm the alarm?"),0],["armed_home",i("Home|alarm"),"mdi:shield-home","alarm_arm_home",i("Arm home?"),1],["armed_away",i("Away"),"mdi:shield-lock","alarm_arm_away",i("Arm the whole house?"),2],["armed_night",i("Night"),"mdi:shield-moon","alarm_arm_night",i("Arm for the night?"),4]].filter(A=>!A[5]||k&A[5]),b=A=>s.code_format&&(A==="disarmed"||s.code_arm_required!==!1);g=e.state!==
"triggered",m=e.state==="triggered"?"mdi:alarm-light":e.state==="disarmed"?"mdi:shield-off-outline":"mdi:shield-check",v=ae[e.state]??e.state;let S=$(s.open_sensors&&Object.keys(s.open_sensors));S.length&&u.unshift(["mdi:alert-outline",i("Open: {0}",S.map(A=>this.name(A)).join(", ")),!0]),x=l`<div class="opts am" role="group" aria-label=${d}>
        ${y.map(([A,O,z,I,U])=>l`<button aria-pressed=${e.state===A} @click=${()=>e.state!==A&&(b(A)?this.info(t):this.ask(U,A==="disarmed"?i("Turn off"):i("Turn on"),()=>this.call("alarm_control_panel",I,{},t)))}>${this.ic(z)}${O}</button>`)}
      </div>`}return l`<section class="card ff ${g?"":"bad"}">
      <button class="ft" aria-label="${i("{0}, {1}. Show details",d,v)}" @click=${()=>this.info(t)}>
        <span class="ri">${this.ic(m)}</span><span class="fn"><span>${d}</span><strong>${v}</strong></span
        >${h==null||Number.isNaN(Number(h))?f:l`<em class=${this.batt(Number(h))}>${this.ic(Ee(Number(h)))}${E(Number(h),0)}${rt()}</em>`}
      </button>
      <div class="fl">${u.map(([k,y,b])=>l`<span class=${b?"bad":""}>${this.ic(k)}${y}</span>`)}</div>
      ${x}
    </section>`}pSecurity(){let t=this._c,e=this.openings(),s=this.doors(),a=this.dangers(),r=[...$(t.alarm),...$(t.locks),...this._guards(),...$(t.garage_door)].filter(m=>this.ok(m)),n=this.byDomain("camera",void 0,t.cameras),o=this._ord("doors",s),h=()=>l`<div class="card list">
        ${[...o.filter(m=>e.includes(m)),...o.filter(m=>!e.includes(m))].map(m=>l`<div class="row ${e.includes(m)?"isopen":""}">
              <span class="ri">${this.ic(e.includes(m)?"mdi:door-open":this.ok(m)?"mdi:door-closed":"mdi:help-circle-outline")}</span
              ><button class="grow" @click=${()=>this.info(m)}>
                <b>${this.short(m)}</b>${this.areaName(m)?l`<span>${this.areaName(m)}</span>`:f}</button
              ><span class="tag ${e.includes(m)||!this.ok(m)?"bad":""}"
                >${e.includes(m)?i("Open"):this.ok(m)?i("Closed"):i("Unavailable")}</span
              >
            </div>`)}
      </div>`,d=()=>l`<div class="card list">
          ${this._ord("detectors",a).map(m=>{let v=this.ok(m),g=ot[this.st(m).attributes.device_class],x=v?.state==="on";return l`<div class="row ${x?"isopen":""}">
              <span class="ri">${this.ic(g[2])}</span
              ><button class="grow" @click=${()=>this.info(m)}>
                <b>${this.short(m)}</b>${this.areaName(m)?l`<span>${this.areaName(m)}</span>`:f}</button
              ><span class="tag ${x||!v?"bad":""}">${v?x?g[1]:g[0]:i("Unavailable")}</span>
            </div>`})}
        </div>`,c=this._size==="l",[p,u]=this._ownAround();return this.subs(i("Security"),[["status",i("Status"),()=>c?l`${p(this._securityGroups(!0))}${r.length?l`<div class="sf">
                        ${this._securityGroups().flatMap(m=>m[3]).map(m=>this.securityTile(m))}
                      </div>`:f}
                <div class="tre s3">
                  ${s.length?l`<div>${this.head(i("Doors"),void 0,"mdi:door")}${h()}</div>`:f}${a.length?l`<div>${this.head(i("Detectors"),void 0,"mdi:smoke-detector-outline")}${d()}</div>`:f}${n.length?l`<div>${this.cameras()}</div>`:f}
                </div>
                ${u(this._securityGroups(!0))}`:l`<div class="stack narrow">
                ${this._securityGroups(!0).map(([m,v,g,x,k])=>k?this.ownSection(k):l`<section>${this.head(v,void 0,g)}${m==="alarm"?l`<div class="stack">${x.map(y=>this.alarmCard(y))}</div>`:l`<div class="card list">${x.map(y=>this.safetyRow({},y))}</div>`}</section>`)}
              </div>`,(r.length>0||c||this._canEdit)&&(()=>c?l`${this.securityEdit()}${this.doorsNotShown()}${[["doors",i("Doors"),s],["detectors",i("Detectors"),a]].filter(m=>m[2].length).map(([m,v,g])=>l`${this.head(v)}${this.sortEnt(m,g,x=>this.short(x))}`)}`:this.securityEdit())],!c&&(s.length||$(t.doors).length||this._omittedDoors?.length)&&["doors",i("Doors"),()=>l`<div class="narrow">${s.length?h():this.empty(i("No doors or windows are shown."))}</div>`,()=>l`<p class="hint lead">${i("Ope\
n doors are always shown first.")}</p>
              ${s.length?this.sortEnt("doors",s,m=>this.short(m)):f}${this.doorsNotShown()}`],!c&&a.length&&["detectors",i("Detectors"),()=>l`<div class="narrow">${d()}</div>`,a.length>0&&(()=>this.sortEnt("detectors",a,m=>this.short(m)))],n.length&&["cameras",i("Cameras"),()=>this.cameras(!1),n.length>0&&(()=>this.sortEnt("cameras",n))]])}taskRow(t){let e=n=>{let o=Date.parse(n.state.replace(" ","T"));return Number.isNaN(o)?null:Math.max(0,Math.floor((Date.now()-o)/864e5))},s=()=>{let n=new Date;
return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},a=n=>{let o=this.st(n).state,h=()=>this.call("input_datetime","set_datetime",d.has_date===!1?{time:o}:d.has_time?{datetime:o}:{date:o},n),d=this.st(n).attributes,c=new Date().toTimeString().slice(0,8);this.call("input_datetime","set_datetime",d.has_date===!1?{time:c}:d.has_time?{datetime:`${s()} ${c}`}:{date:s()},n),this._toast(i("{0}: set to today",this.name(n)),null,/^\d/.test(o)?h:null)},
r=e(this.st(t));return l`<div class="row">
      <span class="ri">${this.ic(this._ownIcon(t)??this.st(t).attributes.icon??"mdi:calendar-check-outline")}</span
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b
        ><span>${r==null?i("Not recorded"):r===0?i("Today"):r===1?i("Yesterday"):i("{0} days ago",r)}</span></button
      ><button class="pill" @click=${()=>a(t)}>${this.ic("mdi:check")}${i("Done|task")}</button>
    </div>`}pMore(){let t=this._c,e=this.dead(),s=this.byDomain("sensor",g=>g.attributes.device_class==="battery"&&g.attributes.unit_of_measurement==="%"&&!Number.isNaN(parseFloat(g.state)),t.batteries).sort((g,x)=>this.val(g)-this.val(x)),a=Object.keys(this._hass.states).filter(g=>g.startsWith("sensor.")&&!Z(g,t.hide)&&(!t.batteries||Z(g,t.batteries))&&!this._hass.entities?.[g]?.hidden&&this.st(g).attributes.device_class==="battery"&&this.st(g).state==="unavailable"),r=g=>this.taskRow(g),n=$(t.
other).map(g=>({...g,entities:$(g.entities).filter(x=>this.ok(x))})).filter(g=>g.entities.length),o=this._tagged(this._lb("other")).filter(g=>this.ok(g)),h=this.modes(),d=this.admin,c=[...new Set([...$(t.quick_actions).map(g=>g.entity),...Object.keys(this._hass.states).filter(g=>g.startsWith("scene.")&&!Z(g,t.hide))])].filter(g=>this.st(g)&&this.st(g).state!=="unavailable"),p=g=>$(t.quick_actions).find(x=>x.entity===g),u=(g,x)=>d?l`<button class="pill add" @click=${()=>this._pick={label:g,title:x}}>${this.
ic("mdi:plus")}${i("Add")}</button>`:f,m=[...new Set([...$(t.admin),...this._tagged(this._lb("admin"))])].filter(g=>this.ok(g)),v=this._hiddenList().devices;return this.subs(i("More"),[(h.length||c.length||d)&&["mode",i("Mode"),()=>l`<div class="narrow mas">
            <section class="u">
              ${this.head(i("Modes"),u(this._lb("mode"),i("Add mode")),"mdi:tune-variant")}${h.length?l`<div class="stack">${this._ord("modes",h).map(g=>this.mode(g))}</div>`:this.empty(i("No modes added."))}
            </section>
            ${c.length?l`<section class="u">
                    ${this.head(i("Scenes"),void 0,"mdi:palette-outline")}
                    <div class="scenes">
                      ${this._ord("scenes",c).map(g=>l`<button class="card ${this._ran===g?"ran":""}" @click=${()=>this._run(g)}>${this.ic(this._ran===g?"mdi:check":p(g)?.icon??this._ownIcon(g)??this.st(g).attributes.icon??"mdi:palette")}<span>${p(g)?.name??this.name(g)}</span></button>`)}
                    </div>
                  </section>`:f}
          </div>`,()=>l`${h.length?l`${this.head(i("Modes"),void 0,"mdi:tune-variant")}${this.sortEnt("modes",h,void 0,g=>this._tagged(this._lb("mode")).includes(g)&&d?l`<button class="rnd" aria-label="${i("Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("mode"),!1)}>${this.ic("mdi:close")}</button>`:f)}`:f}${c.length?l`${this.head(i("Scenes"),void 0,"mdi:palette-outline")}
                  <p class="hint lead">${i("Also sets the order of the quick actions on Home.")}</p>
                  ${this.sortEnt("scenes",c,g=>p(g)?.name??this.name(g))}`:f}`],(this.vacs().length||$(t.maintenance).some(g=>this.st(g)))&&["maintenance",i("Upkeep"),()=>l`<div class="narrow">
            ${this.vacs().length?l`${this.robots("more/maintenance")}${$(t.maintenance).some(g=>this.st(g))?this.head(i("Tasks"),void 0,"mdi:calendar-check-outline"):f}`:f}
            <p class="hint lead" ?hidden=${!$(t.maintenance).some(g=>this.st(g))}>${i("“Done” sets the date to today and restarts the count.")}</p>
            <div class="card list" ?hidden=${!$(t.maintenance).some(g=>this.st(g))}>
              ${this._ord("maintenance",$(t.maintenance).filter(g=>this.st(g))).map(r)}
            </div>
          </div>`,()=>l`${this.vacs().length?l`${this.head(i("Vacuum"))}${this.sorter("vacuums",this.vacs().map(g=>({id:g,name:this.name(g),sub:this.areaName(g)})))}`:f}${$(t.maintenance).some(g=>this.st(g))?l`${this.head(i("Tasks"),void 0,"mdi:calendar-check-outline")}${this.sortEnt("maintenance",$(t.maintenance).filter(g=>this.st(g)))}`:f}`],s.length+a.length&&["batteries",i("Batteries"),()=>{let g=this._ui("batt","all"),x=this._ui("battsort","level"),k=D=>a.includes(D)?"gone":this.batt(this.val(
D)),y=[...s,...a],b=D=>y.filter(T=>D==="all"||k(T)===D).length,S=t.rooms.map(D=>D.name),A=D=>{let T=S.indexOf(D);return T<0?99:T},O=D=>this.areaName(D)??i("No area"),z=(D,T)=>this.short(D).localeCompare(this.short(T),V()),I=(D,T)=>(this.val(D)??-1)-(this.val(T)??-1)||z(D,T),U=y.filter(D=>g==="all"||k(D)===g).sort(x==="name"?z:x==="rom"?(D,T)=>A(O(D))-A(O(T))||O(D).localeCompare(O(T),V())||I(D,T):x==="high"?(D,T)=>I(T,D):I),G=(D,T)=>{let w=this.val(D),H=k(D);return l`<div class="row use ${H}" style="--w:${w??
0}%">
              <span class="ri">${this.ic(H==="gone"?"mdi:battery-unknown":Ee(w))}</span
              ><button class="grow" @click=${()=>this.info(D)}>
                <b>${this.short(D)}</b>${T?l`<span>${O(D)}</span>`:f}<i class="meter"></i></button
              ><span class="tag">${H==="gone"?i("Offline"):E(w,0)+rt()}</span>
            </div>`};return l`<div class="narrow bt">
            <div class="filter stat" role="group" aria-label="${i("Filter by status")}">
              ${[["all",i("All")],["crit",i("Critical")],["warn",i("Low|battery")],["good",i("OK")],["gone",i("Offline")]].map(([D,T])=>l`<button class=${D} aria-pressed=${g===D} @click=${()=>this._setUi("batt",D)}><em>${b(D)}</em>${T}</button>`)}
            </div>
            ${this.head(`${U.length} ${U.length===1?i("battery"):i("batteries")}`,this.sortBy("battsort",x,[["level",i("Lowest level")],["high",i("Highest level")],["rom",i("Rooms")],["name",i("Name")]]),"mdi:battery-outline")}
            ${U.length?x==="rom"?[...new Set(U.map(O))].map(D=>l`<h3 class="lbl">${D}</h3>
                          <div class="card list">${U.filter(T=>O(T)===D).map(T=>G(T))}</div>`):l`<div class="card list">
                      ${it(U,D=>D,D=>G(D,!0))}
                    </div>`:this.empty(i("No batteries with this status."))}
          </div>`},()=>this.sorter("batteries",[...s,...a].map(g=>({id:g,name:this.short(g),sub:this.areaName(g)})))],(n.length||o.length||d)&&["other",i("Other"),()=>l`<div class="narrow mas">
            ${this._ord("other",n,g=>g.name).map(g=>l`<section class="u">
                  ${this.head(g.name,void 0,g.icon)}
                  <div class="card list">${this._ord("other-"+g.name,g.entities).map(x=>this.item(x))}</div>
                </section>`)}
            <section class="u">
              ${o.length||d?this.head(i("Added"),u(this._lb("other"),i("Add to Other")),"mdi:playlist-plus"):f}${o.length?l`<div class="card list">${this._ord("other-own",o).map(g=>this.item(g))}</div>`:d?l`<p class="hint">${i("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`:f}
            </section>
          </div>`,()=>l`${n.length>0?l`${this.head(i("Groups"),void 0,"mdi:format-list-group")}${this.sorter("other",this._ord("other",n,g=>g.name).map(g=>({id:g.name,name:g.name})),g=>this._saveList("other",g))}`:f}${this._ord("other",n,g=>g.name).filter(g=>g.entities.length>0).map(g=>l`${this.head(g.name,void 0,g.icon)}${this.sortEnt("other-"+g.name,g.entities)}`)}${o.length?l`${this.head(i("Added"),void 0,"mdi:playlist-plus")}${this.sortEnt("other-own",o,void 0,g=>d?l`<button class="rnd" aria-label="${i(
"Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("other"),!1)}>${this.ic("mdi:close")}</button>`:f)}`:f}`],d&&["admin",i("Admin"),()=>l`<div class="narrow mas">
            <section class="u">
              <p class="hint lead">${i("Only shown to administrators.")}</p>
              ${this.head(i("Tools"),u(this._lb("admin"),i("Add to Admin")),"mdi:tools")}${m.length?l`<div class="card list">${this._ord("admin",m).map(g=>this.item(g,i("Turn on {0}?{1}",this.name(g),/permit_join/.test(g)?i(" The Zigbee network will be opened to new devices."):"")))}</div>`:l`<p class="hint">${i("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`}
            </section>
            <section class="u over">
              ${this.head(i("Overview"),void 0,"mdi:clipboard-list-outline")} ${this.sourcesList()}${this.shortcutsList()}
              ${e.length?this.fold(i("Unavailable ({0})",e.length),"mdi:lan-disconnect",e.map(g=>l`<div class="row">
                            <span class="ri">${this.ic("mdi:lan-disconnect")}</span>
                            <div class="grow">
                              <b>${this.st(g)?this.name(g):g}</b><span>${this.st(g)?g:i("Does not exist in Home Assistant")}</span>
                            </div>
                          </div>`)):f}
              ${v.length?this.fold(i("Hidden devices ({0})",v.length),"mdi:eye-off-outline",l`<p class="hint">
                          ${i("Hidden with the eye in Edit. Press Show to choose where a device is shown again. Nothing is hidden in Home Assistant.")}
                        </p>
                        ${v.map(g=>this._hiddenRow(g))}`):f}
            </section>
          </div>`,()=>m.length?l`${this.head(i("Tools"),void 0,"mdi:tools")}${this.sortEnt("admin",m,void 0,g=>this._tagged(this._lb("admin")).includes(g)?l`<button class="rnd" aria-label="${i("Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("admin"),!1)}>
                      ${this.ic("mdi:close")}
                    </button>`:f)}`:f]])}pRoom(t){let e=w=>this._sorted(t,$(w).filter(H=>this.ok(H))),s=e(t.lights),a=e(t.blinds),r=t.auto??{},n=this.ok(this._c.main_climate)&&$(t.areaIds).some(w=>this._hass.areas?.[w]?.name===this.areaName(this._c.main_climate))?this._c.main_climate:null,o=e(t.climate),h=e(t.devices),d=this.val(t.temperature),c=this.val(t.humidity),p=this.val(t.lux),u=this._edit,m=(w,H)=>l`<div class="card list">${it(w,L=>L,H)}</div>`,v=this._sorted(t,r.security),g=e(r.appliances),
x=this._sorted(t,r.sensors),k=e(r.media),y=e(r.cameras),b=this._size==="l",S={lights:s.length&&[i("Lights"),s,()=>l`<div class="lights ${b?"rl":""}">
            ${it(s,w=>w,w=>this.light(w))}
          </div>`,()=>l`<button
            class="tog"
            role="switch"
            aria-checked=${!!this.on(s).length}
            aria-label="${i("All lights in {0}",t.name)}"
            @click=${()=>this.toggleLights(s)}
          >
            ${Q}
          </button>`],heating:(o.length||n)&&[i("Heating"),o,()=>this._size==="l"?(this._loadHeat([n,...o].filter(Boolean)),l`<div class="vk en">
                  ${[n,...o].filter(Boolean).map(w=>this.heatCard(w,this._ownName(w),w===n?i("Main heating"):t.name))}
                </div>
                ${this.heatLegend()}`):l`<div class="stack">
                ${n?this.dial(n):f}${o.length?m(o,w=>this.heater(w,/varmekab|gulvvarme|floor heating|heating cable/i.test(this._ownName(w)),this._ownName(w))):f}
              </div>`],shades:a.length&&[i("Shades"),a,()=>b?l`<div class="gg rg">${a.map(w=>this.blindTile(w,this._ownName(w)))}</div>`:m(a,w=>this.cover(w))],security:v.length&&[i("Doors and security"),v,()=>b?this.tiles(v,w=>this.safetyTile(t,w)):m(v,w=>this.safetyRow(t,w))],appliances:g.length&&[i("Appliances"),g,()=>this._size==="l"?this.applianceTiles(t,g):m(g,w=>this.appliance(t,w))],sensors:x.length&&[i("Sensors"),x,()=>b?this.tiles(x,w=>this.sensorTile(t,w)):m(x,w=>this.sensorRow(t,w))],
media:k.length&&[i("Audio and video"),k,()=>b?this.tiles(k,w=>this.playerTile(t,w)):(()=>{let w=k.filter(L=>["playing","paused"].includes(this.st(L).state)),H=k.filter(L=>!w.includes(L));return l`${w.length?l`<div class="fg compact">${w.map(L=>this.playerTile(t,L))}</div>`:f}${H.length?m(H,L=>this.player(t,L)):f}`})()],cameras:y.length&&[i("Camera"),y,()=>l`<div class="cams">
            ${y.map(w=>l`<button class="cam" @click=${()=>this.info(w)}><img src=${this.st(w).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(w)}</span></button>`)}
          </div>`],devices:h.length&&[i("Devices"),h,()=>m(h,w=>/^(input_)?select\./.test(w)?this.choice(w):this.item(w))],trend:(d!=null||c!=null)&&[i("Trend"),[],()=>this.climate(t),()=>l`<div class="filter mini" role="group" aria-label="${i("Period")}">
            ${[["d",i("24 h")],["u",i("7 d")]].map(([w,H])=>l`<button aria-pressed=${this._range===w} @click=${()=>this._setRange(w,[t.temperature,t.humidity])}>${H}</button>`)}
          </div>`]},A=this._withOwnGroups("","room-"+t.name,[["main"]]).map(w=>w[4]??w[0]);for(let w of A)w!=="main"&&(S[w.id]=[w.name||i("Section"),[],()=>f,null,w]);let O=A.flatMap(w=>w==="main"?Object.keys(S).filter(H=>!S[H]?.[4]):[w.id]),z=$(this._pref?.roomPrefs?.[t.name]?.sections).filter(w=>O.includes(w)),I=[...z];O.forEach((w,H)=>{I.includes(w)||I.splice(H?I.indexOf(O[H-1])+1:0,0,w)});let U=$(this._pref?.roomPrefs?.[t.name]?.off),G=I.filter(w=>S[w]&&(u||!U.includes(w))),D=(w,H,L,K)=>l`<div class="seg">
        <button aria-label="${i("Move {0} up",w)}" ?disabled=${H===0} @click=${()=>K(-1)}>${this.ic("mdi:chevron-up")}</button
        ><button aria-label="${i("Move {0} down",w)}" ?disabled=${H===L-1} @click=${()=>K(1)}>${this.ic("mdi:chevron-down")}</button>
      </div>`,T=[[t.temperature,d,"mdi:thermometer",w=>E(w)+"°",i("Temperature")],[t.humidity,c,"mdi:water-percent",w=>E(w,0)+rt(),i("Humidity")],[t.lux,p,"mdi:brightness-5",w=>E(w,0)+" lux",i("Brightness outside")]].filter(w=>w[1]!=null);return l`<header class="rh">
        <button
          class="rnd"
          aria-label="${i("Back")}"
          @click=${()=>{this._edit=!1,this._go(this._tab)}}
        >
          ${this.ic("mdi:chevron-left")}
        </button>
        <div class="grow">
          <h1>${t.name}</h1>
          ${T.length?l`<div class="sum">${T.map(([w,H,L,K,X])=>l`<button aria-label="${X} ${K(H)}" @click=${()=>this.info(w)}>${this.ic(L)}${K(H)}</button>`)}</div>`:f}
        </div>
        ${this.corner()}
      </header>
      ${this.withOwn("room-"+t.name,l`<div class=${u?"":"mas"}>
            ${it(G,w=>w,(w,H)=>{let[L,K,X,et,tt]=S[w];if(tt&&!u)return this.ownSection(tt);let dt=u&&l`<div class="tools">
                    ${D(L,H,G.length,N=>this._roomPref(t,{sections:this._move(G,H,N)}))}<button
                      class="tog"
                      role="switch"
                      aria-checked=${!U.includes(w)}
                      aria-label="${i("Show {0}",L)}"
                      @click=${()=>this._roomPref(t,{off:U.includes(w)?U.filter(N=>N!==w):[...U,w]})}
                    >
                      ${Q}
                    </button>
                  </div>`;return tt?this.ownBlock(tt,dt):u?l`${this.head(L,dt)}${K.length?this.sorter("room-"+t.name+w,K.map(N=>({id:N,name:this._roomName(t,N)})),N=>this._saveIn(t,N),N=>w==="devices"&&(this._pref?.shown?.[N]||this.admin&&this._tagged(this._lb("show")).includes(N))?l`<button
                                    class="rnd"
                                    aria-label="${i("Remove")} ${this.name(N)}"
                                    @click=${()=>this._pref?.shown?.[N]?this._show(N,!1):this._label(N,this._lb("show"),!1)}
                                  >
                                    ${this.ic("mdi:close")}
                                  </button>`:f):f}`:l`<section class="u">${this.head(L,et?.())}${X()}</section>`})}
          </div>
          ${u&&$(t.areaIds).length?l`${this.notShown(t)}<button class="pill add wide" @click=${()=>this._pick={rooms:t}}>${this.ic("mdi:plus")}${i("Add device")}</button>`:f}`)}`}render(){if(!this._hass||!this._c)return f;this._seen=new Set,this._c=this._full??this._c;let t=this._tabs();this._c=this._scope();let e=this._room&&this._c.rooms.find(a=>a.name===this._room);this._pick?.rooms&&e&&(this._pick.rooms=e);let s=e?this.pRoom(e):{weather:()=>this.pWeather(),robot:()=>this.pRobot(),home:()=>this.
pHome(),lights:()=>this.pLights(),climate:()=>this.pClimate(),energy:()=>this.pEnergy(),security:()=>this.pSecurity(),more:()=>this.pMore()}[this._tab]();return l`<div class="app">
        <nav aria-label="${i("Main menu")}">
          ${t.map(([a,r,n])=>l`<button aria-current=${!e&&(["weather","robot"].includes(this._tab)?"home":this._tab)===a?"page":f} @click=${()=>this._go(a)}>${this.ic(n)}<span>${r}</span></button>`)}
        </nav>
        <main>${s}</main>
      </div>
      ${this.applianceDialog()}${this.climateDialog()}${this.overrideDialog()}${this.hiddenDialog()}${this.linkDialog()}${this.placesDialog()}
      ${this._ask?l`<div class="scrim" @click=${()=>this._ask=null}>
              <div class="dlg" role="alertdialog" aria-modal="true" aria-label=${this._ask.text} @click=${a=>a.stopPropagation()}>
                <p>${this._ask.text}</p>
                <div>
                  <button class="pill" @click=${()=>this._ask=null}>${i("Cancel")}</button
                  ><button
                    class="pill pri"
                    @click=${()=>{let a=this._ask;this._ask=null,a.run()}}
                  >
                    ${this._ask.label}
                  </button>
                </div>
              </div>
            </div>`:f}${this.picker()}${this.wasteDialog()}${this.mailDialog()}${this.monthDialog()}${this.alertDialog()}${this.lookDialog()}${this._msg?l`<div class="toast" role="status">
              ${this._msg}${this._more?l`<button
                      @click=${()=>{let a=this._more[1];this._msg=this._undo=this._more=null,a()}}
                    >
                      ${this._more[0]}
                    </button>`:f}${this._undo?l`<button
                      @click=${()=>{let a=this._undo;this._msg=null,this._undo=null,a()}}
                    >
                      ${i("Undo")}
                    </button>`:f}
            </div>`:f}`}static styles=Zi};customElements.get("husly-dashboard")||customElements.define("husly-dashboard",hi);window.customCards=window.customCards||[];window.customCards.push({type:"husly-dashboard",name:"Husly",description:"A complete home dashboard that builds itself from your areas",documentationURL:"https://github.com/OnlyDrey/husly"})});export default Rs();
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
