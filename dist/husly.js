// Husly 1.1.0 | MIT | https://github.com/OnlyDrey/husly
var Q=(v,t,e)=>()=>{if(e)throw e[0];try{return v&&(t=v(v=0)),t}catch(s){throw e=[s],s}};var Mi=(v,t)=>()=>{try{return t||v((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Wt,Ft,he,Ie,Mt,Ue,pe,We,me,ue=Q(()=>{Wt=globalThis,Ft=Wt.ShadowRoot&&(Wt.ShadyCSS===void 0||Wt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,he=Symbol(),Ie=new WeakMap,Mt=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==he)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Ft&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Ie.get(e)),t===
void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Ie.set(e,t))}return t}toString(){return this.cssText}},Ue=v=>new Mt(typeof v=="string"?v:v+"",void 0,he),pe=(v,...t)=>{let e=v.length===1?v[0]:t.reduce((s,a,o)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+v[o+1],v[0]);return new Mt(
e,v,he)},We=(v,t)=>{if(Ft)v.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),a=Wt.litNonce;a!==void 0&&s.setAttribute("nonce",a),s.textContent=e.cssText,v.appendChild(s)}},me=Ft?v=>v:v=>v instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Ue(e)})(v):v});var Hi,Li,ji,Pi,Ri,Ii,Bt,Fe,Ui,Wi,Ht,ge,Ve,Be,lt,Vt=Q(()=>{ue();ue();({is:Hi,defineProperty:Li,getOwnPropertyDescriptor:ji,getOwnPropertyNames:Pi,getOwnPropertySymbols:Ri,getPrototypeOf:Ii}=Object),Bt=globalThis,Fe=Bt.trustedTypes,Ui=Fe?Fe.emptyScript:"",Wi=Bt.reactiveElementPolyfillSupport,Ht=(v,t)=>v,ge={toAttribute(v,t){switch(t){case Boolean:v=v?Ui:null;break;case Object:case Array:v=v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){let e=v;switch(t){case Boolean:e=v!==null;break;case Number:
e=v===null?null:Number(v);break;case Object:case Array:try{e=JSON.parse(v)}catch{e=null}}return e}},Ve=(v,t)=>!Hi(v,t),Be={attribute:!0,type:String,converter:ge,reflect:!1,useDefault:!1,hasChanged:Ve};Symbol.metadata??=Symbol("metadata"),Bt.litPropertyMetadata??=new WeakMap;lt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Be){if(e.state&&(e.attribute=
!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),a=this.getPropertyDescriptor(t,s,e);a!==void 0&&Li(this.prototype,t,a)}}static getPropertyDescriptor(t,e,s){let{get:a,set:o}=ji(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:a,set(r){let l=a?.call(this);o?.call(this,r),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.
get(t)??Be}static _$Ei(){if(this.hasOwnProperty(Ht("elementProperties")))return;let t=Ii(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ht("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ht("properties"))){let e=this.properties,s=[...Pi(e),...Ri(e)];for(let a of s)this.createProperty(a,e[a])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)
for(let[s,a]of e)this.elementProperties.set(s,a)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let a=this._$Eu(e,s);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let a of s)e.unshift(me(a))}else t!==void 0&&e.push(me(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){
super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(
s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return We(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.
get(t),a=this.constructor._$Eu(t,s);if(a!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:ge).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,a=s._$Eh.get(t);if(a!==void 0&&this._$Em!==a){let o=s.getPropertyOptions(a),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ge;this._$Em=a;let l=r.fromAttribute(e,o.type);this[a]=
l??this._$Ej?.get(a)??l,this._$Em=null}}requestUpdate(t,e,s,a=!1,o){if(t!==void 0){let r=this.constructor;if(a===!1&&(o=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??Ve)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:a,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||
s||(e=void 0),this._$AL.set(t,e)),a===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,o]of this._$Ep)this[a]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;
if(s.size>0)for(let[a,o]of s){let{wrapped:r}=o,l=this[a];r!==!0||this._$AL.has(a)||l===void 0||this.C(a,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){
return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};lt.elementStyles=[],lt.shadowRootOptions={mode:"open"},lt[Ht("elementProperties")]=new Map,lt[Ht("finalized")]=new Map,Wi?.({ReactiveElement:lt}),(Bt.reactiveElementVersions??=[]).push("2.1.2")});function ei(v,t){if(!_e(v)||!v.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ge!==void 0?Ge.createHTML(t):t}function _t(v,t,e=v,s){if(t===ot)return t;let a=s!==void 0?e._$Co?.[s]:e._$Cl,o=Pt(t)?void 0:t._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),o===void 0?a=void 0:(a=new o(v),a._$AT(v,e,s)),s!==void 0?(e._$Co??=[])[s]=a:e._$Cl=a),a!==void 0&&(t=_t(v,a._$AS(v,t.values),a,s)),t}var be,Ke,Kt,Ge,ve,ct,$e,Fi,$t,jt,Pt,_e,Qe,fe,Lt,qe,Ye,bt,Xe,Je,ti,we,n,xe,os,
ot,f,Ze,vt,ii,Rt,Gt,Ot,wt,qt,Yt,Xt,Jt,si,Bi,ai,xt=Q(()=>{be=globalThis,Ke=v=>v,Kt=be.trustedTypes,Ge=Kt?Kt.createPolicy("lit-html",{createHTML:v=>v}):void 0,ve="$lit$",ct=`lit$${Math.random().toFixed(9).slice(2)}$`,$e="?"+ct,Fi=`<${$e}>`,$t=document,jt=()=>$t.createComment(""),Pt=v=>v===null||typeof v!="object"&&typeof v!="function",_e=Array.isArray,Qe=v=>_e(v)||typeof v?.[Symbol.iterator]=="function",fe=`[ 	
\f\r]`,Lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qe=/-->/g,Ye=/>/g,bt=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xe=/'/g,Je=/"/g,ti=/^(?:script|style|textarea|title)$/i,we=v=>(t,...e)=>({_$litType$:v,strings:t,values:e}),n=we(1),xe=we(2),os=we(3),ot=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Ze=new WeakMap,vt=$t.createTreeWalker($t,129);ii=(v,t)=>{let e=v.length-1,s=[],a,o=t===2?"<svg>":t===3?"<math>":"",r=Lt;for(let l=0;l<e;l++){let c=v[l],h,p,d=-1,u=0;for(;u<c.length&&(r.lastIndex=u,p=r.exec(c),p!==null);)u=r.lastIndex,r===Lt?p[1]==="!--"?r=qe:p[1]!==void 0?r=Ye:
p[2]!==void 0?(ti.test(p[2])&&(a=RegExp("</"+p[2],"g")),r=bt):p[3]!==void 0&&(r=bt):r===bt?p[0]===">"?(r=a??Lt,d=-1):p[1]===void 0?d=-2:(d=r.lastIndex-p[2].length,h=p[1],r=p[3]===void 0?bt:p[3]==='"'?Je:Xe):r===Je||r===Xe?r=bt:r===qe||r===Ye?r=Lt:(r=bt,a=void 0);let m=r===bt&&v[l+1].startsWith("/>")?" ":"";o+=r===Lt?c+Fi:d>=0?(s.push(h),c.slice(0,d)+ve+c.slice(d)+ct+m):c+ct+(d===-2?l:m)}return[ei(v,o+(v[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},Rt=class v{constructor({strings:t,_$litType$:e},s){
let a;this.parts=[];let o=0,r=0,l=t.length-1,c=this.parts,[h,p]=ii(t,e);if(this.el=v.createElement(h,s),vt.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(a=vt.nextNode())!==null&&c.length<l;){if(a.nodeType===1){if(a.hasAttributes())for(let d of a.getAttributeNames())if(d.endsWith(ve)){let u=p[r++],m=a.getAttribute(d).split(ct),_=/([.?@])?(.*)/.exec(u);c.push({type:1,index:o,name:_[2],strings:m,ctor:_[1]==="."?qt:_[1]==="?"?Yt:_[1]===
"@"?Xt:wt}),a.removeAttribute(d)}else d.startsWith(ct)&&(c.push({type:6,index:o}),a.removeAttribute(d));if(ti.test(a.tagName)){let d=a.textContent.split(ct),u=d.length-1;if(u>0){a.textContent=Kt?Kt.emptyScript:"";for(let m=0;m<u;m++)a.append(d[m],jt()),vt.nextNode(),c.push({type:2,index:++o});a.append(d[u],jt())}}}else if(a.nodeType===8)if(a.data===$e)c.push({type:2,index:o});else{let d=-1;for(;(d=a.data.indexOf(ct,d+1))!==-1;)c.push({type:7,index:o}),d+=ct.length-1}o++}}static createElement(t,e){
let s=$t.createElement("template");return s.innerHTML=t,s}};Gt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,a=(t?.creationScope??$t).importNode(e,!0);vt.currentNode=a;let o=vt.nextNode(),r=0,l=0,c=s[0];for(;c!==void 0;){if(r===c.index){let h;c.type===2?h=new Ot(o,o.nextSibling,this,t):c.type===1?h=new c.ctor(o,c.name,c.strings,this,t):c.type===6&&
(h=new Jt(o,this,t)),this._$AV.push(h),c=s[++l]}r!==c?.index&&(o=vt.nextNode(),r++)}return vt.currentNode=$t,a}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},Ot=class v{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,a){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==
void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=_t(this,t,e),Pt(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==ot&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Qe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&Pt(this._$AH)?this._$AA.nextSibling.data=
t:this.T($t.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,a=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=Rt.createElement(ei(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===a)this._$AH.p(e);else{let o=new Gt(a,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=Ze.get(t.strings);return e===void 0&&Ze.set(t.strings,e=new Rt(t)),e}k(t){_e(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,a=0;for(let o of t)a===e.length?e.push(s=new v(this.O(jt()),
this.O(jt()),this,this.options)):s=e[a],s._$AI(o),a++;a<e.length&&(this._$AR(s&&s._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Ke(t).nextSibling;Ke(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},wt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,a,o){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=o,
s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=f}_$AI(t,e=this,s,a){let o=this.strings,r=!1;if(o===void 0)t=_t(this,t,e,0),r=!Pt(t)||t!==this._$AH&&t!==ot,r&&(this._$AH=t);else{let l=t,c,h;for(t=o[0],c=0;c<o.length-1;c++)h=_t(this,l[s+c],e,c),h===ot&&(h=this._$AH[c]),r||=!Pt(h)||h!==this._$AH[c],h===f?t=f:t!==f&&(t+=(h??"")+o[c+1]),this._$AH[c]=h}r&&!a&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(
this.name,t??"")}},qt=class extends wt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},Yt=class extends wt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},Xt=class extends wt{constructor(t,e,s,a,o){super(t,e,s,a,o),this.type=5}_$AI(t,e=this){if((t=_t(this,t,e,0)??f)===ot)return;let s=this._$AH,a=t===f&&s!==f||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==f&&(s===f||a);a&&this.
element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Jt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){_t(this,t)}},si={M:ve,P:ct,A:$e,C:1,L:ii,R:Gt,D:Qe,V:_t,I:Ot,H:wt,N:Yt,U:Xt,B:qt,F:Jt},Bi=be.litHtmlPolyfillSupport;Bi?.(Rt,Ot),(be.
litHtmlVersions??=[]).push("3.3.3");ai=(v,t,e)=>{let s=e?.renderBefore??t,a=s._$litPart$;if(a===void 0){let o=e?.renderBefore??null;s._$litPart$=a=new Ot(t.insertBefore(jt(),o),o,void 0,e??{})}return a._$AI(v),a}});var ye,mt,Vi,oi=Q(()=>{Vt();Vt();xt();xt();ye=globalThis,mt=class extends lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ai(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){
super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ot}};mt._$litElement$=!0,mt.finalized=!0,ye.litElementHydrateSupport?.({LitElement:mt});Vi=ye.litElementPolyfillSupport;Vi?.({LitElement:mt});(ye.litElementVersions??=[]).push("4.2.2")});var ri=Q(()=>{});var Zt=Q(()=>{Vt();xt();oi();ri()});var dt,Qt,Ct,ke=Q(()=>{dt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Qt=v=>(...t)=>({_$litDirective$:v,values:t}),Ct=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}});var Ki,ni,ci,li,Nt,ut,Gi,te,di,ee,Se=Q(()=>{xt();({I:Ki}=si),ni=v=>v,ci=v=>v.strings===void 0,li=()=>document.createComment(""),Nt=(v,t,e)=>{let s=v._$AA.parentNode,a=t===void 0?v._$AB:t._$AA;if(e===void 0){let o=s.insertBefore(li(),a),r=s.insertBefore(li(),a);e=new Ki(o,r,v,v.options)}else{let o=e._$AB.nextSibling,r=e._$AM,l=r!==v;if(l){let c;e._$AQ?.(v),e._$AM=v,e._$AP!==void 0&&(c=v._$AU)!==r._$AU&&e._$AP(c)}if(o!==a||l){let c=e._$AA;for(;c!==o;){let h=ni(c).nextSibling;ni(s).insertBefore(c,a),
c=h}}}return e},ut=(v,t,e=v)=>(v._$AI(t,e),v),Gi={},te=(v,t=Gi)=>v._$AH=t,di=v=>v._$AH,ee=v=>{v._$AR(),v._$AA.remove()}});var Ae,hi=Q(()=>{xt();ke();Se();Ae=Qt(class extends Ct{constructor(v){if(super(v),v.type!==dt.PROPERTY&&v.type!==dt.ATTRIBUTE&&v.type!==dt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ci(v))throw Error("`live` bindings can only contain a single expression")}render(v){return v}update(v,[t]){if(t===ot||t===f)return t;let e=v.element,s=v.name;if(v.type===dt.PROPERTY){if(t===e[s])return ot}else if(v.type===dt.BOOLEAN_ATTRIBUTE){if(!!t===e.hasAttribute(
s))return ot}else if(v.type===dt.ATTRIBUTE&&e.getAttribute(s)===t+"")return ot;return te(v),t}})});var pi=Q(()=>{hi()});var mi,tt,ui=Q(()=>{xt();ke();Se();mi=(v,t,e)=>{let s=new Map;for(let a=t;a<=e;a++)s.set(v[a],a);return s},tt=Qt(class extends Ct{constructor(v){if(super(v),v.type!==dt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(v,t,e){let s;e===void 0?e=t:t!==void 0&&(s=t);let a=[],o=[],r=0;for(let l of v)a[r]=s?s(l,r):r,o[r]=e(l,r),r++;return{values:o,keys:a}}render(v,t,e){return this.dt(v,t,e).values}update(v,[t,e,s]){let a=di(v),{values:o,keys:r}=this.dt(t,e,s);if(!Array.isArray(a))
return this.ut=r,o;let l=this.ut??=[],c=[],h,p,d=0,u=a.length-1,m=0,_=o.length-1;for(;d<=u&&m<=_;)if(a[d]===null)d++;else if(a[u]===null)u--;else if(l[d]===r[m])c[m]=ut(a[d],o[m]),d++,m++;else if(l[u]===r[_])c[_]=ut(a[u],o[_]),u--,_--;else if(l[d]===r[_])c[_]=ut(a[d],o[_]),Nt(v,c[_+1],a[d]),d++,_--;else if(l[u]===r[m])c[m]=ut(a[u],o[m]),Nt(v,a[d],a[u]),u--,m++;else if(h===void 0&&(h=mi(r,m,_),p=mi(l,d,u)),h.has(l[d]))if(h.has(l[u])){let g=p.get(r[m]),$=g!==void 0?a[g]:null;if($===null){let w=Nt(
v,a[d]);ut(w,o[m]),c[m]=w}else c[m]=ut($,o[m]),Nt(v,a[d],$),a[g]=null;m++}else ee(a[u]),u--;else ee(a[d]),d++;for(;m<=_;){let g=Nt(v,c[_+1]);ut(g,o[m]),c[m++]=g}for(;d<=u;){let g=a[d++];g!==null&&ee(g)}return this.ut=r,te(v,c),ot}})});var gi=Q(()=>{ui()});var bi,fi=Q(()=>{bi="data:font/woff2;base64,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"});var vi,$i=Q(()=>{Zt();vi=pe`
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
  .menu div + div {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px solid var(--line);
  }
  .menu h3 {
    margin: 0;
    padding: 7px 12px 3px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--mut);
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
  }
  main > header > .avw,
  main > header > .fin {
    align-self: flex-start;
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
  .alst .grow b ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    margin-left: 4px;
    vertical-align: -4px;
    color: var(--mut);
  }
  .deep {
    padding-left: 16px;
  }
  .deep .grow b {
    font-weight: 500;
  }
  .ownedit {
    margin-top: 22px;
  }
  :host([size="l"]) .subpage .own,
  :host([size="l"]) .subpage .ownedit {
    max-width: 680px;
  }
  .grp2 {
    margin-top: 14px;
  }
  .ownedit > .add {
    margin-top: 14px;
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
`});var _i,wi=Q(()=>{_i={"Name here":"Navn her","Room here":"Rom her","Only affects this dashboard. Leave the name empty to use the one from Home Assistant.":"Gjelder bare dette dashboardet. Tomt navn henter navnet fra Home Assistant.",Save:"Lagre",Reset:"Tilbakestill",Cancel:"Avbryt","Indoor climate":"Inneklima","Open|verb":"Åpne","in Home Assistant":"i Home Assistant",Lowest:"Lavest",Highest:"Høyest","Change|noun":"Endring","Drag the blind to set its height.":"Dra i duken for å stille høyden.",
"More settings":"Flere innstillinger","Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.":"Dra i duken for å stille høyden. «Åpne alle» åpner til {0} % med ett trykk, og helt med tre.","Open all":"Åpne alle","Close all":"Lukk alle","Loading history.":"Henter historikk.","No history stored for this day.":"Ingen lagret historikk for dette døgnet.",Temperature:"Temperatur",Target:"Ønsket","Power or running":"Effekt eller drift","Turn on":"Slå \
på","Cheapest {0} to {1}, {2} {cur}":"Billigst kl. {0} til {1}, {2} {cur}","Same price all day":"Samme pris hele døgnet","Covered by":"Dekket av","from {0} to":"kl. {0} til",spot:"spot",at:"kl.",Average:"Snitt","Cheapest{0} {1} to {2}, {3} {cur} on average":"Billigst{0} kl. {1} til {2}, {3} {cur} i snitt","Same price all day with Norgespris.":"Samme pris hele døgnet med Norgespris.",Details:"Detaljer","Power now":"Strøm nå",", from":", fra","{sub}/kWh":"{sub}/kWh","New price":"Ny pris","Val\
id from":"Gjelder fra","Waste collection":"Søppeltømming","Mail delivery":"Post i postkassen",Off:"Av",Floors:"Etasjer","Sort by":"Sorter etter",Run:"Kjør",battery:"batteri","Show in Home Assistant":"Vis i Home Assistant","done around":"ferdig ca. kl.",Zones:"Soner",Zone:"Sone","Usage per day":"Forbruk per dag","Recent runs":"Siste kjøringer","No runs in the last week.":"Ingen kjøringer siste uke.","runs in the last week":"kjøringer siste uke",Settings:"Innstillinger","Stop the program":"S\
topp programmet",Add:"Legg til","Showing 60 of {0}. Search to find more.":"Viser 60 av {0}. Søk for å finne flere.",Locate:"Finn",Twice:"To ganger",Clear:"Nullstill","Could not load the rooms from":"Fikk ikke hentet rommene fra",Weather:"Vær","The numbers below the hours are precipitation in mm.":"Tallene under timene er nedbør i mm.","Turn off indoors":"Slå av inne","Next 24 hours":"Neste døgn",Home:"Hjem","Empty sections, such as “Now playing” when nothing is playing, are not shown.":"\
Tomme seksjoner, som «Spilles nå» når ingenting spilles, vises ikke.",Lights:"Lys","Change the order of the rooms on Home.":"Rekkefølgen på rommene endrer du på Hjem.",Humidity:"Luftfuktighet","Last 24 hours":"Siste 24 timer","The same order is used on Home and Lights.":"Samme rekkefølge brukes på Hjem og Lys.","One tap opens to {0}%, three taps open fully.":"Ett trykk åpner til {0} %, tre trykk åpner helt.","Used when you sort by “Custom order”.":"Brukes når du sorterer etter «Eg\
en rekkefølge».",Total:"Sum","Same usage with":"Samme forbruk med",". Calculated from hourly usage and price. Your bill may differ slightly.":". Beregnet fra timesforbruk og pris, med mva. Fakturaen kan avvike litt.","Supplier markup":"Påslag fra strømselskapet","Not set":"Ikke lagt inn",Set:"Legg inn","Calculating the cost.":"Regner ut kostnaden.","Average of the three peaks":"Snitt av de tre toppene","Tier {0} to {1} kW, {2} {cur}/month":"Trinn {0} til {1} kW, {2} {cur}/mnd","A new daily p\
eak of {0} kWh/h adds {1} {cur}":"En ny døgntopp på {0} kWh/h gir {1} {cur} mer","Capacity tier limit":"Grense for effekttrinnet","Open doors are always shown first.":"Åpne dører vises alltid øverst.","Also sets the order of the quick actions on Home.":"Styrer også rekkefølgen på hurtigvalgene på Hjem.","“Done” sets the date to today and restarts the count.":"«Utført» setter datoen til i dag og starter tellingen på nytt.","Done|task":"Utført","Only shown to administrators.":"Vi\
ses bare for administratorer.",Show:"Vis","Add device":"Legg til enhet",Undo:"Angre",Close:"Lukk","Indoor climate, {0}":"Inneklima, {0}",Period:"Periode","Change name or room, {0}":"Endre navn eller rom, {0}","Move {0} up":"Flytt {0} opp","Move {0} down":"Flytt {0} ned","Trend in {0}":"Utvikling i {0}","Turn {0} {1}":"Slå {0} {1}","{0} in Home Assistant":"{0} i Home Assistant","{0}, position":"{0}, åpning","{0} percent open":"{0} prosent åpen","Open all blinds to {0} percent. Tap three times \
to open fully.":"Åpne alle rullegardiner til {0} prosent. Trykk tre ganger for å åpne helt.","Close all blinds":"Lukk alle rullegardiner","Temperature over time":"Temperatur over tid","Previous day":"Forrige døgn","Lower temperature, {0}":"Senk temperatur, {0}","Raise temperature, {0}":"Øk temperatur, {0}","Operating mode":"Driftsmodus","Lower temperature":"Senk temperatur","Raise temperature":"Øk temperatur","Electricity price per hour":"Strømpris per time","{0}: {1} {cur}":"kl. {0}: {1}\
 {cur}","Delete grid tariff from {0}":"Slett nettleie fra {0}","Government scheme":"Statlig ordning","Open {0}":"Åpne {0}","Lights in {0}":"Lys i {0}",Previous:"Forrige","Play or pause":"Spill eller pause",Next:"Neste","Choose view":"Velg visning",Less:"Mindre",More:"Mer","{0}, {1}. Show details":"{0}, {1}. Vis detaljer","{0}, power":"{0}, strøm","Volume, {0}":"Volum, {0}","{0}. Show details":"{0}. Vis detaljer","Previous, {0}":"Forrige, {0}","Next, {0}":"Neste, {0}","Search by name or ID":"Sø\
k på navn eller ID","Add {0}":"Legg til {0}","Weather: {0}":"Vær: {0}",Back:"Tilbake","Map of {0}, open full size":"Kart over {0}, åpne i full størrelse",Rooms:"Rom","Hour by hour":"Time for time","Next 24 hours, hour by hour":"Neste døgn, time for time","{0}, menu{1}":"{0}, meny{1}","Profile menu":"Profilmeny","Show {0} on Home":"Vis {0} på Hjem","Filter lights":"Filtrer lys","All lights, {0}":"Alle lys, {0}","Show indoor climate over time, {0}":"Vis inneklima over tid, {0}","Remove {0}":"\
Fjern {0}","Filter by status":"Filtrer på status","All lights in {0}":"Alle lys i {0}","Main menu":"Hovedmeny","{0}, from Home Assistant":"{0}, fra Home Assistant","{0} is hidden":"{0} er skjult","{0} was added":"{0} er lagt til","{0} is shown again":"{0} vises igjen","{0} was removed":"{0} er fjernet","Opening the blinds to {0}%":"Åpner rullegardinene til {0} %","{0}% open":"{0} % åpen","To {0}%":"Til {0} %","{0}":"kl. {0}","target {0}°":"ønsket {0}°","24 hours to {0} {1}":"Døgnet til {0}\
 kl. {1}","{0} hours":"{0} timer","{0} min":"{0} min","{0} {cur}":"{0} {cur}",", now {0}°":", {0}° nå","{0} to {1}":"Kl. {0} til {1}","{0} covers":"{0} dekker","Lowest, {0}":"Lavest, kl. {0}","Highest, {0}":"Høyest, kl. {0}","Delete the grid tariff valid from {0}?":"Slette nettleien som gjelder fra {0}?","Tier {0} to {1} kW":"Trinn {0} til {1} kW","In {0} days":"Om {0} dager","Electricity {0} {cur} per kilowatt hour{1}":"Strøm {0} {cur} per kilowattime{1}","Next mail: {0}":"Neste post: {0}",
"Waste collection {0}: {1}":"Søppeltømming {0}: {1}","{0} is cleaning":"{0} støvsuger","{0} open":"{0} åpen","{0} doors or windows open":"{0} dører eller vinduer åpne","{0} lights on":"{0} lys på","{0} low battery":"{0} lavt batteri","{0} on":"{0} på","{0} is on":"{0} er på","Weather, {0}":"Været: {0}","{0} degrees":"{0} grader","{0} {cur}/kWh":"{0} {cur}/kWh","Using {0} W now":"Bruker {0} W nå","Unlock {0}?":"Låse opp {0}?","Open {0}?":"Åpne {0}?","Close {0}?":"Lukke {0}?","Shut {0\
}?":"Stenge {0}?","now {0}°":"{0}° nå","On, {0}%":"På, {0} %","On, target {0}%":"På, ønsket {0} %","{0} h {1} min left":"{0} t {1} min igjen","{0} min left":"{0} min igjen","Turn off {0}?":"Slå av {0}?","{0} h{1}":"{0} t{1}"," of {0}°":" av {0}°"," to {0}":" til {0}","Stop the program on {0}?":"Stoppe programmet på {0}?","{0} h {1} min":"{0} t {1} min","done around {0}":"ferdig ca. {0}","{0} {1} in use":"{0} {1} i bruk","{0} kWh last 24 hours":"{0} kWh siste døgn","since {0}":"siden {\
0}","ink {0}%":"blekk {0} %","Used in {0} {1}":"Brukes i {0} {1}","Add to {0}":"Legg til i {0}","{0}° to {1}°":"{0}° til {1}°","Gusts {0} m/s":"Vindkast {0} m/s","Dry {0}":"Opphold {0}","{0} and {1}":"{0} og {1}","{0}{1}":"kl. {0}{1}","{0} until around {1}":"{0} til ca. {1}","{0} from around {1}":"{0} fra ca. {1}","Start {0} in the whole house?":"Starte {0} i hele huset?","Vacuum {0}{1}?":"Støvsuge {0}{1}?","Start in {0} rooms":"Start i {0} rom","{0} hours left":"{0} timer igjen","Turn off \
{0} lights indoors? Outdoor and Christmas lights stay on.":"Slå av {0} lys inne? Utelys og julelys forblir på.",", {0}° outside":", {0}° ute","{0} of {1} on":"{0} av {1} på","{0}{1} {cur}":"{0}{1} {cur}","{0} kWh, {1} {sub} on average":"{0} kWh, {1} {sub} i snitt","{0}, {1} {sub}/kWh including taxes":"{0}, {1} {sub}/kWh med avgifter","{0} {1}":"{0} kl. {1}","Since {0}{1}":"Siden {0}{1}","Last changed by {0}":"Sist endret av {0}","Open: {0}":"Åpen: {0}","{0}: set to today":"{0}: satt til i \
dag","{0} days ago":"{0} dager siden","Turn on {0}?{1}":"Slå på {0}?{1}","Unavailable ({0})":"Uten kontakt ({0})","Hidden devices ({0})":"Skjulte enheter ({0})",Climate:"Klima",Energy:"Strøm",Security:"Sikkerhet","Clear|weather":"Klart",Sunny:"Sol","Partly cloudy":"Delvis skyet",Cloudy:"Skyet",Fog:"Tåke",Wind:"Vind","Windy and cloudy":"Vind og skyer",Rain:"Regn","Heavy rain":"Kraftig regn",Snow:"Snø",Sleet:"Sludd",Hail:"Hagl",Thunder:"Torden","Rain and thunder":"Regn og torden","Extreme wea\
ther":"Ekstremvær","Electricity support":"Strømstøtte",Norgespris:"Norgespris",None:"Ingen","Now playing":"Spilles nå",Tomorrow:"I morgen","Power peaks this month":"Effekttopper denne måneden","Doors and security":"Dører og sikkerhet","Audio and video":"Lyd og bilde","Lowest first":"Lavest først","No smoke":"Ingen røyk",Smoke:"Røyk","Dry|surface":"Tørt","Water leak":"Vannlekkasje","No gas":"Ingen gass",Gas:"Gass","No CO":"Ingen CO","Carbon monoxide":"Kullos",Ready:"Klar","Delayed start":"\
Utsatt start",Running:"Kjører",Pause:"Pause","Needs attention":"Trenger tilsyn",Done:"Ferdig",Error:"Feil",Aborting:"Avbryter",Prewash:"Forvask","Pre-rinsing":"Forskyller","Main wash":"Hovedvask",Rinsing:"Skyller","Final rinse":"Siste skylling",Drying:"Tørker",Preheating:"Forvarmer","Auto 35 to 45°":"Auto 35 til 45°","Auto 45 to 65°":"Auto 45 til 65°","Auto 65 to 75°":"Auto 65 til 75°","Eco 50°":"Eco 50°","Intensive 70°":"Intensiv 70°","Short 60°":"Kort 60°","Quick 45°":"Hurtig 45\
°","Quick 65°":"Hurtig 65°","Glass 40°":"Glass 40°","Night wash":"Nattvask","Machine care":"Maskinpleie","Pre-rinse":"Forskylling","Hot air":"Varmluft","Hot air eco":"Varmluft eco","Hot air grilling":"Varmluftsgrill","Top and bottom heat":"Over- og undervarme","Top and bottom heat eco":"Over- og undervarme eco","Bottom heat":"Undervarme",Pizza:"Pizza","Large grill":"Stor grill","Small grill":"Liten grill",Preheat:"Forvarming","Slow cook":"Langtidssteking","Keep warm":"Holde varm",Defrost:"T\
ining","Intensive heat":"Intensivvarme",Microwave:"Mikrobølger",Docked:"I ladestasjonen",Vacuum:"Støvsuger","Returning to dock":"På vei til laderen",Idle:"Står stille","Needs help":"Trenger hjelp",Quiet:"Stille",Gentle:"Skånsom",Normal:"Normal",Turbo:"Turbo",Max:"Maks","Low|water":"Lite",Medium:"Middels","High|water":"Mye",Custom:"Tilpasset","The laser is blocked":"Laseren er blokkert","The bumper is stuck":"Støtfangeren sitter fast","The wheels are off the ground":"Hjulene er i løse lufte\
n","Clean the cliff sensors":"Rengjør fallsensorene","The main brush is stuck":"Hovedbørsten sitter fast","The side brush is stuck":"Sidebørsten sitter fast","The wheels are stuck":"Hjulene sitter fast",Stuck:"Sitter fast","The dustbin is missing":"Støvbeholderen mangler","The filter is wet or clogged":"Filteret er vått eller tett","The filter is clogged":"Filteret er tett","Low battery":"Lavt batteri","Not charging":"Lader ikke",Tilted:"Står skjevt","Cannot find the dock":"Finner ikke lad\
eren","In a no-go zone":"Står i en sperret sone","At a virtual wall":"Står ved en virtuell vegg","Clean the wall sensor":"Rengjør veggsensoren",Heating:"Varme",Heat:"Varme",Upkeep:"Vedlikehold",Offline:"Frakoblet",Cool:"Kjøle",Auto:"Auto","Dry|hvac":"Tørk",Fan:"Vifte",Disarmed:"Alarm av","Armed home":"Skallsikring på","Armed away":"Alarm på","Armed night":"Nattalarm på",Arming:"Alarm aktiveres","Waiting for code":"Venter på kode","Alarm triggered":"Alarm utløst",Open:"Åpen",Closed:"Lu\
kket",Opening:"Åpner",Closing:"Lukker",Locked:"Låst",Unlocked:"Ulåst",Locking:"Låser",Unlocking:"Låser opp",Jammed:"Blokkert",on:"på",Other:"Annet","Could not save the setup":"Fikk ikke lagret oppsettet","Using name and room from Home Assistant":"Henter navn og rom fra Home Assistant",Saved:"Lagret","Same as Home Assistant":"Som i Home Assistant","24 h":"24 t","7 d":"7 d","Could not change the label in Home Assistant":"Fikk ikke endret labelen i Home Assistant","No area":"Uten område",Now:"\
Nå","Loading history":"Henter historikk","No history stored for this period.":"Ingen lagret historikk for denne perioden.",On:"På","Opening the blinds fully":"Åpner rullegardinene helt",Stop:"Stopp",Blinds:"Rullegardiner","Closing the blinds":"Lukker rullegardinene","Outdoor shades":"Utvendig",running:"i drift","Use the arrow keys to read values":"Bruk piltastene for å lese av","This day":"Dette døgnet","Last 24 h":"Siste døgn",Outside:"Ute","Low and high":"Lavest og høyest",Runtime:"I dr\
ift","Approx.":"Omtrent","Heating|action":"Varmer",Cooling:"Kjøler",Defrosting:"Avriming",Low:"Lav","Medium low":"Middels lav","Medium high":"Middels høy",High:"Høy",Powerful:"Kraftig","Frost protection":"Frostsikring",Eco:"Øko",Away:"Borte","Idle|heating":"I ro",Program:"Program","electricity support":"strømstøtte","Spot price":"Spotpris","Spot price now":"Spotpris nå","Now, ":"Nå, "," ahead":" fremover","Norgespris, adjustment":"Norgespris, justering","Grid tariff":"Nettleie",Markup:"P\
åslag","Choose the date the price is valid from":"Velg datoen prisen gjelder fra","All prices must be numbers":"Alle priser må være tall","New grid tariff saved":"Ny nettleie er lagret",Delete:"Slett",Current:"Gjelder nå",Upcoming:"Kommende","Energy charge":"Energiledd","{cur}/month":"{cur}/mnd","Enter a number":"Skriv et tall","Your electricity contract":"Strømavtalen din","Fixed fee":"Fastbeløp","cheap compared to the rest of the day":"billig i forhold til resten av dagen","expensive com\
pared to the rest of the day":"dyr i forhold til resten av dagen","about the same as today's average":"omtrent som snittet i dag",Today:"I dag","No date":"Ingen dato","Cheap now":"Billig nå","Normal price":"Vanlig pris","Expensive now":"Dyrt nå","Per kWh":"Per kWh",", Norgespris":", Norgespris",Mail:"Post"," and ":" og ",Waste:"Søppel","Garage door open":"Garasjeport åpen","needs help":"trenger hjelp","blind open":"gardin åpen","blinds open":"gardiner åpne","Heating now":"Varmer nå","Cool\
ing now":"Kjøler nå"," high":" høy",Cameras:"Kameraer","Weather|card":"Været","around ":"ca. ","Nothing to show here.":"Ingenting å vise her.",Motion:"Bevegelse","No motion":"Ingen bevegelse",Unavailable:"Uten kontakt",Unlock:"Lås opp",Lock:"Lås",Since:"Siden",since:"siden",Shut:"Stengt",Shutting:"Stenger","Shut|verb":"Steng",Mowing:"Klipper",Paused:"Satt på pause","Returning to dock|mower":"På vei til lading",Dock:"Til lading",Start:"Start",Electric:"Elektrisk","Heat pump":"Varmepumpe",
"High demand":"Høyt behov","door is open":"døren er åpen",Inactive:"Inaktiv","Turn off":"Slå av","Active|running":"I gang","Selected program":"Valgt program",Door:"Dør",Salt:"Salt","Rinse aid":"Glansemiddel",Full:"Fullt","Nearly empty":"Snart tomt",Empty:"Tomt","Power now|appliance":"Effekt nå","Last 7 days":"Siste 7 dager",Yesterday:"I går","In progress":"Pågår","In use":"I bruk","Residual heat":"Restvarme","Refill salt":"Fyll på salt","Refill rinse aid":"Fyll på glansemiddel",zone:"\
sone",zones:"soner","Close|question":"Lukke",Printing:"Skriver ut",Stopped:"Stoppet","Sleep mode":"Hvilemodus",Processing:"Arbeider","Out of paper":"Tomt for papir","Water left":"Vann igjen","CO₂":"CO₂",Particulates:"Svevestøv","Not in use":"Ikke i bruk",Playing:"Spiller","Playing now":"Spiller nå",Play:"Spill","Checking automations":"Sjekker automasjoner",automation:"automasjon",automations:"automasjoner","Not used in any automations":"Brukes ikke i noen automasjoner",Active:"Aktiv",Disabled:"\
Deaktivert","Unavailable|state":"Utilgjengelig","No matches.":"Ingen treff.","Everything in this room is already shown.":"Alt i dette rommet vises allerede.","May be slippery":"Kan bli glatt","through tomorrow":"til og med i morgen","for the rest of the day":"resten av dagen",Precipitation:"Nedbør"," tomorrow":" i morgen",Charging:"Lader","To dock":"Til laderen",Resume:"Fortsett","Whole house":"Hele huset","The vacuum is unavailable.":"Støvsugeren er uten kontakt."," and $1":" og $1"," twice":"\
 to ganger","Replace soon":"Bør byttes","Main brush":"Hovedbørste","Side brush":"Sidebørste",Sensors:"Sensorer","Clean soon":"Bør rengjøres","the house":"huset","Choose rooms":"Velg rom",Busy:"Opptatt nå","Choose rooms first":"Velg rom først",Suction:"Sugekraft","Mop water":"Vann på moppen","Last run":"Siste runde",Maintenance:"Vedlikehold","Nothing added yet. Use Add to show any entity from Home Assistant here.":"Ingenting er lagt til. Trykk Legg til for å vise en hvilken som helst enhe\
t fra Home Assistant her.","No weather service found in Home Assistant.":"Fant ingen værtjeneste i Home Assistant.","Humidity|short":"Fukt",Sunrise:"Sol opp",Sunset:"Sol ned","tomorrow ":"i morgen ","Waiting for the forecast.":"Venter på prognosen."," Forecast from MET Norway.":" Værvarsel fra met.no, Meteorologisk institutt.","Coming days":"Dagene fremover","This dashboard is edited in its YAML file":"Dette dashboardet redigeres i YAML-filen",Sidebar:"Sidemeny",Notifications:"Varslinger","Pr\
ofile settings":"Profilinnstillinger","Edit YAML":"Rediger YAML",Profile:"Profil",notification:"varsel",notifications:"varsler","Good night":"God natt","Good morning":"God morgen",Hello:"God dag","Good evening":"God kveld","Weather, energy, mail and waste":"Vær, strøm og post",Alerts:"Varsler","Mode and quick actions":"Modus og hurtigvalg","Alarm and locks":"Alarm og låser","Disarm the alarm?":"Slå av alarmen?","Home|alarm":"Hjemme","Arm home?":"Slå på skallsikring?","Arm the whole house?":"\
Slå på alarmen for hele huset?",Night:"Natt","Arm for the night?":"Slå på nattalarmen?",Alarm:"Alarm","Locks and garage":"Låser og port",Sections:"Seksjoner","Not shown":"Vises ikke"," On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below.":" På stor skjerm ligger varsler, vær, strøm, post, søppel og hurtigvalg alltid øverst, noen seksjoner til høyre for rommene, og strøm under.",
All:"Alle","All lights are off.":"Alle lys er av.","No lights here.":"Ingen lys her.",Heaters:"Panelovner","Floor heating":"Varmekabler","Main heating":"Hovedvarme",Heater:"Panelovn",Shades:"Solskjerming","Cost today":"Kostnad i dag","This month":"Denne måneden","Cost this month":"Kostnad måned","Appliances, ":"Apparater, ",Usage:"Forbruk",Name:"Navn","Custom order":"Egen rekkefølge","Price and usage":"Pris og forbruk",Price:"Pris","Controlled by the electricity price":"Styres av strømprisen",
"Overridden, controlled manually":"Overstyrt, styres manuelt",Meter:"Måler","Cost so far":"Kostnad så langt","Your bill so far":"Regningen så langt","Electricity at spot price":"Strøm til spotpris","Markup and fixed fee":"Påslag og fastbeløp","Grid tariff, energy":"Nettleie, energiledd","Grid tariff, capacity":"Nettleie, kapasitetsledd","Close to the next tier":"Nær neste trinn","To the next tier":"Til neste trinn",Contract:"Avtale",today:"i dag",yesterday:"i går","The door is open":"Dør\
en er åpen","The door is closed":"Døren er lukket","Open the garage door?":"Åpne garasjeporten?","Close the garage door?":"Lukke garasjeporten?",Status:"Status",Doors:"Dører",Detectors:"Varslere","No door sensors match “doors” in the configuration.":"Ingen dørsensorer passer med «dorer» i oppsettet.",Mode:"Modus",Modes:"Moduser","Add mode":"Legg til modus","No modes added.":"Ingen moduser er lagt til.",Scenes:"Stemninger",Tasks:"Oppgaver","Not recorded":"Ikke registrert",Batteries:"Ba\
tterier",Critical:"Kritisk","Low|battery":"Lavt",OK:"OK",batteries:"batterier","Lowest level":"Lavest nivå","Highest level":"Høyest nivå","No batteries with this status.":"Ingen batterier med denne statusen.",Added:"Lagt til","Add to Other":"Legg til i Annet",Groups:"Grupper",Admin:"Admin",Tools:"Verktøy","Add to Admin":"Legg til i Admin"," The Zigbee network will be opened to new devices.":" Zigbee-nettet åpnes for nye enheter.","Does not exist in Home Assistant":"Finnes ikke i Home Assist\
ant",Appliances:"Apparater",Camera:"Kamera",Devices:"Enheter",Trend:"Utvikling","Brightness outside":"Lysstyrke ute",Remove:"Fjern",Hide:"Skjul",Filter:"Filter",off:"av","No grid tariff added":"Ingen nettleie lagt inn","Prices are shown without grid tariff.":"Prisene vises uten nettleie.","Enter the prices including VAT.":"Skriv inn prisene med mva."," Consumption tax and the Enova fee are added automatically.":" Forbruksavgift og Energifondet legges til automatisk.","Hide {0}? Husly will no lon\
ger warn you if it goes off.":"Skjule {0}? Husly varsler deg ikke lenger hvis den slår ut.","Alert on Home":"Varsle på Hjem","Edit page":"Rediger siden",Hidden:"Skjult",Administrator:"Administrator",Room:"Rom","Nothing is hidden.":"Ingenting er skjult.","Unlocked locks":"Ulåste låser","Open doors and windows":"Åpne dører og vinduer","Lights that are on":"Lys som er på","Open blinds":"Åpne gardiner","Armed alarm":"Alarm som er på","Show alert: {0}":"Vis varsel: {0}","Name, icon and room":"\
Navn, ikon og rom","Change {0}":"Endre {0}",Section:"Seksjon","Nothing here yet. Choose Edit page to add devices.":"Ingenting her ennå. Velg Rediger siden for å legge til enheter.","Own sections":"Egne seksjoner","Everything else on this page":"Alt annet på siden","No devices yet.":"Ingen enheter ennå.","Add section":"Legg til seksjon","New section":"Ny seksjon","Change section":"Endre seksjon","For example Garden or Pets":"For eksempel Hage eller Kjæledyr","The name of the room is the name\
 of the area in Home Assistant.":"Romnavnet er navnet på området i Home Assistant.","The section was removed":"Seksjonen er fjernet",Icon:"Ikon",Suggestions:"Forslag","Show {0}":"Vis {0}",Locks:"Låser","Garage door":"Garasjeport","Smoke, water and gas":"Røyk, vann og gass","Turn off alerts for {0}? Husly will no longer warn you on Home.":"Slå av varsler for {0}? Husly varsler deg ikke lenger på Hjem.","{0} of {1} devices":"{0} av {1} enheter","All {0} devices":"Alle {0} enheter","Press a t\
ype to choose device by device.":"Trykk på en type for å velge enhet for enhet."}});function ki(v,t){let e=[rt,ie,gt,zt].join(),s=String(t??v?.language??"en").toLowerCase(),a=s.split("-")[0];rt=Oe[xi[a]??a]?xi[a]??a:"en",ie=rt==="en"?v?.config?.country==="US"?"en-US":"en-GB":rt==="nb"?"nb-NO":s;let o=v?.config?.currency??"EUR";return gt=["NOK","SEK","DKK"].includes(o)?"kr":new Intl.NumberFormat("en",{style:"currency",currency:o,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(r=>r.type==="currency")?.value??o,yi=Yi[o]??"ct",zt=v?.locale?.time_format==="12",e!==[rt,ie,gt,zt].
join()}function i(v,...t){let e=Oe[rt]?.[v]??v.split("|")[0];return(Si()?e.replace(/(\{\d+\}) \{cur\}/g,"{cur}$1"):e).replace(/\{(\d+|cur|sub)\}/g,(s,a)=>a==="cur"?gt:a==="sub"?yi:t[a]??"")}function Ai(v){for(let[t,e]of Object.entries(Oe[rt]??{}))if(e===v)return t.split("|")[0];return v}var Oe,xi,Yi,rt,ie,gt,yi,zt,Si,q,ft,yt,et,se,Tt,kt,it,St,Ce=Q(()=>{wi();Oe={nb:_i},xi={no:"nb",nn:"nb"},Yi={NOK:"øre",SEK:"öre",DKK:"øre",EUR:"ct",USD:"¢",GBP:"p"},rt="en",ie="en-GB",gt="kr",yi="øre",zt=!1;Si=
()=>rt==="en"&&gt!=="kr";q=()=>ie,ft=()=>gt,yt=v=>Si()?`${gt}${v}`:`${v} ${gt}`,et=()=>rt==="nb"?" %":"%",se=v=>rt===v,Tt=v=>String(v).padStart(2,"0"),kt=(v,t)=>zt?`${v%12||12}:${Tt(t)} ${v<12?"am":"pm"}`:`${Tt(v)}${rt==="nb"?".":":"}${Tt(t)}`,it=v=>zt?`${v%12||12} ${v%24<12?"am":"pm"}`:rt==="nb"?Tt(v):`${Tt(v)}:00`,St=v=>zt?`${v%12||12}${v%24<12?"a":"p"}`:Tt(v)});function Pe(){ae=[["home",i("Home"),"mdi:home-variant"],["lights",i("Lights"),"mdi:lightbulb-variant"],["climate",i("Climate"),"mdi:thermometer"],["energy",i("Energy"),"mdi:lightning-bolt"],["security",i("Security"),"mdi:shield-home"],["more",i("More"),"mdi:dots-horizontal"]],ht={"clear-night":[i("Clear|weather"),"mdi:weather-night"],sunny:[i("Sunny"),"mdi:weather-sunny","sun"],partlycloudy:[i("Partly cloudy"),"mdi:weather-partly-cloudy","sun"],cloudy:[i("Cloudy"),"mdi:weather-cloudy"],fog:[i("F\
og"),"mdi:weather-fog"],windy:[i("Wind"),"mdi:weather-windy"],"windy-variant":[i("Windy and cloudy"),"mdi:weather-windy-variant"],rainy:[i("Rain"),"mdi:weather-rainy","wet"],pouring:[i("Heavy rain"),"mdi:weather-pouring","wet"],snowy:[i("Snow"),"mdi:weather-snowy","wet"],"snowy-rainy":[i("Sleet"),"mdi:weather-snowy-rainy","wet"],hail:[i("Hail"),"mdi:weather-hail","wet"],lightning:[i("Thunder"),"mdi:weather-lightning","sun"],"lightning-rainy":[i("Rain and thunder"),"mdi:weather-lightning-rainy","\
wet"],exceptional:[i("Extreme weather"),"mdi:alert-outline","sun"]},oe={support:i("Electricity support"),norgespris:i("Norgespris"),none:i("None")},De={[i("Rooms")]:"mdi:floor-plan",[i("Lights")]:"mdi:lightbulb-outline",[i("Heating")]:"mdi:radiator",[i("Shades")]:"mdi:roller-shade",[i("Trend")]:"mdi:chart-line",[i("Now playing")]:"mdi:music",[i("Vacuum")]:"mdi:robot-vacuum",[i("Cameras")]:"mdi:cctv",[i("Heaters")]:"mdi:radiator",[i("Floor heating")]:"mdi:heating-coil",[i("Blinds")]:"mdi:roller-s\
hade",[i("Tomorrow")]:"mdi:calendar-arrow-right",[i("Power peaks this month")]:"mdi:chart-bar",[i("Devices")]:"mdi:devices",[i("Doors and security")]:"mdi:shield-home-outline",[i("Appliances")]:"mdi:power-plug-outline",[i("Sensors")]:"mdi:motion-sensor",[i("Audio and video")]:"mdi:speaker",[i("Camera")]:"mdi:cctv",[i("Lowest first")]:"mdi:sort-ascending"},at={smoke:[i("No smoke"),i("Smoke"),"mdi:smoke-detector-variant"],moisture:[i("Dry|surface"),i("Water leak"),"mdi:water-alert"],gas:[i("No gas"),
i("Gas"),"mdi:gas-cylinder"],carbon_monoxide:[i("No CO"),i("Carbon monoxide"),"mdi:molecule-co"]},It={inactive:i("Off"),ready:i("Ready"),delayedstart:i("Delayed start"),run:i("Running"),pause:i("Pause"),actionrequired:i("Needs attention"),finished:i("Done"),error:i("Error"),aborting:i("Aborting")},le={prewash:i("Prewash"),prerinse:i("Pre-rinsing"),mainwash:i("Main wash"),rinse:i("Rinsing"),intermediaterinse:i("Rinsing"),finalrinse:i("Final rinse"),drying:i("Drying"),preheat:i("Preheating")},Me={
auto1:i("Auto 35 to 45°"),auto2:i("Auto 45 to 65°"),auto3:i("Auto 65 to 75°"),eco50:i("Eco 50°"),intensiv70:i("Intensive 70°"),kurz60:i("Short 60°"),quick45:i("Quick 45°"),quick65:i("Quick 65°"),glas40:i("Glass 40°"),nightwash:i("Night wash"),machinecare:i("Machine care"),prerinse:i("Pre-rinse"),hotair:i("Hot air"),hotaireco:i("Hot air eco"),hotairgrilling:i("Hot air grilling"),topbottomheating:i("Top and bottom heat"),topbottomheatingeco:i("Top and bottom heat eco"),bottomheating:i("Bo\
ttom heat"),pizzasetting:i("Pizza"),grilllargearea:i("Large grill"),grillsmallarea:i("Small grill"),preheating:i("Preheat"),slowcook:i("Slow cook"),keepwarm:i("Keep warm"),defrost:i("Defrost"),intensiveheat:i("Intensive heat"),microwave:i("Microwave")},He={docked:i("Docked"),cleaning:i("Vacuum"),returning:i("Returning to dock"),paused:i("Pause"),idle:i("Idle"),error:i("Needs help")},Le={quiet:i("Quiet"),gentle:i("Gentle"),balanced:i("Normal"),turbo:i("Turbo"),max:i("Max"),off:i("Off"),low:i("Low\
|water"),medium:i("Medium"),high:i("High|water"),custom_water_flow:i("Custom")},je={lidar_blocked:i("The laser is blocked"),bumper_stuck:i("The bumper is stuck"),wheels_suspended:i("The wheels are off the ground"),cliff_sensor_error:i("Clean the cliff sensors"),main_brush_jammed:i("The main brush is stuck"),side_brush_jammed:i("The side brush is stuck"),wheels_jammed:i("The wheels are stuck"),robot_trapped:i("Stuck"),no_dustbin:i("The dustbin is missing"),strainer_error:i("The filter is wet or c\
logged"),filter_blocked:i("The filter is clogged"),low_battery:i("Low battery"),charging_error:i("Not charging"),robot_tilted:i("Tilted"),return_to_dock_fail:i("Cannot find the dock"),nogo_zone_detected:i("In a no-go zone"),invisible_wall_detected:i("At a virtual wall"),wall_sensor_dirty:i("Clean the wall sensor")},nt={off:[i("Off"),"mdi:power"],heat:[i("Heat"),"mdi:fire"],cool:[i("Cool"),"mdi:snowflake"],heat_cool:[i("Auto"),"mdi:autorenew"],auto:[i("Auto"),"mdi:autorenew"],dry:[i("Dry|hvac"),"\
mdi:water-percent"],fan_only:[i("Fan"),"mdi:fan"]},Ut={disarmed:i("Disarmed"),armed_home:i("Armed home"),armed_away:i("Armed away"),armed_night:i("Armed night"),arming:i("Arming"),pending:i("Waiting for code"),triggered:i("Alarm triggered")},At={open:i("Open"),closed:i("Closed"),opening:i("Opening"),closing:i("Closing")},Dt={locked:i("Locked"),unlocked:i("Unlocked"),locking:i("Locking"),unlocking:i("Unlocking"),jammed:i("Jammed")}}var ae,Ne,ht,ze,Oi,oe,Te,Ee,B,x,N,re,Ci,De,Ni,ne,at,st,Et,It,Xi,le,
Me,ce,He,Le,je,pt,Z,zi,nt,Ut,At,Dt,Ti,Ei=Q(()=>{Zt();Ce();Ne=["unavailable","unknown"],ze=[{from:"2027-01-01",norgespris:.5625,threshold:.9875,tax:.0915+.0125},{from:"2025-10-01",norgespris:.5,threshold:.9625,tax:.0891+.0125}],Oi=5e3,Te=[[/^auto/i,"mdi:home-automation"],[/syk|sick/i,"mdi:emoticon-sick-outline"],[/hjemmekontor|home office/i,"mdi:laptop"],[/ferie|holiday|vacation/i,"mdi:palm-tree"],[/borte|away/i,"mdi:home-export-outline"],[/hjemme|\bhome\b/i,"mdi:home-account"],[/natt|sov|night|sleep/i,
"mdi:weather-night"],[/gjest|besøk|guest/i,"mdi:account-group"],[/fest|party/i,"mdi:party-popper"],[/film|kino|movie|cinema/i,"mdi:movie-open"]],Ee=v=>Te.find(([t])=>t.test(v))?.[1]??"mdi:circle-medium",B=(v,t=0)=>{let e=new Date(v);return e.setDate(e.getDate()+t),`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},x=v=>v==null?[]:Array.isArray(v)?v:[v],N=(v,t=1)=>Number(v).toLocaleString(q(),{minimumFractionDigits:t,maximumFractionDigits:t}),re=
v=>v.state!=="on"?0:v.attributes.brightness==null?100:Math.max(1,Math.round(v.attributes.brightness/2.55)),Ci=[[/stue|living|lounge/i,"mdi:sofa"],[/kjøkken|kitchen/i,"mdi:silverware-fork-knife"],[/barnerom|nursery|kids|child/i,"mdi:teddy-bear"],[/soverom|bedroom/i,"mdi:bed-king"],[/kontor|office|study/i,"mdi:desk"],[/^bad|baderom|bathroom|toilet|\bwc\b/i,"mdi:shower-head"],[/vaskerom|laundry|utility/i,"mdi:washing-machine"],[/loft|attic/i,"mdi:home-roof"],[/kjeller|basement|cellar/i,"mdi:stairs\
-down"],[/garasje|garage/i,"mdi:garage-variant"],[/gang|entré|entre|hall|entrance/i,"mdi:coat-rack"],[/^ute|outdoor|outside|garden|patio|terrace/i,"mdi:tree"]],Ni={indoor:"mdi:home-thermometer",heating:"mdi:radiator",temperature:"mdi:thermometer",humidity:"mdi:water-percent",shades:"mdi:roller-shade",price:"mdi:chart-bar",contract:"mdi:file-document-edit-outline",meter:"mdi:gauge",usage:"mdi:power-plug",status:"mdi:shield-home",doors:"mdi:door",detectors:"mdi:smoke-detector-variant",cameras:"md\
i:cctv",mode:"mdi:tune-variant",maintenance:"mdi:wrench-clock",other:"mdi:shape-outline",batteries:"mdi:battery-70",admin:"mdi:shield-key"},ne=v=>v>=95?"mdi:battery":v<10?"mdi:battery-alert-variant-outline":`mdi:battery-${Math.floor(v/10)*10}`,st=n`<i><ha-icon class="off" .icon=${"mdi:power-off"}></ha-icon><ha-icon class="on" .icon=${"mdi:power-on"}></ha-icon></i>`,Et=["motion","occupancy","presence","moving"],Xi=[[/oppvask|dishwasher/i,"mdi:dishwasher"],[/kombi|mikro|microwave/i,"mdi:microwave"],
[/topp|\bhob\b|cooktop/i,"mdi:pot-steam"],[/ovn|\boven\b/i,"mdi:stove"],[/tørke|dryer/i,"mdi:tumble-dryer"],[/vask|wash/i,"mdi:washing-machine"],[/kjøl|frys|fridge|freezer/i,"mdi:fridge"],[/ps\d|playstation|xbox/i,"mdi:controller"],[/vifte|\bfan\b/i,"mdi:fan"],[/skriver|print/i,"mdi:printer"],[/vannskål|water bowl/i,"mdi:cup-water"],[/lad(er|ing)|charg/i,"mdi:battery-charging"],[/bereder|vannstank|boiler|water heater/i,"mdi:water-boiler"]],ce=(v,t)=>Xi.find(([e])=>e.test(v))?.[1]??t,pt=["door",
"window","opening","garage_door"],Z=(v,t)=>x(t).some(e=>e===v||e.includes("*")&&new RegExp("^"+e.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")+"$").test(v)),zi=/[\s_-]+(battery level|battery|batteri(nivå)?|contact|kontakt|door|dør|window|vindu|opening|åpning|smoke|røyk|water leak|moisture)$/i;Ti="sofa bed bed-king teddy-bear desk stove fridge shower toilet washing-machine garage car door gate window-closed-variant stairs flower tree-outline grill hot-tub lightbulb-outl\
ine lamp floor-lamp radiator fan air-conditioner power-plug-outline solar-power battery thermometer water-outline fire television speaker music controller paw cat dog fish baby-carriage account-outline shield-home-outline lock-outline cctv bell-outline calendar cart-outline tools server wifi star-outline heart-outline".split(" ").map(v=>"mdi:"+v)});var Qi=Mi(()=>{Zt();pi();gi();fi();$i();Ce();Ei();if(!document.getElementById("husly-font-inter")){let v=document.createElement("style");v.id="husly-font-inter",v.textContent=`@font-face{font-family:"Husly Inter";src:url(${bi}) format("woff2");font-weight:100 900;font-display:swap}`,document.head.append(v)}Pe();var Ji=["Sections","Alerts","Own sections","Groups","Name"],de=v=>!!v&&typeof v=="object"&&!Array.isArray(v),Zi=`
  div:not(.edit-mode) > .header { display: none !important; }
  div:not(.edit-mode) > #view { padding-top: calc(var(--safe-area-inset-top, 0px) + var(--view-container-padding-top, 0px)) !important; }
`,Re=class extends mt{static properties={_wattHistory:{state:!0},_coverDrag:{state:!0},_heatHistory:{state:!0},_mailOpen:{state:!0},_vsel:{state:!0},_vrep:{state:!0},_vm:{state:!0},_mapInfo:{state:!0},_tab:{state:!0},_room:{state:!0},_filter:{state:!0},_all:{state:!0},_hist:{state:!0},_ask:{state:!0},_dragLight:{state:!0},_temp:{state:!0},_sub:{state:!0},_sel:{state:!0},_edit:{state:!0},_dnd:{state:!0},_undo:{state:!0},_menu:{state:!0},_alertOpen:{state:!0},_look:{state:!0},_hiddenOpen:{state:!0},
_nt:{state:!0},_wasteOpen:{state:!0},_pick:{state:!0},_rel:{state:!0},_msg:{state:!0},_range:{state:!0},_week:{state:!0},_histErr:{state:!0},_size:{reflect:!0,attribute:"size"},_dark:{type:Boolean,reflect:!0,attribute:"dark"}};constructor(){super(),this._tab="home",this._room=null,this._filter="on",this._all=!1,this._hist={},this._ask=null,this._dragLight=null,this._temp={},this._sub=null,this._sel=null,this._range="d",this._rel={},this._week={},this._histErr=!1,this._size="s",this._seen=new Set,
this._timers={},this._onHash=()=>this._readHash()}static getStubConfig(){return{}}setConfig(t){if(t.rooms!=null&&!Array.isArray(t.rooms))throw new Error('husly: "rooms" must be a list');this._base={auto_rooms:!0,battery_threshold:20,night_from:21,...t,rooms:x(t.rooms)},this._rebuild(),this._applyKiosk(),this.requestUpdate()}_season(t){return t.filter(e=>!e.months||e.months.includes(new Date().getMonth()+1))}_order(t){let e=r=>String(r).trim().toLowerCase(),s=x(this._pref?.rooms).map(e),a=x(this.
_base.room_order).map(e);a.forEach((r,l)=>{s.includes(r)||s.splice(s.indexOf(a.slice(0,l).reverse().find(c=>s.includes(c)))+1,0,r)});let o=r=>{let l=s.indexOf(e(r.name));return l<0?s.length:l};return t.filter(r=>!this._pref?.hiddenRooms?.[r.name]).map((r,l)=>[r,l]).sort((r,l)=>o(r[0])-o(l[0])||r[1]-l[1]).map(r=>r[0])}floors(){let t=new Map;this._c.rooms.forEach(a=>{let o=a.floor??i("Other");t.has(o)||t.set(o,{name:o,level:a.level,rooms:[]}),t.get(o).rooms.push(a)});let e=x(this._pref?.floors),s=a=>{
let o=e.indexOf(a.name);return o>=0?o-1e3:a.name===i("Other")?999:a.level==null?500:a.level<0?100-a.level:a.level};return[...t.values()].sort((a,o)=>s(a)-s(o))}get admin(){return!!this._hass?.user?.is_admin}async _loadPref(){let t=this._hass.connection,e=(a,o)=>{this[a==="system"?"_shared":"_own"]=o??{},this._mergePref()};if(this._prefSub)return;let s=this._prefSub=["system","user"].map(async a=>{try{return await t.subscribeMessage(o=>e(a,o.value),{type:`frontend/subscribe_${a}_data`,key:"husly"})}catch{
try{e(a,(await this._hass.callWS({type:`frontend/get_${a}_data`,key:"husly"}))?.value)}catch(o){console.warn(`husly: could not load preferences (${a})`,o)}}});await Promise.all(s)}_mergePref(){let t=this._shared??{},e=this._own??{},s=this.admin?{...e,...t}:{...t,...e};if(!this.admin)for(let o in e)de(e[o])&&de(t[o])&&(s[o]={...t[o],...e[o]});if(JSON.stringify(s)===JSON.stringify(this._pref??{}))return;let a=this._pref??{};this._pref=s,["overrides","hidden","hiddenRooms","roomIcons"].some(o=>JSON.
stringify(a[o])!==JSON.stringify(s[o]))?this._rebuild():this._c={...this._c,rooms:this._order(this._c.rooms)},this.requestUpdate()}_setPref(t){let e=this.admin?"_shared":"_own",s={...this[e]};for(let[a,o]of Object.entries(t)){let r=this.admin?void 0:this._shared?.[a],l=(c,h)=>JSON.stringify(c)===JSON.stringify(h);de(o)&&de(r)?s[a]=Object.fromEntries(Object.entries(o).filter(([c,h])=>!l(h,r[c]))):r!==void 0&&l(o,r)?delete s[a]:s[a]=o}this[e]=s,this._mergePref(),this._hass.callWS({type:`frontend/s\
et_${this.admin?"system":"user"}_data`,key:"husly",value:s}).catch(a=>this._toast(i("Could not save the setup"),a))}get _canEdit(){return this.admin||this._base?.edit!=="admin"}_isHidden(t){return!!this._pref?.hidden?.[t]}_hide(t,e=!0){let s=()=>{let a=this.name(t);this._setPref({hidden:{...this._pref?.hidden,[t]:e}}),e?this._toast(i("{0} is hidden",a),void 0,()=>this._hide(t,!1)):this.admin&&x(this._hass.entities?.[t]?.labels).includes(this._lb("hide"))?this._label(t,this._lb("hide"),!1):this._toast(
i("{0} is shown again",a))};e&&at[this.st(t)?.attributes.device_class]?this.ask(i("Hide {0}? Husly will no longer warn you if it goes off.",this.name(t)),i("Hide"),s):s()}_hideRoom(t,e=!0){this._setPref({hiddenRooms:{...this._pref?.hiddenRooms,[t]:e}}),this._toast(e?i("{0} is hidden",t):i("{0} is shown again",t),void 0,e?()=>this._hideRoom(t,!1):void 0)}_hiddenList(){let t=Object.entries(this._pref?.hiddenRooms??{}).filter(([,s])=>s).map(([s])=>s),e=Object.entries(this._pref?.hidden??{}).filter(
([s,a])=>a&&this._hass.states[s]).map(([s])=>s);return{rooms:t,devices:[...new Set([...e,...this.admin?this._tagged(this._lb("hide")):[]])]}}eye(t,e){return n`<button class="rnd" aria-label="${i("Hide")} ${t}" @click=${e}>${this.ic("mdi:eye-off-outline")}</button>`}_visible(t){let e=this._pref?.hidden??{},s=r=>typeof r=="string"&&e[r],a=r=>Array.isArray(r)?r.filter(l=>!s(l)):s(r)?[]:r,o={...t};if(!Object.values(e).some(Boolean))return o;for(let r of["alarm","garage_door","main_climate"])s(o[r])&&
delete o[r];for(let r of["locks","doors","cameras","media","vacuum","modes","admin","maintenance","batteries"])o[r]!=null&&(o[r]=a(o[r]));return o.quick_actions&&(o.quick_actions=x(o.quick_actions).filter(r=>!s(r.entity))),o.devices&&(o.devices=x(o.devices).filter(r=>!s(r.switch))),o.other&&(o.other=x(o.other).map(r=>({...r,entities:a(x(r.entities))}))),o.rooms=x(o.rooms).map(r=>{let l={...r};for(let c of["lights","blinds","climate","devices"])l[c]!=null&&(l[c]=a(x(l[c])));return l}),o.hide=[...x(
t.hide),...Object.entries(e).filter(([,r])=>r).map(([r])=>r)],o}_rebuild(){let t=this._visible(this._base);this._c={...t,rooms:this._order(this._season(t.rooms))},this._reg=null,this._hass&&this._resolve(this._hass)}_toast(t,e,s){e&&console.warn("husly:",t,e),this._msg=t,this._undo=s??null,clearTimeout(this._mt),this._mt=setTimeout(()=>{this._msg=null,this._undo=null},s?8e3:4e3)}_ord(t,e,s=a=>a){let a=x(this._pref?.lister?.[t]),o=r=>{let l=a.indexOf(s(r));return l<0?a.length:l};return x(e).map((r,l)=>[
r,l]).sort((r,l)=>o(r[0])-o(l[0])||r[1]-l[1]).map(r=>r[0])}_saveList(t,e){this._setPref({lister:{...this._pref?.lister,[t]:e}})}_saveRooms(t){let e=new Set(t),s=[...t];this._setPref({rooms:[...this._c.rooms.map(a=>e.has(a.name)?s.shift():a.name),...this._hiddenList().rooms]})}_ui(t,e){return this._uiC??=(()=>{try{return JSON.parse(localStorage.getItem("husly-dashboard")??"{}")}catch{return{}}})(),this._uiC[t]??e}_setUi(t,e){this._ui(t),this._uiC={...this._uiC,[t]:e};try{localStorage.setItem("hus\
ly-dashboard",JSON.stringify(this._uiC))}catch{}this.requestUpdate()}_editEntity(t){let e=this._pref?.overrides?.[t]??{};this._msg=null,this._override={e:t,icon:e.icon??"",name:e.name??"",room:e.room??""},this.requestUpdate()}_saveOverride(t){let{e,name:s,room:a,icon:o}=this._override,{[e]:r,...l}=this._pref?.overrides??{},c=t?{}:{...s.trim()?{name:s.trim()}:{},...a?{room:a}:{},...o?.trim()?{icon:o.trim()}:{}};this._override=null,this._setPref({overrides:Object.keys(c).length?{...l,[e]:c}:l}),this.
_toast(t?i("Using name and room from Home Assistant"):i("Saved"))}overrideDialog(){let t=this._override;if(!t)return f;let e=this._hass,s=()=>{this._override=null,this.requestUpdate()},a=this.st(t.e)?.attributes.friendly_name??t.e,o=e.entities?.[t.e],r=o?.area_id,l=e.devices?.[o?.device_id];for(let p=0;!r&&l&&p<5;p++)r=l.area_id,l=e.devices[l.parent_device_id];let c=p=>String(p).toLowerCase(),h=Object.values(e.areas??{}).filter(p=>!x(this._c.exclude_areas).some(d=>c(d)===c(p.name))).sort((p,d)=>p.
name.localeCompare(d.name,q()));return n`<div class="scrim" @click=${s} @keydown=${p=>p.key==="Escape"&&s()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label="${i("Name, icon and room")}" @click=${p=>p.stopPropagation()}>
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
              @input=${p=>this._override={...this._override,name:p.target.value}}
              @keydown=${p=>p.key==="Enter"&&this._saveOverride()}
          /></label>
          ${this.iconField(t.icon,this.st(t.e)?.attributes.icon,p=>this._override={...this._override,icon:p})}
          <label class="fe"
            ><span>${i("Room here")}</span
            ><select @change=${p=>this._override={...this._override,room:p.target.value}}>
              <option value="" ?selected=${!t.room}>
                ${r&&e.areas[r]?i("{0}, from Home Assistant",e.areas[r].name):i("Same as Home Assistant")}
              </option>
              ${h.filter(p=>p.area_id!==r).map(p=>n`<option value=${p.area_id} ?selected=${t.room===p.area_id}>${p.name}</option>`)}
            </select></label
          >
          ${x(this._c.locks).includes(t.e)||t.e===this._c.garage_door||this.doors().includes(t.e)||t.e.startsWith("vacuum.")?n`<div class="fe sw">
                  <span>${i("Alert on Home")}</span
                  ><button
                    class="tog"
                    role="switch"
                    aria-checked=${!this._alertOff(t.e)}
                    aria-label="${i("Alert on Home")}"
                    @click=${()=>this._setAlert(t.e,!this._alertOff(t.e))}
                  >
                    ${st}
                  </button>
                </div>`:f}
          <p class="ak">${i("Only affects this dashboard. Leave the name empty to use the one from Home Assistant.")}</p>
          <span class="kn2"
            >${this._pref?.overrides?.[t.e]?n`<button class="pill" @click=${()=>this._saveOverride(!0)}>${i("Reset")}</button>`:n`<button class="pill" @click=${s}>${i("Cancel")}</button>`}<button
              class="pill pri"
              @click=${()=>this._saveOverride()}
            >
              ${i("Save")}
            </button></span
          >
        </section>
      </section>
    </div>`}climateDialog(){let t=this._climateRoom&&this._c.rooms.find(a=>a.name===this._climateRoom);if(!t)return f;let e=()=>{this._climateRoom=null,this.requestUpdate()},s=[[t.temperature,i("Temperature")],[t.humidity,i("Humidity")]].filter(([a])=>this.val(a)!=null);return n`<div class="scrim" @click=${e} @keydown=${a=>a.key==="Escape"&&e()}>
      <section class="sheet appv broad" role="dialog" aria-modal="true" aria-label="${i("Indoor climate, {0}",t.name)}" @click=${a=>a.stopPropagation()}>
        <header>
          <span class="fi">${this.ic(t.icon??"mdi:home-thermometer")}</span><span class="an"><b>${t.name}</b><span>${i("Indoor climate")}</span></span>
          <div class="filter mini" role="group" aria-label="${i("Period")}">
            ${[["d",i("24 h")],["u",i("7 d")]].map(([a,o])=>n`<button aria-pressed=${this._range===a} @click=${()=>this._setRange(a,[t.temperature,t.humidity])}>${o}</button>`)}
          </div>
          <button class="rnd" aria-label="${i("Close")}" @click=${e}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${this.climate(t)}
          ${s.map(([a,o])=>n`<button
                class="link"
                @click=${()=>{e(),this.info(a)}}
              >
                ${o} ${i("in Home Assistant")} ${this.ic("mdi:chevron-right")}
              </button>`)}<button
            class="pill"
            @click=${()=>{e(),this._go("room-"+t.name)}}
          >
            ${this.ic(t.icon??"mdi:door")}${i("Open|verb")} ${t.name}
          </button>
        </section>
      </section>
    </div>`}sorter(t,e,s,a){let o=this._dnd?.key===t?this._dnd:null,r=!!s&&e.length>1,l=e.map(u=>u.id),c=(u,m)=>{let _=[...l];_.splice(m,0,_.splice(u,1)[0]),s(_)},h=(u,m)=>{u.preventDefault();let _=u.currentTarget,g=[..._.closest(".sorter").children].map(H=>H.getBoundingClientRect()),$=u.clientY+window.scrollY,w=g[m].height,k=g.map(H=>H.top+H.height/2),b=m;_.setPointerCapture(u.pointerId),this._dnd={key:t,i:m,t:m,dy:0,H:w};let z=u.clientY,S=z,C=0,T=()=>{let H=S+window.scrollY-$,A=k[m]+H;b=k.filter(
(O,L)=>L!==m&&O<A).length,this._dnd={key:t,i:m,t:b,dy:H,H:w}},R=()=>{let H=S<110&&S<z-4?-8:S>window.innerHeight-110&&S>z+4?8:0;H&&(window.scrollBy(0,H),T()),C=requestAnimationFrame(R)};C=requestAnimationFrame(R);let U=H=>{S=H.clientY,T()},V=H=>{cancelAnimationFrame(C),_.removeEventListener("pointermove",U),_.removeEventListener("pointerup",V),_.removeEventListener("pointercancel",V),this._dnd=null,H.type==="pointerup"&&b!==m&&c(m,b)};_.addEventListener("pointermove",U),_.addEventListener("pointe\
rup",V),_.addEventListener("pointercancel",V)},p=u=>o?u===o.i?o.dy:u>o.i&&u<=o.t?-o.H:u<o.i&&u>=o.t?o.H:0:0,d=u=>{let m=typeof a=="function"?a(u.id):null;return m&&m!==f?m:this._hass.states[u.id]?this.eye(u.name,()=>this._hide(u.id)):f};return n`<div class="card list sorter ${o?"drag":""}">
      ${tt(e,u=>u.id,(u,m)=>n`<div class="row ${o?.i===m?"held":""}" style="transform:translateY(${p(m)}px)">
            ${r?n`<span class="grip" aria-hidden="true" @pointerdown=${_=>h(_,m)}>${this.ic("mdi:drag-horizontal-variant")}</span>`:f}${this._hass.states[u.id]?n`<button class="grow" aria-label="${i("Change name or room, {0}",u.name)}" @click=${()=>this._editEntity(u.id)}><b>${u.name}${this.ic("mdi:pencil-outline")}</b>${u.sub?n`<span>${u.sub}</span>`:f}</button>`:u.edit?n`<button class="grow" aria-label="${i("Change {0}",u.name)}" @click=${u.edit}><b>${u.name}${this.ic("mdi:pencil-outline")}</b>${u.
sub?n`<span>${u.sub}</span>`:f}</button>`:n`<div class="grow"><b>${u.name}</b>${u.sub?n`<span>${u.sub}</span>`:f}</div>`}
            ${r?n`<div class="seg"><button aria-label="${i("Move {0} up",u.name)}" ?disabled=${m===0} @click=${()=>c(m,m-1)}>${this.ic("mdi:chevron-up")}</button><button aria-label="${i("Move {0} down",u.name)}" ?disabled=${m===e.length-1} @click=${()=>c(m,m+1)}>${this.ic("mdi:chevron-down")}</button></div>`:f}${d(u)}
          </div>`)}
    </div>`}sortEnt(t,e,s=o=>this.name(o),a){return this.sorter(t,this._ord(t,e).map(o=>({id:o,name:s(o),sub:this.areaName(o)})),o=>this._saveList(t,o),a)}corner(t=!0){return this._edit&&t?n`<button class="tb fin" aria-pressed="true" @click=${()=>this._edit=!1}>${this.ic("mdi:check")}${i("Done")}</button>`:this.avatar(t&&this._canEdit)}areaName(t){let e=this._hass,s=e.entities?.[t],a=this._pref?.overrides?.[t]?.room;if(a&&e.areas?.[a])return e.areas[a].name;let o=s?.area_id,r=e.devices?.[s?.device_id];
for(let l=0;!o&&r&&l<5;l++)o=r.area_id,r=e.devices[r.parent_device_id];return o?e.areas?.[o]?.name:void 0}placed(t,e){let s=this.areaName(t),a=this.name(t);if(!s||this._c.names?.[t])return a;let o=a.replace(e,"").replace(new RegExp(s.replace(/[^\p{L}\p{N} ]/gu,"."),"i"),"").trim();return[s,o].filter(Boolean).join(", ")}async _label(t,e,s){let a=o=>this._hass.callWS(o);try{s&&!(await a({type:"config/label_registry/list"})).some(r=>r.label_id===e)&&await a({type:"config/label_registry/create",name:e,
icon:"mdi:view-dashboard-outline"});let o=x((await a({type:"config/entity_registry/get",entity_id:t})).labels);await a({type:"config/entity_registry/update",entity_id:t,labels:s?[...new Set([...o,e])]:o.filter(r=>r!==e)}),this._toast(s?e===this._lb("hide")?i("{0} is hidden",this.name(t)):i("{0} was added",this.name(t)):e===this._lb("hide")?i("{0} is shown again",this.name(t)):i("{0} was removed",this.name(t)))}catch(o){this._toast(i("Could not change the label in Home Assistant"),o)}}_lb(t){return this.
_base?.labels?.[t]??`husly_${t}`}_tagged(t){let e=this._hass;return Object.keys(e.entities??{}).filter(s=>x(e.entities[s].labels).includes(t)&&e.states[s]&&(t===this._lb("hide")||!this._isHidden(s)))}_sorted(t,e){let s=x(this._pref?.roomPrefs?.[t.name]?.order),a=o=>{let r=s.indexOf(o);return r<0?s.length:r};return x(e).map((o,r)=>[o,r]).sort((o,r)=>a(o[0])-a(r[0])||o[1]-r[1]).map(o=>o[0])}_saveIn(t,e){this._roomPref(t,{order:[...x(this._pref?.roomPrefs?.[t.name]?.order).filter(s=>!e.includes(s)),
...e]})}_roomPref(t,e){let s=this._pref?.roomPrefs??{};this._setPref({roomPrefs:{...s,[t.name]:{...s[t.name],...e}}})}_move(t,e,s){let a=[...t];return[a[e],a[e+s]]=[a[e+s],a[e]],a}_resolve(t){let e=this._base&&this._visible(this._base),s=Object.keys(t.states).length,a=this._reg;if(!e||!e.auto_rooms&&!e.rooms.some(y=>y.areas||y.label)||!t.areas||!t.entities||a&&a.a===t.areas&&a.e===t.entities&&a.d===t.devices&&a.f===t.floors&&a.n===s)return;this._reg={a:t.areas,e:t.entities,d:t.devices,f:t.floors,
n:s};let o=y=>String(y).trim().toLowerCase(),r=Object.values(t.areas),l=y=>r.find(M=>o(M.name)===o(y)||M.area_id===y),c=new Set(e.rooms.flatMap(y=>["lights","blinds","climate"].flatMap(M=>x(y[M]))));[...c].forEach(y=>x(t.states[y]?.attributes.entity_id).forEach(M=>c.add(M)));let h=this._pref?.overrides??{},p=Object.fromEntries(Object.entries(h).filter(([,y])=>y.name).map(([y,M])=>[y,M.name])),d=new Map;Object.keys(p).length&&(e={...e,names:{...e.names,...p},devices:x(e.devices).map(y=>p[y.switch]?
{...y,name:p[y.switch]}:y)});let u=y=>{let M=[],j=t.devices?.[t.entities[y]?.device_id];for(;j&&!M.includes(j);)M.push(j),j=t.devices[j.parent_device_id];return M},m=y=>u(y).at(-1)?.id,_=y=>[...x(t.entities[y]?.labels),...u(y).flatMap(M=>x(M.labels)),...this._isHidden(y)?[this._lb("hide")]:[]],g=y=>(t.areas[h[y]?.room]?h[y].room:null)??d.get(m(y))??t.entities[y]?.area_id??u(y).find(M=>M.area_id)?.area_id??null;for(let[y,M]of Object.entries(h))M.room&&t.areas[M.room]&&/^(binary_)?sensor\./.test(y)&&
m(y)&&d.set(m(y),M.room);let $=(y,M,j)=>{let F=G=>m(G)??G,K=new Set(Object.keys(t.states).filter(G=>G.startsWith(y)&&Z(G,M)).map(F)),X=[];for(let G of Object.keys(t.states)){let W=t.entities[G],Y=g(G);!G.startsWith(y)||!W?.device_id||W.hidden||W.entity_category||!Y||K.has(F(G))||Z(G,e.hide)||_(G).includes(this._lb("hide"))||x(e.exclude_areas).some(D=>o(D)===o(t.areas[Y]?.name))||!j(G,F(G))||(K.add(F(G)),X.push(G))}return X},w=(y,M)=>Object.keys(t.states).find(j=>j.startsWith(y)&&!t.entities[j]?.
hidden&&!Z(j,e.hide)&&!_(j).includes(this._lb("hide"))&&M(t.states[j].attributes,j)),k={alarm:e.alarm??w("alarm_control_panel.",()=>!0),locks:e.locks??Object.keys(t.states).filter(y=>y.startsWith("lock.")&&!t.entities[y]?.hidden&&!t.entities[y]?.entity_category&&g(y)&&!Z(y,e.hide)&&!_(y).includes(this._lb("hide"))),main_climate:e.main_climate??w("climate.",y=>x(y.hvac_modes).includes("cool")),garage_door:e.garage_door??w("cover.",y=>y.device_class==="garage"),electricity_price:e.electricity_price??
w("sensor.",y=>Array.isArray(y.raw_today)),mail:e.mail??w("sensor.",(y,M)=>/posten.*_next_relative$/.test(M))};e={...e,...Object.fromEntries(Object.entries(k).filter(([,y])=>y!=null))};let b=y=>Object.keys(t.states).filter(M=>m(M)===y);e={...e,doors:[...x(e.doors),...$("binary_sensor.",e.doors,(y,M)=>pt.includes(t.states[y].attributes.device_class)&&!b(M).some(j=>/^(climate|fan)\./.test(j)||x(t.states[j].attributes.options).includes("finished")||/oven|stekeovn|fridge|freezer|kjol|frys/.test(j)))]},
e={...e,cameras:[...x(e.cameras),...$("camera.",e.cameras,()=>!0)]};let z=e.rooms.map(y=>y.label).filter(Boolean),S=new Map,C=new Map,T=(y,M,j)=>(y.get(M)??y.set(M,[]).get(M)).push(j);for(let y of Object.keys(t.states)){if(!/^(light|cover|climate|sensor)\./.test(y)||Z(y,e.hide)||t.entities[y]?.hidden||t.entities[y]?.entity_category||c.has(y))continue;let M=_(y);if(M.includes(this._lb("hide")))continue;let j=z.find(F=>M.includes(F));j?T(C,j,y):T(S,g(y),y)}let R=new Map;for(let y of Object.keys(t.
entities))t.states[y]&&x(t.entities[y].labels).includes(this._lb("show"))&&!x(t.entities[y].labels).includes(this._lb("hide"))&&T(R,g(y),y);let U=y=>y==null?y:x(y).filter(M=>!_(M).includes(this._lb("hide"))),V=y=>{let M=W=>t.states[W].attributes.device_class,j={};j.lights=y.filter(W=>W.startsWith("light.")),j.blinds=y.filter(W=>W.startsWith("cover.")&&!["garage","gate","door"].includes(M(W))),j.climate=y.filter(W=>W.startsWith("climate.")&&W!==e.main_climate);let F=new Map;y.filter(W=>W.startsWith(
"sensor.")).forEach(W=>T(F,m(W)??W,W));let K=(W,Y)=>W.find(D=>M(D)===Y),X=W=>Object.keys(t.states).filter(Y=>m(Y)===W),G=[...F].filter(([,W])=>K(W,"temperature")&&K(W,"humidity")).sort((W,Y)=>!!K(X(Y[0]),"battery")-!!K(X(W[0]),"battery"))[0]?.[1];if(!G){let W=y.find(Y=>M(Y)==="temperature"&&y.some(D=>M(D)==="humidity"&&D.replace(/_[^_]+$/,"")===Y.replace(/_[^_]+$/,"")));W&&(j.temperature=W,j.humidity=y.find(Y=>M(Y)==="humidity"&&Y.replace(/_[^_]+$/,"")===W.replace(/_[^_]+$/,"")))}return G&&(j.temperature=
K(G,"temperature"),j.humidity=K(G,"humidity")),j},H=(y,M)=>{let j=[...M.flatMap(P=>S.get(P.area_id)??[]),...y.label?C.get(y.label)??[]:[]],F=V(j),K=P=>P&&t.states[P]&&!Ne.includes(t.states[P].state),X=M.find(P=>K(P.temperature_entity_id));X&&(F.temperature=X.temperature_entity_id);let G=M.find(P=>K(P.humidity_entity_id));G&&(F.humidity=G.humidity_entity_id);let W=t.floors?.[M.find(P=>P.floor_id)?.floor_id],Y={...F,floor:W?.name,level:W?.level,...y,icon:this._pref?.roomIcons?.[y.name]??y.icon??M.
find(P=>P.icon)?.icon??Ci.find(([P])=>P.test(y.name))?.[1]??"mdi:door"},D=M.flatMap(P=>R.get(P.area_id)??[]);return Y.areaIds=M.map(P=>P.area_id),y.lights&&(M.length||y.label)&&(Y.lights=[...new Set([...x(y.lights),...F.lights])]),["lights","blinds","climate"].forEach(P=>Y[P]=U(Y[P])),Y.devices=[...new Set([...x(y.devices),...D])].filter(P=>!["lights","blinds","climate"].some(J=>x(Y[J]).includes(P))),Y.auto=this._auto(t,e,Y,m,_,g),Y},A=new Set,O=e.rooms.map(y=>{let M=x(y.areas??(e.auto_rooms?y.name:
[])).map(l).filter(Boolean);return M.forEach(j=>A.add(j.area_id)),H(y,M)});if(e.auto_rooms){let y=j=>t.floors?.[j.floor_id]?.level??0;r.filter(j=>!A.has(j.area_id)&&!x(e.exclude_areas).some(F=>o(F)===o(j.name))&&!x(j.labels).includes(this._lb("hide"))).sort((j,F)=>y(F)-y(j)||j.name.localeCompare(F.name,q())).forEach(j=>{let F=H({name:j.name},[j]);(F.lights.length||F.blinds.length||F.climate.length||F.temperature||F.devices.length||F.auto.count)&&O.push(F)});let M=V(S.get(null)??[]);(M.lights.length||
M.blinds.length)&&O.push({name:i("No area"),icon:"mdi:map-marker-question-outline",lights:M.lights,blinds:M.blinds})}this._c={...e,rooms:this._order(this._season(O))};let E=((y,M)=>Object.keys(t.states).filter(j=>j.startsWith(M)&&_(j).includes(y)))(this._lb("door"),"binary_sensor.").filter(y=>pt.includes(t.states[y].attributes.device_class));E.length&&(this._c.doors=[...new Set([...x(e.doors),...E])]);let I=Object.keys(t.entities).filter(y=>_(y).includes(this._lb("hide")));I.length&&(this._c.hide=
[...x(e.hide),...I]),a&&this._loadHist(),this.requestUpdate()}_auto(t,e,s,a,o,r){let l={security:[],appliances:[],sensors:[],media:[],cameras:[],name:{},info:{}},c=new Set(s.areaIds),h=new Map;if(c.size)for(let b of Object.keys(t.states)){let z=t.entities[b];if(!z||z.hidden||z.entity_category||Z(b,e.hide)||!c.has(r(b)))continue;let S=a(b)??b;(h.get(S)??h.set(S,[]).get(S)).push(b)}let p=b=>t.states[b].attributes.device_class,d=new Set(["lights","blinds","climate","devices"].flatMap(b=>x(s[b]))),u=b=>o(
b).includes(this._lb("hide")),m=(b,z,S,C)=>{d.has(z)||u(z)||(l[b].push(z),S&&!e.names?.[z]&&(l.name[z]=S),C&&(l.info[z]={...C,icon:this._ownIcon(z)??C.icon}))},_=x(e.devices).filter(b=>!b.switch.startsWith("climate.")&&t.states[b.switch]&&c.has(r(b.switch))),g=new Set,$=new Set,w=b=>String(b??"").trim().toLowerCase();for(let[b,z]of h){let S=t.devices?.[b],C=S?.name_by_user||S?.name,T=E=>z.filter(I=>I.startsWith(E+".")),R=T("binary_sensor");T("lock").forEach(E=>m("security",E)),T("cover").filter(
E=>["garage","gate","door"].includes(p(E))).forEach(E=>m("security",E)),R.filter(E=>at[p(E)]).forEach(E=>m("security",E,C));let U=T("sensor").find(E=>{let I=x(t.states[E].attributes.options);return I.includes("run")&&I.includes("finished")});if(U){let E=_.find(y=>w(y.name)===w(C));E&&g.add(E);let I=(y,M,j)=>y.find(F=>M.test(`${t.entities[F]?.translation_key??""} ${F}`)&&(!j||p(F)===j));m("appliances",U,C,{c:E,prog:U,icon:E?.icon??ce(C??"","mdi:washing-machine"),remaining:I(T("sensor"),/remaining|tid_igjen/,
"duration"),progress:I(T("sensor"),/progress|fremdrift/),door:R.find(y=>p(y)==="door")});continue}R.filter(E=>pt.includes(p(E))&&(Z(E,e.doors)||o(E).includes(this._lb("door")))).forEach(E=>m("security",E)),T("media_player").forEach(E=>m("media",E,C&&w(C)!==w(s.name)?C:S?.model)),T("camera").filter(E=>Z(E,e.cameras)).forEach(E=>m("cameras",E));let V=["light","climate","camera","media_player","cover","lock"].some(E=>T(E).length),H=T("switch").filter(E=>!_.some(I=>I.switch===E));if(V||H.filter(E=>!/child_?lock|barnesikring|_led|indicat|do_not_disturb/.
test(E)).forEach(E=>m("appliances",E,H.length===1?C:void 0,{c:(I=>I&&{switch:E,power:I})(T("sensor").find(I=>p(I)==="power")),icon:t.states[E].attributes.icon??ce(C??E,"mdi:power-plug")})),["fan","humidifier","vacuum","water_heater","lawn_mower","valve"].forEach(E=>T(E).forEach(I=>m("appliances",I))),V||!S||T("switch").length||T("fan").length)continue;let A=[["temperature"],["humidity"],["illuminance"],Et,["carbon_dioxide"],["pm25"],["volume"],["enum"]].map(E=>z.find(I=>/^(binary_)?sensor\./.test(
I)&&E.includes(p(I)))).filter(Boolean);if(z.includes(s.temperature)&&!A.some(E=>[...Et,"illuminance","carbon_dioxide","pm25"].includes(p(E))))continue;let O=`${S.manufacturer} ${S.model}`;A.every(E=>p(E)==="enum")&&S.model&&$.has(O)||($.add(O),A.length&&!u(A[0])&&m("sensors",A[0],C,{s:A.filter(E=>!u(E)),icon:A.some(E=>Et.includes(p(E)))?"mdi:motion-sensor":ce(C??"",p(A[0])==="temperature"?"mdi:thermometer":"mdi:information-outline")}))}_.filter(b=>!g.has(b)).reverse().forEach(b=>{m("appliances",
b.switch,b.name,{c:b,icon:b.icon}),l.appliances.at(-1)===b.switch&&l.appliances.unshift(l.appliances.pop())});let k=b=>b.startsWith("lock.")?x(e.locks).includes(b)?0:3:b.startsWith("cover.")?1:pt.includes(p(b))?2:4;return l.security.sort((b,z)=>k(b)-k(z)),l.count=["security","appliances","sensors","media","cameras"].reduce((b,z)=>b+l[z].length,0),l}getCardSize(){return 20}getGridOptions(){return{columns:"full"}}set hass(t){let e=this._hass;this._hass=t,ki(t,this._base?.language)&&(Pe(),this._reg=
null,this.requestUpdate()),this._resolve(t),this._dark=this._c?.theme==="dark"||this._c?.theme!=="light"&&!!t.themes?.darkMode,(!e||Object.keys(e.states).length!==Object.keys(t.states).length||[...this._seen].some(s=>e.states[s]!==t.states[s]))&&this.requestUpdate(),e||(this._loadHist(),this._loadPref()),this._subWx(),this._subNt(),this._applyKiosk()}get hass(){return this._hass}_applyKiosk(t=this.isConnected){let e=this._base?.kiosk,s=typeof e=="string"&&e.includes("."),a=t&&!!e&&(!s||this._hass?.
states[e]?.state==="on"),o=a&&e!=="sidebar",r=a&&e!=="header";if(o!==!!this._kioskStyle?.isConnected){if(this._kioskStyle?.remove(),this._kioskStyle=null,o){let l=this;for(;l&&l.localName!=="hui-root";)l=l.assignedSlot??l.parentNode??l.host;l?.shadowRoot&&(this._kioskStyle=document.createElement("style"),this._kioskStyle.textContent=Zi,l.shadowRoot.append(this._kioskStyle))}requestAnimationFrame(()=>this._measure())}r!==!!this._kioskSidebar&&(this._kioskSidebar||!this._hass?.kioskMode)&&(this._kioskSidebar=
r,window.dispatchEvent(new CustomEvent("hass-kiosk-mode",{detail:{enable:r}})))}_measure(){if(this._size==="s"||!this.isConnected)return;let t=Math.max(0,Math.round(this.getBoundingClientRect().top+window.scrollY));t!==this._topOffset&&t<200&&(this._topOffset=t,this.style.setProperty("--top",t+"px"))}updated(){this._measure()}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(([t])=>{let e=t.contentRect.width;this._size=e>=1080?"l":e>=680?"m":"s"}),this._resizeObserver.
observe(this),this._clock=setInterval(()=>{this._subWx(),this.requestUpdate()},6e4),this._hTimer=setInterval(()=>this._loadHist(),6e5),window.addEventListener("popstate",this._onHash),window.addEventListener("hashchange",this._onHash),this._readHash(),[100,600,2e3].forEach(t=>setTimeout(()=>this._measure(),t)),this._applyKiosk(),window.addEventListener("resize",this._onSize??=()=>this._measure()),this._hass&&(this._loadHist(),this._loadPref(),this._subWx(),this._subNt())}disconnectedCallback(){super.
disconnectedCallback(),this._applyKiosk(!1),window.removeEventListener("resize",this._onSize),this._unWx(),this._ntSub?.p?.then(t=>t?.()).catch(()=>{}),this._ntSub=null,this._prefSub?.forEach(t=>t.then(e=>e?.()).catch(()=>{})),this._prefSub=null,this._menu=!1,this._resizeObserver.disconnect(),clearInterval(this._clock),clearInterval(this._hTimer),window.removeEventListener("popstate",this._onHash),window.removeEventListener("hashchange",this._onHash)}get wxE(){return this._c.weather??Object.keys(
this._hass.states).find(t=>t.startsWith("weather.")&&!this._hass.entities?.[t]?.hidden)}_subWx(){let t=this._c&&this.isConnected&&this.wxE,e=t&&(this._hass.states[t]?.attributes.supported_features??0),s=this._hass?.connection;if(!e||!s?.subscribeMessage||this._wxS?.e===t)return;this._unWx();let a=this._wxS={e:t,un:[]};this._wx??={};for(let[o,r]of[[2,"hourly"],[1,"daily"]])e&o&&a.un.push(s.subscribeMessage(l=>{this._wx={...this._wx,[r]:x(l.forecast)},this.requestUpdate()},{type:"weather/subscribe\
_forecast",entity_id:t,forecast_type:r}).catch(l=>{console.warn("husly: could not load the weather forecast",l),this._wxS===a&&setTimeout(()=>{this._wxS===a&&(this._wxS=null)},6e4)}))}_unWx(){x(this._wxS?.un).forEach(t=>t.then(e=>e?.()).catch(()=>{})),this._wxS=null}_readHash(){let t=decodeURIComponent(location.hash.slice(1));if(t.startsWith("room-")){this._room=t.slice(5),this._sel=null,this._range="d";return}this._room=null,this._sel=null;let[e,s]=t.split("/");this._tab=["weather","robot"].includes(
e)||ae.some(a=>a[0]===e)?e:"home",this._sub=s??null}_go(t){this._edit=!1,t!==decodeURIComponent(location.hash.slice(1))&&history.pushState(null,"","#"+encodeURIComponent(t)),this._readHash(),window.scrollTo({top:0})}st(t){if(t)return this._seen.add(t),this._hass.states[t]}ok(t){let e=this.st(t);return e&&!Ne.includes(e.state)?e:void 0}val(t){let e=this.ok(t),s=e?parseFloat(e.state):NaN;return Number.isNaN(s)?void 0:s}_ownIcon(t){return this._pref?.overrides?.[t]?.icon}name(t){return this._c.names?.[t]??
this.st(t)?.attributes.friendly_name??t}short(t){let e=this.name(t),s=e.replace(zi,"").trim();return this._c.names?.[t]??(s&&s!==this.areaName(t)?s:e)}_withRoom(t,e){let s=this.short(t),a=this.areaName(t);return a&&e.some(o=>o!==t&&this.short(o)===s)?`${s}, ${a}`:s}cableName(t){let e=this._pref?.overrides?.[t]?.name;if(e)return e;let s=this.heaterName(t).replace(/varmekab(el|ler)|gulvvarme|(under)?floor heating|heating cables?/gi,"").trim();return s?s[0].toUpperCase()+s.slice(1):this.areaName(t)??
this.name(t)}heaterName(t){return this._c.names?.[t]??this._c.rooms.find(e=>x(e.climate).includes(t))?.name??this.name(t)}byDomain(t,e=()=>!0,s){return Object.keys(this._hass.states).filter(a=>a.startsWith(t+".")&&!Z(a,this._c.hide)&&(!s||Z(a,s))&&!this._hass.entities?.[a]?.hidden&&this.ok(a)&&e(this.st(a)))}on(t){return x(t).filter(e=>this.ok(e)?.state==="on")}lights(){return[...new Set(this._c.rooms.flatMap(t=>x(t.lights)))]}covers(){return this._c.rooms.flatMap(t=>x(t.blinds))}batt(t){return t<=
(this._c.battery_critical??5)?"crit":t<=this._c.battery_threshold?"warn":"good"}batteries(){return this.byDomain("sensor",t=>t.attributes.device_class==="battery"&&t.attributes.unit_of_measurement==="%",this._c.batteries)}lowBatteries(){return this.byDomain("sensor",t=>t.attributes.device_class==="battery"&&t.attributes.unit_of_measurement==="%"&&parseFloat(t.state)<=this._c.battery_threshold,this._c.batteries)}doors(){let t=this._c.doors,e=s=>pt.includes(this.st(s)?.attributes.device_class);return t?
Object.keys(this._hass.states).filter(s=>s.startsWith("binary_sensor.")&&!Z(s,this._c.hide)&&(x(t).includes(s)||Z(s,t)&&e(s))):this.byDomain("binary_sensor",s=>pt.includes(s.attributes.device_class))}dangers(){return Object.keys(this._hass.states).filter(t=>t.startsWith("binary_sensor.")&&!Z(t,this._c.hide)&&at[this.st(t)?.attributes.device_class])}openings(){return this.doors().filter(t=>this.ok(t)?.state==="on")}dead(){let t=this._c,e=new Set;return t.rooms.forEach(s=>["lights","blinds","clima\
te","temperature","humidity","lux"].forEach(a=>x(s[a]).forEach(o=>e.add(o)))),x(t.devices).forEach(s=>{e.add(s.switch),s.power&&e.add(s.power)}),[t.electricity_price,t.power,...x(t.locks),t.garage_door,t.alarm,t.main_climate,...x(t.maintenance)].forEach(s=>s&&e.add(s)),[...e].filter(s=>!this.ok(s)&&!(this.st(s)?.state==="unknown"&&s.startsWith("input_")))}async _loadHist(){if(!this._hass||!this._c||this._loading)return;let t=this._c.rooms.flatMap(o=>[o.temperature,o.humidity]).filter(o=>o&&this.
_hass.states[o]);if(!t.length)return;this._loading=!0;let e={},s=!1;try{let o=await this._hass.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-864e5).toISOString(),entity_ids:t,minimal_response:!0,no_attributes:!0});for(let[r,l]of Object.entries(o))e[r]=l.map(c=>[(c.lu??c.lc)*1e3,parseFloat(c.s)]).filter(c=>!Number.isNaN(c[1]))}catch(o){s=!0,console.warn("husly: could not load history",o)}let a=t.filter(o=>(e[o]?.length??0)<2);if(a.length)try{for(let[o,r]of Object.entries(
await this._stats(a,1)))r.length>(e[o]?.length??0)&&(e[o]=r)}catch(o){console.warn("husly: could not load statistics",o)}t.forEach(o=>e[o]??=[]),this._hist=e,this._histErr=s,this._loading=!1}async _stats(t,e){let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.now()-e*864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});return Object.fromEntries(Object.entries(s).map(([a,o])=>[a,o.filter(r=>r.mean!=null).map(r=>[typeof r.start=="number"?
r.start:Date.parse(r.start),r.mean])]))}async _setRange(t,e){this._range=t,this._sel=null;let s=e.filter(o=>o&&!this._week[o]);if(t!=="u"||!s.length)return;let a={};try{a=await this._stats(s,7)}catch(o){console.warn("husly: could not load statistics",o)}this._week={...this._week,...Object.fromEntries(s.map(o=>[o,a[o]??[]]))}}climate(t){let e=this._range==="u",s=(e?7:1)*864e5,a=Date.now(),o=a-s,r="climate-"+t.name,l=4,c=[[t.temperature,i("Temperature"),"°","tmp"],[t.humidity,i("Humidity"),et(),"\
hum"]].filter(([b])=>this.val(b)!=null).map(([b,z,S,C])=>{let T=e?this._week[b]:this._hist[b],R=this.val(b),U=(T??[]).map(([E,I])=>[Math.max(E,o),I]);if(U.length&&U.push([a,R]),U.length<2)return{e:b,title:z,unit:S,cls:C,cur:R,d:U,load:!T&&!this._histErr};let V=U.map(E=>E[1]),H=Math.min(...V),A=Math.max(...V),O=[.1,.2,.5,1,2,5,10,20,25].find(E=>Math.floor(H/E+1e-9)*E+l*E>=A-1e-9)??50,L=Math.floor(H/O+1e-9)*O;return{e:b,title:z,unit:S,cls:C,cur:R,d:U,lo:H,hi:A,ch:V.at(-1)-V[0],step:O,a:L,Y:E=>100-
(E-L)/(l*O)*100}});if(!c.length)return f;let h=c.filter(b=>b.Y),p=b=>(b-o)/s*100,d=this._sel?.k===r?this._sel.t:null,u=b=>b.reduce((z,S)=>Math.abs(S[0]-d)<Math.abs(z[0]-d)?S:z),m=b=>new Date(b).toLocaleString(q(),e?{weekday:"short",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"}),_=b=>{let z=b.currentTarget.getBoundingClientRect();this._sel={k:r,t:o+Math.min(1,Math.max(0,(b.clientX-z.left)/z.width))*s}},g=b=>{let z={ArrowRight:1,ArrowLeft:-1}[b.key];z&&(b.preventDefault(),this.
_sel={k:r,t:Math.min(a,Math.max(o,(d??a)+z*s/24))})},$=[],w=new Date(o);w.setMinutes(0,0,0),e&&w.setHours(0);for(let b=w;b.getTime()<=a;e?b.setDate(b.getDate()+1):b.setHours(b.getHours()+1))b.getTime()>=o&&(e||b.getHours()%6===0)&&$.push([b.getTime(),e?b.toLocaleDateString(q(),{weekday:"short"}).replace(".",""):St(b.getHours())]);let k=b=>d!=null&&b.Y?u(b.d)[1]:b.cur;return n`<section class="card chart">
      <div class="leg">
        ${c.map(b=>n`<button class=${b.cls} @click=${()=>this.info(b.e)}>
              <span><i></i>${b.title}</span><b>${N(k(b))}${b.unit}</b>
            </button>`)}<em aria-live="polite">${d==null?i("Now"):m(d)}</em>
      </div>
      ${h.length?n` <div class="plot ${h.length>1?"two":""}">
                <div class="grid">
                  ${Array.from({length:l+1},(b,z)=>n`<span style="bottom:${z/l*100}%">${h.map((S,C)=>n`<em class="${S.cls} ${C?"right":""}">${N(S.a+z*S.step,S.step<1?1:0)}</em>`)}</span>`)}
                </div>
                <div
                  class="line"
                  role="slider"
                  tabindex="0"
                  aria-label="${i("Trend in {0}",t.name)}"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow=${Math.round(d==null?100:p(d))}
                  aria-valuetext="${d==null?i("Now"):m(d)}: ${h.map(b=>`${b.title} ${N(k(b))}${b.unit}`).join(", ")}"
                  @keydown=${g}
                  @pointerdown=${_}
                  @pointermove=${b=>(b.buttons||b.pointerType==="mouse")&&_(b)}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${h.map(b=>{let z=Math.ceil(b.d.length/200);return xe`<polyline class=${b.cls} points=${b.d.filter((S,C)=>C%z===0||C===b.d.length-1).map(([S,C])=>`${p(S).toFixed(2)},${b.Y(C).toFixed(2)}`).join(" ")} />`})}
                  </svg>
                  ${d==null?f:n`<i class="cur" style="left:${p(d)}%"></i>${h.map(b=>{let z=u(b.d);return n`<i class="pt ${b.cls}" style="left:${p(z[0])}%;top:${b.Y(z[1])}%"></i>`})}`}
                </div>
              </div>
              <div class="marks ${h.length>1?"two":""}">${$.map(([b,z])=>n`<span style="left:${p(b)}%">${z}</span>`)}</div>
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
                  ${h.map(b=>n`<tr>
                        <th scope="row">${b.title}</th>
                        <td>${N(b.lo)}${b.unit}</td>
                        <td>${N(b.hi)}${b.unit}</td>
                        <td>${b.ch>0?"+":""}${N(b.ch)}${b.unit}</td>
                      </tr>`)}
                </tbody>
              </table>`:n`<p class="wait">${c.some(b=>b.load)?i("Loading history"):i("No history stored for this period.")}</p>`}
    </section>`}call(t,e,s,a){return window.dispatchEvent(new CustomEvent("haptic",{detail:"light"})),this._hass.callService(t,e,s,a?{entity_id:a}:void 0)}info(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}ask(t,e,s){this._ask={text:t,label:e,run:s}}toggleLights(t){let e=t.filter(s=>this.ok(s));e.length&&this.call("light",this.on(e).length?"turn_off":"turn_on",{},e)}setTemp(t,e){let s=this.ok(t),a=s.attributes,o=a.target_temp_step||.5,r=Math.
min(a.max_temp??30,Math.max(a.min_temp??7,(this._temp[t]??a.temperature??20)+e*o));this._temp={...this._temp,[t]:r},clearTimeout(this._timers[t]),this._timers[t]=setTimeout(async()=>{try{await this.call("climate","set_temperature",{temperature:r},t)}finally{setTimeout(()=>{let{[t]:l,...c}=this._temp;this._temp=c},1500)}},700)}_setNum(t,e){let s=this.st(t).attributes,a=parseFloat(e.value.replace(/\s/g,"").replace(",","."));Number.isNaN(a)?this.requestUpdate():this.call("input_number","set_value",
{value:Math.min(s.max??1/0,Math.max(s.min??-1/0,a))},t)}_down(t,e){!t.target.closest(".ico")&&this._dimmable(this.st(e))&&this._pull(t,e,re(this.st(e)),s=>this._bright(e,s))}_downRoom(t,e,s,a){t.target.closest(".tog")||this._pull(t,e,a,o=>{let r=this.on(s),l=(r.length?r:s).filter(c=>this._dimmable(this.st(c)));l.length&&(o<1?this.call("light","turn_off",{},s):this.call("light","turn_on",{brightness_pct:o},l))})}_pull(t,e,s,a){let o=t.currentTarget,r=t.clientX,l=o.offsetWidth,c=!1,h=s,p=u=>{!c&&Math.
abs(u.clientX-r)<8||(c||(c=!0,o.setPointerCapture(t.pointerId),this._noClick=Date.now()),h=Math.round(Math.min(100,Math.max(0,s+(u.clientX-r)/l*100))),this._dragLight={e,v:h})},d=u=>{o.removeEventListener("pointermove",p),o.removeEventListener("pointerup",d),o.removeEventListener("pointercancel",d),c&&u.type==="pointerup"?(a(h),this._noClick=Date.now(),setTimeout(()=>this._dragLight=null,900)):this._dragLight=null};o.addEventListener("pointermove",p),o.addEventListener("pointerup",d),o.addEventListener(
"pointercancel",d)}_bright(t,e){e<1?this.call("light","turn_off",{},t):this.call("light","turn_on",{brightness_pct:e},t)}_dimmable(t){return!!t&&(t.attributes.supported_color_modes??["brightness"]).some(e=>e!=="onoff")}ic(t){return n`<ha-icon .icon=${t}></ha-icon>`}head(t,e,s=De[t]){let a=Ai(t),o=this._pref?.headings?.[a],r=o?.name||t,l=o?.icon||s,c=this._edit&&!Ji.includes(a)&&!this._c.rooms.some(h=>h.name===t);return n`<div class="head">
      <h2>
        ${l?this.ic(l):f}${r}${c?n`<button
                class="rnd pen"
                aria-label="${i("Change {0}",r)}"
                @click=${()=>this._look={heading:a,name:o?.name??"",icon:o?.icon??"",orig:t,from:s}}
              >
                ${this.ic("mdi:pencil-outline")}
              </button>`:f}
      </h2>
      ${e??f}
    </div>`}_page(){return this._room?"room-"+this._room:["home","lights"].includes(this._tab)?this._tab:`${this._tab}/${this._subNow??""}`}_ownSections(t){let e=Object.entries(this._pref?.sections??{}).filter(([s,a])=>a&&s.startsWith(t+"|")).map(([s,a])=>({id:s,...a,items:x(a.items)}));return this._ord("own-"+t,e,s=>s.id)}_setSection(t,e){let s={...this._pref?.sections};s[t]=e?{name:"",items:[],...s[t],...e}:null,this._setPref({sections:s})}ownSection(t){let e=t.items.filter(o=>this.st(o)&&!this.
_isHidden(o)),s=o=>o.startsWith("light.")?"light":o.startsWith("camera.")?"camera":"row",a=o=>e.filter(r=>s(r)===o);return n`<section class="u own">
      ${this.head(t.name||i("Section"),void 0,t.icon||"mdi:shape-outline")}
      ${a("light").length?n`<div class="lights">
              ${tt(a("light"),o=>o,o=>this.light(o))}
            </div>`:f}
      ${a("camera").length?n`<div class="cams">${a("camera").map(o=>n`<button class="cam" @click=${()=>this.info(o)}><img src=${this.st(o).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(o)}</span></button>`)}</div>`:f}
      ${a("row").length?n`<div class="card list">
              ${tt(a("row"),o=>o,o=>this.anyRow(o))}
            </div>`:f}
      ${e.length?f:n`<p class="hint lead">${i("Nothing here yet. Choose Edit page to add devices.")}</p>`}
    </section>`}anyRow(t){let e=t.split(".")[0],s=this.ok(t),a=this.st(t)?.attributes.device_class;return s?e==="cover"?a==="garage"?this.safetyRow({},t):this.cover(t):e==="climate"?this.heater(t,!1,this.name(t)):e==="lock"||e==="binary_sensor"&&(pt.includes(a)||at[a])?this.safetyRow({},t):e==="media_player"?this.player({},t):e==="vacuum"?this.robotRow(t,this._page()):e==="input_datetime"&&s.attributes.has_date?this.taskRow(t):this.item(t):n`<div class="row">
        <span class="ri">${this.ic("mdi:help-circle-outline")}</span
        ><button class="grow" @click=${()=>this.info(t)}><b>${this.name(t)}</b><span>${i("Unavailable")}</span></button>
      </div>`}withOwn(t,e){let s=this._ownSections(t);if(this._edit)return n`${e}${this.ownEdit(t,s)}`;if(!s.length)return e;let a=this._ownOrder(t,s);return n`<div class="ownwrap">
      ${tt(a,o=>o.id,o=>o.id==="main"?n`<div>${e}</div>`:n`<div>${this.ownSection(o)}</div>`)}
    </div>`}_ownOrder(t,e){return this._ord("own-"+t,[{id:"main"},...e],s=>s.id)}ownEdit(t,e=this._ownSections(t)){let s=o=>this._look={section:o.id,name:o.name??"",icon:o.icon??""},a=t==="home";return n`<div class="ownedit">
      ${this.head(i("Own sections"),void 0,"mdi:playlist-plus")}
      ${e.length&&!a?this.sorter("own-"+t,this._ownOrder(t,e).map(o=>o.id==="main"?{id:"main",name:i("Everything else on this page")}:{id:o.id,name:o.name||i("Section"),edit:()=>s(o)}),o=>this._saveList("own-"+t,o)):f}
      ${e.map(o=>n`<div class="grp2">
            <div class="head">
              <h2>
                ${this.ic(o.icon||"mdi:shape-outline")}${o.name||i("Section")}<button
                  class="rnd pen"
                  aria-label="${i("Change {0}",o.name||i("Section"))}"
                  @click=${()=>s(o)}
                >
                  ${this.ic("mdi:pencil-outline")}
                </button>
              </h2>
              <button class="pill add" @click=${()=>this._pick={section:o.id,title:i("Add to {0}",o.name||i("Section"))}}>
                ${this.ic("mdi:plus")}${i("Add")}
              </button>
            </div>
            ${o.items.length?this.sorter("items-"+o.id,o.items.filter(r=>this.st(r)).map(r=>({id:r,name:this.name(r),sub:this.areaName(r)})),r=>this._setSection(o.id,{items:r}),r=>n`<button
                        class="rnd"
                        aria-label="${i("Remove")} ${this.name(r)}"
                        @click=${()=>this._setSection(o.id,{items:o.items.filter(l=>l!==r)})}
                      >
                        ${this.ic("mdi:close")}
                      </button>`):n`<p class="hint lead">${i("No devices yet.")}</p>`}
          </div>`)}
      <button class="pill add wide" @click=${()=>this._look={section:`${t}|${Date.now().toString(36)}`,name:"",icon:"",fresh:!0}}>
        ${this.ic("mdi:plus")}${i("Add section")}
      </button>
    </div>`}lookDialog(){let t=this._look;if(!t)return f;let e=()=>this._look=null,s=r=>this._look={...this._look,...r},a=()=>{let{name:r,icon:l}=this._look,c={name:r.trim(),icon:(l??"").trim()};if(t.section){if(!c.name)return;this._setSection(t.section,c)}else t.room?this._setPref({roomIcons:{...this._pref?.roomIcons,[t.room]:c.icon}}):this._setPref({headings:{...this._pref?.headings,[t.heading]:c.name||c.icon?c:{}}});e(),t.fresh&&(this._pick={section:t.section,title:i("Add to {0}",c.name)})},o=t.
fresh?i("New section"):t.room?t.room:t.section?i("Change section"):t.orig;return n`<div class="scrim" @click=${e} @keydown=${r=>r.key==="Escape"&&e()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label=${o} @click=${r=>r.stopPropagation()}>
        <header>
          <span class="an"><b>${o}</b></span
          ><button class="rnd" aria-label="${i("Close")}" @click=${e}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${t.room?f:n`<label class="fe"
                  ><span>${i("Name")}</span
                  ><input
                    type="text"
                    autocomplete="off"
                    enterkeyhint="done"
                    placeholder=${t.orig??i("For example Garden or Pets")}
                    .value=${t.name}
                    @input=${r=>s({name:r.target.value})}
                    @keydown=${r=>r.key==="Enter"&&a()}
                /></label>`}
          ${this.iconField(t.icon,t.from,r=>s({icon:r}))}
          ${t.room?n`<p class="ak">${i("The name of the room is the name of the area in Home Assistant.")}</p>`:f}
          <span class="kn2"
            >${t.section&&!t.fresh?n`<button
                    class="pill"
                    @click=${()=>{let r=this._pref.sections[t.section];this._setSection(t.section,null),e(),this._toast(i("The section was removed"),void 0,()=>this._setSection(t.section,r))}}
                  >
                    ${this.ic("mdi:delete-outline")}${i("Remove")}
                  </button>`:n`<button class="pill" @click=${e}>${i("Cancel")}</button>`}<button class="pill pri" ?disabled=${!!t.section&&!t.name.trim()} @click=${a}>${t.fresh?i("Next"):i("Save")}</button></span
          >
        </section>
      </section>
    </div>`}iconField(t,e,s){this._loadIconPicker();let a=!!customElements.get("ha-icon-picker");return n`<div class="fe">
      <span>${i("Icon")}</span>
      ${a?n`<ha-icon-picker
              .hass=${this._hass}
              .value=${t||""}
              .placeholder=${e??""}
              @value-changed=${o=>{o.stopPropagation(),s(o.detail.value??"")}}
            ></ha-icon-picker>`:n`<span class="icf"
              >${this.ic(/^[\w-]+:[\w-]+$/.test(t??"")?t:e??"mdi:shape-outline")}<input
                type="text"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder=${e??"mdi:flower"}
                aria-label="${i("Icon")}"
                .value=${t??""}
                @change=${o=>s(o.target.value.trim())}
            /></span>`}
      <div class="icg" role="group" aria-label="${i("Suggestions")}">
        ${Ti.map(o=>n`<button aria-pressed=${t===o} aria-label=${o.slice(4)} @click=${()=>s(t===o?"":o)}>${this.ic(o)}</button>`)}
      </div>
    </div>`}async _loadIconPicker(){if(!(this._iconLoad||customElements.get("ha-icon-picker"))){this._iconLoad=!0;try{if(await(await(await window.loadCardHelpers?.())?.createCardElement({type:"button",entity:Object.keys(this._hass.states)[0]}))?.constructor.getConfigElement?.(),!customElements.get("ha-icon-picker")&&customElements.get("ha-selector")){let s=document.createElement("ha-selector");s.hass=this._hass,s.selector={icon:{}},s.style.display="none",this.renderRoot.append(s),await Promise.race(
[customElements.whenDefined("ha-icon-picker"),new Promise(a=>setTimeout(a,3e3))]),s.remove()}}catch(t){console.warn("husly: the icon picker of Home Assistant is not available",t)}this.requestUpdate()}}empty(t){return n`<p class="empty">${t}</p>`}light(t){let e=this.st(t),s=this._dragLight?.e===t?this._dragLight.v:re(e),a=s>0,o=this._dimmable(e);return n`<div
      class="light ${a?"on":""} ${this._dragLight?.e===t?"drag":""}"
      style="--v:${s}%"
      @pointerdown=${r=>this._down(r,t)}
      role=${o?"slider":f}
      tabindex=${o?0:f}
      aria-label=${this.name(t)}
      aria-valuenow=${o?s:f}
      aria-valuemin=${o?0:f}
      aria-valuemax=${o?100:f}
      @keydown=${r=>{if(r.target!==r.currentTarget||!o)return;let l={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[r.key];l&&(r.preventDefault(),this._bright(t,Math.min(100,Math.max(0,s+l))))}}
    >
      <button class="ico" aria-label="${i("Turn {0} {1}",a?i("off"):i("on"),this.name(t))}" @click=${()=>this.call("light","toggle",{},t)}>
        ${this.ic(this._ownIcon(t)??e.attributes.icon??(a?"mdi:lightbulb-on":"mdi:lightbulb-off-outline"))}
      </button>
      <button class="txt" @click=${()=>Date.now()-(this._noClick??0)>300&&this.info(t)}>
        <b>${this.name(t)}</b><span>${a?o?s+et():i("On"):i("Off")}</span>
      </button>
    </div>`}_openAll(t){let e=Date.now(),s=this._c.blind_partial??75;this._taps=e-(this._tapT??0)<900?this._taps+1:1,this._tapT=e;let a=this._taps===1?s:this._taps===3?100:null;if(a==null)return;a===100&&(this._taps=0);let o=t.filter(l=>(this.st(l).attributes.supported_features??0)&4),r=t.filter(l=>!o.includes(l));o.length&&this.call("cover","set_cover_position",{position:a},o),r.length&&this.call("cover","open_cover",{},r),this._toast(a===100?i("Opening the blinds fully"):i("Opening the blinds \
to {0}%",a))}cover(t,e){let s=this.st(t),a=s.attributes.current_position,o=this._size!=="l"&&!!((s.attributes.supported_features??0)&4),r="g"+t;return n`<div class="row">
        <button class="ri ${s.state==="open"?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(s.state==="closed"?"mdi:roller-shade-closed":"mdi:roller-shade"))}</button
        ><button class="grow" aria-expanded=${o?this._expanded===r:f} @click=${()=>o?this._toggleExpanded(r):this.info(t)}>
          <b>${e??this.name(t)}</b
          ><span>${s.state==="open"&&a!=null&&a<100?i("{0}% open",a):At[s.state]??s.state}${o?this._chevron(r):f}</span>
        </button>
        <div class="seg">
          ${[["open_cover","mdi:chevron-up",i("Open|verb")],["stop_cover","mdi:stop",i("Stop")],["close_cover","mdi:chevron-down",i("Close")]].map(([l,c,h])=>n`<button aria-label="${h} ${this.name(t)}" @click=${()=>this.call("cover",l,{},t)}>${this.ic(c)}</button>`)}
        </div>
      </div>
      ${o&&this._expanded===r?n`<div class="expanded">
              ${this._blindWindow(t,e??this.name(t))}
              <p class="src">${i("Drag the blind to set its height.")}</p>
              <button class="link" @click=${()=>this.info(t)}>${i("More settings")} ${this.ic("mdi:chevron-right")}</button>
            </div>`:f}`}_dragCover(t,e,s,a){if(t.button)return;let o=t.currentTarget,r=o.getBoundingClientRect().height,l=t.clientY,c=!1,h=s;o.setPointerCapture(t.pointerId);let p=u=>{let m=u.clientY-l;!a||!c&&Math.abs(m)<5||(c=!0,h=Math.max(0,Math.min(100,Math.round((s-m/r*100)/5)*5)),this._coverDrag={e,p:h})},d=u=>{if(["pointermove","pointerup","pointercancel"].forEach((m,_)=>o.removeEventListener(m,_?d:p)),!c){u.type==="pointerup"&&this.info(e);return}u.type==="pointerup"&&h!==s?(this.call("c\
over","set_cover_position",{position:h},e),setTimeout(()=>this._coverDrag=null,1200)):this._coverDrag=null};o.addEventListener("pointermove",p),o.addEventListener("pointerup",d),o.addEventListener("pointercancel",d)}_blindWindow(t,e){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),o=this._coverDrag?.e===t?this._coverDrag.p:a,r=!!((s.attributes.supported_features??0)&4);return n`<div
      class="vin ${this._coverDrag?.e===t?"drag":""}"
      role="slider"
      tabindex="0"
      aria-label="${i("{0}, position",e)}"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${o}
      aria-valuetext="${i("{0} percent open",o)}"
      @pointerdown=${l=>this._dragCover(l,t,a,r)}
      @keydown=${l=>{let c={ArrowUp:10,ArrowDown:-10}[l.key];l.key==="Enter"?this.info(t):c&&r&&(l.preventDefault(),this.call("cover","set_cover_position",{position:Math.max(0,Math.min(100,a+c))},t))}}
    >
      <i style="height:${100-o}%">${r?n`<u>${this.ic("mdi:unfold-more-horizontal")}</u>`:f}</i>
    </div>`}blindTile(t,e){let s=this.st(t),a=s.attributes.current_position??(s.state==="closed"?0:100),o=this._coverDrag?.e===t?this._coverDrag.p:a;return n`<div class="card gf">
      ${this._blindWindow(t,e)}
      <div class="gn">
        <b>${e}</b><span>${o!==a?i("To {0}%",o):s.state==="open"&&a<100?i("{0}% open",a):At[s.state]??s.state}</span>
      </div>
      <div class="seg">
        ${[["open_cover","mdi:chevron-up",i("Open|verb")],["stop_cover","mdi:stop",i("Stop")],["close_cover","mdi:chevron-down",i("Close")]].map(([r,l,c])=>n`<button aria-label="${c} ${e}" @click=${()=>this.call("cover",r,{},t)}>${this.ic(l)}</button>`)}
      </div>
    </div>`}blinds(t,e,s){let a=this._c,o=a.blind_partial??75;return n`<div class="gx">
      ${e.length?n`<section style="flex:${e.length} 1 ${Math.min(e.length,4)*212}px">
              ${this.head(i("Blinds"),n`<div class="tools">
                  <button
                    class="pill"
                    aria-label="${i("Open all blinds to {0} percent. Tap three times to open fully.",o)}"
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
              <div class="gg">${e.map(r=>this.blindTile(r,s(r)))}</div>
              <p class="src">${i("Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.",o)}</p>
            </section>`:f}${t.length?n`<section style="flex:${t.length} 1 ${Math.min(t.length,4)*212}px;max-width:${t.length*360}px">
              ${this.head(i("Outdoor shades"),void 0,"mdi:weather-sunny")}
              <div class="gg">${t.map(r=>this.blindTile(r,this.name(r)))}</div>
            </section>`:f}
    </div>`}_heatKey(t){return this._heatDay?`${t}|${this._heatDay}`:t}async _loadHeat(t){let e=this._heatDay??0,s=d=>e?`${d}|${e}`:d,a=Date.now()-e*864e5;if(this._heatLoadedAt??={},t=t.filter(d=>Date.now()-(this._heatLoadedAt[s(d)]??0)>3e5),this._heatLoading||!t.length)return;this._heatLoading=!0,t.forEach(d=>this._heatLoadedAt[s(d)]=Date.now()),await null;let o=t.map(d=>this._watt(d)).filter(Boolean),r=a-864e5,l={},c=d=>typeof d=="number"?d<1e11?d*1e3:d:+new Date(d),[h,p]=await Promise.all([this.
_hass.callWS({type:"history/history_during_period",start_time:new Date(r).toISOString(),end_time:new Date(a).toISOString(),entity_ids:t,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).catch(d=>(console.warn("husly: could not load climate history",d),{})),o.length?this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(a).toISOString(),statistic_ids:o,period:"hour",types:["mean"]}).catch(()=>({})):{}]);for(let d of t){let u=x(
h?.[d]).map($=>({t:Math.max(r,c($.lu??$.lc??$.last_updated)),a:$.a??$.attributes??{}})),m=new Map,_=[];u.forEach($=>{let w=Number($.a.current_temperature);if($.a.current_temperature==null||Number.isNaN(w))return;let k=Math.floor(($.t-r)/6e5),b=m.get(k)??[0,0];m.set(k,[b[0]+w,b[1]+1])}),u.forEach(($,w)=>{let k=$.a.hvac_action;if(!["heating","cooling","preheating"].includes(k))return;let b=u[w+1]?.t??a,z=_.at(-1);z&&z.g===k&&$.t-z.b<1e3?z.b=b:_.push({a:$.t,b,g:k})});let g=x(p?.[this._watt(d)]).filter(
$=>$.mean!=null).map($=>[c($.start),$.mean]);l[s(d)]={start:r,end:a,temp:[...m].sort(($,w)=>$[0]-w[0]).map(([$,[w,k]])=>[r+($+.5)*6e5,w/k]),target:u.filter($=>$.a.temperature!=null).map($=>[$.t,Number($.a.temperature)]).filter(($,w,k)=>!w||k[w-1][1]!==$[1]),active:_,watt:g,kwh:g.length?g.reduce(($,w)=>$+w[1],0)/1e3:null}}this._heatHistory={...this._heatHistory,...l},this._heatLoading=!1,this.requestUpdate()}_watt(t){return x(this._c.devices).find(e=>e.switch===t)?.power}heatChart(t,e){if(!e)return n`<div class="wait">${i(
"Loading history.")}</div>`;if(e.temp.length<2)return n`<div class="wait">${i("No history stored for this day.")}</div>`;let s=[...e.temp.map(k=>k[1]),...e.target.map(k=>k[1])],a=Math.floor(Math.min(...s)),o=Math.ceil(Math.max(...s));o-a<2&&(o++,a=o-a<2?a-1:a);let r=k=>(k-e.start)/(e.end-e.start)*100,l=k=>100-(k-a)/(o-a)*100,c=Math.max(...e.watt.map(k=>k[1]),1),h=[];for(let k=0;k<e.target.length;k++){let[b,z]=e.target[k];h.push(`${r(b).toFixed(2)},${l(z).toFixed(1)}`,`${r(e.target[k+1]?.[0]??e.end).
toFixed(2)},${l(z).toFixed(1)}`)}let p=[],d=new Date(e.start);d.setMinutes(0,0,0);for(let k=0;k<26;k++)d.setHours(d.getHours()+1),d.getHours()%6===0&&+d<e.end&&p.push([r(+d),St(d.getHours())]);let u=this._heatCursor,m=u==null?null:(()=>{let k=e.start+u*(e.end-e.start),b=e.temp.reduce((T,R)=>Math.abs(R[0]-k)<Math.abs(T[0]-k)?R:T),z=e.target.filter(T=>T[0]<=k).at(-1),S=e.watt.find(T=>k>=T[0]&&k<T[0]+36e5),C=new Date(k);return{n:Math.abs(b[0]-k)<36e5?b:null,m:z,w:S,running:!e.watt.length&&e.active.
some(T=>k>=T.a&&k<=T.b),kl:`${kt(C.getHours(),C.getMinutes())}`}})(),_=k=>{let b=k.currentTarget.getBoundingClientRect();this._heatCursor=Math.min(1,Math.max(0,(k.clientX-b.left)/b.width)),this.requestUpdate()},g=()=>{this._heatCursor=null,this.requestUpdate()},$=k=>{let b={ArrowRight:1,ArrowLeft:-1}[k.key];b?(k.preventDefault(),this._heatCursor=Math.min(1,Math.max(0,(this._heatCursor??1)+b/96)),this.requestUpdate()):k.key==="Escape"&&g()},w=m&&[i("{0}",m.kl),m.n&&`${N(m.n[1])}°`,m.m&&i("target\
 {0}°",N(m.m[1],m.m[1]%1?1:0)),m.w&&`${N(m.w[1],0)} W`,m.running&&i("running")].filter(Boolean);return n`<div class="kg">
      <div class="ky"><em>${o}°</em><em>${a}°</em></div>
      <div
        class="kp"
        role="slider"
        tabindex="0"
        aria-label="${i("Temperature over time")}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${Math.round((u??1)*100)}
        aria-valuetext=${w?w.join(", "):i("Use the arrow keys to read values")}
        @pointerdown=${_}
        @pointermove=${_}
        @pointerleave=${k=>k.pointerType==="mouse"&&g()}
        @pointercancel=${g}
        @blur=${g}
        @keydown=${$}
      >
        ${e.watt.length?e.watt.map(([k,b])=>n`<i style="left:${Math.max(0,r(k))}%;width:${Math.max(.5,36e5/864e5*100-.6)}%;height:${b/c*45}%"></i>`):e.active.map(k=>n`<s class=${k.g} style="left:${r(k.a)}%;width:${Math.max(.3,r(k.b)-r(k.a))}%"></s>`)}<svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            class="ar"
            points="${r(e.temp[0][0]).toFixed(2)},100 ${e.temp.map(k=>`${r(k[0]).toFixed(2)},${l(k[1]).toFixed(1)}`).join(" ")} ${r(e.temp.at(-1)[0]).toFixed(2)},100"
          />
          <polyline class="ml" points=${h.join(" ")} />
          <polyline class="tp" points=${e.temp.map(k=>`${r(k[0]).toFixed(2)},${l(k[1]).toFixed(1)}`).join(" ")} /></svg
        >${m?n`<b class="kv1" style="left:${u*100}%"></b>${m.n?n`<b class="kpt" style="left:${u*100}%;top:${l(m.n[1])}%"></b>`:f}`:f}
      </div>
      <div class="kx">
        ${m?n`<p style="left:${u*100}%;transform:translateX(${-u*100}%)">${w.map((k,b)=>n`<span class=${b===1&&m.n?"t":""}>${k}</span>`)}</p>`:p.map(([k,b])=>n`<span style="left:${k}%">${b}</span>`)}
      </div>
    </div>`}heatLegend(){let t=this._heatDay??0,e=o=>()=>{this._heatDay=Math.min(9,Math.max(0,t+o)),this._heatCursor=null,this.requestUpdate()},s=new Date(Date.now()-t*864e5),a=t?i("24 hours to {0} {1}",s.toLocaleDateString(q(),{weekday:"short",day:"numeric",month:"short"}).replace(/\./g,"").replace(/^(\S+) (\d+)/,"$1 $2."),it(s.getHours())):i("Last 24 hours");return n`<div class="kl">
      <span class="tp"><i></i>${i("Temperature")}</span><span class="ml"><i></i>${i("Target")}</span
      ><span class="wt2"><i></i>${i("Power or running")}</span>
      <div class="kd">
        <button aria-label="${i("Previous day")}" ?disabled=${t>=9} @click=${e(1)}>${this.ic("mdi:chevron-left")}</button
        ><em aria-live="polite">${a}</em
        ><button aria-label="${i("Next 24 hours")}" ?disabled=${!t} @click=${e(-1)}>${this.ic("mdi:chevron-right")}</button>
      </div>
    </div>`}_heatFacts(t){let e=this._heatHistory?.[this._heatKey(t)],s=t===this._c.main_climate,a=s?this.val(this._c.outdoor_temperature):null,o=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null,r=this._heatDay?i("This day"):i("Last 24 h"),l=e&&!e.watt.length?e.active.reduce((h,p)=>h+p.b-p.a,0)/6e4:0,c=s||this._size!=="l"?x(e?.temp).map(h=>h[1]):[];return[a!=null&&[i("Outside"),`${N(a,0)}°`],c.length>1&&[i("Low and high"),`${N(Math.min(...c))}° / ${N(Math.max(...c))}°`],l>=1&&
[i("Runtime"),l>=60?i("{0} hours",N(l/60,1)):i("{0} min",N(l,0))],e?.kwh!=null&&[r,`${N(e.kwh,1)} kWh`],e?.kwh!=null&&o!=null&&!this._heatDay&&[i("Approx."),i("{0} {cur}",N(e.kwh*o,e.kwh*o<10?2:0))]].filter(Boolean)}_heatNumbers(t,e){let s=this.st(t)?.attributes.current_temperature;return n`<div class="kn"><strong>${s==null?"–":N(s)+"°"}</strong>${e.map(([a,o])=>n`<div><b>${o}</b><span>${a}</span></div>`)}</div>`}_toggleExpanded(t){this._expanded=this._expanded===t?null:t,this._heatCursor=null,
this.requestUpdate()}_heatExpanded(t){return this._size==="l"||this._expanded!=="v"+t?f:(this._loadHeat([t]),n`<div class="expanded">
      <div class="kn">${this._heatFacts(t).map(([e,s])=>n`<div><b>${s}</b><span>${e}</span></div>`)}</div>
      ${this.heatChart(t,this._heatHistory?.[this._heatKey(t)])}${this.heatLegend()}<button class="link" @click=${()=>this.info(t)}>
        ${i("More settings")} ${this.ic("mdi:chevron-right")}
      </button>
    </div>`)}_chevron(t){return this._size==="l"?f:n`<i class="pil ${this._expanded===t?"flipped":""}">${this.ic("mdi:chevron-down")}</i>`}heatCard(t,e,s){let a=this.ok(t);if(!a)return f;let o=a.attributes,r=a.state==="off",l=t===this._c.main_climate,c={heating:i("Heating|action"),preheating:i("Heating|action"),cooling:i("Cooling"),defrosting:i("Defrosting")}[o.hvac_action],h=this._heatHistory?.[this._heatKey(t)],p=this.val(this._watt(t)),d=this._temp[t]??o.temperature,u=this._heatFacts(t),m={Auto:i(
"Auto"),Low:i("Low"),LowMid:i("Medium low"),Mid:i("Medium"),HighMid:i("Medium high"),High:i("High"),none:i("Normal"),quiet:i("Quiet"),powerful:i("Powerful"),heat_8_15:i("Frost protection"),eco:i("Eco"),boost:i("Powerful"),away:i("Away"),auto:i("Auto"),low:i("Low"),medium:i("Medium"),high:i("High")},_=($,w,k,b,z,S)=>w.length>1&&k!=null?n`<label title=${$}
              >${this.ic(S)}<select aria-label="${$}, ${e}" @change=${C=>this.call("climate",b,{[z]:C.target.value},t)}>
                ${w.map(C=>n`<option value=${C} ?selected=${C===k}>${m[C]??C}</option>`)}
              </select></label
            >`:f,g=l?[...x(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),a.state].filter(($,w,k)=>nt[$]&&k.indexOf($)===w&&(x(o.hvac_modes).includes($)||$===a.state)):[];return n`<section class="card vkk ${l?"main":""}">
      <div class="vs">
        <div class="row">
          <button
            class="ri ${c===i("Heating|action")?"hot":c===i("Cooling")?"cold":""}"
            aria-label="${i("{0} in Home Assistant",this.name(t))}"
            @click=${()=>this.info(t)}
          >
            ${this.ic(c===i("Heating|action")?"mdi:fire":c===i("Cooling")?"mdi:snowflake":l?"mdi:heat-pump-outline":/varmekab|gulvvarme|floor heating|heating cable/i.test(`${s} ${e}`)?"mdi:heating-coil":"mdi:radiator")}</button
          ><button class="grow" @click=${()=>this.info(t)}>
            <b>${e}</b
            ><span class=${c===i("Heating|action")?"hot":""}
              >${r?i("Off"):c??i("Idle|heating")}${p>=1?`, ${N(p,0)} W`:""}</span
            >
          </button>
          ${r||d==null?n`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${i("Turn on")}</button>`:n`<div class="step"><button aria-label="${i("Lower temperature, {0}",e)}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(d,d%1?1:0)}°</b><button aria-label="${i("Raise temperature, {0}",e)}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
        </div>
        ${l?n`<div class="kv">
                <div class="km" role="group" aria-label="${i("Operating mode")}">
                  ${g.map($=>n`<button aria-pressed=${a.state===$} aria-label=${nt[$][0]} title=${nt[$][0]} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:$},t)}>${this.ic(nt[$][1])}<span>${nt[$][0]}</span></button>`)}
                </div>
                ${_(i("Fan"),x(o.fan_modes),o.fan_mode,"set_fan_mode","fan_mode","mdi:fan")}${_(i("Program"),x(o.preset_modes),o.preset_mode,"set_preset_mode","preset_mode","mdi:tune-variant")}
              </div>`:f}
        ${this._heatNumbers(t,u)}
      </div>
      <div class="vg">${this.heatChart(t,h)}</div>
    </section>`}heater(t,e,s){let a=this.st(t),o=a.attributes,r=a.state==="off",l=o.hvac_action==="heating";return n`<div class="row">
        <button class="ri ${l?"hot":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(l?"mdi:fire":e?"mdi:heating-coil":r?"mdi:radiator-off":"mdi:radiator"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?f:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${s??(e?this.cableName(t):this.heaterName(t))}</b
          ><span class=${l?"hot":""}
            >${r?i("Off"):l?i("Heating|action"):nt[a.state]?.[0]??a.state}${o.current_temperature!=null?i(", now {0}°",N(o.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${r||o.temperature==null?n`<button class="pill" @click=${()=>this.call("climate","turn_on",{},t)}>${this.ic("mdi:power")}${i("Turn on")}</button>`:n`<div class="step"><button aria-label="${i("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(this._temp[t]??o.temperature,(this._temp[t]??o.temperature)%1?1:0)}°</b><button aria-label="${i("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      ${this._heatExpanded(t)}`}dial(t){let e=this.ok(t);if(!e)return f;let s=e.attributes,a=e.state==="off",o=this._temp[t]??s.temperature,r={heating:i("Heating|action"),preheating:i("Heating|action"),cooling:i("Cooling"),defrosting:i("Defrosting")}[s.hvac_action],l=r===i("Heating|action"),c=r===i("Cooling"),h=[...x(this._c.heat_pump_modes??["off","heat_cool","auto","heat","cool"]),e.state].filter((p,d,u)=>nt[p]&&u.indexOf(p)===d&&(x(s.hvac_modes).includes(p)||p===e.state));return n`<section class="card hp">
      <div class="row">
        <button class="ri ${l?"hot":c?"cold":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(l?"mdi:fire":c?"mdi:snowflake":"mdi:heat-pump-outline"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size==="l"?f:this._expanded==="v"+t}
          @click=${()=>this._size==="l"?this.info(t):this._toggleExpanded("v"+t)}
        >
          <b>${this.name(t)}</b
          ><span class=${l?"hot":""}
            >${a?i("Off"):r??i("Idle|heating")}${s.current_temperature!=null?i(", now {0}°",N(s.current_temperature)):""}${this._chevron("v"+t)}</span
          >
        </button>
        ${a||o==null?f:n`<div class="step"><button aria-label="${i("Lower temperature")}" @click=${()=>this.setTemp(t,-1)}>${this.ic("mdi:minus")}</button><b>${N(o,o%1?1:0)}°</b><button aria-label="${i("Raise temperature")}" @click=${()=>this.setTemp(t,1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      <div class="hpm" role="group" aria-label="${i("Operating mode")}">
        ${h.map(p=>n`<button aria-pressed=${e.state===p} @click=${()=>this.call("climate","set_hvac_mode",{hvac_mode:p},t)}>${this.ic(nt[p][1])}${nt[p][0]}</button>`)}
      </div>
      ${this._heatExpanded(t)}
    </section>`}spark(t,e=""){let s=this._hist[t];if(!s||s.length<3)return f;let a=Date.now()-864e5,o=s.map(d=>d[1]),r=Math.min(...o),l=Math.max(...o),c=Math.max(l-r,1),h=Math.ceil(s.length/60),p=s.filter((d,u)=>u%h===0||u===s.length-1).map(([d,u])=>`${Math.max(0,(d-a)/864e5*100).toFixed(1)},${(26-(u-r)/c*22).toFixed(1)}`);return n`<svg class="spark ${e}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points=${p.join(" ")} /></svg>`}spark2(t){let e=(s,a)=>{let o=this.
_hist[s];if(!o||o.length<3)return f;let r=Date.now()-864e5,l=o.map(d=>d[1]),c=Math.min(...l),h=Math.max(Math.max(...l)-c,1),p=Math.ceil(o.length/60);return xe`<polyline class=${a} points=${o.filter((d,u)=>u%p===0||u===o.length-1).map(([d,u])=>`${Math.max(0,(d-r)/864e5*100).toFixed(1)},${(32-(u-c)/h*28).toFixed(1)}`).join(" ")} />`};return n`<svg class="spark duo2" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
      ${e(t.humidity,"hum")}${e(t.temperature,"tmp")}
    </svg>`}hours(t){let e=this.ok(this._c.electricity_price)?.attributes[t];if(!Array.isArray(e))return[];let s=new Map;return e.forEach(a=>{if(typeof a.value!="number")return;let o=new Date(a.start).getHours();s.set(o,[...s.get(o)??[],a.value])}),[...s].sort((a,o)=>a[0]-o[0]).map(([a,o])=>({h:a,v:o.reduce((r,l)=>r+l,0)/o.length}))}cheapest(t,e=3){let s;for(let a=0;a+e<=t.length;a++){let o=t.slice(a,a+e);if(o[e-1].h-o[0].h!==e-1)continue;let r=o.reduce((l,c)=>l+c.v,0)/e;(!s||r<s.s)&&(s={s:r,a:o[0].
h,b:o[e-1].h+1})}return s}bars(t,e,s){let a=Math.max(...t.map(b=>b.v)),o=Math.max(...t.map(b=>b.v+(b.g??0))),r=a-Math.min(...t.map(b=>b.v))<.005,l=Math.min(...t.map(b=>b.v)),c=[.1,.2,.25,.5,1,2,5,10].find(b=>Math.max(o,.05)/b<=4)??20,h=Math.max(c,Math.ceil(o/c-1e-9)*c),p=new Date().getHours(),d=r?null:this.cheapest(e?t.filter(b=>b.h>=p):t),u=e?"t":"m",m=t.find(b=>b.v===a),_=t.find(b=>b.v===l),g=t.find(b=>this._sel?.k===u&&b.h===this._sel.h)??(e?t.find(b=>b.h===p):m)??t[0],$=b=>{let z=b.currentTarget.
getBoundingClientRect(),S=Math.min(t.length-1,Math.max(0,Math.floor((b.clientX-z.left)/z.width*t.length)));this._sel={k:u,h:t[S].h}},w=b=>{let z={ArrowRight:1,ArrowLeft:-1}[b.key],S=t.indexOf(g)+(z??0);z&&t[S]&&(b.preventDefault(),this._sel={k:u,h:t[S].h})},k=Array.from({length:Math.round(h/c)+1},(b,z)=>z*c);if(s){let b=this._sel?.k===u,z=o>a+.005?this.scheme()==="norgespris"?i("Norgespris"):i("electricity support"):null,S=t.find(T=>T.h===p)??g,C=b?[[i("{0} to {1}",it(g.h),it(g.h+1)),i("{0} {cur\
}",N(g.v,2))],[i("Spot price"),i("{0} {cur}",N(g.spot,2))]]:r?[[i("Spot price now"),i("{0} {cur}",N(S.spot,2))],z&&[i("{0} covers",z),i("{0} {cur}",N(S.g,2))]]:[[i("Lowest, {0}",it(_.h)),i("{0} {cur}",N(l,2))],[i("Highest, {0}",it(m.h)),i("{0} {cur}",N(a,2))]];return n`<div class="mt">
          ${s}
          <div class="mf" aria-live="polite">${C.filter(Boolean).map(([T,R])=>n`<div><span>${T}</span><b>${R}</b></div>`)}</div>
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
            aria-valuetext="${i("{0}: {1} {cur}",it(g.h),N(g.v,2))}"
            @keydown=${w}
            @pointerdown=${$}
            @pointermove=${T=>(T.buttons||T.pointerType==="mouse")&&$(T)}
            @pointerleave=${T=>{T.pointerType==="mouse"&&(this._sel=null)}}
          >
            ${t.map(T=>n`<i class="${T.h<p?"past":""} ${d&&T.h>=d.a&&T.h<d.b?"cheap":""} ${T===g?"sel":""}">${T.g?n`<s style="height:${T.g/o*100}%"></s>`:f}<u style="height:${Math.max(3,T.v/o*100)}%"></u></i>`)}
          </div>
          <div class="axis">${t.map(T=>n`<span>${T.h%6===0?St(T.h):""}</span>`)}</div>
        </div>
        <div class="mn">
          ${d?n`<p><i class="dot"></i>${i("Cheapest {0} to {1}, {2} {cur}",it(d.a),it(d.b),N(d.s,2))}</p>`:r?n`<p>${i("Same price all day")}</p>`:f}${z?n`<p><i class="dot gh"></i>${i("Covered by")} ${z}</p>`:f}
        </div>`}return n`<div class="read" aria-live="polite">
        <span>${e&&g.h===p?i("Now, "):""}${i("from {0} to",it(g.h))} ${it(g.h+1)}</span
        ><b>${g.g?n`<em>${i("spot")} ${N(g.spot,2)}</em>`:f}${yt(N(g.v,2))}</b>
      </div>
      <div class="plot">
        <div class="grid">
          ${k.map(b=>n`<span style="bottom:${b/h*100}%"><em>${N(b,c===.25?2:c<1?1:0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label="${i("Electricity price per hour")}"
          aria-valuemin=${t[0].h}
          aria-valuemax=${t.at(-1).h}
          aria-valuenow=${g.h}
          aria-valuetext="${i("{0}: {1} {cur}",it(g.h),N(g.v,2))}"
          @keydown=${w}
          @pointerdown=${$}
          @pointermove=${b=>(b.buttons||b.pointerType==="mouse")&&$(b)}
        >
          ${t.map(b=>n`<i class="${e&&b.h<p?"past":""} ${d&&b.h>=d.a&&b.h<d.b?"cheap":""} ${b===g?"sel":""}">${b.g?n`<s style="height:${b.g/h*100}%"></s>`:f}<u style="height:${Math.max(2,b.v/h*100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${t.map(b=>n`<span>${b.h%6===0?St(b.h):""}</span>`)}</div>
      ${r?f:n`<div class="facts">
              <div><span>${i("Lowest")}</span><b>${yt(N(l,2))}</b><em>${i("at")} ${it(_.h)}</em></div>
              <div><span>${i("Highest")}</span><b>${yt(N(a,2))}</b><em>${i("at")} ${it(m.h)}</em></div>
              <div><span>${i("Average")}</span><b>${yt(N(t.reduce((b,z)=>b+z.v,0)/t.length,2))}</b></div>
            </div>`}
      ${d?n`<p class="note"><i class="dot"></i>${i("Cheapest{0} {1} to {2}, {3} {cur} on average",e?i(" ahead"):"",it(d.a),it(d.b),N(d.s,2))}</p>`:r?n`<p class="note">${i("Same price all day with Norgespris.")}</p>`:f}${o>a+.005?n`<p class="note"><i class="dot gh"></i>${i("Covered by")} ${this.scheme()==="norgespris"?i("Norgespris"):i("electricity support")}</p>`:f}`}power(t){let e=this.priceNow(),s=this.val(this._c.power),a=this.mine("raw_today"),o=this.scheme();if(!e&&s==null)return f;let r=e&&
[[i("Spot price"),e.spot],[o==="norgespris"?i("Norgespris, adjustment"):i("Electricity support"),e.adj],[i("Grid tariff"),e.gridCost],[i("Markup"),e.markup]].filter(([,p])=>Math.abs(p)>=5e-4),l=t?n`<button class="link" @click=${()=>this._go("energy")}>${i("Details")} ${this.ic("mdi:chevron-right")}</button>`:f,c=this._size==="l",h=n`<div class="nums">
      ${s==null?f:n`<button @click=${()=>this.info(this._c.power)}><strong>${N(s,0)}</strong><span>W</span></button>`}${e?n`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${N(e.v,2)}</strong><span>${ft()}/kWh</span></button>`:f}
    </div>`;return t?n`${c?this.head(i("Power now"),l,"mdi:lightning-bolt"):f}
        <section class="hero mini">
          ${c?f:n`<div class="heroTop"><span>${i("Power now")}</span>${l}</div>`}${a.length?this.bars(a,!0,h):h}
        </section>`:n`${c?this.head(i("Power now"),l,"mdi:lightning-bolt"):f}
      <section class="hero">
        ${c?f:n`<div class="heroTop"><span>${i("Power now")}</span>${l}</div>`}
        <div class="nums">
          ${s==null?f:n`<button @click=${()=>this.info(this._c.power)}><strong>${N(s,0)}</strong><span>W</span></button>`}${e?n`<button @click=${()=>this.info(this._c.electricity_price)}><strong>${N(e.v,2)}</strong><span>${ft()}/kWh</span></button>`:f}
        </div>
        ${e&&!t?n`<div class="brk">${r.map(([p,d])=>n`<div><span>${p}</span><b class=${d<0?"minus":""}>${d<0?"−":""}${yt(N(Math.abs(d),2))}</b></div>`)}</div>`:f}
        ${a.length?this.bars(a,!0):f}
      </section>`}get _norway(){return this._hass?.config?.country==="NO"}scheme(){return this._norway?this._pref?.energy?.scheme??"support":"none"}_setEnergy(t){this._setPref({energy:{...this._pref?.energy,...t}})}tariffs(){let t=x(this._pref?.energy?.grid_tariffs);return[...t,...x(this._c.grid_tariffs).filter(e=>!t.some(s=>s.from===e.from))].map(e=>({...e,energy:e.energy??0,tiers:x(e.tiers)})).sort((e,s)=>e.from<s.from?1:-1)}grid(t){let e=this.tariffs();return e.find(s=>t>=s.from)??e.at(-1)}_newTariff(){
let t=this.tariffs()[0]??{energy:0,tiers:this._norway?[5,10,15,20,25].map(s=>[s,0]):[]},e=s=>se("nb")?s.toFixed(2).replace(".",","):s.toFixed(2);this._tariffDraft={from:"",energy:e(t.energy*100),tiers:t.tiers.slice(0,5).map(([s,a])=>[s,e(a)])},this.requestUpdate()}_saveTariff(){let t=this._tariffDraft,e=this.tariffs()[0]??{name:i("Grid tariff"),tiers:[]},s=r=>{let l=String(r).replace(/\s/g,"").replace(",",".");return l!==""&&+l>=0?+l:NaN},a=s(t.energy),o=t.tiers.map(([r,l])=>[r,s(l)]);if(!/^\d{4}-\d\d-\d\d$/.
test(t.from))return this._toast(i("Choose the date the price is valid from"));if([a,...o.map(r=>r[1])].some(Number.isNaN))return this._toast(i("All prices must be numbers"));this._setEnergy({grid_tariffs:[...x(this._pref?.energy?.grid_tariffs).filter(r=>r.from!==t.from),{from:t.from,name:e.name,energy:a/100,tiers:[...o,...e.tiers.slice(5)]}]}),this._tariffDraft=null,this._toast(i("New grid tariff saved"))}gridTariffView(){let t=B(new Date),e=this.grid(t),s=this._tariffDraft,a=p=>p.split("-").reverse().
join("."),o=x(this._pref?.energy?.grid_tariffs),r=this.tariffs().filter(p=>p.from>t).reverse(),l=(p,d)=>{this._tariffDraft={...this._tariffDraft,[p]:d},this.requestUpdate()},c=(p,d,u,m)=>n`<label class="row"
          ><span class="grow"><b>${p}</b></span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${d} aria-label="${p}, ${u}" @input=${_=>m(_.target.value)} /><em>${u}</em></span
          ></label
        >`,h=(p,d)=>n`<div class="row">
        <span class="grow"><b>${d}</b><span>${p.name}${i(", from")} ${a(p.from)}</span></span
        ><span class="tag">${N(this.kwh(0,p.from>t?p.from:t).gridCost*100,2)} ${i("{sub}/kWh")}</span
        >${this.admin&&o.some(u=>u.from===p.from)?n`<button class="rnd" aria-label="${i("Delete grid tariff from {0}",a(p.from))}" @click=${()=>this.ask(i("Delete the grid tariff valid from {0}?",a(p.from)),i("Delete"),()=>this._setEnergy({grid_tariffs:o.filter(u=>u.from!==p.from)}))}>${this.ic("mdi:trash-can-outline")}</button>`:f}
      </div>`;return n`${this.head(i("Grid tariff"),this.admin&&!s?n`<button class="pill" @click=${()=>this._newTariff()}>${this.ic("mdi:plus")}${i("New price")}</button>`:void 0,"mdi:transmission-tower")}
      <div class="card contract">
        <div class="list">
          ${e&&e.from<=t?h(e,i("Current")):n`<div class="row">
                  <span class="grow"><b>${i("No grid tariff added")}</b><span>${i("Prices are shown without grid tariff.")}</span></span>
                </div>`}${r.map(p=>h(p,i("Upcoming")))}
        </div>
        ${s?n`<div class="newtariff">
                <p class="hint">
                  ${i("Enter the prices including VAT.")}${this._norway?i(" Consumption tax and the Enova fee are added automatically."):""}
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
                        @input=${p=>l("from",p.target.value)} /></span></label
                  >${c(i("Energy charge"),s.energy,i("{sub}/kWh"),p=>l("energy",p))}${s.tiers.map(([p,d],u)=>c(i("Tier {0} to {1} kW",u?s.tiers[u-1][0]:0,p),d,i("{cur}/month"),m=>l("tiers",this._tariffDraft.tiers.map((_,g)=>g===u?[p,m]:_))))}
                </div>
                <div class="both">
                  <button
                    class="pill"
                    @click=${()=>{this._tariffDraft=null,this.requestUpdate()}}
                  >
                    ${i("Cancel")}</button
                  ><button class="pill pri" @click=${()=>this._saveTariff()}>${i("Save")}</button>
                </div>
              </div>`:f}
      </div>`}kwh(t,e=B(new Date),s=this.scheme(e),a=0){let o=ze.find(d=>e>=d.from)??ze.at(-1),r=this.grid(e),l=a>=Oi,c=l||s==="none"?0:s==="norgespris"?o.norgespris-t:-.9*Math.max(0,t-o.threshold),h=r?r.energy+(this._norway?o.tax:0):0,p=(this._pref?.energy?.markup??0)/100;return{spot:t,adj:c,gridCost:h,markup:p,sum:t+c+h+p}}mine(t,e=0){let s=B(new Date,e),a=this._c.meter?this.val(`${this._c.meter}_monthuse`)??0:0;return this.hours(t).map(o=>{let r=this.kwh(o.v,s,void 0,a);return{...r,h:o.h,v:r.
sum,g:Math.max(0,-r.adj)}})}priceNow(){let t=new Date().getHours(),e=this.mine("raw_today").find(a=>a.h===t),s=this.val(this._c.electricity_price);return e??(s==null?null:(()=>{let a=this.kwh(s);return{...a,v:a.sum,g:Math.max(0,-a.adj)}})())}async _loadCost(){let{electricity_price:t,power:e}=this._c;if(!(!t||!e||this._costL||Date.now()-(this._costT??0)<6e5)){this._costL=!0,this._costT=Date.now();try{let s=new Date;s.setDate(1),s.setHours(0,0,0,0);let a=await this._hass.callWS({type:"recorder/sta\
tistics_during_period",start_time:s.toISOString(),statistic_ids:[t,e],period:"hour",types:["mean","state"]}),o=l=>typeof l=="number"?l:+new Date(l),r=new Map(x(a[t]).map(l=>[o(l.start),l.state??l.mean]));this._cost={from:+s,t:x(a[e]).map(l=>({d:new Date(o(l.start)),q:(l.mean??0)/1e3,p:r.get(o(l.start))})).filter(l=>l.p!=null)}}catch(s){console.warn("husly: could not load hourly usage",s),this._cost=null}this._costL=!1,this.requestUpdate()}}bill(t,e){let s=this._cost?.t;if(!s?.length||this._cost.
from<+new Date(new Date().getFullYear(),new Date().getMonth(),1))return null;let a={kwh:0,spot:0,adj:0,grid:0,markup:0},o=0;for(let c of s){let h=B(c.d),p=this.kwh(c.p,h,t??this.scheme(h),o);o+=c.q,!(e&&h!==e)&&(a.kwh+=c.q,a.spot+=c.q*p.spot,a.adj+=c.q*p.adj,a.grid+=c.q*p.gridCost,a.markup+=c.q*p.markup)}let r=Math.max(0,(this.val(`${this._c.meter}_dayuse`)??0)-s.filter(c=>B(c.d)===B(new Date)).reduce((c,h)=>c+h.q,0)),l=this.priceNow();if(l&&r<15){let c=this.kwh(l.spot,void 0,t,o);a.kwh+=r,a.spot+=
r*c.spot,a.adj+=r*c.adj,a.grid+=r*c.gridCost,a.markup+=r*c.markup}return a.sum=a.spot+a.adj+a.grid+a.markup,a}contract(){let t=this.scheme(),e=this._pref?.energy??{},s=!this.admin,a=r=>{let l=r.target.value.trim().replace(",",".");return l===""?null:Number.isFinite(+l)&&+l>=0?+l:void 0},o=(r,l,c)=>n`<label class="row"
        ><span class="grow"><b>${l}</b></span
        ><span class="inn"
          ><input
            type="text"
            inputmode="decimal"
            ?disabled=${s}
            placeholder="0"
            .value=${e[r]==null?"":String(e[r]).replace(".",se("nb")?",":".")}
            aria-label="${l}, ${c}"
            @change=${h=>{let p=a(h);if(p===void 0)return h.target.value=e[r]==null?"":String(e[r]).replace(".",se("nb")?",":"."),this._toast(i("Enter a number"));this._setEnergy({[r]:p})}}
          /><em>${c}</em></span
        ></label
      >`;return n`${this.head(i("Your electricity contract"),void 0,"mdi:file-document-outline")}
      <div class="card contract">
        ${this._norway?n`<div class="filter mini3" role="group" aria-label="${i("Government scheme")}">
                ${Object.entries(oe).map(([r,l])=>n`<button aria-pressed=${t===r} ?disabled=${s} @click=${()=>this._setEnergy({scheme:r})}>${l}</button>`)}
              </div>`:f}
        <div class="list">${o("markup",i("Markup"),i("{sub}/kWh"))}${o("fixed",i("Fixed fee"),i("{cur}/month"))}</div>
      </div>
      ${this.gridTariffView()}`}priceLevel(){let t=this.mine("raw_today"),e=this.priceNow()?.v;if(e==null||t.length<2)return null;let s=t.reduce((o,r)=>o+r.v,0)/t.length,a=.1*Math.abs(s);return e<=s-a?["low",i("cheap compared to the rest of the day")]:e>=s+a?["high",i("expensive compared to the rest of the day")]:["mid",i("about the same as today's average")]}pickups(t=0){let e=this._c,s=this._hass.states,a=B(new Date,t),o=a.split("-").reverse().join("."),r=(h,p)=>Array.isArray(h.pickup_days)?h.
pickup_days.some(d=>String(d).startsWith(a)):(h.formatted_date??p)===o,l=h=>/mat|food|organic|bio/i.test(h)?"mdi:food-apple":/papp|papir|paper|cardboard/i.test(h)?"mdi:package-variant":/plast/i.test(h)?"mdi:bottle-soda-outline":/glass|metal/i.test(h)?"mdi:bottle-wine-outline":"mdi:trash-can-outline",c=Object.keys(s).filter(h=>h.startsWith("sensor.")&&s[h].attributes.fraction_id!=null);return c.length?c.filter(h=>r(s[h].attributes,s[h].state)).sort((h,p)=>this._wasteRank(h)-this._wasteRank(p)).map(
h=>{let p=e.names?.[h]??s[h].attributes.fraction_name??this.name(h);return{e:h,name:p,picture:s[h].attributes.entity_picture??s[h].attributes.fraction_icon,icon:l(p)}}):e.pickups&&!t?this.byDomain("binary_sensor",h=>h.state==="on",e.pickups).map(h=>{let p=(e.names?.[h]??this.name(h)).replace(/^pickup[\s:_-]*/i,"");return{e:h,name:p,icon:l(p)}}):[]}_when(t){let e=Math.round((new Date(t+"T12:00")-new Date(B(new Date)+"T12:00"))/864e5);return e===0?i("Today"):e===1?i("Tomorrow"):e>1&&e<7?new Date(t+
"T12:00").toLocaleDateString(q(),{weekday:"long"}).replace(/^./,s=>s.toUpperCase()):new Date(t+"T12:00").toLocaleDateString(q(),{day:"numeric",month:"short"}).replace(/\.$/,"")}wimg(t){return t.picture&&!this._noImg?.has(t.picture)?n`<span class="rd"
          ><img
            src=${t.picture}
            alt=""
            @error=${()=>{(this._noImg??=new Set).add(t.picture),this.requestUpdate()}}
        /></span>`:this.ic(t.icon)}_wasteRank(t){let e=`${t} ${this.st(t)?.attributes.fraction_name??""}`,s=[/rest|residual|general/i,/mat|food|organic|bio/i,/papp|papir|paper|cardboard/i,/plast/i,/glass|metal/i].findIndex(a=>a.test(e));return s<0?9:s}waste(){let t=this._hass.states,e=B(new Date,new Date().getHours()>=18?1:0);return Object.keys(t).filter(s=>s.startsWith("sensor.")&&t[s].attributes.fraction_id!=null).map(s=>{let a=t[s].attributes,o=(Array.isArray(a.pickup_days)?a.pickup_days.map(
l=>String(l).slice(0,10)):[String(a.formatted_date??t[s].state).split(".").reverse().join("-")]).filter(l=>/^\d{4}-\d\d-\d\d$/.test(l)&&l>=e).sort(),r=this._c.names?.[s]??a.fraction_name??this.name(s);return{e:s,name:r,days:o,picture:a.entity_picture??a.fraction_icon,icon:"mdi:trash-can-outline"}}).sort((s,a)=>(s.days[0]??"9").localeCompare(a.days[0]??"9")||this._wasteRank(s.e)-this._wasteRank(a.e))}wasteDialog(){if(!this._wasteOpen)return f;let t=()=>{this._wasteOpen=!1},e=(a,o)=>new Date(a+"T1\
2:00").toLocaleDateString(q(),o),s=a=>a.replace(/^./,o=>o.toUpperCase());return n`<div class="scrim" @click=${t} @keydown=${a=>a.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${i("Waste collection")}" @click=${a=>a.stopPropagation()}>
        <header>
          <p>${i("Waste collection")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.waste().map(a=>{let o=a.days[0],r=o?Math.round((new Date(o+"T12:00")-new Date(B(new Date)+"T12:00"))/864e5):null;return n`<div class="row">
              <span class="tic">${this.wimg(a)}</span>
              <div class="grow"><b>${a.name}</b><span>${o?s(e(o,{weekday:"long",day:"numeric",month:"long"})):i("No date")}</span></div>
              ${r==null?f:n`<span class="when ${r<2?"near":""}">${r===0?i("Today"):r===1?i("Tomorrow"):i("In {0} days",r)}</span>`}
            </div>`})}
        </div>
      </div>
    </div>`}nextPickup(){for(let t=new Date().getHours()>=18?1:0;t<60;t++){let e=this.pickups(t);if(e.length)return{iso:B(new Date,t),P:e}}return null}mailDays(){let t=String(this._c.mail??"").replace(/_next_relative$|_relative$|_next$/,""),e=B(new Date),s=[t,t+"_next"].map(a=>this.ok(a)).filter(Boolean);return[...new Set(s.flatMap(a=>JSON.stringify([a.state,a.attributes]).match(/\b20\d\d-\d\d-\d\d\b/g)??[]))].filter(a=>a>=e).sort().slice(0,10)}mailDialog(){if(!this._mailOpen)return f;let t=()=>{
this._mailOpen=!1};return n`<div class="scrim" @click=${t} @keydown=${e=>e.key==="Escape"&&t()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${i("Mail delivery")}" @click=${e=>e.stopPropagation()}>
        <header>
          <p>${i("Mail delivery")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${t}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.mailDays().map(e=>{let s=new Date(e+"T12:00"),a=Math.round((s-new Date(B(new Date)+"T12:00"))/864e5);return n`<div class="row">
              <span class="ri ${a<2?"act":""}">${this.ic(a===0?"mdi:email":"mdi:email-outline")}</span>
              <div class="grow">
                <b>${s.toLocaleDateString(q(),{weekday:"long"}).replace(/^./,o=>o.toUpperCase())}</b
                ><span>${s.toLocaleDateString(q(),{day:"numeric",month:"long"})}</span>
              </div>
              <span class="when ${a<2?"near":""}">${a===0?i("Today"):a===1?i("Tomorrow"):i("In {0} days",a)}</span>
            </div>`})}
        </div>
      </div>
    </div>`}today(){let t=this._c,e=[],s=c=>c===i("Today")||c===i("Tomorrow"),a=(c,h,p,d,u,m)=>e.push(n`<button class="tl ${c}" aria-label=${u} @click=${m}><span class="tic">${h}</span><b>${p}</b></button>`);if(this.val(t.electricity_price)!=null){let c=this.priceLevel(),h=N(this.priceNow().v,2),p=this.scheme()==="norgespris";a(c?"p-"+c[0]:"",this.ic("mdi:lightning-bolt"),i("{0} {cur}",h),p?i("Norgespris"):c?{low:i("Cheap now"),mid:i("Normal price"),high:i("Expensive now")}[c[0]]:i("Per kWh"),i(
"Electricity {0} {cur} per kilowatt hour{1}",h,p?i(", Norgespris"):c?`, ${c[1]}`:""),()=>this._go("energy"))}let o=this.ok(t.mail);if(o){let c=this.ok(String(t.mail).replace(/_relative$/,""))?.state,h=/^\d{4}-\d\d-\d\d/.test(c??"")?this._when(c.slice(0,10)):o.state;a(s(h)?"near":"",this.ic(h===i("Today")?"mdi:email":"mdi:email-outline"),h,i("Mail"),i("Next mail: {0}",h),()=>this.mailDays().length?this._mailOpen=!0:this.info(t.mail))}let r=this.nextPickup();if(r){let c=this._when(r.iso),h=r.P.map(
d=>d.name.toLowerCase()),p=h.length>1?h.slice(0,-1).join(", ")+i(" and ")+h.at(-1):h[0];a(`waste ${s(c)?"near":""}`,r.P.map(d=>this.wimg(d)),c,i("Waste"),i("Waste collection {0}: {1}",c.toLowerCase(),p),()=>this.waste().length?this._wasteOpen=!0:this.info(r.P[0].e))}let l=this.wx();return e.length||l!==f?n`<div class="card now">${l}${e.length?n`<div class="tls">${e}</div>`:f}</div>`:f}alerts(){let t=this._c,e=d=>this._alertOff(d),s=e("lights")?0:this.on(this.lights()).filter(d=>!e(d)).length,a=e(
"blinds")?0:this.covers().filter(d=>!e(d)&&this.ok(d)?.state==="open").length,o=e("doors")?[]:this.openings().filter(d=>d!==t.garage_door&&!e(d)),r=e("batteries")?[]:this.lowBatteries().filter(d=>!e(d)),l=e("vacuum")?[]:this.vacs().filter(d=>!e(d)),c=[],h=(d,u,m,_)=>c.push(n`<button class="chip ${d}" @click=${_}>${this.ic(u)}${m}</button>`);return!e("triggered")&&this.ok(t.alarm)?.state==="triggered"&&h("bad","mdi:alarm-light",i("Alarm triggered"),()=>this.info(t.alarm)),(e("hazards")?[]:this.dangers()).
filter(d=>!e(d)&&this.ok(d)?.state==="on").forEach(d=>h("bad",at[this.st(d).attributes.device_class][2],`${at[this.st(d).attributes.device_class][1]}: ${this.short(d)}`,()=>this._go("security/detectors"))),x(e("locks")?[]:t.locks).filter(d=>!e(d)&&this.ok(d)&&this.st(d).state!=="locked").forEach(d=>h("bad","mdi:lock-open-variant",`${this._withRoom(d,x(t.locks))} ${(Dt[this.st(d).state]??"").toLowerCase()}`,()=>this._go("security"))),!e("garage")&&!e(t.garage_door)&&this.ok(t.garage_door)&&this.st(
t.garage_door).state!=="closed"&&h("bad","mdi:garage-open-variant",i("Garage door open"),()=>this._go("security")),l.filter(d=>this.st(d).state==="error").forEach(d=>h("bad","mdi:robot-vacuum-alert",`${this.name(d)}: ${this.vac(d).error??i("needs help")}`,()=>this._go(`robot/${d.split(".")[1]}`))),l.filter(d=>this.st(d).state==="cleaning").forEach(d=>h("","mdi:robot-vacuum",i("{0} is cleaning",this.name(d)),()=>this._go(`robot/${d.split(".")[1]}`))),o.length&&h("bad","mdi:door-open",o.length===1?
i("{0} open",this._withRoom(o[0],this.doors())):i("{0} doors or windows open",o.length),()=>this._go("security/doors")),s&&h("warm","mdi:lightbulb-on",i("{0} lights on",s),()=>{this._filter="on",this._go("lights")}),a&&h("","mdi:roller-shade",`${a} ${a===1?i("blind open"):i("blinds open")}`,()=>this._go("climate/shades")),r.length&&h(r.some(d=>this.batt(this.val(d))==="crit")?"bad":"warn","mdi:battery-alert-variant-outline",i("{0} low battery",r.length),()=>this._go("more/batteries")),!e("armed")&&
this.ok(t.alarm)?.state.startsWith("armed")&&h("","mdi:shield-check",Ut[this.st(t.alarm).state]??i("Armed away"),()=>this._go("security")),c.length?n`<div class="chips">${c}</div>`:f}_run(t){this.call(t.split(".")[0],"turn_on",{},t),this._ran=t,this.requestUpdate(),setTimeout(()=>{this._ran=null,this.requestUpdate()},1500)}quick(){let t=new Date().getHours(),e=this._ord("scenes",x(this._c.quick_actions),c=>c.entity).filter(c=>{let h=this.st(c.entity),p=c.from??0,d=c.to??24;return h&&h.state!=="u\
navailable"&&(p<=d?t>=p&&t<d:t>=p||t<d)}),s=this.modes(),a=s.find(c=>c.startsWith("input_select.")),o=s.filter(c=>this.st(c).state==="on"),r=[...a?[[Te.some(([c])=>c.test(this.st(a).state))?Ee(this.st(a).state):"mdi:tune-variant",this.st(a).state,`${this.name(a)}: ${this.st(a).state}`]]:[],...o.map(c=>[this._ownIcon(c)??this.st(c).attributes.icon??"mdi:tune-variant",i("{0} on",this.name(c)),i("{0} is on",this.name(c))])].map(([c,h,p])=>n`<button class="chip act" aria-label=${p} @click=${()=>this.
_go("more/mode")}>${this.ic(c)}${h}</button>`),l=t>=this._c.night_from||t<4?this.offBtn("chip","mdi:weather-night"):f;return e.length||r.length||l!==f?n`<div class="chips quick">
          ${l}${r}${e.map(c=>n`<button class="chip ${this._ran===c.entity?"ran":""}" @click=${()=>this._run(c.entity)}>${this.ic(this._ran===c.entity?"mdi:check":c.icon??"mdi:palette")}${c.name??this.name(c.entity)}</button>`)}
        </div>`:f}hvac(t){let e=this._c.main_climate,s=[...x(t.climate),...e&&!x(t.climate).includes(e)&&this.areaName(e)&&[t.name,...x(t.areas)].includes(this.areaName(e))?[e]:[]],a=s.map(o=>this.ok(o)?.attributes.hvac_action);return a.some(o=>o==="heating"||o==="preheating")?["heat","mdi:fire",i("Heating now")]:a.includes("cooling")?["cool","mdi:snowflake",i("Cooling now")]:null}room(t){let e=x(t.lights).filter(h=>this.ok(h)),s=this.on(e).length,a=this.val(t.temperature),o=this.val(t.humidity),
r=this.hvac(t);if(!e.length&&a==null&&!x(t.climate).some(h=>this.ok(h))&&!t.auto?.count)return f;let l=s?Math.round(this.on(e).reduce((h,p)=>h+re(this.st(p)),0)/s):0,c=this._dragLight?.e===t.name?this._dragLight.v:l;return n`<div
      class="room ${c?"on":""} ${this._dragLight?.e===t.name?"drag":""}"
      style="--v:${c}%"
      @pointerdown=${h=>e.length&&this._downRoom(h,t.name,e,l)}
    >
      <button
        class="open"
        aria-label="${i("Open {0}",t.name)}"
        @click=${()=>Date.now()-(this._noClick??0)>300&&this._go("room-"+t.name)}
      ></button>
      <div class="rt">
        <span class="ri">${this.ic(t.icon??"mdi:door")}</span
        >${e.length?n`<button class="tog" role="switch" aria-checked=${!!s} aria-label="${i("Lights in {0}",t.name)}" @click=${()=>this.toggleLights(e)}>${st}</button>`:f}
      </div>
      <b class="rn">${t.name}</b>
      <div class="rm">
        ${a==null?f:n`<span class="big-t">${this.ic("mdi:thermometer")}${r?n`<ha-icon class="hv ${r[0]}" .icon=${r[1]} role="img" aria-label=${r[2]}></ha-icon>`:f}${N(a)}°</span>`}${o==null?f:n`<span class="hu ${o>(this._c.humidity_limit??65)?"high":""}">${this.ic(o>(this._c.humidity_limit??65)?"mdi:water-alert":"mdi:water-percent")}${N(o,0)}${et()}${o>(this._c.humidity_limit??65)?i(" high"):""}</span>`}${c?n`<span class="li">${this.ic("mdi:lightbulb-on")}${c}${et()}</span>`:e.length?n`<span class="li">${this.
ic("mdi:lightbulb-off-outline")}${i("Off")}</span>`:f}
      </div>
    </div>`}rooms(){let t=!!this._pref?.grouped,e=this.floors(),s=e.filter(l=>l.name!==i("Other")).length>0,a=this._edit,o=n`<div class="tools">
      ${s?n`<button class="tb" aria-pressed=${t} @click=${()=>this._setPref({grouped:!t})}>${this.ic("mdi:layers-outline")}${i("Floors")}</button>`:f}
    </div>`,r=(l,c)=>a?this.sorter("room-"+c,l.map(h=>({id:h.name,name:h.name,edit:()=>this._look={room:h.name,name:h.name,icon:this._pref?.roomIcons?.[h.name]??"",from:h.icon}})),h=>this._saveRooms(h),h=>this.eye(h,()=>this._hideRoom(h))):n`<div class="rooms">
            ${tt(l,h=>h.name,h=>this.room(h))}
          </div>`;return n`${this.head(i("Rooms"),o)}${t&&a?n`<h3 class="lbl">${i("Floors")}</h3>
            ${this.sorter("floors",e.map(l=>({id:l.name,name:l.name})),l=>this._setPref({floors:l}))}`:f}${t?tt(e,l=>l.name,l=>n`<div class="floor"><h3>${l.name}</h3></div>
                ${r(l.rooms,l.name)}`):r(this._c.rooms,"all")}`}media(){let t=this.byDomain("media_player",e=>["playing","paused"].includes(e.state),this._c.media);return t.length?n`${this.head(i("Now playing"))}
      <div class="stack">
        ${t.map(e=>{let s=this.st(e),a=s.attributes,o=r=>()=>this.call("media_player",r,{},e);return n`<div class="card media">
            ${a.entity_picture?n`<img src=${a.entity_picture} alt="" />`:n`<span class="art">${this.ic("mdi:music")}</span>`}<button
              class="grow"
              @click=${()=>this.info(e)}
            >
              <b>${a.media_title??this.name(e)}</b><span>${[a.media_artist,this.name(e)].filter(Boolean).join(", ")}</span>
            </button>
            <button class="rnd hide-s" aria-label="${i("Previous")}" @click=${o("media_previous_track")}>${this.ic("mdi:skip-previous")}</button
            ><button class="rnd pri" aria-label="${i("Play or pause")}" @click=${o("media_play_pause")}>
              ${this.ic(s.state==="playing"?"mdi:pause":"mdi:play")}</button
            ><button class="rnd" aria-label="${i("Next")}" @click=${o("media_next_track")}>${this.ic("mdi:skip-next")}</button>
          </div>`})}
      </div>`:f}cameras(t=!0){let e=this._ord("cameras",this.byDomain("camera",void 0,this._c.cameras));return e.length?n`${t?this.head(i("Cameras")):f}
      <div class="cams ${!t&&e.length<3?"large":""}">
        ${e.map(s=>n`<button class="cam" @click=${()=>this.info(s)}><img src=${this.st(s).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(s)}</span></button>`)}
      </div>`:f}sortBy(t,e,s){return n`<label class="sortby"
      ><span>${i("Sort by")}</span
      ><select aria-label="${i("Sort by")}" @change=${a=>this._setUi(t,a.target.value)}>
        ${s.map(([a,o])=>n`<option value=${a} ?selected=${a===e}>${o}</option>`)}
      </select></label
    >`}topCards(){let t=this._c,e=[],s=h=>h===i("Today")||h===i("Tomorrow"),a=h=>h.replace(/^./,p=>p.toUpperCase()),o=(h,p,d,u,m,_,g)=>e.push(n`<button class="card tk ${h}" aria-label=${g??`${d}: ${u}`} @click=${_}>
            <span class="tki">${p}</span><span class="tkt"><span>${d}</span><b>${u}</b><em>${m}</em></span>
          </button>`),r=this.ok(this.wxE);if(r){let h=this.val(t.outdoor_temperature)??r.attributes.temperature,p=this.outlook(),d=(ht[r.state]??[r.state])[0],u=p?.tags??[];o("vr2",this.wxi(r.state,new Date),i("Weather|card"),n`${h==null?"":`${N(Math.round(h)||0,0)}°, `}${d.toLowerCase()}`,n`${p?p.text.replace(i("around "),""):""}${u.map(([m,_])=>n`<i>${this.ic(m)}${_}</i>`)}`,()=>this._go("weather"),i("Weather, {0}",[h==null?"":i("{0} degrees",N(Math.round(h)||0,0)),d,p?.text,...u.map(m=>m[1])].
filter(Boolean).join(", ")))}if(this.val(t.electricity_price)!=null){let h=this.priceLevel(),p=this.val(t.power),d=N(this.priceNow().v,2);o(h?"p-"+h[0]:"",this.ic("mdi:lightning-bolt"),i("Energy"),i("{0} {cur}/kWh",d),p==null?this.scheme()==="norgespris"?i("Norgespris"):h?{low:i("Cheap now"),mid:i("Normal price"),high:i("Expensive now")}[h[0]]:i("Per kWh"):i("Using {0} W now",N(p,0)),()=>this._go("energy"))}let l=this.ok(t.mail);if(l){let h=this.mailDays()[0],p=h?this._when(h):l.state;o(s(p)?"ne\
ar":"",this.ic(p===i("Today")?"mdi:email":"mdi:email-outline"),i("Mail"),p,h?new Date(h+"T12:00").toLocaleDateString(q(),{day:"numeric",month:"long"}):"",()=>h?this._mailOpen=!0:this.info(t.mail))}let c=this.nextPickup();if(c){let h=this._when(c.iso),p=c.P.map(u=>u.name.toLowerCase()),d=p.length>1?p.slice(0,-1).join(", ")+i(" and ")+p.at(-1):p[0];o(`waste ${s(h)?"near":""}`,c.P.map(u=>this.wimg(u)),i("Waste"),h,a(d),()=>this.waste().length?this._wasteOpen=!0:this.info(c.P[0].e),i("Waste collecti\
on {0}: {1}",h.toLowerCase(),d))}return e.length?n`<div class="tkk">${e}</div>`:f}_tabs(){let t=this._c,e=x(t.rooms),s={climate:()=>this.ok(t.main_climate)||e.some(a=>x(a.climate).length||x(a.blinds).length||a.temperature||a.humidity),energy:()=>this.ok(t.electricity_price)||this.ok(t.power)||t.meter||this._energyDevices().length,security:()=>this.ok(t.alarm)||x(t.locks).length||this.ok(t.garage_door)||this.doors().length||this.dangers().length||this.byDomain("camera",void 0,t.cameras).length};return ae.
filter(([a])=>!s[a]||s[a]())}_energyDevices(){return this._base?.devices?x(this._c.devices):x(this._c.rooms).flatMap(t=>x(t.auto?.appliances).filter(e=>t.auto.info[e]?.c?.switch).map(e=>({name:this._roomName(t,e),icon:t.auto.info[e].icon,...t.auto.info[e].c})))}subs(t,e){let s=e.filter(r=>r&&r[2]),a=s.find(r=>r[0]===this._sub)??s[0];this._subNow=a?.[0];let o=this._edit&&a?.[3];return n`<header>
        <h1>${t}</h1>
        ${this.corner(!!a)}
      </header>
      ${s.length>1?n`<div class="filter subs" role="group" aria-label="${i("Choose view")}">${s.map(([r,l])=>n`<button aria-pressed=${a[0]===r} @click=${()=>this._go(`${this._tab}/${r}`)}>${this.ic(Ni[r]??"mdi:circle-small")}<span>${l}</span></button>`)}</div>`:f}
      ${a?n`<div class="subpage">${this.withOwn(this._page(),this._edit?o?n`<div class="narrow">${a[3]()}</div>`:f:a[2]())}</div>`:this.empty(i("Nothing to show here."))}`}item(t,e){let s=this.ok(t),a=t.split(".")[0];if(!s)return f;let o=Number.isNaN(Number(s.state))?void 0:s.attributes.unit_of_measurement,r=Number.isNaN(Number(s.state))||s.state===""?this._hass.formatEntityState?.(s)??s.state:Number(s.state).toLocaleString(q(),{maximumFractionDigits:2}),l=a==="input_number"&&Z(t,this._c.number_fields),
c=l?null:a==="counter"?"counter":a==="input_number"?"input_number":null;return n`<div class="row">
      <button class="ri" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(this._ownIcon(t)??s.attributes.icon??{counter:"mdi:counter",input_number:"mdi:numeric",input_select:"mdi:form-select",fan:"mdi:fan",media_player:"mdi:speaker",vacuum:"mdi:robot-vacuum",scene:"mdi:palette",script:"mdi:script-text-outline",automation:"mdi:robot",switch:"mdi:toggle-switch-outline",input_boolean:"mdi:toggle-switch-outline"}[a]??"mdi:information-outline")}</button
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b
        >${c||l||a==="input_select"?f:n`<span>${a==="binary_sensor"?this._text(t):{on:i("On"),off:i("Off")}[s.state]??r}${o==="%"?et():o?" "+o:""}</span>`}
      </button>
      ${l?n`<label class="field"
              ><input
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                aria-label=${this.name(t)}
                .value=${Ae(Number(s.state).toLocaleString(q(),{maximumFractionDigits:2}))}
                @focus=${h=>h.target.select()}
                @keydown=${h=>h.key==="Enter"&&h.target.blur()}
                @change=${h=>this._setNum(t,h.target)}
              />${o?n`<span>${o}</span>`:f}</label
            >`:c?n`<div class="step">
                <button aria-label="${i("Less")}" @click=${()=>this.call(c,"decrement",{},t)}>${this.ic("mdi:minus")}</button
                ><b>${r}${o?n`<small>${o==="%"?et():` ${o}`}</small>`:f}</b
                ><button aria-label="${i("More")}" @click=${()=>this.call(c,"increment",{},t)}>${this.ic("mdi:plus")}</button>
              </div>`:a==="input_select"?n`<select aria-label=${this.name(t)} @change=${h=>this.call(a,"select_option",{option:h.target.value},t)}>
                  ${s.attributes.options.map(h=>n`<option ?selected=${h===s.state}>${h}</option>`)}
                </select>`:["scene","script","button","input_button"].includes(a)?n`<button class="pill" @click=${()=>this.call(a,a.includes("button")?"press":"turn_on",{},t)}>
                    ${this.ic("mdi:play")}${i("Run")}
                  </button>`:["switch","input_boolean","fan","humidifier","siren","automation","light"].includes(a)?n`<button
                      class="tog"
                      role="switch"
                      aria-checked=${s.state==="on"}
                      aria-label=${this.name(t)}
                      @click=${()=>{let h=()=>this.call("homeassistant","toggle",{},t);e&&s.state!=="on"?this.ask(e,i("Turn on"),h):h()}}
                    >
                      ${st}
                    </button>`:f}
    </div>`}_ownName(t){let e=this._pref?.overrides?.[t]?.name;return e||t.startsWith("cover.")?e??this.name(t):this.st(t)?.attributes.friendly_name??this.name(t)}_roomName(t,e){return this._c.names?.[e]??t.auto?.name[e]??(e.startsWith("binary_sensor.")?this.short(e):this.name(e))}_text(t){let e=this.ok(t);if(!e)return;let s=e.attributes.device_class,a=e.attributes.unit_of_measurement,o=Number(e.state);return t.startsWith("binary_sensor.")?Et.includes(s)?e.state==="on"?i("Motion"):i("No motion"):
e.state==="on"?i("On"):i("Off"):e.state===""||Number.isNaN(o)?this._hass.formatEntityState?.(e)??e.state:s==="temperature"?`${N(o)}°`:`${N(o,0)}${a==="%"?et():a?" "+({lx:"lux",mL:"ml"}[a]??a):""}`}safetyRow(t,e){let s=this.ok(e),a=s?.attributes,o=this._roomName(t,e),r=e.split(".")[0],l=r!=="lock"||x(this._c.locks).includes(e),c="mdi:help-circle-outline",h=i("Unavailable"),p=!s,d=f;if(r==="lock"){let $=s?.state==="locked";c=$?"mdi:lock":"mdi:lock-open-variant",h=s?Dt[s.state]??s.state:h,p=!s||l&&
!$||s.state==="jammed",s&&(d=n`<button
          class="pill"
          aria-label="${$?i("Unlock"):i("Lock")} ${o}"
          @click=${()=>$?this.ask(i("Unlock {0}?",o.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},e)):this.call("lock","lock",{},e)}
        >
          ${this.ic($?"mdi:lock-open-variant":"mdi:lock")}${$?i("Unlock"):i("Lock")}
        </button>`)}else if(r==="cover"){let $=s?.state==="closed";c=$?"mdi:garage-variant":"mdi:garage-open-variant",h=s?At[s.state]??s.state:h,p=!$,s&&(d=n`<button
          class="pill"
          aria-label="${$?i("Open|verb"):i("Close")} ${o}"
          @click=${()=>this.ask($?i("Open {0}?",o.toLowerCase()):i("Close {0}?",o.toLowerCase()),$?i("Open|verb"):i("Close"),()=>this.call("cover",$?"open_cover":"close_cover",{},e))}
        >
          ${this.ic($?"mdi:arrow-up":"mdi:arrow-down")}${$?i("Open|verb"):i("Close")}
        </button>`)}else if(s){let $=at[a.device_class];p=s.state==="on",c=$?$[2]:p?"mdi:door-open":"mdi:door-closed",h=$?$[p?1:0]:p?i("Open"):i("Closed")}else c=at[this.st(e)?.attributes.device_class]?.[2]??"mdi:help-circle-outline";let u=this._batteryOf(e),m=p&&s&&!at[a.device_class]?this.changedAt(e):null,_=[t.name?null:this.areaName(e),d===f?null:t.name||!this.areaName(e)?h:h.toLowerCase(),m?`${d===f?i("Since"):i("since")} ${m}`:null].filter(Boolean).join(", "),g=u!=null&&Number(u)<=(this._c.
battery_threshold??20);return n`<div class="row ${p?"isopen":""}">
      <button
        class="ri ${!p&&l&&(r==="lock"||r==="cover")?"safe":""}"
        aria-label="${i("{0} in Home Assistant",this.name(e))}"
        @click=${()=>this.info(e)}
      >
        ${this.ic(c)}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${o}</b
        >${_||g?n`<span>${_}${g?n`${_?", ":""}<em class="lowbatt">${i("battery")} ${N(Number(u),0)}${et()}</em>`:f}</span>`:f}</button
      >${d===f?n`<span class="tag ${p?"bad":""}">${h}</span>`:d}
    </div>`}type(t,e){let s=this.ok(e),a=e.split(".")[0],o=this._roomName(t,e),r=s?.attributes??{},l=s?.state,c=(p,d,u,m)=>({l:p,i:d,go:()=>m?this.ask(m,p,()=>this.call(a,u,{},e)):this.call(a,u,{},e)}),h=o.toLowerCase();return a==="valve"?{icon:l==="closed"?"mdi:valve-closed":"mdi:valve-open",runtime:l==="open",text:{open:i("Open"),closed:i("Shut"),opening:i("Opening"),closing:i("Shutting")}[l]??i("Unavailable"),button:s?l==="closed"?c(i("Open|verb"),"mdi:valve-open","open_valve",i("Open {0}?",h)):
c(i("Shut|verb"),"mdi:valve-closed","close_valve",i("Shut {0}?",h)):null}:a==="lawn_mower"?{icon:"mdi:robot-mower-outline",runtime:l==="mowing",text:{mowing:i("Mowing"),docked:i("Docked"),paused:i("Paused"),returning:i("Returning to dock|mower"),error:i("Error")}[l]??i("Unavailable"),button:s?l==="mowing"?c(i("Dock"),"mdi:home-import-outline","dock"):c(i("Start"),"mdi:play","start_mowing"):null}:a==="water_heater"?{icon:"mdi:water-boiler",runtime:!1,text:s?[{off:i("Off"),eco:i("Eco"),electric:i(
"Electric"),gas:i("Gas"),heat_pump:i("Heat pump"),high_demand:i("High demand"),performance:i("Powerful")}[l]??l,r.current_temperature!=null?i("now {0}°",N(r.current_temperature,0)):null,r.temperature!=null?i("target {0}°",N(r.temperature,0)):null].filter(Boolean).join(", "):i("Unavailable")}:a==="fan"?{icon:"mdi:fan",runtime:l==="on",switch:!0,text:l==="on"?r.percentage?i("On, {0}%",N(r.percentage,0)):i("On"):l==="off"?i("Off"):i("Unavailable")}:a==="humidifier"?{icon:r.device_class==="dehumid\
ifier"?"mdi:air-humidifier-off":"mdi:air-humidifier",runtime:l==="on",switch:!0,text:l==="on"?r.humidity?i("On, target {0}%",N(r.humidity,0)):i("On"):l==="off"?i("Off"):i("Unavailable")}:null}appliance(t,e){if(e.startsWith("vacuum."))return this.robotRow(e,"room-"+t.name);if(/^(valve|lawn_mower|water_heater)\./.test(e)){let _=this.type(t,e),g=this._roomName(t,e);return n`<div class="row">
        <button class="ri ${_.runtime?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
          ${this.ic(this._ownIcon(e)??_.icon)}</button
        ><button class="grow" @click=${()=>this.info(e)}><b>${g}</b><span>${_.text}</span></button
        >${_.button?n`<button class="pill" aria-label="${_.button.l}, ${g}" @click=${_.button.go}>${this.ic(_.button.i)}${_.button.l}</button>`:f}
      </div>`}let s=t.auto.info[e],a=this._roomName(t,e);if(!s)return this.item(e);let o=s.c,r=o?.switch??(s.prog?null:e),l=r&&this.ok(r),c=l?.state==="on",h=o&&this.val(o.power),p=s.prog&&this.ok(s.prog),d=p?.state,u=d==="run"||(h??0)>=5,m=[];if(p){if(m.push(It[d]??this._hass.formatEntityState?.(p)??d),["run","pause"].includes(d)){let _=this.val(s.remaining),g=this.st(s.remaining)?.attributes.unit_of_measurement,$=_==null?null:Math.round(_*({h:60,min:1,s:1/60}[g]??1));$?m.push($>=60?i("{0} h {1\
} min left",Math.floor($/60),$%60):i("{0} min left",$)):this.val(s.progress)!=null&&m.push(`${N(this.val(s.progress),0)}${et()}`)}this.ok(s.door)?.state==="on"&&m.push(i("door is open"))}else m.push(c?h==null?i("On"):h>=1?`${N(h,0)} W`:i("Inactive"):i("Off"));return p&&h>=5&&m.push(`${N(h,0)} W`),n`<div class="row">
      <button class="ri ${u?"hot":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??s.icon??"mdi:power-plug")}</button
      ><button class="grow" @click=${()=>this._showAppliance(t,e)}>
        <b>${a}</b
        ><span>${m.join(", ")}</span
        >${["run","pause"].includes(d)&&this.val(s.progress)!=null?n`<i class="prog"><u style="width:${this.val(s.progress)}%"></u></i>`:f}
      </button>
      ${l?n`<button
              class="tog"
              role="switch"
              aria-checked=${c}
              aria-label=${a}
              @click=${()=>{let _=()=>this.call("homeassistant",c?"turn_off":"turn_on",{},r);c&&o?.confirm?this.ask(i("Turn off {0}?",a.toLowerCase()),i("Turn off"),_):_()}}
            >
              ${st}
            </button>`:f}
    </div>`}async _loadWatts(t){let e=Date.now();if(this._wattLoadedAt??={},t=t.filter(s=>s&&e-(this._wattLoadedAt[s]??0)>3e5),!!t.length){t.forEach(s=>this._wattLoadedAt[s]=e),await null;try{let s=await this._hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(e-864e5).toISOString(),statistic_ids:t,period:"hour",types:["mean"]});this._wattHistory={...this._wattHistory,...Object.fromEntries(t.map(a=>[a,x(s?.[a]).filter(o=>o.mean!=null).map(o=>o.mean)]))}}catch(s){console.warn(
"husly: could not load appliance usage",s)}}}tile(t,{icon:e,name:s,text:a,right:o,cls:r="",fill:l,vis:c}){return n`<div class="fx ${r}" style=${l==null?f:`--v:${l}%`}>
      <button
        class="fo"
        aria-label="${i("{0}, {1}. Show details",s,[].concat(a??[]).filter(h=>typeof h=="string").join(", "))}"
        @click=${c??(()=>this.info(t))}
      ></button>
      <div class="f1">
        <button class="fi" aria-label="${i("{0} in Home Assistant",s)}" @click=${()=>this.info(t)}>${this.ic(e)}</button
        ><span class="fh2">${o??f}</span>
      </div>
      <b>${s}</b><span class="f2">${a}</span>
    </div>`}tiles(t,e){return n`<div class="fg">${tt(t,s=>s,e)}</div>`}applianceTiles(t,e){return this._loadWatts(e.map(s=>t.auto.info[s]?.c?.power)),this.tiles(e,s=>s.startsWith("vacuum.")?this.robotTile(t,s):this.applianceTile(t,s))}robotTile(t,e){let s=this.vac(e),a=this.st(e).state;return this.tile(e,{icon:a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum",name:this.name(e),text:this.vacTxt(e,s),cls:a==="error"?"bad":a==="cleaning"?"act":"",right:this.vacBtns(e),vis:()=>{this._go(`robot\
/${e.split(".")[1]}`),this._from="room-"+t.name}})}_showAppliance(t,e){this._appliance={r:t.name,e},this._loadAppliance(e,t.auto.info[e]?.c?.power),this.requestUpdate()}async _loadAppliance(t,e){this._applianceHistory??={};let s=Date.now(),a=!!this._c.rooms.some(h=>h.auto?.info[t]?.prog);if(s-(this._applianceHistory[t]?.t??0)<12e4)return;let o=new Date(s-6*864e5);o.setHours(0,0,0,0);let r={t:s},[l,c]=await Promise.all([a?this._hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),
entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).catch(()=>null):null,e?this._hass.callWS({type:"recorder/statistics_during_period",start_time:o.toISOString(),statistic_ids:[e],period:"hour",types:["mean"]}).catch(()=>null):null]);if(l){let h=[],p=null;for(let d of x(l[t])){let u=d.s??d.state,m=(d.lu??d.lc)*1e3||+new Date(d.last_changed);u==="run"&&!p?p={a:m}:p&&!["run","pause","unavailable","unknown"].includes(u)&&(p.b=m,h.push(p),p=null)}p&&h.push(p),r.runs=h.filter(
d=>!d.b||d.b-d.a>6e4).reverse()}if(c){let h=new Map;for(let p=0;p<7;p++)h.set(B(o,p),0);x(c[e]).forEach(p=>{let d=B(new Date(typeof p.start=="number"?p.start:+new Date(p.start)));h.has(d)&&p.mean!=null&&h.set(d,h.get(d)+p.mean/1e3)}),r.days=[...h]}this._applianceHistory={...this._applianceHistory,[t]:r},this.requestUpdate()}applianceDialog(){let t=this._appliance,e=t&&this._c.rooms.find(D=>D.name===t.r),s=t?.e;if(!e||!this.st(s))return f;let a=()=>{this._appliance=null,this.requestUpdate()},o=e.
auto?.info[s]??{},r=this._roomName(e,s),l=this._hass,c=l.entities?.[s]?.device_id,h=o.c,p=h&&this.val(h.power),d=o.prog&&this.ok(o.prog)?.state,u=["run","pause"].includes(d),m=h?.switch??(o.prog?null:s),_=m&&this.ok(m),g=_?.state==="on",$=o.prog&&c?Object.keys(l.entities).filter(D=>l.entities[D].device_id===c&&this.ok(D)):[],w=(D,P)=>$.find(J=>(!P||J.startsWith(P+"."))&&!/hob_zone|_sone_/.test(`${l.entities[J].translation_key} ${J}`)&&D.test(`${l.entities[J].translation_key??""} ${J}`)),k=D=>D&&
this.ok(D)?.state,b=D=>{let P=String(this.st(D)?.attributes.friendly_name??D);return P.toLowerCase().startsWith(r.toLowerCase()+" ")?P.slice(r.length+1).replace(/^./,J=>J.toUpperCase()):P},z=D=>{let P=k(D);return!P||["unknown","none","unavailable"].includes(P)?null:Me[P.split("_").at(-1)]??this._hass.formatEntityState?.(this.st(D))??P},S=D=>D>=60?i("{0} h{1}",Math.floor(D/60),D%60?` ${D%60} min`:""):i("{0} min",D),T=u?(D=>{let P=this.val(D);return P==null?0:Math.round(P*({h:60,min:1,s:1/60}[this.
st(D).attributes.unit_of_measurement]??1))})(o.remaining):0,R=u?this.val(o.progress):null,U=u&&le[String(k(w(/program_phase|programfase/))).toLowerCase()],V=new Date(Date.now()+T*6e4),H=o.prog?d?It[d]??d:i("Unavailable"):_?g?p>=5?i("Active|running"):i("On"):i("Off"):i("Unavailable"),A=this._applianceHistory?.[s],O=[],L=z(w(/active_program|aktivt_program/))??(o.prog?z(w(/select_program|valgt_program/)):null);L&&O.push([u?i("Program"):i("Selected program"),L]),this.ok(o.door)&&O.push([i("Door"),k(
o.door)==="on"?i("Open"):i("Closed")]);let E=w(/oven_current_temperature|ovn_temperatur$/,"sensor"),I=w(/setpoint_temperature|innstilt_temperatur/,"number");E&&O.push([i("Temperature"),`${N(this.val(E),0)}°${u&&this.val(I)!=null?i(" of {0}°",N(this.val(I),0)):""}`]);for(let[D,P]of[[/sensor_salt|_salt$/,i("Salt")],[/rinse_aid|glansemiddel/,i("Rinse aid")]]){let J=k(w(D,"sensor"));J&&O.push([P,{full:i("Full"),nearly_empty:i("Nearly empty"),empty:i("Empty")}[J]??J,/empty/.test(J)])}p!=null&&O.push(
[i("Power now|appliance"),`${N(p,0)} W`]);let y=A?.days?.reduce((D,P)=>D+P[1],0),M=this.val(this._c.electricity_price)!=null?this.priceNow()?.v:null;y>=.05&&(O.push([i("Last 7 days"),`${N(y,1)} kWh`]),M!=null&&O.push([i("Approx."),i("{0} {cur}",N(y*M,y*M<10?2:0))]));let j=$.filter(D=>/hob_zone_state|sone_\d+_tilstand/.test(`${l.entities[D].translation_key} ${D}`)).map(D=>({q:D,z:D.match(/(\d+)_[a-z]+$/)?.[1],t:k(D)})).filter(D=>["active","residuelheat"].includes(D.t)),F=$.filter(D=>D.startsWith(
"binary_sensor.")&&this.st(D).attributes.device_class==="problem"&&k(D)==="on"),K=$.filter(D=>D.startsWith("switch.")&&!l.entities[D].entity_category&&!/power_state|_av_pa$/.test(`${l.entities[D].translation_key} ${D}`)),X=u&&o.prog&&Object.keys(l.entities).find(D=>D.startsWith("button.")&&l.entities[D].device_id===c&&/abort_program|_avbryt$/.test(`${l.entities[D].translation_key} ${D}`)&&l.states[D]&&l.states[D].state!=="unavailable"),G=D=>{let P=new Date(D),J=Math.round((new Date(B(new Date)+"\
T12:00")-new Date(B(P)+"T12:00"))/864e5);return J===0?i("Today"):J===1?i("Yesterday"):P.toLocaleDateString(q(),{weekday:"long"}).replace(/^./,Di=>Di.toUpperCase())},W=D=>{let P=new Date(D);return`${kt(P.getHours(),P.getMinutes())}`},Y=Math.max(.01,...x(A?.days).map(D=>D[1]));return n`<div class="scrim" @click=${a} @keydown=${D=>D.key==="Escape"&&!this._ask&&a()}>
      <section class="dlg appv" role="dialog" aria-modal="true" aria-label=${r} @click=${D=>D.stopPropagation()}>
        <header>
          <span class="fi ${u||p>=5?"paa":""}">${this.ic(o.icon??"mdi:power-plug")}</span
          ><span class="an"><b>${r}</b><span>${[H,U].filter(Boolean).join(", ")}</span></span
          >${_?n`<button
                  class="tog"
                  role="switch"
                  aria-checked=${g}
                  aria-label="${i("{0}, power",r)}"
                  @click=${()=>{let D=()=>this.call("homeassistant",g?"turn_off":"turn_on",{},m);g&&h?.confirm?this.ask(i("Turn off {0}?",r.toLowerCase()),i("Turn off"),D):D()}}
                >
                  ${st}
                </button>`:f}<button class="rnd" aria-label="${i("Close")}" @click=${a}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${u?n`<section class="ag">
                  <p>
                    <strong>${T?S(T):i("In progress")}</strong
                    >${T&&d==="run"?n`<span>${i("done around")} ${W(V)}</span>`:f}
                  </p>
                  ${R!=null?n`<i class="prog"><u style="width:${R}%"></u></i>`:f}
                </section>`:f}
          ${F.map(D=>n`<p class="av">${this.ic("mdi:alert-outline")}${b(D)}</p>`)}
          ${O.length?n`<dl>
                  ${O.map(([D,P,J])=>n`<span class=${J?"obs":""}
                        ><dt>${D}</dt>
                        <dd>${P}</dd></span
                      >`)}
                </dl>`:f}
          ${j.length?n`<h3>${i("Zones")}</h3>
                  ${j.map(D=>n`<p class="al"><b>${i("Zone")} ${D.z}</b><span>${D.t==="active"?i("In use"):i("Residual heat")}</span></p>`)}`:f}
          ${A?.days&&y>=.05?n`<h3>${i("Usage per day")}</h3>
                  <section class="ad">
                    ${A.days.map(([D,P])=>n`<span><em>${P>=.05?N(P,1):""}</em><i style="height:${Math.max(3,P/Y*72)}px"></i><small>${new Date(D+"T12:00").toLocaleDateString(q(),{weekday:"short"}).replace(".","")}</small></span>`)}
                  </section>`:f}
          ${o.prog?n`<h3>${i("Recent runs")}</h3>
                  ${A?A.runs?.length?n`${A.runs.slice(0,5).map(D=>n`<p class="al"><b>${G(D.a)}</b><span>${i("at")} ${W(D.a)}${D.b?i(" to {0}",W(D.b)):""}</span><em>${D.b?S(Math.max(1,Math.round((D.b-D.a)/6e4))):i("In progress")}</em></p>`)}${A.runs.length>5?n`<p class="ak">${A.runs.length} ${i("runs in the last week")}</p>`:f}`:n`<p class="ak">${i("No runs in the last week.")}</p>`:n`<p class="ak">${i("Loading history.")}</p>`}`:f}
          ${K.length?n`<h3>${i("Settings")}</h3>
                  ${K.map(D=>n`<p class="al"><b>${b(D)}</b><button class="tog" role="switch" aria-checked=${k(D)==="on"} aria-label=${b(D)} @click=${()=>this.call("switch",k(D)==="on"?"turn_off":"turn_on",{},D)}>${st}</button></p>`)}`:f}
          ${X?n`<button class="pill" @click=${()=>this.ask(i("Stop the program on {0}?",r.toLowerCase()),i("Stop"),()=>this.call("button","press",{},X))}>${this.ic("mdi:stop")}${i("Stop the program")}</button>`:f}
          <button
            class="link"
            @click=${()=>{a(),this.info(s)}}
          >
            ${i("Show in Home Assistant")} ${this.ic("mdi:chevron-right")}
          </button>
        </section>
      </section>
    </div>`}applianceTile(t,e){let s=!t.auto.info[e]?.c&&this.type(t,e);if(s){let O=this._roomName(t,e),L=this.ok(e)?.state==="on";return this.tile(e,{icon:s.icon,name:O,text:s.text,cls:s.runtime?"act":"",right:s.button?n`<button class="pill" aria-label="${s.button.l}, ${O}" @click=${s.button.go}>${this.ic(s.button.i)}${s.button.l}</button>`:s.switch&&this.ok(e)?n`<button
                class="tog"
                role="switch"
                aria-checked=${L}
                aria-label=${O}
                @click=${()=>this.call("homeassistant",L?"turn_off":"turn_on",{},e)}
              >
                ${st}
              </button>`:f})}let a=t.auto.info[e]??{},o=this._roomName(t,e),r=this._hass,l=a.c,c=l?.switch??(a.prog?null:e),h=c&&this.ok(c),p=h?.state==="on",d=l&&this.val(l.power),u=a.prog&&this.ok(a.prog),m=u?.state,_=["run","pause"].includes(m),g=m==="run"||(d??0)>=5,$=[],w=r.entities?.[e]?.device_id,k=u&&w?Object.keys(r.entities).filter(O=>r.entities[O].device_id===w&&this.ok(O)):[],b=O=>k.find(L=>r.entities[L].translation_key===O||L.endsWith("_"+O)),z=u?It[m]??this._hass.formatEntityState?.(
u)??m:p?d==null?i("On"):d>=5?i("Active|running"):i("Ready"):i("Off"),S="",C;if(_){let O=this.st(a.remaining)?.attributes.unit_of_measurement,L=this.val(a.remaining),E=L==null?0:Math.round(L*({h:60,min:1,s:1/60}[O]??1)),I=new Date(Date.now()+E*6e4),y=this.val(a.progress);y!=null&&(C=y);let M=this.ok(b("sensor_program_phase")??b("programfase"))?.state,j=le[String(M).toLowerCase()];j&&m==="run"&&(z=j),E&&(S=E>=60?i("{0} h {1} min",Math.floor(E/60),E%60):i("{0} min",E),m==="run"&&$.push(i("done arou\
nd {0}",kt(I.getHours(),I.getMinutes()))))}let T=null;for(let[O,L,E]of[["sensor_salt","salt",i("Refill salt")],["sensor_rinse_aid","glansemiddel",i("Refill rinse aid")]])/empty/.test(this.ok(b(O)??b(L))?.state??"")&&(T??=E);let R=x(l&&this._wattHistory?.[l.power]),U=R.reduce((O,L)=>O+L,0)/1e3,V=this.val(k.find(O=>/oven_current_temperature|stekeovn_temperatur|kombiovn_temperatur/.test(`${r.entities[O].translation_key} ${O}`))),H=k.filter(O=>/hob_zone_power_level/.test(r.entities[O].translation_key??
"")&&!["off","unknown","0"].includes(this.st(O).state)).length;H&&$.push(i("{0} {1} in use",H,H===1?i("zone"):i("zones"))),_||(this.ok(a.door)?.state==="on"&&$.push(i("door is open")),d>=5?$.push(`${N(d,0)} W`):U>=.05&&$.push(i("{0} kWh last 24 hours",N(U,1))));let A=h?n`<button
          class="tog"
          role="switch"
          aria-checked=${p}
          aria-label=${o}
          @click=${()=>{let O=()=>this.call("homeassistant",p?"turn_off":"turn_on",{},c);p&&l?.confirm?this.ask(i("Turn off {0}?",o.toLowerCase()),i("Turn off"),O):O()}}
        >
          ${st}
        </button>`:f;return this.tile(e,{vis:()=>this._showAppliance(t,e),icon:a.icon??"mdi:power-plug",name:o,cls:`${g?"hot":""} ${_?"running":""}`,fill:C,text:T?n`<em class="refill">${T}</em>`:[z,...$].join(", "),right:n`${S?n`<strong>${S}</strong>`:V>=40?n`<strong>${N(V,0)}°</strong>`:f}${A}`})}_batteryOf(t){let e=this._hass,s=e.entities?.[t]?.device_id;return this.ok(t)?.attributes.battery_level??this.val(s&&Object.keys(e.entities).find(a=>e.entities[a].device_id===s&&a.startsWith("sensor.")&&
this.ok(a)?.attributes.device_class==="battery"))}safetyTile(t,e){let s=this.ok(e),a=this._roomName(t,e),o=e.split(".")[0],r=o!=="lock"||x(this._c.locks).includes(e),l=this.changedAt(e),c=this._batteryOf(e),h=at[this.st(e)?.attributes.device_class]?.[2]??"mdi:help-circle-outline",p=i("Unavailable"),d=!s,u=!1,m=f,_=(g,$,w)=>n`<button class="pill" aria-label="${g} ${a}" @click=${w}>${this.ic($)}${g}</button>`;if(o==="lock"&&s){let g=s.state==="locked";h=g?"mdi:lock":"mdi:lock-open-variant",p=Dt[s.
state]??s.state,d=r&&!g||s.state==="jammed",u=r&&g,m=g?_(i("Unlock"),"mdi:lock-open-variant",()=>this.ask(i("Unlock {0}?",a.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},e))):_(i("Lock"),"mdi:lock",()=>this.call("lock","lock",{},e))}else if(o==="cover"&&s){let g=s.state==="closed";h=g?"mdi:garage-variant":"mdi:garage-open-variant",p=At[s.state]??s.state,d=!g,u=g,m=_(g?i("Open|verb"):i("Close"),g?"mdi:arrow-up":"mdi:arrow-down",()=>this.ask(`${g?i("Open|verb"):i("Close|question")} ${a.
toLowerCase()}?`,g?i("Open|verb"):i("Close"),()=>this.call("cover",g?"open_cover":"close_cover",{},e)))}else if(s){let g=at[s.attributes.device_class];d=s.state==="on",u=!d,h=g?g[2]:d?"mdi:door-open":"mdi:door-closed",p=g?g[d?1:0]:d?i("Open"):i("Closed")}return this.tile(e,{icon:h,name:a,cls:d?"bad":u?"ok":"",text:[p,l&&!at[this.st(e)?.attributes.device_class]?i("since {0}",l):null].filter(Boolean).join(", "),right:m!==f?m:c!=null?n`<small>${this.ic(ne(Number(c)))}${N(Number(c),0)}${et()}</small>`:
f})}sensorTile(t,e){let s=t.auto.info[e],a=m=>this.st(m)?.attributes.device_class,o=s.s.find(m=>Et.includes(a(m))),r=["carbon_dioxide","temperature","volume","humidity","pm25"].map(m=>s.s.find(_=>a(_)===m&&this.ok(_))).find(Boolean),l=o&&this.ok(o)?.state==="on",c=this._hass,h=c.entities?.[e]?.device_id,p={idle:i("Ready"),printing:i("Printing"),stopped:i("Stopped"),in_power_save:i("Sleep mode"),ready:i("Ready"),processing:i("Processing"),tray_empty:i("Out of paper"),off:i("Off")},d=h?Object.keys(
c.entities).filter(m=>c.entities[m].device_id===h&&this.ok(m)?.attributes.marker_type).map(m=>this.val(m)).filter(m=>m!=null):[],u=s.s.filter(m=>m!==r).map(m=>(a(m)==="enum"&&this.ok(m)?p[this.st(m).state]:null)??this._text(m)).filter(Boolean);return d.length&&u.push(i("ink {0}%",N(Math.min(...d),0))),this.tile(e,{icon:s.icon,name:this._roomName(t,e),cls:l?"act":"",right:r?n`<strong>${this._text(r)}</strong>`:f,text:(u.length?u.map((m,_)=>_&&/(bevegelse|motion)$/i.test(m)?m.toLowerCase():m):[r?{
volume:i("Water left"),temperature:i("Temperature"),humidity:i("Humidity"),carbon_dioxide:i("CO₂"),pm25:i("Particulates")}[a(r)]??"":i("Unavailable")]).join(", ")})}playerTile(t,e){let s=this.st(e),a=s.attributes,o=this._roomName(t,e),r=s.state==="playing",l=r||s.state==="paused",c=a.supported_features??0,h=a.device_class==="tv"||/tv/i.test(e),p=a.volume_level==null?null:Math.round(a.volume_level*100),d=m=>()=>this.call("media_player",m,{},e),u=p!=null&&c&4?n`<label class="vol"
            >${this.ic(a.is_volume_muted?"mdi:volume-off":p<35?"mdi:volume-low":"mdi:volume-high")}<input
              type="range"
              min="0"
              max="100"
              .value=${Ae(String(p))}
              style="--w:${p}%"
              aria-label="${i("Volume, {0}",o)}"
              @input=${m=>m.target.style.setProperty("--w",m.target.value+"%")}
              @change=${m=>this.call("media_player","volume_set",{volume_level:Number(m.target.value)/100},e)}
          /></label>`:f;return l?n`<div class="fx sp">
      ${a.entity_picture?n`<img src=${a.entity_picture} alt="" />`:n`<span class="art">${this.ic(h?"mdi:television":"mdi:music")}</span>`}
      <div class="sm">
        <button class="grow" aria-label="${i("{0}. Show details",o)}" @click=${()=>this.info(e)}>
          <small>${o}</small><b>${a.media_title??a.source??(r?i("Playing"):i("Pause"))}</b
          ><span>${a.media_artist??a.app_name??(r?i("Playing now"):i("Paused"))}</span>
        </button>
        <div class="sk">
          ${c&16?n`<button class="rnd" aria-label="${i("Previous, {0}",o)}" @click=${d("media_previous_track")}>${this.ic("mdi:skip-previous")}</button>`:f}<button
            class="rnd pri"
            aria-label="${r?i("Pause"):i("Play")}, ${o}"
            @click=${d("media_play_pause")}
          >
            ${this.ic(r?"mdi:pause":"mdi:play")}</button
          >${c&32?n`<button class="rnd" aria-label="${i("Next, {0}",o)}" @click=${d("media_next_track")}>${this.ic("mdi:skip-next")}</button>`:f}${u}
        </div>
      </div>
    </div>`:this.tile(e,{icon:h?"mdi:television":"mdi:speaker",name:o,text:{off:i("Off"),standby:i("Off"),idle:i("Not in use"),on:i("On")}[s.state]??s.state})}sensorRow(t,e){let s=t.auto.info[e],a=s.s.map(r=>this._text(r)).filter(Boolean),o=s.s.some(r=>r.startsWith("binary_")&&this.ok(r)?.state==="on");return n`<div class="row">
      <button class="ri ${o?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??s.icon)}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${this._roomName(t,e)}</b
        ><span>${a.length?a.map((r,l)=>l&&/(bevegelse|motion)$/i.test(r)?r.toLowerCase():r).join(", "):i("Unavailable")}</span>
      </button>
    </div>`}player(t,e){let s=this.st(e),a=s.attributes,o=s.state==="playing",r=o||s.state==="paused";return n`<div class="row">
      <button class="ri ${o?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(e))}" @click=${()=>this.info(e)}>
        ${this.ic(this._ownIcon(e)??(a.device_class==="tv"||/tv/i.test(e)?"mdi:television":"mdi:speaker"))}</button
      ><button class="grow" @click=${()=>this.info(e)}>
        <b>${this._roomName(t,e)}</b
        ><span
          >${r?[a.media_title,a.media_artist].filter(Boolean).join(", ")||(o?i("Playing"):i("Pause")):{off:i("Off"),standby:i("Off"),idle:i("Not in use"),on:i("On")}[s.state]??s.state}</span
        ></button
      >${r?n`<button class="rnd" aria-label="${o?i("Pause"):i("Play")} ${this._roomName(t,e)}" @click=${()=>this.call("media_player","media_play_pause",{},e)}>${this.ic(o?"mdi:pause":"mdi:play")}</button>`:f}
    </div>`}mode(t){let e=this.ok(t);if(!e)return f;let s=t.split(".")[0],a=this._rel[t];a||this._related(t);let o=x(a?.automation).filter(p=>this.st(p)),r=o.length,l=e.state==="on",c=a?r?i("Used in {0} {1}",r,r===1?i("automation"):i("automations")):i("Not used in any automations"):i("Checking automations"),h=n`<span class="ri ${l?"act":""}"
        >${this.ic(s==="input_select"&&/form-/.test(e.attributes.icon??"form-")?"mdi:tune-variant":e.attributes.icon??"mdi:tune-variant")}</span
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b><span>${s==="input_select"?e.state:l?i("On"):i("Off")}</span>
      </button>`;return n`<section class="card mode">
      ${s==="input_select"?n`<div class="row">${h}</div>
              <div class="opts" role="group" aria-label=${this.name(t)}>
                ${e.attributes.options.map(p=>n`<button aria-pressed=${p===e.state} @click=${()=>this.call(s,"select_option",{option:p},t)}>${this.ic(Ee(p))}${p}</button>`)}
              </div>`:n`<div class="row">
              ${h}<button
                class="tog"
                role="switch"
                aria-checked=${l}
                aria-label=${this.name(t)}
                @click=${()=>this.ask(`${l?i("Turn off"):i("Turn on")} ${this.name(t)}? ${r?c+".":""}`,l?i("Turn off"):i("Turn on"),()=>this.call("homeassistant",l?"turn_off":"turn_on",{},t))}
              >
                ${st}
              </button>
            </div>`}
      ${r?n`<details>
              <summary>${this.ic("mdi:robot")}${c}</summary>
              ${o.map(p=>{let d=this.st(p);return n`<button class="auto" @click=${()=>this.info(p)}>
                  <span>${this.name(p)}</span><em>${d.state==="on"?i("Active"):d.state==="off"?i("Disabled"):i("Unavailable|state")}</em>
                </button>`})}
            </details>`:n`<p class="hint">${c}</p>`}
    </section>`}async _related(t){if(this._relQ??=new Set,this._relQ.has(t))return;this._relQ.add(t);let e={};try{e=await this._hass.callWS({type:"search/related",item_type:"entity",item_id:t})}catch(s){console.warn("husly: could not load automations",s)}this._rel={...this._rel,[t]:e}}modes(){return[...new Set([...x(this._c.modes),...this._tagged(this._lb("mode"))])].filter(t=>this.ok(t))}picker(){let t=this._pick;if(!t)return f;let e=this._hass,s=(t.q??"").trim().toLowerCase(),a=t.rooms,o=p=>{let d=e.
entities[p],u=e.devices?.[d?.device_id];if(d?.area_id)return d.area_id;for(let m=0;u&&m<5;m++){if(u.area_id)return u.area_id;u=e.devices[u.parent_device_id]}return null},r=new Set(a?[...x(a.lights),...x(a.blinds),...x(a.climate),...x(a.devices),...["security","appliances","sensors","media","cameras"].flatMap(p=>x(a.auto?.[p])),a.temperature,a.humidity]:t.section?x(this._pref?.sections?.[t.section]?.items):this._tagged(t.label)),l=p=>t.section?this._setSection(t.section,{items:[...x(this._pref?.sections?.[t.
section]?.items),p]}):this._label(p,t.label,!0),c=Object.keys(t.section?e.states:e.entities).filter(p=>e.states[p]&&!e.entities[p]?.hidden&&!r.has(p)&&(!a||x(a.areaIds).includes(o(p)))&&(s?`${this.name(p)} ${e.states[p].attributes.friendly_name??""} ${this.areaName(p)??""} ${p}`.toLowerCase().includes(s):!e.entities[p]?.entity_category)).sort((p,d)=>this.name(p).localeCompare(this.name(d),q())),h=()=>this._pick=null;return n`<div class="scrim" @click=${h} @keydown=${p=>p.key==="Escape"&&h()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${i("Add device")}" @click=${p=>p.stopPropagation()}>
        <header>
          <p>${a?i("Add to {0}",a.name):t.title}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${h}>${this.ic("mdi:close")}</button>
        </header>
        <label class="search"
          >${this.ic("mdi:magnify")}<input
            type="search"
            placeholder="${i("Search by name or ID")}"
            aria-label="${i("Search by name or ID")}"
            .value=${t.q??""}
            @input=${p=>this._pick={...t,q:p.target.value}}
        /></label>
        <div class="res">
          ${c.slice(0,60).map(p=>n`<div class="row">
                <div class="grow"><b>${this.name(p)}</b><span>${[this.areaName(p),p].filter(Boolean).join(", ")}</span></div>
                <button class="pill" aria-label="${i("Add {0}",this.name(p))}" @click=${()=>l(p)}>${this.ic("mdi:plus")}${i("Add")}</button>
              </div>`)}${c.length>60?n`<p class="hint">${i("Showing 60 of {0}. Search to find more.",c.length)}</p>`:c.length?f:this.empty(s?i("No matches."):i("Everything in this room is already shown."))}
        </div>
      </div>
    </div>`}_night(t){let e=this.st("sun.sun")?.attributes,s=o=>{let r=new Date(o);return r.getHours()*60+r.getMinutes()};if(!e?.next_rising)return t.getHours()<7||t.getHours()>=20;let a=s(t);return a<s(e.next_rising)||a>=s(e.next_setting)}wxi(t,e){let s=ht[t]??[t,"mdi:weather-cloudy"],a=e&&this._night(e);return n`<ha-icon
      class="wi ${a&&t==="partlycloudy"?"":s[2]??""}"
      .icon=${a&&t==="partlycloudy"?"mdi:weather-night-partly-cloudy":a&&t==="sunny"?"mdi:weather-night":s[1]}
    ></ha-icon>`}_hourly(){let t=Date.now()-36e5;return x(this._wx?.hourly).map(e=>({...e,d:new Date(e.datetime)})).filter(e=>e.d>t)}outlook(){let t=new Date,e=t.getHours()>=18,s=B(t),a=B(t,1),o=this._hourly().filter(C=>B(C.d)===s||e&&B(C.d)===a);if(!o.length)return null;let r=C=>(C.precipitation??0)>=.1||C.precipitation==null&&ht[C.condition]?.[2]==="wet",l=o.findIndex(r),c=e?o.filter(C=>B(C.d)===a):o,h=(c.length?c:o).map(C=>C.temperature),p=C=>N(Math.round(C)||0,0),d=i("{0}° to {1}°",p(Math.
min(...h)),p(Math.max(...h))),u=o.some((C,T)=>r(C)&&o.slice(Math.max(0,T-3),T+4).some(R=>R.temperature<=.5)),m=Math.max(0,...o.map(C=>C.wind_gust_speed??0))/(this._ms()??3.6),_=[u&&["mdi:snowflake-alert",i("May be slippery")],m>=15&&["mdi:weather-windy",i("Gusts {0} m/s",N(m,0))]].filter(Boolean);if(l<0)return{text:i("Dry {0}",e?i("through tomorrow"):i("for the rest of the day")),span:d,eve:e,tags:_};let g=l;for(let C=l;C<o.length&&C-g<=3;C++)r(o[C])&&(g=C);let $=o.slice(l,g+1).filter(r),w=[...new Set(
$.map(C=>ht[C.condition]?.[2]==="wet"?ht[C.condition][0]:C.temperature<=0?i("Snow"):i("Precipitation")))].filter((C,T,R)=>C!==i("Rain")||!R.includes(i("Heavy rain"))).slice(0,2),k=w.length>1?i("{0} and {1}",w[0],w[1].toLowerCase()):w[0],b=$.reduce((C,T)=>C+(T.precipitation??0),0),z=(C,T=0)=>{let R=new Date(+C+T*36e5);return i("{0}{1}",it(R.getHours()),e&&B(C)===a?i(" tomorrow"):"")};return{text:l===0?g>=o.length-1?`${k} ${e?i("through tomorrow"):i("for the rest of the day")}`:i("{0} until around\
 {1}",k,z(o[g].d,1)):i("{0} from around {1}",k,z(o[l].d)),span:d,eve:e,tags:_,mm:b}}_ms(){let t=this.st(this.wxE)?.attributes.wind_speed_unit;return{"km/h":3.6,"m/s":1,mph:2.237,kn:1.944}[t]}wx(){let t=this.wxE,e=this.ok(t);if(!e)return f;let s=this.val(this._c.outdoor_temperature)??e.attributes.temperature,a=this.outlook(),o=(ht[e.state]??[e.state])[0],r=a?a.text.replace(i("around "),"").replace(/fra (kl\. \d\d) i morgen/,"i morgen $1"):o,l=a?.tags??[],c=s==null?"":`${N(Math.round(s)||0,0)}°`;
return n`<button
      class="wl"
      aria-label="${i("Weather: {0}",[c,o.toLowerCase(),a?.text,...l.map(h=>h[1])].filter(Boolean).join(", "))}"
      @click=${()=>this._go("weather")}
    >
      ${this.wxi(e.state,new Date)}${c?n`<b>${c}</b>`:f}<span>${r}</span>${l.map(([h])=>n`<ha-icon class="wtag" .icon=${h}></ha-icon>`)}${this.ic("mdi:chevron-right")}
    </button>`}vacs(){return this.byDomain("vacuum",void 0,this._c.vacuum)}vac(t){let e=this._hass,s=e.entities?.[t]?.device_id,a=s?Object.keys(e.entities).filter(h=>e.entities[h].device_id===s&&e.states[h]):[],o=(h,p)=>a.find(d=>d.startsWith(h+".")&&e.entities[d].translation_key===p)??a.find(d=>d.startsWith(h+".")&&d.endsWith("_"+p)),r=this.ok(o("sensor","vacuum_error"))?.state,l=a.find(h=>h.startsWith("sensor.")&&e.states[h].attributes.device_class==="battery"),c=this.st(t);return{f:o,bat:this.
val(l)??c.attributes.battery_level,rooms:this.ok(o("sensor","current_room"))?.state,error:r&&!["none","unknown","dock"].includes(r)?je[r]??this._hass.formatEntityState?.(this.st(o("sensor","vacuum_error")))??r:void 0,map:a.find(h=>h.startsWith("image."))}}vacTxt(t,e){let s=this.st(t).state;return[s==="error"&&e.error?e.error:s==="docked"&&e.bat<100?i("Charging"):He[s]??s,s==="cleaning"&&e.rooms,e.bat!=null&&`${N(e.bat,0)}${et()}`].filter(Boolean).join(", ")}_vacAll(t){this.ask(i("Start {0} in th\
e whole house?",this.name(t)),i("Start"),()=>this.call("vacuum","start",{},t))}vacBtns(t,e){let s=this.st(t).state,a=this.name(t),o=(l,c,h,p)=>e?n`<button class="pill ${p?"pri":""}" @click=${()=>this.call("vacuum",h,{},t)}>${this.ic(c)}${l}</button>`:n`<button class="rnd ${p?"pri":""}" aria-label="${l}, ${a}" @click=${()=>this.call("vacuum",h,{},t)}>${this.ic(c)}</button>`,r=o(i("To dock"),"mdi:home-import-outline","return_to_base");return s==="cleaning"?n`${o(i("Pause"),"mdi:pause","pause",1)}${r}`:
s==="paused"?n`${o(i("Resume"),"mdi:play","start",1)}${r}`:s==="returning"?o(i("Stop"),"mdi:stop","stop"):n`<button class="pill ${e?"pri":""}" @click=${()=>this._vacAll(t)}>
        ${this.ic("mdi:play")}${e?i("Whole house"):i("Start")}</button
      >${s==="docked"?f:r}`}robots(t){let e=this.vacs();return e.length?n`${this.head(i("Vacuum"))}
          <div class="card list">${e.map(s=>this.robotRow(s,t))}</div>`:f}robotRow(t,e){let s=this.vac(t),a=this.st(t).state;return n`<div class="row ${a==="error"?"isopen":""}">
      <button class="ri ${a==="cleaning"?"act":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
        ${this.ic(this._ownIcon(t)??(a==="error"?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"))}</button
      ><button
        class="grow"
        aria-label="${i("Open {0}",this.name(t))}"
        @click=${()=>{this._go(`robot/${t.split(".")[1]}`),this._from=e}}
      >
        <b>${this.name(t)}</b><span>${this.vacTxt(t,s)}</span></button
      >${this.vacBtns(t)}
    </div>`}async _loadVac(t){if(!(this._vm?.[t]||this._hass.entities?.[t]?.platform!=="roborock")){this._vm={...this._vm,[t]:{rooms:[]}},await null;try{let e=await this._hass.callWS({type:"call_service",domain:"roborock",service:"get_maps",target:{entity_id:t},return_response:!0});this._vm={...this._vm,[t]:{rooms:x(e.response?.[t]?.maps).map(s=>({name:s.name,rooms:Object.entries(s.rooms??{}).map(([a,o])=>({id:Number(a),name:o}))}))}}}catch(e){console.warn("husly: could not load rooms from the v\
acuum",e),this._vm={...this._vm,[t]:{error:!0,rooms:[]}}}this.requestUpdate()}}_crop(t){if(!t||this._mapUrl===t)return;this._mapUrl=t;let e=new Image;e.onload=()=>{try{let s=Math.min(1,460/e.width),a=document.createElement("canvas");a.width=Math.round(e.width*s),a.height=Math.round(e.height*s);let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0,a.width,a.height);let r=o.getImageData(0,0,a.width,a.height).data,l=a.width,c=a.height,h=0,p=0;for(let _=0;_<a.height;_++)for(let g=0;g<a.
width;g++)r[(_*a.width+g)*4+3]>20&&(g<l&&(l=g),g>h&&(h=g),_<c&&(c=_),_>p&&(p=_));if(h<=l)return void(this._mapInfo={src:t});let d=document.createElement("canvas"),u=(h-l+1)/s,m=(p-c+1)/s;d.width=Math.round(u),d.height=Math.round(m),d.getContext("2d").drawImage(e,l/s,c/s,u,m,0,0,d.width,d.height),this._mapInfo={src:d.toDataURL()}}catch{this._mapInfo={src:t}}this.requestUpdate()},e.src=t}pRobot(){let t=this.vacs(),e=t.find(O=>O.split(".")[1]===this._sub)??t[0],s=(O,L)=>n`<header class="rh">
          <button
            class="rnd"
            aria-label="${i("Back")}"
            @click=${()=>{let E=this._from;this._from=null,this._go(E??"home")}}
          >
            ${this.ic("mdi:chevron-left")}
          </button>
          <div class="grow">
            <h1>${O}</h1>
            ${L?n`<div class="sum"><span>${L}</span></div>`:f}
          </div>
          ${e?n`<button class="tb" @click=${()=>this.call("vacuum","locate",{},e)}>${this.ic("mdi:map-marker-radius-outline")}${i("Locate")}</button>`:f}${this.corner(!1)}
        </header>`;if(!e)return n`${s(i("Vacuum"))}${this.empty(i("The vacuum is unavailable."))}`;this._loadVac(e);let a=this.vac(e),o=this.st(e),r=o.attributes,l=this._vm?.[e],c=this.ok(a.f("select","selected_map"))?.state,h=(l?.rooms.find(O=>O.name===c)??l?.rooms[0])?.rooms??[],p=(this._vsel??[]).filter(O=>h.some(L=>L.id===O)),d=this._vrep===2,u=this.name(e),m=["cleaning","returning"].includes(o.state),_=this.st(a.map)?.attributes.entity_picture;this._crop(_);let g=()=>this.ask(i("Vacuum {0}{\
1}?",p.map(O=>h.find(L=>L.id===O).name.toLowerCase()).join(", ").replace(/, ([^,]*)$/,i(" and $1")),d?i(" twice"):""),i("Start"),()=>{this.call("vacuum","send_command",{command:"app_segment_clean",params:[{segments:p,repeat:d?2:1}]},e),this._vsel=[]}),$=(O,L,E,I,y)=>n`<div class="vset">
        <span>${O}</span>
        <div class="opts" role="group" aria-label=${O}>
          ${E.map(M=>n`<button aria-pressed=${M===I} @click=${()=>y(M)}>${Le[M]??M}</button>`)}
        </div>
      </div>`,w=this.ok(a.f("binary_sensor","mop_attached"))?.state==="on",k=a.f("select","mop_intensity"),b=["quiet","gentle","balanced","turbo","max"],z=x(r.fan_speed_list),S=[...b.filter(O=>z.includes(O)),...z.filter(O=>!b.includes(O)&&O!=="off")],C=O=>{let L=a.f("sensor",O),E=this.val(L),I=this.st(L)?.attributes.unit_of_measurement;return E==null?null:E*({s:1,min:60,h:3600,d:86400}[I]??1)},T=this.ok(a.f("sensor","last_clean_end"))?.state,R=this.val(a.f("sensor","cleaning_area")),U=C("cleanin\
g_time"),V=[[i("Filter"),"filter_time_left",150,i("Replace soon")],[i("Main brush"),"main_brush_time_left",300,i("Replace soon")],[i("Side brush"),"side_brush_time_left",200,i("Replace soon")],[i("Sensors"),"sensor_time_left",30,i("Clean soon")]].map(([O,L,E,I])=>({l:O,h:C(L)==null?null:C(L)/3600,max:E,t:I})).filter(O=>O.h!=null),H=T&&new Date(T),A=H?Math.round((new Date(B(new Date)+"T12:00")-new Date(B(H)+"T12:00"))/864e5):0;return n`${s(u,this.vacTxt(e,a))}
      <div class="narrow mas">
        <section class="u">
          ${o.state==="error"?n`<div class="card list">
                  <div class="row isopen">
                    <span class="ri">${this.ic("mdi:robot-vacuum-alert")}</span>
                    <div class="grow"><b>${a.error??i("Needs help")}</b></div>
                  </div>
                </div>`:f}
          <div class="vb">${this.vacBtns(e,!0)}</div>
          ${this._mapInfo&&_?n`<button class="card vkart" aria-label="${i("Map of {0}, open full size",c??i("the house"))}" @click=${()=>this.info(a.map)}><img src=${this._mapInfo.src} alt="" /></button>`:f}
        </section>
        ${h.length?n`<section class="u">
                ${this.head(i("Choose rooms"),p.length?n`<button class="tb" @click=${()=>this._vsel=[]}>${i("Clear")}</button>`:f,"mdi:floor-plan")}
                <div class="card vr">
                  <div class="opts vrom" role="group" aria-label="${i("Rooms")}">
                    ${h.map(O=>n`<button aria-pressed=${p.includes(O.id)} @click=${()=>this._vsel=p.includes(O.id)?p.filter(L=>L!==O.id):[...p,O.id]}>${O.name}</button>`)}
                  </div>
                  <div class="vgo">
                    <button class="tb" aria-pressed=${d} @click=${()=>this._vrep=d?1:2}>${this.ic("mdi:repeat")}${i("Twice")}</button
                    ><button class="pill pri" ?disabled=${!p.length||m} @click=${g}>
                      ${this.ic("mdi:play")}${m?i("Busy"):p.length?i("Start in {0} rooms",p.length):i("Choose rooms first")}
                    </button>
                  </div>
                </div>
              </section>`:l?.error?n`<p class="hint">${i("Could not load the rooms from")} ${u}.</p>`:f}
        ${S.length||w&&k?n`<section class="u">
                ${this.head(i("Settings"),void 0,"mdi:tune-variant")}
                <div class="card vr">
                  ${S.length?$(i("Suction"),e,S,r.fan_speed,O=>this.call("vacuum","set_fan_speed",{fan_speed:O},e)):f}${w&&this.ok(k)?$(i("Mop water"),k,x(this.st(k).attributes.options).filter(O=>O!=="custom_water_flow"),this.st(k).state,O=>this.call("select","select_option",{option:O},k)):f}
                </div>
              </section>`:f}
        ${H?n`<section class="u">
                ${this.head(i("Last run"),void 0,"mdi:history")}
                <div class="card list">
                  <div class="row">
                    <div class="grow">
                      <b
                        >${A===0?i("Today"):A===1?i("Yesterday"):H.toLocaleDateString(q(),{weekday:"long",day:"numeric",month:"long"}).replace(/^./,O=>O.toUpperCase())}
                        ${i("at")} ${kt(H.getHours(),H.getMinutes())}</b
                      ><span>${[U&&i("{0} min",N(U/60,0)),R&&`${N(R,0)} m²`].filter(Boolean).join(", ")}</span>
                    </div>
                  </div>
                </div>
              </section>`:f}
        ${V.length?n`<section class="u">
                ${this.head(i("Maintenance"),void 0,"mdi:wrench-clock")}
                <div class="card list">
                  ${V.map(O=>{let L=Math.max(0,Math.min(100,O.h/O.max*100)),E=O.h<=0;return n`<div class="row use ${E||L<10?"warn":"good"}" style="--w:${L}%">
                      <div class="grow"><b>${O.l}</b><i class="meter"></i></div>
                      <span class="tag">${E?O.t:i("{0} hours left",N(O.h,0))}</span>
                    </div>`})}
                </div>
              </section>`:f}
      </div>`}pWeather(){let t=this.wxE,e=this.ok(t),s=n`<header class="rh">
        <button class="rnd" aria-label="${i("Back")}" @click=${()=>this._go("home")}>${this.ic("mdi:chevron-left")}</button>
        <div class="grow"><h1>${i("Weather")}</h1></div>
        ${this.corner(!1)}
      </header>`;if(!e)return n`${s}${this.empty(i("No weather service found in Home Assistant."))}`;let a=e.attributes,o=this.val(this._c.outdoor_temperature),r=this.outlook(),l=this._hourly().slice(0,24),c=x(this._wx?.daily).map(S=>({...S,d:new Date(S.datetime)})),h=this._ms(),p=this.st("sun.sun")?.attributes,d=S=>{let C=new Date(S);return`${kt(C.getHours(),C.getMinutes())}`},u=S=>N(Math.round(S)||0,0),m=Math.min(...c.map(S=>S.templow??S.temperature)),_=Math.max(...c.map(S=>S.temperature)),g=Math.
max(_-m,1),$=S=>S>=.1?N(S,1):"",w=[["mdi:weather-windy",a.wind_speed!=null&&h&&`${N(a.wind_speed/h,0)} m/s`,i("Wind")],["mdi:water-percent",a.humidity!=null&&`${N(a.humidity,0)}${et()}`,i("Humidity|short")],["mdi:weather-sunset-up",p?.next_rising&&d(p.next_rising),i("Sunrise")],["mdi:weather-sunset-down",p?.next_setting&&d(p.next_setting),i("Sunset")]].filter(S=>S[1]),k=n`<div class="card wxn">
        ${this.wxi(e.state,new Date)}
        <div class="grow"><strong>${u(o??a.temperature)}°</strong><span>${(ht[e.state]??[e.state])[0]}</span></div>
        ${r?n`<p>${r.text}, ${r.eve&&!r.text.includes(i("tomorrow ").trim())?i("tomorrow "):""}${r.span}.</p>
                ${r.tags.length?n`<div class="wt">${r.tags.map(([S,C])=>n`<em>${this.ic(S)}${C}</em>`)}</div>`:f}`:f}
        <div class="wf">${w.map(([S,C,T])=>n`<div>${this.ic(S)}<b>${C}</b><span>${T}</span></div>`)}</div>
      </div>`,b=n`${!l.length&&!c.length?this.empty(i("Waiting for the forecast.")):f}
        <p class="src">
          ${i("The numbers below the hours are precipitation in mm.")}${/met\.no/i.test(a.attribution??"")?i(" Forecast from MET Norway."):a.attribution?` ${a.attribution}`:""}
        </p>`,z=S=>{let C=B(S.d);return C===B(new Date)?i("Today"):C===B(new Date,1)?i("Tomorrow"):S.d.toLocaleDateString(q(),{weekday:"long"})};return this._size==="l"?n`${s}
        <div class="wxl ${l.length>1?"":"solo"}">${k}${l.length>1?this.wxGraf(l,$,u):f}</div>
        ${c.length?n`${this.head(i("Coming days"),void 0,"mdi:calendar-week")}
                <div class="wdl">
                  ${c.map(S=>n`<div class="card">
                        <b>${z(S)}</b>${this.wxi(S.condition)}<span class="tt"
                          ><strong>${u(S.temperature)}°</strong><i>${u(S.templow??S.temperature)}°</i></span
                        ><em>${S.precipitation>=.1?n`${this.ic("mdi:water")}${N(S.precipitation,1)} mm`:i("Dry|surface")}</em>
                      </div>`)}
                </div>`:f}${b}`:n`${s}${k}
    ${l.length?n`${this.head(i("Next 24 hours"),void 0,"mdi:clock-outline")}
            <div class="card wh" tabindex="0" role="group" aria-label="${i("Hour by hour")}">
              ${l.map((S,C)=>n`<div><span>${C&&S.d.getHours()===0?S.d.toLocaleDateString(q(),{weekday:"short"}).replace(".",""):St(S.d.getHours())}</span>${this.wxi(S.condition,S.d)}<b>${u(S.temperature)}°</b><em>${$(S.precipitation)}</em></div>`)}
            </div>`:f}
    ${c.length?n`${this.head(i("Coming days"),void 0,"mdi:calendar-week")}
            <div class="card list wd">
              ${c.map(S=>{let C=S.templow??S.temperature,T=B(S.d);return n`<div class="row">
                  <b
                    >${T===B(new Date)?i("Today"):T===B(new Date,1)?i("Tomorrow"):S.d.toLocaleDateString(q(),{weekday:"long"})}</b
                  >${this.wxi(S.condition)}<em>${S.precipitation>=.1?`${N(S.precipitation,1)} mm`:""}</em><span>${u(C)}°</span
                  ><i><u style="left:${(C-m)/g*100}%;right:${(_-S.temperature)/g*100}%"></u></i><b class="hi">${u(S.temperature)}°</b>
                </div>`})}
            </div>`:f}
    ${b}`}_inside(t){let e=x(this._c.light_exceptions??["Outdoors","Outside","Garden","Utendørs","Ute","Hage","Christmas","Jul"]),s=r=>String(r??"").trim().toLowerCase(),a=e.map(s),o=new Set(e.filter(r=>String(r).startsWith("light.")));for(let r of[...x(this._base.rooms),...this._c.rooms])if(a.includes(s(r.name)))for(let l of x(r.lights))o.add(l);for(let r of this._tagged(this._lb("christmas")))o.add(r);if(!this._c.light_exceptions||a.some(r=>["jul","christmas"].includes(r)))for(let r of Object.
keys(this._hass.states))/^light\.(jul|christmas|xmas)/.test(r)&&o.add(r);for(let r of[...o])for(let l of x(this.st(r)?.attributes.entity_id))o.add(l);return t.filter(r=>!o.has(r)&&!a.includes(s(this.areaName(r)))&&!x(this.st(r)?.attributes.entity_id).some(l=>o.has(l)))}offBtn(t,e){let s=this._inside(this.on(this.lights()));return s.length?n`<button
          class=${t||"pill"}
          @click=${()=>this.ask(i("Turn off {0} lights indoors? Outdoor and Christmas lights stay on.",s.length),i("Turn off"),()=>this.call("light","turn_off",{},s))}
        >
          ${this.ic(e)}${i("Turn off indoors")}
        </button>`:f}wxGraf(t,e,s){let a=t.map(u=>u.temperature),o=Math.min(...a),r=Math.max(Math.max(...a)-o,3),l=u=>88-(u-o)/r*58,c=t.length,h=u=>(u+.5)/c*100,p=Math.max(2,...t.map(u=>u.precipitation??0)),d=t.map((u,m)=>`${h(m).toFixed(2)},${l(u.temperature).toFixed(1)}`);return n`<div class="card wg" role="group" aria-label="${i("Next 24 hours, hour by hour")}" style="--n:${c}">
      <h2>${this.ic("mdi:clock-outline")}${i("Next 24 hours")}</h2>
      <div class="wr">
        ${t.map((u,m)=>n`<div><span>${m&&u.d.getHours()===0?u.d.toLocaleDateString(q(),{weekday:"short"}).replace(".",""):St(u.d.getHours())}</span>${this.wxi(u.condition,u.d)}</div>`)}
      </div>
      <div class="wp">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="${h(0)},100 ${d.join(" ")} ${h(c-1)},100" />
          <polyline points=${d.join(" ")} /></svg
        >${t.map((u,m)=>n`<b style="left:${h(m)}%;top:${l(u.temperature)}%">${s(u.temperature)}°</b>`)}
      </div>
      <div class="wr regn">
        ${t.map(u=>n`<div><i style="height:${(u.precipitation??0)/p*100}%"></i><em>${e(u.precipitation)}</em></div>`)}
      </div>
    </div>`}_fire(t){this.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:{}}))}_nav(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}get _lovelace(){for(let t=this;t;t=t.assignedSlot??t.parentNode??t.host)if(t!==this&&t.lovelace?.enableFullEditMode)return t.lovelace;return null}_editYaml(){let t=this._lovelace;t?.mode==="storage"?t.enableFullEditMode():t?this._toast(i("This dashboard is edited in its YAML file")):this.
_nav(`${location.pathname}?edit=1&disable_km`)}_subNt(){let t=this._hass?.connection;if(!this.isConnected||!t?.subscribeMessage||this._ntSub)return;let e=this._ntSub={},s={};e.p=t.subscribeMessage(a=>{if(a.type==="current")s={...a.notifications};else if(a.type==="removed"){s={...s};for(let o in a.notifications)delete s[o]}else s={...s,...a.notifications};this._nt=Object.keys(s).length},{type:"persistent_notification/subscribe"}),e.p.catch(a=>console.warn("husly: could not subscribe to notificati\
ons",a))}_closeMenu(t){this._menu=!1,t&&this.renderRoot.querySelector(".ava")?.focus()}async _openMenu(){this._menu=!0,await this.updateComplete,this.renderRoot.querySelector(".menu button")?.focus({preventScroll:!0})}avatar(t){let e=this._hass.user,s=this._hass.states,a=Object.keys(s).find(m=>m.startsWith("person.")&&e?.id&&s[m].attributes.user_id===e.id),o=a&&s[a].attributes.entity_picture,r=this._nt??0,l=String(e?.name??"?").trim().split(/\s+/).map(m=>m[0]).filter((m,_,g)=>_===0||_===g.length-
1).join("").toUpperCase(),c=o&&this._picErr!==o?n`<img
              src=${o}
              alt=""
              @error=${()=>{this._picErr=o,this.requestUpdate()}}
            />`:n`<span>${l}</span>`,h=this._hiddenList(),p=h.rooms.length+h.devices.length,d=[["Husly",[t&&["mdi:pencil-outline",i("Edit page"),()=>{this._edit=!0,window.scrollTo(0,0)}],p&&this._canEdit&&["mdi:eye-off-outline",i("Hidden"),()=>{this._msg=null,this._hiddenOpen=!0},p,"quiet"]]],["Home Assistant",[["mdi:bell-outline",i("Notifications"),()=>this._fire("hass-show-notifications"),r],(this.admin||!this._lovelace?.config?.kiosk_mode?.non_admin_settings?.kiosk)&&["mdi:menu",i("Sidebar"),
()=>this._fire("hass-toggle-menu")],["mdi:account-circle-outline",i("Profile settings"),()=>this._nav("/profile")]]],this.admin&&[i("Administrator"),[["mdi:cog-outline",i("Settings"),()=>this._nav("/config")],["mdi:code-braces",i("Edit YAML"),()=>this._editYaml()]]]].filter(Boolean).map(([m,_])=>[m,_.filter(Boolean)]).filter(([,m])=>m.length),u=m=>{let _=[...this.renderRoot.querySelectorAll(".menu button")],g=_.indexOf(this.renderRoot.activeElement);m.key==="Escape"?this._closeMenu(!0):m.key==="\
Tab"?this._closeMenu():(m.key==="ArrowDown"||m.key==="ArrowUp")&&(m.preventDefault(),_[(g+(m.key==="ArrowDown"?1:_.length-1))%_.length].focus())};return n`<div class="avw">
      <button
        class="ava"
        aria-haspopup="menu"
        aria-expanded=${!!this._menu}
        aria-label="${i("{0}, menu{1}",e?.name??i("Profile"),r?`, ${r} ${r===1?i("notification"):i("notifications")}`:"")}"
        @click=${()=>this._menu?this._closeMenu():this._openMenu()}
      >
        ${c}</button
      >${r?n`<i class="bdg" aria-hidden="true">${r>9?"9+":r}</i>`:f}
      ${this._menu?n`<div class="away" @click=${()=>this._closeMenu()}></div>
              <div class="menu" role="menu" aria-label="${i("Profile menu")}" @keydown=${u}>
                ${d.map(([m,_])=>n`<div role="group" aria-label=${m}>
                      <h3 aria-hidden="true">${m}</h3>
                      ${_.map(([g,$,w,k,b])=>n`<button
                            role="menuitem"
                            @click=${()=>{this._closeMenu(),w()}}
                          >
                            ${this.ic(g)}<span>${$}</span>${k?n`<em class=${b??""}>${k}</em>`:f}
                          </button>`)}
                    </div>`)}
              </div>`:f}
    </div>`}pHome(){let t=new Date,e=t.getHours(),s=e<5?i("Good night"):e<10?i("Good morning"):e<18?i("Hello"):i("Good evening");return this._edit?n`<header>
          <h1>${i("Home")}</h1>
          ${this.corner()}
        </header>
        ${this.homeBody()}`:n`<header>
        <div>
          <h1>${s}${this._hass.user?.name?` ${this._hass.user.name.trim().split(/\s+/)[0]}`:""}</h1>
          <p>
            ${t.toLocaleDateString(q(),{weekday:"long",day:"numeric",month:"long"})}${this.wxE||this.val(this._c.outdoor_temperature)==null?"":i(", {0}° outside",N(this.val(this._c.outdoor_temperature),0))}
          </p>
        </div>
        ${this._size==="l"&&!this._homeOff().includes("alerts")?this.alerts():f}${this.corner()}
      </header>
      ${this._size==="l"&&!this._homeOff().includes("now")?this.topCards():f} ${this.homeBody()}`}homeSections(){let t=[["now",i("Weather, energy, mail and waste"),()=>this.today()],["alerts",i("Alerts"),()=>this.alerts()],["quick",i("Mode and quick actions"),()=>this.quick()],["rom",i("Rooms"),()=>this.rooms()],["locks",i("Alarm and locks"),()=>this.locksSection(),1],["media",i("Now playing"),()=>this.media(),1],["cameras",i("Cameras"),()=>this.cameras(),1],["energy",i("Power now"),()=>this.power(
!0),1],this.ok(this._c.main_climate)&&["heat_pump",i("Heat pump"),()=>this.dial(this._c.main_climate),1],...this._ownSections("home").map(a=>[a.id,a.name||i("Section"),()=>this.ownSection(a),0,1]),this.vacs().length&&["robot",i("Vacuum"),()=>this.robots(),1]].filter(Boolean),e=[...x(this._pref?.lister?.home)],s=t.map(a=>a[0]);return e.length&&s.forEach((a,o)=>{e.includes(a)||e.splice(e.indexOf(s.slice(0,o).reverse().find(r=>e.includes(r)))+1,0,a)}),e.length?t.sort((a,o)=>e.indexOf(a[0])-e.indexOf(
o[0])):t}_homeOff(){return this._pref?.lister?.["home-off"]??["heat_pump","robot"]}alarmCard(t){let e=this.ok(t);if(!e)return f;let s=e.attributes,a=s.supported_features??0,o=this.name(t),r=e.state==="disarmed",l=e.state==="triggered",c=[["disarmed",i("Off"),"mdi:shield-off-outline","alarm_disarm",i("Disarm the alarm?"),0],["armed_home",i("Home|alarm"),"mdi:shield-home","alarm_arm_home",i("Arm home?"),1],["armed_away",i("Away"),"mdi:shield-lock","alarm_arm_away",i("Arm the whole house?"),2],["ar\
med_night",i("Night"),"mdi:shield-moon","alarm_arm_night",i("Arm for the night?"),4]].filter(p=>!p[5]||a&p[5]),h=p=>s.code_format&&(p==="disarmed"||s.code_arm_required!==!1);return n`<section class="card hp">
      <div class="row ${l?"isopen":""}">
        <button class="ri ${!r&&!l?"safe":""}" aria-label="${i("{0} in Home Assistant",this.name(t))}" @click=${()=>this.info(t)}>
          ${this.ic(this._ownIcon(t)??(l?"mdi:alarm-light":r?"mdi:shield-off-outline":"mdi:shield-check"))}</button
        ><button class="grow" @click=${()=>this.info(t)}>
          <b>${o}</b><span>${Ut[e.state]??e.state}${s.changed_by?`, ${String(s.changed_by).split(" ")[0]}`:""}</span>
        </button>
      </div>
      <div class="hpm" role="group" aria-label=${o}>
        ${c.map(([p,d,u,m,_])=>n`<button aria-pressed=${e.state===p} @click=${()=>e.state!==p&&(h(p)?this.info(t):this.ask(_,p==="disarmed"?i("Turn off"):i("Turn on"),()=>this.call("alarm_control_panel",m,{},t)))}>${this.ic(u)}${d}</button>`)}
      </div>
    </section>`}_securityGroups(){let t=this._c;return this._ord("security-groups",[["alarm",i("Alarm"),"mdi:shield-home-outline",[t.alarm]],["locks",i("Locks"),"mdi:lock-outline",x(t.locks)],["garage",i("Garage door"),"mdi:garage-variant",[t.garage_door]]].map(([e,s,a,o])=>[e,s,a,this._ord("security",o.filter(r=>this.ok(r)))]).filter(e=>e[3].length),e=>e[0])}arrows(t,e,s,a){return n`<div class="seg">
      <button aria-label="${i("Move {0} up",t)}" ?disabled=${e===0} @click=${()=>a(-1)}>${this.ic("mdi:chevron-up")}</button
      ><button aria-label="${i("Move {0} down",t)}" ?disabled=${e===s-1} @click=${()=>a(1)}>${this.ic("mdi:chevron-down")}</button>
    </div>`}securityEdit(){let t=this._securityGroups();return t.map(([e,s,a,o],r)=>n`${this.head(s,t.length>1?this.arrows(s,r,t.length,l=>this._saveList("security-groups",this._move(t.map(c=>c[0]),r,l))):void 0,a)}${this.sortEnt("security",o)}`)}locksSection(){let t=this.ok(this._c.alarm),e=[...x(this._c.locks),this._c.garage_door].filter(s=>this.ok(s));return t||e.length?n`${this.head(t?e.length?i("Alarm and locks"):i("Alarm"):i("Locks and garage"),void 0,t?"mdi:shield-home-outline":"mdi:lock-\
outline")}
          <div class="stack">
            ${this._securityGroups().reduce((s,[a,,,o])=>(a!=="alarm"&&s.at(-1)?.[0]==="rows"?s.at(-1)[1].push(...o):s.push([a==="alarm"?"alarm":"rows",[...o]]),s),[]).map(([s,a])=>s==="alarm"?this.alarmCard(a[0]):n`<div class="card list">${a.map(o=>this.safetyRow({},o))}</div>`)}
          </div>`:f}hiddenDialog(){if(!this._hiddenOpen)return f;let{rooms:t,devices:e}=this._hiddenList(),s=()=>this._hiddenOpen=!1,a=(o,r)=>n`<button class="pill" aria-label="${i("Show")} ${o}" @click=${r}>${this.ic("mdi:eye-outline")}${i("Show")}</button>`;return n`<div class="scrim" @click=${s} @keydown=${o=>o.key==="Escape"&&s()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${i("Hidden")}" @click=${o=>o.stopPropagation()}>
        <header>
          <p>${i("Hidden")}</p>
          <button class="rnd" aria-label="${i("Close")}" @click=${s}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${t.map(o=>n`<div class="row">
                <div class="grow"><b>${o}</b><span>${i("Room")}</span></div>
                ${a(o,()=>this._hideRoom(o,!1))}
              </div>`)}
          ${e.map(o=>n`<div class="row">
                <div class="grow"><b>${this.name(o)}</b><span>${this.areaName(o)??o}</span></div>
                ${a(this.name(o),()=>this._hide(o,!1))}
              </div>`)}
          ${t.length+e.length?f:n`<p class="hint">${i("Nothing is hidden.")}</p>`}
        </div>
      </div>
    </div>`}_alertKinds(){let t=this._c,e=s=>[...s].sort((a,o)=>`${this.areaName(a)??""} ${this.short(a)}`.localeCompare(`${this.areaName(o)??""} ${this.short(o)}`,q()));return[["locks",i("Unlocked locks"),e(x(t.locks))],["garage",i("Garage door open"),t.garage_door?[t.garage_door]:[]],["doors",i("Open doors and windows"),e(this.doors().filter(s=>s!==t.garage_door))],["lights",i("Lights that are on"),e(this.lights())],["blinds",i("Open blinds"),e(this.covers())],["batteries",i("Low battery"),e(this.
batteries())],["vacuum",i("Vacuum"),this.vacs()],["armed",i("Armed alarm"),t.alarm?[t.alarm]:[]],["triggered",i("Alarm triggered"),t.alarm?[t.alarm]:[],1],["hazards",i("Smoke, water and gas"),e(this.dangers()),1]].filter(s=>s[2].length)}alertsEdit(){let t=(s,a,o)=>n`<button class="tog" role="switch" aria-checked=${!a} aria-label="${i("Show alert: {0}",s)}" @click=${o}>${st}</button>`,e=(s,a,o,r)=>o&&r?this.ask(i("Turn off alerts for {0}? Husly will no longer warn you on Home.",a),i("Turn off"),()=>this.
_setAlert(s,!0)):this._setAlert(s,o);return n`${this.head(i("Alerts"),void 0,"mdi:bell-ring-outline")}
      <div class="card list alst">
        ${this._alertKinds().map(([s,a,o,r])=>{let l=this._alertOff(s),c=this._alertOpen===s&&!l,h=o.length>1,p=o.filter(u=>!this._alertOff(u)).length,d=l?i("Not shown"):h&&p<o.length?i("{0} of {1} devices",p,o.length):h?i("All {0} devices",o.length):"";return n`<div class="row">
              ${h&&!l?n`<button class="grow" aria-expanded=${c} @click=${()=>this._alertOpen=c?null:s}>
                      <b>${a}${this.ic(c?"mdi:chevron-up":"mdi:chevron-down")}</b><span>${d}</span>
                    </button>`:n`<div class="grow"><b>${a}</b>${d?n`<span>${d}</span>`:f}</div>`}
              ${t(a,l,()=>e(s,a,!l,r))}
            </div>
            ${c?o.map(u=>{let m=this._alertOff(u),_=this.short(u),g=[_,this.areaName(u)].filter(Boolean).join(", ");return n`<div class="row deep">
                      <div class="grow"><b>${_}</b>${this.areaName(u)?n`<span>${this.areaName(u)}</span>`:f}</div>
                      ${t(g,m,()=>e(u,g,!m,r))}
                    </div>`}):f}`})}
      </div>
      <p class="hint">${i("Press a type to choose device by device.")}</p>`}_alertOff(t){return!!this._pref?.alertsOff?.[t]}_setAlert(t,e){this._setPref({alertsOff:{...this._pref?.alertsOff,[t]:e}})}homeBody(){let t=this.homeSections(),e=this._homeOff(),s=t.filter(a=>!e.includes(a[0]));return this._edit?n`${this.head(i("Sections"),void 0,"mdi:view-agenda-outline")}${this.sorter("home",t.map(([a,o])=>({id:a,name:o,sub:e.includes(a)?i("Not shown"):""})),a=>this._saveList("home",a),a=>a==="rom"?f:n`<button
                  class="tog"
                  role="switch"
                  aria-checked=${!e.includes(a)}
                  aria-label="${i("Show {0} on Home",t.find(o=>o[0]===a)[1])}"
                  @click=${()=>this._saveList("home-off",e.includes(a)?e.filter(o=>o!==a):[...e,a])}
                >
                  ${st}
                </button>`)}
        <p class="hint">
          ${i("Empty sections, such as “Now playing” when nothing is playing, are not shown.")}${this._size==="l"?i(" On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below."):""}
        </p>
        ${e.includes("alerts")?f:this.alertsEdit()} ${this.rooms()}${this.ownEdit("home")}`:this._size!=="l"?n`<div class="sec">
        ${tt(s,a=>a[0],a=>n`<div>${a[2]()}</div>`)}
      </div>`:n`${e.includes("quick")?f:this.quick()}
      <div class="cols">
        <div>${this.rooms()}${s.filter(a=>a[4]).map(a=>a[2]())}${s.filter(a=>a[0]==="energy").map(a=>a[2]())}</div>
        <aside>${s.filter(a=>a[3]&&a[0]!=="energy").map(a=>n`<div>${a[2]()}</div>`)}</aside>
      </div>`}pLights(){let t=this.lights().filter(l=>this.ok(l)),e=this.on(t),s=this._filter,a=l=>this.ok(l)&&(s==="all"||s==="on"==(this.st(l).state==="on")),o=this._c.rooms.map(l=>[l.name,this._sorted(l,l.lights).filter(a)]).filter(l=>l[1].length),r=this._edit;return n`<header>
        <h1>${i("Lights")}</h1>
        ${this.corner()}
      </header>
      ${this.withOwn("lights",r?n`<p class="hint lead">${i("Change the order of the rooms on Home.")}</p>
              ${this._c.rooms.filter(l=>x(l.lights).some(c=>this.ok(c))).map(l=>n`${this.head(l.name,void 0,l.icon)}${this.sorter("lights-"+l.name,this._sorted(l,x(l.lights).filter(c=>this.ok(c))).map(c=>({id:c,name:this.name(c)})),c=>this._saveIn(l,c))}`)}`:n`<div class="frow">
                <div class="filter" role="group" aria-label="${i("Filter lights")}">
                  ${[["on",i("On"),e.length],["off",i("Off"),t.length-e.length],["all",i("All"),t.length]].map(([l,c,h])=>n`<button aria-pressed=${s===l} @click=${()=>this._filter=l}>${c}<em>${h}</em></button>`)}
                </div>
                ${this.offBtn("","mdi:lightbulb-off-outline")}
              </div>
              ${o.length&&this._size==="l"?n`<div class="lk">
                      ${tt(o,l=>l[0],([l,c])=>{let h=this._c.rooms.find(u=>u.name===l),p=x(h?.lights).filter(u=>this.ok(u)),d=this.on(p);return n`<section class="card ${d.length?"":"off"}">
                            <header>
                              <button class="grow" aria-label="${i("Open {0}",l)}" @click=${()=>this._go("room-"+l)}>
                                ${this.ic(h?.icon??"mdi:floor-plan")}<b>${l}</b
                                ><span>${d.length?i("{0} of {1} on",d.length,p.length):i("Off")}</span></button
                              ><button
                                class="tog"
                                role="switch"
                                aria-checked=${d.length>0}
                                aria-label="${i("All lights, {0}",l)}"
                                @click=${()=>this.call("light",d.length?"turn_off":"turn_on",{},d.length?d:p)}
                              >
                                ${st}
                              </button>
                            </header>
                            ${tt(c,u=>u,u=>this.light(u))}
                          </section>`})}
                    </div>`:o.length?n`<div class="groups">
                        ${tt(o,l=>l[0],([l,c])=>n`<section>
                              ${this.head(l,void 0,this._c.rooms.find(h=>h.name===l)?.icon)}
                              <div class="lights">
                                ${tt(c,h=>h,h=>this.light(h))}
                              </div>
                            </section>`)}
                      </div>`:this.empty(s==="on"?i("All lights are off."):i("No lights here."))}`)}`}pClimate(){let t=this._c,e=[...new Set([...t.rooms.flatMap(m=>x(m.climate)),...x(t.climate)])].filter(m=>m!==t.main_climate&&this.ok(m)),s=m=>/kabel|kabler|gulv|floor|heating cable/i.test(`${m} ${this.name(m)}`),a=[["heaters",i("Heaters"),e.filter(m=>!s(m))],["floor_heating",i("Floor heating"),e.filter(s)]].filter(m=>m[2].length),o=this.covers().filter(m=>this.ok(m)),r=o.filter(m=>Z(m,t.outdoor_covers??
["cover.*zipscreen*","cover.*markise*","cover.*awning*","cover.*pergola*"])),l=o.filter(m=>!r.includes(m)),c=m=>this.placed(m,/rullegardin|roller (blind|shade)|blinds?|shades?|curtains?/i),h=t.rooms.filter(m=>this.val(m.temperature)!=null||this.val(m.humidity)!=null),p=t.humidity_limit??65,d=this._size==="l",u=([m,_,g])=>n`${this.head(_)}
          <div class="card list">${this._ord(m,g).map($=>this.heater($,m==="floor_heating"))}</div>`;return d&&(!this._sub||this._sub==="heating"||!["indoor","shades"].includes(this._sub))&&this._loadHeat([t.main_climate,...e].filter(m=>this.ok(m))),this.subs(i("Climate"),[(e.length||this.ok(t.main_climate))&&["heating",i("Heating"),()=>d?n`${this.heatLegend()}
                <div class="vk">
                  ${[...this.ok(t.main_climate)?[[t.main_climate,this.name(t.main_climate),i("Main heating")]]:[],...a.flatMap(([m,_,g])=>this._ord(m,g).map($=>[$,m==="floor_heating"?this.cableName($):this.heaterName($),m==="floor_heating"?i("Floor heating"):i("Heater")]))].map(m=>this.heatCard(...m))}
                </div>`:n`<div class="duo">
                <div>${this.dial(t.main_climate)}</div>
                <div>${a.map(u)}</div>
              </div>`,(a.length||this.ok(t.main_climate))&&(()=>[...this.ok(t.main_climate)?[n`${this.head(i("Main heating"),void 0,"mdi:heat-pump-outline")}${this.sortEnt("main_heating",[t.main_climate])}`]:[],...a.map(([m,_,g])=>n`${this.head(_)}${this.sortEnt(m,g,$=>m==="floor_heating"?this.cableName($):this.heaterName($))}`)])],h.length&&["indoor",i("Indoor climate"),()=>n`<div class="key">
              <span class="tmp"><i></i>${i("Temperature")}</span><span class="hum"><i></i>${i("Humidity")}</span><em>${i("Last 24 hours")}</em>
            </div>
            <div class="temps">
              ${h.map(m=>{let _=this.val(m.temperature),g=this.val(m.humidity),$=g>p;return n`<button
                  class="card temp"
                  aria-label="${i("Show indoor climate over time, {0}",m.name)}"
                  @click=${()=>{this._climateRoom=m.name,this._range==="u"&&this._setRange("u",[m.temperature,m.humidity]),this.requestUpdate()}}
                >
                  <span>${m.name}</span>
                  <div>
                    ${_==null?f:n`<strong>${N(_)}°</strong>`}${this.hvac(m)?n`<ha-icon class="hv ${this.hvac(m)[0]}" .icon=${this.hvac(m)[1]} role="img" aria-label=${this.hvac(m)[2]}></ha-icon>`:f}${g==null?f:n`<em class=${$?"high":""}>${this.ic($?"mdi:water-alert":"mdi:water-percent")}${N(g,0)}${et()}${$?i(" high"):""}</em>`}
                  </div>
                  ${this.spark2(m)}
                </button>`})}
            </div>`,()=>n`<p class="hint lead">${i("The same order is used on Home and Lights.")}</p>
            ${this.sorter("room-climate",h.map(m=>({id:m.name,name:m.name})),m=>this._saveRooms(m))}`],o.length&&["shades",i("Shades"),()=>d?this.blinds(this._ord("outdoor_covers",r),this._ord("blinds",l),c):n`<div class="narrow">
                ${r.length?n`${this.head(i("Outdoor shades"),void 0,"mdi:weather-sunny")}
                        <div class="card list">${this._ord("outdoor_covers",r).map(m=>this.cover(m))}</div>`:f}${l.length?n`${this.head(i("Blinds"))}
                        <div class="card grp">
                          <div class="both">
                            <button
                              class="pill"
                              aria-label="${i("Open all blinds to {0} percent. Tap three times to open fully.",t.blind_partial??75)}"
                              @click=${()=>this._openAll(l)}
                            >
                              ${this.ic("mdi:chevron-double-up")}${i("Open all")}</button
                            ><button
                              class="pill"
                              aria-label="${i("Close all blinds")}"
                              @click=${()=>{this._taps=0,this.call("cover","close_cover",{},l),this._toast(i("Closing the blinds"))}}
                            >
                              ${this.ic("mdi:chevron-double-down")}${i("Close all")}
                            </button>
                          </div>
                          <p>${i("One tap opens to {0}%, three taps open fully.",t.blind_partial??75)}</p>
                        </div>
                        <div class="card list">${this._ord("blinds",l).map(m=>this.cover(m,c(m)))}</div>`:f}
              </div>`,()=>n`${r.length>0?n`${this.head(i("Outdoor shades"),void 0,"mdi:weather-sunny")}${this.sortEnt("outdoor_covers",r)}`:f}${l.length?n`${this.head(i("Blinds"))}${this.sortEnt("blinds",l,c)}`:f}`]])}pEnergy(){let t=this.mine("raw_tomorrow",1),e=this._c.price_override,s=this._energyDevices().filter($=>this.ok($.switch)).map($=>{let w=this.st($.switch),k=$.switch.startsWith("climate."),b=k?w.attributes.hvac_action==="heating":w.state==="on";return{...$,s:w,on:w.state!=="off",w:this.
val($.power)??($.watt&&b?$.watt:0)}}),a=this._ui("usage","usage"),o=[...s].sort(($,w)=>w.w-$.w||w.on-$.on),r=a==="name"?[...s].sort(($,w)=>$.name.localeCompare(w.name,q())):a==="custom"?this._ord("usage",s,$=>$.switch):o,l=Math.max(...s.map($=>$.w),1),c=this._c.meter,h=$=>c?this.val(`${c}_${$}`):void 0,p=[[i("Today"),"dayuse","kWh",1],[i("Cost today"),"daycost",ft(),2],[i("This month"),"monthuse","kWh",0],[i("Cost this month"),"monthcost",ft(),0]].map(([$,w,k,b])=>[$,h(w),k,b,`${c}_${w}`]),d=["p\
eaks0","peaks1","peaks2"].map(h).filter($=>$>0),u=h("threshold"),m=this._size==="l",_=()=>n`<div class="narrow live">
          ${this.head(`${m?i("Appliances, "):""}${N(s.reduce((w,k)=>w+k.w,0),0)} W`,this.sortBy("usage",a,[["usage",i("Usage")],["name",i("Name")],["custom",i("Custom order")]]),"mdi:flash")}
          <div class="card list">
            ${r.map(w=>n`<div class="row use" style="--w:${w.w/l*100}%">
                  <span class="ri ${w.on&&w.w>=5?"hot":""}">${this.ic(w.icon??"mdi:power-plug")}</span
                  ><button class="grow" @click=${()=>this.info(w.switch)}>
                    <b>${w.name}</b><span>${w.on?w.w>0?N(w.w,0)+" W":i("Inactive"):i("Off")}</span><i class="meter"></i>
                  </button>
                  <button
                    class="tog"
                    role="switch"
                    aria-checked=${w.on}
                    aria-label=${w.name}
                    @click=${()=>{let k=()=>this.call(w.switch.split(".")[0],w.on?"turn_off":"turn_on",{},w.switch);w.on&&w.confirm?this.ask(i("Turn off {0}?",w.name.toLowerCase()),i("Turn off"),k):k()}}
                  >
                    ${st}
                  </button>
                </div>`)}
          </div>
        </div>`,g=()=>n`<p class="hint lead">${i("Used when you sort by “Custom order”.")}</p>
          ${this.sorter("usage",this._ord("usage",s,$=>$.switch).map($=>({id:$.switch,name:$.name})),$=>{this._setUi("usage","custom"),this._saveList("usage",$)})}`;return this.subs(i("Energy"),[["price",m&&s.length?i("Price and usage"):i("Price"),()=>{let $=n`${t.length?n`${this.head(i("Tomorrow"))}
                  <div class="card tm">${this.bars(t,!1)}</div>`:f}
          ${this.ok(e)?n`<div class="card list">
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
                      ${st}
                    </button>
                  </div>
                </div>`:f}`;return m&&s.length?n`<div class="duo">
                <div>${this.power(!1)}${$}</div>
                ${_()}
              </div>`:n`<div class="duo">
                <div>${this.power(!1)}</div>
                <div>${$}</div>
              </div>`},m&&s.length>1&&g],p.some(([,$])=>$!=null)&&["meter",i("Meter"),()=>{this._loadCost();let $=this.scheme(),w=this.bill(),k=this.bill(void 0,B(new Date)),b=this._pref?.energy??{},z=this.grid(B(new Date)),S=d.length?d.reduce((K,X)=>K+X,0)/d.length:null,C=S==null||!z?-1:z.tiers.findIndex(([K])=>S<K),T=z?.tiers[C],R=z?.tiers[C+1],U=T?.[1]??0,V=b.fixed??0,H=w&&w.sum+U+V,A=$==="norgespris"?"support":"norgespris",O=w&&this.bill(A),L=O&&O.sum+U+V,E=K=>i("{0}{1} {cur}",K<0?"−":"",N(
Math.abs(K),0)),I=T?z.tiers[C-1]?.[0]??0:0,y=[...d].sort((K,X)=>X-K).slice(0,2),M=d.length===3&&T?3*T[0]-y[0]-y[1]:null,j=[[i("Today"),h("dayuse"),"kWh",1],[i("Cost today"),k?k.sum:null,ft(),k?.sum<100?2:0],[i("This month"),h("monthuse"),"kWh",0],[i("Cost so far"),H,ft(),0]].filter(([,K])=>K!=null),F=(K,X,G)=>n`<div class="row">
                <div class="grow"><b>${K}</b>${G?n`<span>${G}</span>`:f}</div>
                <span class="tag ${X<0?"minus":""}">${E(X)}</span>
              </div>`;return n`<div class="narrow mal">
            <div class="card meterbox">
              <div class="facts">
                ${j.map(([K,X,G,W])=>n`<div><span>${K}</span><b>${G===ft()?yt(N(X,W)):`${N(X,W)} ${G}`}</b></div>`)}
              </div>
            </div>
            <div class="mas">
              <section class="u">
                ${w?n`${this.head(i("Your bill so far"),void 0,"mdi:receipt-text-outline")}
                        <div class="card list bill">
                          ${F(i("Electricity at spot price"),w.spot,i("{0} kWh, {1} {sub} on average",N(w.kwh,0),N(w.spot/w.kwh*100,0)))}${$==="none"?f:F(oe[$],w.adj)}${w.markup+V?F(i("Markup and fixed fee"),w.markup+V):n`<div class="row">
                                  <div class="grow"><b>${i("Supplier markup")}</b><span>${i("Not set")}</span></div>
                                  <button class="pill" @click=${()=>this._go("energy/contract")}>${i("Set")}</button>
                                </div>`}${z?F(i("Grid tariff, energy"),w.grid,i("{0}, {1} {sub}/kWh including taxes",z.name,N(this.kwh(0).gridCost*100,2))):f}${T?F(i("Grid tariff, capacity"),U,i("Tier {0} to {1} kW",I,T[0])):f}
                          <div class="row tot">
                            <div class="grow"><b>${i("Total")}</b></div>
                            <b>${E(H)}</b>
                          </div>
                        </div>
                        <p class="src">
                          ${i("Same usage with")} ${A==="support"?i("electricity support"):i("Norgespris")}:
                          <b>${E(L)}</b>${i(". Calculated from hourly usage and price. Your bill may differ slightly.")}
                        </p>`:this._costL?n`<p class="src">${i("Calculating the cost.")}</p>`:f}
              </section>
              ${d.length?n`<section class="u">
                      ${this.head(i("Power peaks this month"))}
                      <div class="card list">
                        ${d.map(K=>n`<div class="row use" style="--w:${K/Math.max(...d)*100}%">
                              <div class="grow"><b>${N(K,2)} kWh/h</b><i class="meter"></i></div>
                            </div>`)}
                        ${T?n`<div class="row">
                                  <div class="grow">
                                    <b>${i("Average of the three peaks")}</b
                                    ><span>${i("Tier {0} to {1} kW, {2} {cur}/month",I,T[0],N(U,0))}</span>
                                  </div>
                                  <span class="tag">${N(S,2)} kW</span>
                                </div>
                                ${R&&M!=null?n`<div class="row cap ${T[0]-S<.5?"near":""}">
                                        ${this.ic("mdi:arrow-up-bold-circle-outline")}
                                        <div class="grow">
                                          <b>${T[0]-S<.5?i("Close to the next tier"):i("To the next tier")}</b
                                          ><span>${i("A new daily peak of {0} kWh/h adds {1} {cur}",N(M,2),N(R[1]-U,0))}</span>
                                        </div>
                                      </div>`:f}`:u==null?f:n`<div class="row">
                                  <div class="grow"><b>${i("Capacity tier limit")}</b></div>
                                  <span class="tag">${N(u,0)} kW</span>
                                </div>`}
                      </div>
                    </section>`:f}
            </div>
          </div>`}],!m&&s.length&&["usage",i("Usage"),_,g],this.ok(this._c.electricity_price)&&["contract",i("Contract"),()=>n`<div class="narrow">${this.contract()}</div>`]])}changedAt(t){let e=this.st(t),s=Date.parse(e?.last_changed??"");if(!s||(this._rs??=new Map,this._rs.has(s)||this._rs.set(s,Object.values(this._hass.states).filter(r=>Math.abs(Date.parse(r.last_changed)-s)<15e3).length>100),this._rs.get(s)))return null;let a=new Date(s),o=Math.round((new Date(B(new Date)+"T12:00")-new Date(
B(a)+"T12:00"))/864e5);return i("{0} {1}",o===0?i("today"):o===1?i("yesterday"):a.toLocaleDateString(q(),{day:"numeric",month:"long"}),kt(a.getHours(),a.getMinutes()))}securityTile(t){let e=this.ok(t);if(!e)return f;let s=e.attributes,a=t.split(".")[0],o=this._hass,r=o.entities?.[t]?.device_id,l=r?Object.keys(o.entities).filter(w=>w!==t&&o.entities[w].device_id===r&&this.ok(w)):[],c=s.battery_level??this.val(l.find(w=>this.st(w).attributes.device_class==="battery"&&w.startsWith("sensor."))),h=this.
name(t),p=this.changedAt(t),d=s.changed_by&&a!=="cover"?String(s.changed_by).split(" ")[0]:null,u=[];p?u.push(["mdi:clock-outline",i("Since {0}{1}",p,d?`, ${d}`:"")]):d&&u.push(["mdi:account-outline",i("Last changed by {0}",d)]);let m,_,g=!0,$;if(a==="lock"){let w=e.state==="locked",k=l.find(b=>b.startsWith("binary_sensor.")&&pt.includes(this.st(b).attributes.device_class));g=w,m=w?"mdi:lock":"mdi:lock-open-variant",_=Dt[e.state]??e.state,k&&u.unshift([this.st(k).state==="on"?"mdi:door-open":"md\
i:door-closed",this.st(k).state==="on"?i("The door is open"):i("The door is closed"),this.st(k).state==="on"]),$=n`<button
        class="pill ${w?"":"pri"}"
        @click=${()=>w?this.ask(i("Unlock {0}?",h.toLowerCase()),i("Unlock"),()=>this.call("lock","unlock",{},t)):this.call("lock","lock",{},t)}
      >
        ${this.ic(w?"mdi:lock-open-variant":"mdi:lock")}${w?i("Unlock"):i("Lock")}
      </button>`}else if(a==="cover"){let w=e.state==="closed";g=w,m=w?"mdi:garage-variant":"mdi:garage-open-variant",_=At[e.state]??e.state,$=n`<button
        class="pill ${w?"":"pri"}"
        @click=${()=>this.ask(w?i("Open the garage door?"):i("Close the garage door?"),w?i("Open|verb"):i("Close"),()=>this.call("cover",w?"open_cover":"close_cover",{},t))}
      >
        ${this.ic(w?"mdi:garage-open-variant":"mdi:garage-variant")}${w?i("Open|verb"):i("Close")}
      </button>`}else{let w=s.supported_features??0,k=[["disarmed",i("Off"),"mdi:shield-off-outline","alarm_disarm",i("Disarm the alarm?"),0],["armed_home",i("Home|alarm"),"mdi:shield-home","alarm_arm_home",i("Arm home?"),1],["armed_away",i("Away"),"mdi:shield-lock","alarm_arm_away",i("Arm the whole house?"),2],["armed_night",i("Night"),"mdi:shield-moon","alarm_arm_night",i("Arm for the night?"),4]].filter(S=>!S[5]||w&S[5]),b=S=>s.code_format&&(S==="disarmed"||s.code_arm_required!==!1);g=e.state!==
"triggered",m=e.state==="triggered"?"mdi:alarm-light":e.state==="disarmed"?"mdi:shield-off-outline":"mdi:shield-check",_=Ut[e.state]??e.state;let z=x(s.open_sensors&&Object.keys(s.open_sensors));z.length&&u.unshift(["mdi:alert-outline",i("Open: {0}",z.map(S=>this.name(S)).join(", ")),!0]),$=n`<div class="opts am" role="group" aria-label=${h}>
        ${k.map(([S,C,T,R,U])=>n`<button aria-pressed=${e.state===S} @click=${()=>e.state!==S&&(b(S)?this.info(t):this.ask(U,S==="disarmed"?i("Turn off"):i("Turn on"),()=>this.call("alarm_control_panel",R,{},t)))}>${this.ic(T)}${C}</button>`)}
      </div>`}return n`<section class="card ff ${g?"":"bad"}">
      <button class="ft" aria-label="${i("{0}, {1}. Show details",h,_)}" @click=${()=>this.info(t)}>
        <span class="ri">${this.ic(m)}</span><span class="fn"><span>${h}</span><strong>${_}</strong></span
        >${c==null||Number.isNaN(Number(c))?f:n`<em class=${this.batt(Number(c))}>${this.ic(ne(Number(c)))}${N(Number(c),0)}${et()}</em>`}
      </button>
      <div class="fl">${u.map(([w,k,b])=>n`<span class=${b?"bad":""}>${this.ic(w)}${k}</span>`)}</div>
      ${$}
    </section>`}pSecurity(){let t=this._c,e=this.openings(),s=this.doors(),a=this.dangers(),o=[t.alarm,...x(t.locks),t.garage_door].filter(d=>this.ok(d)),r=this.byDomain("camera",void 0,t.cameras),l=this._ord("doors",s),c=()=>n`<div class="card list">
        ${[...l.filter(d=>e.includes(d)),...l.filter(d=>!e.includes(d))].map(d=>n`<div class="row ${e.includes(d)?"isopen":""}">
              <span class="ri">${this.ic(e.includes(d)?"mdi:door-open":this.ok(d)?"mdi:door-closed":"mdi:help-circle-outline")}</span
              ><button class="grow" @click=${()=>this.info(d)}>
                <b>${this.short(d)}</b>${this.areaName(d)?n`<span>${this.areaName(d)}</span>`:f}</button
              ><span class="tag ${e.includes(d)||!this.ok(d)?"bad":""}"
                >${e.includes(d)?i("Open"):this.ok(d)?i("Closed"):i("Unavailable")}</span
              >
            </div>`)}
      </div>`,h=()=>n`<div class="card list">
          ${this._ord("detectors",a).map(d=>{let u=this.ok(d),m=at[this.st(d).attributes.device_class],_=u?.state==="on";return n`<div class="row ${_?"isopen":""}">
              <span class="ri">${this.ic(m[2])}</span
              ><button class="grow" @click=${()=>this.info(d)}>
                <b>${this.short(d)}</b>${this.areaName(d)?n`<span>${this.areaName(d)}</span>`:f}</button
              ><span class="tag ${_||!u?"bad":""}">${u?_?m[1]:m[0]:i("Unavailable")}</span>
            </div>`})}
        </div>`,p=this._size==="l";return this.subs(i("Security"),[["status",i("Status"),()=>p?n`${o.length?n`<div class="sf">
                        ${this._securityGroups().flatMap(d=>d[3]).map(d=>this.securityTile(d))}
                      </div>`:f}
                <div class="tre s3">
                  ${s.length?n`<div>${this.head(i("Doors"),void 0,"mdi:door")}${c()}</div>`:f}${a.length?n`<div>${this.head(i("Detectors"),void 0,"mdi:smoke-detector-outline")}${h()}</div>`:f}${r.length?n`<div>${this.cameras()}</div>`:f}
                </div>`:n`<div class="stack narrow">
                ${this._securityGroups().map(([d,u,m,_])=>n`<section>${this.head(u,void 0,m)}${d==="alarm"?this.alarmCard(_[0]):n`<div class="card list">${_.map(g=>this.safetyRow({},g))}</div>`}</section>`)}
              </div>`,(o.length>0||p)&&(()=>p?n`${this.securityEdit()}${[["doors",i("Doors"),s],["detectors",i("Detectors"),a]].filter(d=>d[2].length).map(([d,u,m])=>n`${this.head(u)}${this.sortEnt(d,m,_=>this.short(_))}`)}`:this.securityEdit())],!p&&(s.length||t.doors)&&["doors",i("Doors"),()=>n`<div class="narrow">${s.length?c():this.empty(i("No door sensors match “doors” in the configuration."))}</div>`,s.length>0&&(()=>n`<p class="hint lead">${i("Open doors are always shown first.")}</p>
                ${this.sortEnt("doors",s,d=>this.short(d))}`)],!p&&a.length&&["detectors",i("Detectors"),()=>n`<div class="narrow">${h()}</div>`,a.length>0&&(()=>this.sortEnt("detectors",a,d=>this.short(d)))],r.length&&["cameras",i("Cameras"),()=>this.cameras(!1),r.length>0&&(()=>this.sortEnt("cameras",r))]])}taskRow(t){let e=r=>{let l=Date.parse(r.state.replace(" ","T"));return Number.isNaN(l)?null:Math.max(0,Math.floor((Date.now()-l)/864e5))},s=()=>{let r=new Date;return`${r.getFullYear()}-${String(
r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`},a=r=>{let l=this.st(r).state,c=()=>this.call("input_datetime","set_datetime",h.has_date===!1?{time:l}:h.has_time?{datetime:l}:{date:l},r),h=this.st(r).attributes,p=new Date().toTimeString().slice(0,8);this.call("input_datetime","set_datetime",h.has_date===!1?{time:p}:h.has_time?{datetime:`${s()} ${p}`}:{date:s()},r),this._toast(i("{0}: set to today",this.name(r)),null,/^\d/.test(l)?c:null)},o=e(this.st(t));return n`<div class="row">
      <span class="ri">${this.ic(this._ownIcon(t)??this.st(t).attributes.icon??"mdi:calendar-check-outline")}</span
      ><button class="grow" @click=${()=>this.info(t)}>
        <b>${this.name(t)}</b
        ><span>${o==null?i("Not recorded"):o===0?i("Today"):o===1?i("Yesterday"):i("{0} days ago",o)}</span></button
      ><button class="pill" @click=${()=>a(t)}>${this.ic("mdi:check")}${i("Done|task")}</button>
    </div>`}pMore(){let t=this._c,e=this.dead(),s=this.byDomain("sensor",g=>g.attributes.device_class==="battery"&&g.attributes.unit_of_measurement==="%"&&!Number.isNaN(parseFloat(g.state)),t.batteries).sort((g,$)=>this.val(g)-this.val($)),a=Object.keys(this._hass.states).filter(g=>g.startsWith("sensor.")&&!Z(g,t.hide)&&(!t.batteries||Z(g,t.batteries))&&!this._hass.entities?.[g]?.hidden&&this.st(g).attributes.device_class==="battery"&&this.st(g).state==="unavailable"),o=g=>this.taskRow(g),r=x(t.
other).map(g=>({...g,entities:x(g.entities).filter($=>this.ok($))})).filter(g=>g.entities.length),l=this._tagged(this._lb("other")).filter(g=>this.ok(g)),c=this.modes(),h=this.admin,p=[...new Set([...x(t.quick_actions).map(g=>g.entity),...Object.keys(this._hass.states).filter(g=>g.startsWith("scene.")&&!Z(g,t.hide))])].filter(g=>this.st(g)&&this.st(g).state!=="unavailable"),d=g=>x(t.quick_actions).find($=>$.entity===g),u=(g,$)=>h?n`<button class="pill add" @click=${()=>this._pick={label:g,title:$}}>${this.
ic("mdi:plus")}${i("Add")}</button>`:f,m=[...new Set([...x(t.admin),...this._tagged(this._lb("admin"))])].filter(g=>this.ok(g)),_=this._hiddenList().devices;return this.subs(i("More"),[(c.length||p.length||h)&&["mode",i("Mode"),()=>n`<div class="narrow mas">
            <section class="u">
              ${this.head(i("Modes"),u(this._lb("mode"),i("Add mode")),"mdi:tune-variant")}${c.length?n`<div class="stack">${this._ord("modes",c).map(g=>this.mode(g))}</div>`:this.empty(i("No modes added."))}
            </section>
            ${p.length?n`<section class="u">
                    ${this.head(i("Scenes"),void 0,"mdi:palette-outline")}
                    <div class="scenes">
                      ${this._ord("scenes",p).map(g=>n`<button class="card ${this._ran===g?"ran":""}" @click=${()=>this._run(g)}>${this.ic(this._ran===g?"mdi:check":d(g)?.icon??this._ownIcon(g)??this.st(g).attributes.icon??"mdi:palette")}<span>${d(g)?.name??this.name(g)}</span></button>`)}
                    </div>
                  </section>`:f}
          </div>`,()=>n`${c.length?n`${this.head(i("Modes"),void 0,"mdi:tune-variant")}${this.sortEnt("modes",c,void 0,g=>this._tagged(this._lb("mode")).includes(g)&&h?n`<button class="rnd" aria-label="${i("Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("mode"),!1)}>${this.ic("mdi:close")}</button>`:f)}`:f}${p.length?n`${this.head(i("Scenes"),void 0,"mdi:palette-outline")}
                  <p class="hint lead">${i("Also sets the order of the quick actions on Home.")}</p>
                  ${this.sortEnt("scenes",p,g=>d(g)?.name??this.name(g))}`:f}`],(this.vacs().length||x(t.maintenance).some(g=>this.st(g)))&&["maintenance",i("Upkeep"),()=>n`<div class="narrow">
            ${this.vacs().length?n`${this.robots("more/maintenance")}${x(t.maintenance).some(g=>this.st(g))?this.head(i("Tasks"),void 0,"mdi:calendar-check-outline"):f}`:f}
            <p class="hint lead" ?hidden=${!x(t.maintenance).some(g=>this.st(g))}>${i("“Done” sets the date to today and restarts the count.")}</p>
            <div class="card list" ?hidden=${!x(t.maintenance).some(g=>this.st(g))}>
              ${this._ord("maintenance",x(t.maintenance).filter(g=>this.st(g))).map(o)}
            </div>
          </div>`,()=>n`${this.vacs().length?n`${this.head(i("Vacuum"))}${this.sorter("vacuums",this.vacs().map(g=>({id:g,name:this.name(g),sub:this.areaName(g)})))}`:f}${x(t.maintenance).some(g=>this.st(g))?n`${this.head(i("Tasks"),void 0,"mdi:calendar-check-outline")}${this.sortEnt("maintenance",x(t.maintenance).filter(g=>this.st(g)))}`:f}`],s.length+a.length&&["batteries",i("Batteries"),()=>{let g=this._ui("batt","all"),$=this._ui("battsort","level"),w=H=>a.includes(H)?"gone":this.batt(this.val(
H)),k=[...s,...a],b=H=>k.filter(A=>H==="all"||w(A)===H).length,z=t.rooms.map(H=>H.name),S=H=>{let A=z.indexOf(H);return A<0?99:A},C=H=>this.areaName(H)??i("No area"),T=(H,A)=>this.short(H).localeCompare(this.short(A),q()),R=(H,A)=>(this.val(H)??-1)-(this.val(A)??-1)||T(H,A),U=k.filter(H=>g==="all"||w(H)===g).sort($==="name"?T:$==="rom"?(H,A)=>S(C(H))-S(C(A))||C(H).localeCompare(C(A),q())||R(H,A):$==="high"?(H,A)=>R(A,H):R),V=(H,A)=>{let O=this.val(H),L=w(H);return n`<div class="row use ${L}" style="--w:${O??
0}%">
              <span class="ri">${this.ic(L==="gone"?"mdi:battery-unknown":ne(O))}</span
              ><button class="grow" @click=${()=>this.info(H)}>
                <b>${this.short(H)}</b>${A?n`<span>${C(H)}</span>`:f}<i class="meter"></i></button
              ><span class="tag">${L==="gone"?i("Offline"):N(O,0)+et()}</span>
            </div>`};return n`<div class="narrow bt">
            <div class="filter stat" role="group" aria-label="${i("Filter by status")}">
              ${[["all",i("All")],["crit",i("Critical")],["warn",i("Low|battery")],["good",i("OK")],["gone",i("Offline")]].map(([H,A])=>n`<button class=${H} aria-pressed=${g===H} @click=${()=>this._setUi("batt",H)}><em>${b(H)}</em>${A}</button>`)}
            </div>
            ${this.head(`${U.length} ${U.length===1?i("battery"):i("batteries")}`,this.sortBy("battsort",$,[["level",i("Lowest level")],["high",i("Highest level")],["rom",i("Rooms")],["name",i("Name")]]),"mdi:battery-outline")}
            ${U.length?$==="rom"?[...new Set(U.map(C))].map(H=>n`<h3 class="lbl">${H}</h3>
                          <div class="card list">${U.filter(A=>C(A)===H).map(A=>V(A))}</div>`):n`<div class="card list">
                      ${tt(U,H=>H,H=>V(H,!0))}
                    </div>`:this.empty(i("No batteries with this status."))}
          </div>`},()=>this.sorter("batteries",[...s,...a].map(g=>({id:g,name:this.short(g),sub:this.areaName(g)})))],(r.length||l.length||h)&&["other",i("Other"),()=>n`<div class="narrow mas">
            ${this._ord("other",r,g=>g.name).map(g=>n`<section class="u">
                  ${this.head(g.name,void 0,g.icon)}
                  <div class="card list">${this._ord("other-"+g.name,g.entities).map($=>this.item($))}</div>
                </section>`)}
            <section class="u">
              ${l.length||h?this.head(i("Added"),u(this._lb("other"),i("Add to Other")),"mdi:playlist-plus"):f}${l.length?n`<div class="card list">${this._ord("other-own",l).map(g=>this.item(g))}</div>`:h?n`<p class="hint">${i("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`:f}
            </section>
          </div>`,()=>n`${r.length>0?n`${this.head(i("Groups"),void 0,"mdi:format-list-group")}${this.sorter("other",this._ord("other",r,g=>g.name).map(g=>({id:g.name,name:g.name})),g=>this._saveList("other",g))}`:f}${this._ord("other",r,g=>g.name).filter(g=>g.entities.length>0).map(g=>n`${this.head(g.name,void 0,g.icon)}${this.sortEnt("other-"+g.name,g.entities)}`)}${l.length?n`${this.head(i("Added"),void 0,"mdi:playlist-plus")}${this.sortEnt("other-own",l,void 0,g=>h?n`<button class="rnd" aria-label="${i(
"Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("other"),!1)}>${this.ic("mdi:close")}</button>`:f)}`:f}`],h&&["admin",i("Admin"),()=>n`<div class="narrow mas">
            <section class="u">
              <p class="hint lead">${i("Only shown to administrators.")}</p>
              ${this.head(i("Tools"),u(this._lb("admin"),i("Add to Admin")),"mdi:tools")}${m.length?n`<div class="card list">${this._ord("admin",m).map(g=>this.item(g,i("Turn on {0}?{1}",this.name(g),/permit_join/.test(g)?i(" The Zigbee network will be opened to new devices."):"")))}</div>`:n`<p class="hint">${i("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`}
            </section>
            ${e.length?n`<section class="u">
                    ${this.head(i("Unavailable ({0})",e.length),void 0,"mdi:lan-disconnect")}
                    <div class="card list">
                      ${e.map(g=>n`<div class="row">
                            <span class="ri">${this.ic("mdi:lan-disconnect")}</span>
                            <div class="grow">
                              <b>${this.st(g)?this.name(g):g}</b><span>${this.st(g)?g:i("Does not exist in Home Assistant")}</span>
                            </div>
                          </div>`)}
                    </div>
                  </section>`:f}
            ${_.length?n`<section class="u">
                    ${this.head(i("Hidden devices ({0})",_.length),void 0,"mdi:eye-off-outline")}
                    <div class="card list">
                      ${_.map(g=>n`<div class="row">
                            <div class="grow"><b>${this.name(g)}</b><span>${g}</span></div>
                            <button class="pill" @click=${()=>this._hide(g,!1)}>${this.ic("mdi:eye-outline")}${i("Show")}</button>
                          </div>`)}
                    </div>
                  </section>`:f}
          </div>`,()=>m.length?n`${this.head(i("Tools"),void 0,"mdi:tools")}${this.sortEnt("admin",m,void 0,g=>this._tagged(this._lb("admin")).includes(g)?n`<button class="rnd" aria-label="${i("Remove {0}",this.name(g))}" @click=${()=>this._label(g,this._lb("admin"),!1)}>
                      ${this.ic("mdi:close")}
                    </button>`:f)}`:f]])}pRoom(t){let e=A=>this._sorted(t,x(A).filter(O=>this.ok(O))),s=e(t.lights),a=e(t.blinds),o=t.auto??{},r=this.ok(this._c.main_climate)&&x(t.areaIds).some(A=>this._hass.areas?.[A]?.name===this.areaName(this._c.main_climate))?this._c.main_climate:null,l=e(t.climate),c=e(t.devices),h=this.val(t.temperature),p=this.val(t.humidity),d=this.val(t.lux),u=this._edit,m=(A,O)=>n`<div class="card list">${tt(A,L=>L,O)}</div>`,_=this._sorted(t,o.security),g=e(o.appliances),
$=this._sorted(t,o.sensors),w=e(o.media),k=e(o.cameras),b=this._size==="l",z={lights:s.length&&[i("Lights"),s,()=>n`<div class="lights ${b?"rl":""}">
            ${tt(s,A=>A,A=>this.light(A))}
          </div>`,()=>n`<button
            class="tog"
            role="switch"
            aria-checked=${!!this.on(s).length}
            aria-label="${i("All lights in {0}",t.name)}"
            @click=${()=>this.toggleLights(s)}
          >
            ${st}
          </button>`],heating:(l.length||r)&&[i("Heating"),l,()=>this._size==="l"?(this._loadHeat([r,...l].filter(Boolean)),n`<div class="vk en">
                  ${[r,...l].filter(Boolean).map(A=>this.heatCard(A,this._ownName(A),A===r?i("Main heating"):t.name))}
                </div>
                ${this.heatLegend()}`):n`<div class="stack">
                ${r?this.dial(r):f}${l.length?m(l,A=>this.heater(A,/varmekab|gulvvarme|floor heating|heating cable/i.test(this._ownName(A)),this._ownName(A))):f}
              </div>`],shades:a.length&&[i("Shades"),a,()=>b?n`<div class="gg rg">${a.map(A=>this.blindTile(A,this._ownName(A)))}</div>`:m(a,A=>this.cover(A))],security:_.length&&[i("Doors and security"),_,()=>b?this.tiles(_,A=>this.safetyTile(t,A)):m(_,A=>this.safetyRow(t,A))],appliances:g.length&&[i("Appliances"),g,()=>this._size==="l"?this.applianceTiles(t,g):m(g,A=>this.appliance(t,A))],sensors:$.length&&[i("Sensors"),$,()=>b?this.tiles($,A=>this.sensorTile(t,A)):m($,A=>this.sensorRow(t,A))],
media:w.length&&[i("Audio and video"),w,()=>b?this.tiles(w,A=>this.playerTile(t,A)):(()=>{let A=w.filter(L=>["playing","paused"].includes(this.st(L).state)),O=w.filter(L=>!A.includes(L));return n`${A.length?n`<div class="fg compact">${A.map(L=>this.playerTile(t,L))}</div>`:f}${O.length?m(O,L=>this.player(t,L)):f}`})()],cameras:k.length&&[i("Camera"),k,()=>n`<div class="cams">
            ${k.map(A=>n`<button class="cam" @click=${()=>this.info(A)}><img src=${this.st(A).attributes.entity_picture??""} alt="" loading="lazy" /><span>${this.name(A)}</span></button>`)}
          </div>`],devices:c.length&&[i("Devices"),c,()=>m(c,A=>this.item(A))],trend:(h!=null||p!=null)&&[i("Trend"),[],()=>this.climate(t),()=>n`<div class="filter mini" role="group" aria-label="${i("Period")}">
            ${[["d",i("24 h")],["u",i("7 d")]].map(([A,O])=>n`<button aria-pressed=${this._range===A} @click=${()=>this._setRange(A,[t.temperature,t.humidity])}>${O}</button>`)}
          </div>`]},S=Object.keys(z),C=x(this._pref?.roomPrefs?.[t.name]?.sections).filter(A=>S.includes(A)),T=[...C];S.forEach((A,O)=>{T.includes(A)||T.splice(O?T.indexOf(S[O-1])+1:0,0,A)});let R=x(this._pref?.roomPrefs?.[t.name]?.off),U=T.filter(A=>z[A]&&(u||!R.includes(A))),V=(A,O,L,E)=>n`<div class="seg">
        <button aria-label="${i("Move {0} up",A)}" ?disabled=${O===0} @click=${()=>E(-1)}>${this.ic("mdi:chevron-up")}</button
        ><button aria-label="${i("Move {0} down",A)}" ?disabled=${O===L-1} @click=${()=>E(1)}>${this.ic("mdi:chevron-down")}</button>
      </div>`,H=[[t.temperature,h,"mdi:thermometer",A=>N(A)+"°",i("Temperature")],[t.humidity,p,"mdi:water-percent",A=>N(A,0)+et(),i("Humidity")],[t.lux,d,"mdi:brightness-5",A=>N(A,0)+" lux",i("Brightness outside")]].filter(A=>A[1]!=null);return n`<header class="rh">
        <button
          class="rnd"
          aria-label="${i("Back")}"
          @click=${()=>{this._edit=!1,this._go(this._tab)}}
        >
          ${this.ic("mdi:chevron-left")}
        </button>
        <div class="grow">
          <h1>${t.name}</h1>
          ${H.length?n`<div class="sum">${H.map(([A,O,L,E,I])=>n`<button aria-label="${I} ${E(O)}" @click=${()=>this.info(A)}>${this.ic(L)}${E(O)}</button>`)}</div>`:f}
        </div>
        ${this.corner()}
      </header>
      ${this.withOwn("room-"+t.name,n`<div class=${u?"":"mas"}>
            ${tt(U,A=>A,(A,O)=>{let[L,E,I,y]=z[A];return u?n`${this.head(L,n`<div class="tools">
                        ${V(L,O,U.length,M=>this._roomPref(t,{sections:this._move(U,O,M)}))}<button
                          class="tog"
                          role="switch"
                          aria-checked=${!R.includes(A)}
                          aria-label="${i("Show {0}",L)}"
                          @click=${()=>this._roomPref(t,{off:R.includes(A)?R.filter(M=>M!==A):[...R,A]})}
                        >
                          ${st}
                        </button>
                      </div>`)}${E.length?this.sorter("room-"+t.name+A,E.map(M=>({id:M,name:this._roomName(t,M)})),M=>this._saveIn(t,M),M=>A==="devices"&&this.admin&&this._tagged(this._lb("show")).includes(M)?n`<button
                                    class="rnd"
                                    aria-label="${i("Remove")} ${this.name(M)}"
                                    @click=${()=>this._label(M,this._lb("show"),!1)}
                                  >
                                    ${this.ic("mdi:close")}
                                  </button>`:f):f}`:n`<section class="u">${this.head(L,y?.())}${I()}</section>`})}
          </div>
          ${u&&this.admin&&x(t.areaIds).length?n`<button class="pill add wide" @click=${()=>this._pick={rooms:t,label:this._lb("show")}}>${this.ic("mdi:plus")}${i("Add device")}</button>`:f}`)}`}render(){if(!this._hass||!this._c)return f;this._seen=new Set;let t=this._room&&this._c.rooms.find(s=>s.name===this._room);this._pick?.rooms&&t&&(this._pick.rooms=t);let e=t?this.pRoom(t):{weather:()=>this.pWeather(),robot:()=>this.pRobot(),home:()=>this.pHome(),lights:()=>this.pLights(),climate:()=>this.
pClimate(),energy:()=>this.pEnergy(),security:()=>this.pSecurity(),more:()=>this.pMore()}[this._tab]();return n`<div class="app">
        <nav aria-label="${i("Main menu")}">
          ${this._tabs().map(([s,a,o])=>n`<button aria-current=${!t&&(["weather","robot"].includes(this._tab)?"home":this._tab)===s?"page":f} @click=${()=>this._go(s)}>${this.ic(o)}<span>${a}</span></button>`)}
        </nav>
        <main>${e}</main>
      </div>
      ${this.applianceDialog()}${this.climateDialog()}${this.overrideDialog()}
      ${this._ask?n`<div class="scrim" @click=${()=>this._ask=null}>
              <div class="dlg" role="alertdialog" aria-modal="true" aria-label=${this._ask.text} @click=${s=>s.stopPropagation()}>
                <p>${this._ask.text}</p>
                <div>
                  <button class="pill" @click=${()=>this._ask=null}>${i("Cancel")}</button
                  ><button
                    class="pill pri"
                    @click=${()=>{let s=this._ask;this._ask=null,s.run()}}
                  >
                    ${this._ask.label}
                  </button>
                </div>
              </div>
            </div>`:f}${this.picker()}${this.wasteDialog()}${this.mailDialog()}${this.hiddenDialog()}${this.lookDialog()}${this._msg?n`<div class="toast" role="status">
              ${this._msg}${this._undo?n`<button
                      @click=${()=>{let s=this._undo;this._msg=null,this._undo=null,s()}}
                    >
                      ${i("Undo")}
                    </button>`:f}
            </div>`:f}`}static styles=vi};customElements.get("husly-dashboard")||customElements.define("husly-dashboard",Re);window.customCards=window.customCards||[];window.customCards.push({type:"husly-dashboard",name:"Husly",description:"A complete home dashboard that builds itself from your areas",documentationURL:"https://github.com/OnlyDrey/husly"})});export default Qi();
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
