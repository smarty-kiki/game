(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();const Cc="modulepreload",Ec=function(s,e){return new URL(s,e).href},gi={},Ac=function(e,t,a){let o=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const i=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");o=c(t.map(d=>{if(d=Ec(d,a),d in gi)return;gi[d]=!0;const p=d.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(a)for(let m=i.length-1;m>=0;m--){const g=i[m];if(g.href===d&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const f=document.createElement("link");if(f.rel=p?"stylesheet":Cc,p||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),p)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return o.then(i=>{for(const r of i||[])r.status==="rejected"&&n(r.reason);return e().catch(n)})};var So,K,Ur,Kr,Xt,vi,Vr,Xr,Do,eo,sa,Gr,Bn,pn,mn,ro={},lo=[],qc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ma=Array.isArray;function $t(s,e){for(var t in e)s[t]=e[t];return s}function jn(s){s&&s.parentNode&&s.parentNode.removeChild(s)}function Ns(s,e,t){var a,o,n,i={};for(n in e)n=="key"?a=e[n]:n=="ref"?o=e[n]:i[n]=e[n];if(arguments.length>2&&(i.children=arguments.length>3?So.call(arguments,2):t),typeof s=="function"&&s.defaultProps!=null)for(n in s.defaultProps)i[n]===void 0&&(i[n]=s.defaultProps[n]);return to(s,i,a,o,null)}function to(s,e,t,a,o){var n={type:s,props:e,key:t,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Ur,__i:-1,__u:0};return o==null&&K.vnode!=null&&K.vnode(n),n}function le(s){return s.children}function zt(s,e){this.props=s,this.context=e}function us(s,e){if(e==null)return s.__?us(s.__,s.__i+1):null;for(var t;e<s.__k.length;e++)if((t=s.__k[e])!=null&&t.__e!=null)return t.__e;return typeof s.type=="function"?us(s):null}function Lc(s){if(s.__P&&s.__d){var e=s.__v,t=e.__e,a=[],o=[],n=$t({},e);n.__v=e.__v+1,K.vnode&&K.vnode(n),Un(s.__P,n,e,s.__n,s.__P.namespaceURI,32&e.__u?[t]:null,a,t??us(e),!!(32&e.__u),o),n.__v=e.__v,n.__.__k[n.__i]=n,Jr(a,n,o),e.__e=e.__=null,n.__e!=t&&Yr(n)}}function Yr(s){if((s=s.__)!=null&&s.__c!=null)return s.__e=s.__c.base=null,s.__k.some(function(e){if(e!=null&&e.__e!=null)return s.__e=s.__c.base=e.__e}),Yr(s)}function yi(s){(!s.__d&&(s.__d=!0)&&Xt.push(s)&&!co.__r++||vi!=K.debounceRendering)&&((vi=K.debounceRendering)||Vr)(co)}function co(){try{for(var s,e=1;Xt.length;)Xt.length>e&&Xt.sort(Xr),s=Xt.shift(),e=Xt.length,Lc(s)}finally{Xt.length=co.__r=0}}function Wr(s,e,t,a,o,n,i,r,l,c,d){var p,u,f,m,g,v,x=a&&a.__k||lo,b=e.length;for(l=Rc(t,e,x,l,b),p=0;p<b;p++)(f=t.__k[p])!=null&&(u=f.__i!=-1&&x[f.__i]||ro,f.__i=p,v=Un(s,f,u,o,n,i,r,l,c,d),m=f.__e,f.ref&&u.ref!=f.ref&&(u.ref&&Kn(u.ref,null,f),d.push(f.ref,f.__c||m,f)),g==null&&m!=null&&(g=m),4&f.__u?(l=Zr(f,l,s),u.__e&&(u.__e=null)):typeof f.type=="function"&&v!==void 0?l=v:m&&(l=m.nextSibling),f.__u&=-7);return t.__e=g,l}function Rc(s,e,t,a,o){var n,i,r,l,c,d=t.length,p=d,u=0;for(s.__k=new Array(o),n=0;n<o;n++)(i=e[n])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=s.__k[n]=to(null,i,null,null,null):Ma(i)?i=s.__k[n]=to(le,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=s.__k[n]=to(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):s.__k[n]=i,l=n+u,i.__=s,i.__b=s.__b+1,r=null,(c=i.__i=$c(i,t,l,p))!=-1&&(p--,(r=t[c])&&(r.__u|=2)),r==null||r.__v==null?(c==-1&&(o>d?u--:o<d&&u++),typeof i.type!="function"&&(i.__u|=4)):c!=l&&(c==l-1?u--:c==l+1?u++:(c>l?u--:u++,i.__u|=4))):s.__k[n]=null;if(p)for(n=0;n<d;n++)(r=t[n])!=null&&(2&r.__u)==0&&(r.__e==a&&(a=us(r)),tl(r,r));return a}function Zr(s,e,t){var a,o;if(typeof s.type=="function"){for(a=s.__k,o=0;a&&o<a.length;o++)a[o]&&(a[o].__=s,e=Zr(a[o],e,t));return e}s.__e!=e&&(e&&s.type&&!e.parentNode&&(e=us(s)),e=t.insertBefore(s.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function ho(s,e){return e=e||[],s==null||typeof s=="boolean"||(Ma(s)?s.some(function(t){ho(t,e)}):e.push(s)),e}function $c(s,e,t,a){var o,n,i,r=s.key,l=s.type,c=e[t],d=c!=null&&(2&c.__u)==0;if(c===null&&r==null||d&&r==c.key&&l==c.type)return t;if(a>(d?1:0)){for(o=t-1,n=t+1;o>=0||n<e.length;)if((c=e[i=o>=0?o--:n++])!=null&&(2&c.__u)==0&&r==c.key&&l==c.type)return i}return-1}function bi(s,e,t){e[0]=="-"?s.setProperty(e,t??""):s[e]=t==null?"":typeof t!="number"||qc.test(e)?t:t+"px"}function Ia(s,e,t,a,o){var n,i;e:if(e=="style")if(typeof t=="string")s.style.cssText=t;else{if(typeof a=="string"&&(s.style.cssText=a=""),a)for(e in a)t&&e in t||bi(s.style,e,"");if(t)for(e in t)a&&t[e]==a[e]||bi(s.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")n=e!=(e=e.replace(Gr,"$1")),i=e.toLowerCase(),e=i in s||e=="onFocusOut"||e=="onFocusIn"?i.slice(2):e.slice(2),s.l||(s.l={}),s.l[e+n]=t,t?a?t[sa]=a[sa]:(t[sa]=Bn,s.addEventListener(e,n?mn:pn,n)):s.removeEventListener(e,n?mn:pn,n);else{if(o=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in s)try{s[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?s.removeAttribute(e):s.setAttribute(e,e=="popover"&&t==1?"":t))}}function xi(s){return function(e){if(this.l){var t=this.l[e.type+s];if(e[eo]==null)e[eo]=Bn++;else if(e[eo]<t[sa])return;return t(K.event?K.event(e):e)}}}function Un(s,e,t,a,o,n,i,r,l,c){var d,p,u,f,m,g,v,x,b,y,k,_,z,C,$,F,O=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),n=[r=e.__e=t.__e]),(d=K.__b)&&d(e);e:if(typeof O=="function"){p=i.length;try{if(b=e.props,y=O.prototype&&O.prototype.render,k=(d=O.contextType)&&a[d.__c],_=d?k?k.props.value:d.__:a,t.__c?x=(u=e.__c=t.__c).__=u.__E:(y?e.__c=u=new O(b,_):(e.__c=u=new zt(b,_),u.constructor=O,u.render=Hc),k&&k.sub(u),u.state||(u.state={}),u.__n=a,f=u.__d=!0,u.__h=[],u._sb=[]),y&&u.__s==null&&(u.__s=u.state),y&&O.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=$t({},u.__s)),$t(u.__s,O.getDerivedStateFromProps(b,u.__s))),m=u.props,g=u.state,u.__v=e,f)y&&O.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),y&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(y&&O.getDerivedStateFromProps==null&&b!==m&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(b,_),e.__v==t.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(b,u.__s,_)===!1){e.__v!=t.__v&&(u.props=b,u.state=u.__s,u.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(X){X&&(X.__=e)}),lo.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),r=us(t);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(b,u.__s,_),y&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(m,g,v)})}if(u.context=_,u.props=b,u.__P=s,u.__e=!1,z=K.__r,C=0,y)u.state=u.__s,u.__d=!1,z&&z(e),d=u.render(u.props,u.state,u.context),lo.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,z&&z(e),d=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++C<25);u.state=u.__s,u.getChildContext!=null&&(a=$t($t({},a),u.getChildContext())),y&&!f&&u.getSnapshotBeforeUpdate!=null&&(v=u.getSnapshotBeforeUpdate(m,g)),$=d!=null&&d.type===le&&d.key==null?el(d.props.children):d,r=Wr(s,Ma($)?$:[$],e,t,a,o,n,i,r,l,c),u.base=e.__e,e.__u&=-161,u.__h.length&&i.push(u),x&&(u.__E=u.__=null)}catch(X){if(i.length=p,e.__v=null,l||n!=null){if(X.then){for(e.__u|=l?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;n!=null&&(n[n.indexOf(r)]=null),e.__e=r}else if(n!=null)for(F=n.length;F--;)jn(n[F])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),X.then||Qr(e),K.__e(X,e,t)}}else n==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):r=e.__e=Ic(t.__e,e,t,a,o,n,i,l,c);return(d=K.diffed)&&d(e),128&e.__u?void 0:r}function Qr(s){s&&(s.__c&&(s.__c.__e=!0),s.__k&&s.__k.some(Qr))}function Jr(s,e,t){for(var a=0;a<t.length;a++)Kn(t[a],t[++a],t[++a]);K.__c&&K.__c(e,s),s.some(function(o){try{s=o.__h,o.__h=[],s.some(function(n){n.call(o)})}catch(n){K.__e(n,o.__v)}})}function el(s){return typeof s!="object"||s==null||s.__b>0?s:Ma(s)?s.map(el):s.constructor!==void 0?null:$t({},s)}function Ic(s,e,t,a,o,n,i,r,l){var c,d,p,u,f,m,g,v=t.props||ro,x=e.props,b=e.type;if(b=="svg"?o="http://www.w3.org/2000/svg":b=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),n!=null){for(c=0;c<n.length;c++)if((f=n[c])&&"setAttribute"in f==!!b&&(b?f.localName==b:f.nodeType==3)){s=f,n[c]=null;break}}if(s==null){if(b==null)return document.createTextNode(x);s=document.createElementNS(o,b,x.is&&x),r&&(K.__m&&K.__m(e,n),r=!1),n=null}if(b==null)v===x||r&&s.data==x||(s.data=x);else{if(n=b=="textarea"&&x.defaultValue!=null?null:n&&So.call(s.childNodes),!r&&n!=null)for(v={},c=0;c<s.attributes.length;c++)v[(f=s.attributes[c]).name]=f.value;for(c in v)f=v[c],c=="dangerouslySetInnerHTML"?p=f:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||Ia(s,c,null,f,o);for(c in x)f=x[c],c=="children"?u=f:c=="dangerouslySetInnerHTML"?d=f:c=="value"?m=f:c=="checked"?g=f:r&&typeof f!="function"||v[c]===f||Ia(s,c,f,v[c],o);if(d)r||p&&(d.__html==p.__html||d.__html==s.innerHTML)||(s.innerHTML=d.__html),e.__k=[];else if(p&&(s.innerHTML=""),Wr(e.type=="template"?s.content:s,Ma(u)?u:[u],e,t,a,b=="foreignObject"?"http://www.w3.org/1999/xhtml":o,n,i,n?n[0]:t.__k&&us(t,0),r,l),n!=null)for(c=n.length;c--;)jn(n[c]);r&&b!="textarea"||(c="value",b=="progress"&&m==null?s.removeAttribute("value"):m!=null&&(m!==s[c]||b=="progress"&&!m||b=="option"&&m!=v[c])&&Ia(s,c,m,v[c],o),c="checked",g!=null&&g!=s[c]&&Ia(s,c,g,v[c],o))}return s}function Kn(s,e,t){try{if(typeof s=="function"){var a=typeof s.__u=="function";a&&s.__u(),a&&e==null||(s.__u=s(e))}else s.current=e}catch(o){K.__e(o,t)}}function tl(s,e,t){var a,o;if(K.unmount&&K.unmount(s),(a=s.ref)&&(a.current&&a.current!=s.__e||Kn(a,null,e)),(a=s.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(n){K.__e(n,e)}a.base=a.__P=a.__n=null}if(a=s.__k)for(o=0;o<a.length;o++)a[o]&&tl(a[o],e,t||typeof s.type!="function");t||jn(s.__e),s.__c=s.__=s.__e=void 0}function Hc(s,e,t){return this.constructor(s,t)}function Dc(s,e,t){var a,o,n,i;e==document&&(e=document.documentElement),K.__&&K.__(s,e),o=(a=!1)?null:e.__k,n=[],i=[],Un(e,s=e.__k=Ns(le,null,[s]),o||ro,ro,e.namespaceURI,o?null:e.firstChild?So.call(e.childNodes):null,n,o?o.__e:e.firstChild,a,i),Jr(n,s,i),s.props.children=null}So=lo.slice,K={__e:function(s,e,t,a){for(var o,n,i;e=e.__;)if((o=e.__c)&&!o.__)try{if((n=o.constructor)&&n.getDerivedStateFromError!=null&&(o.setState(n.getDerivedStateFromError(s)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(s,a||{}),i=o.__d),i)return o.__E=o}catch(r){s=r}throw s}},Ur=0,Kr=function(s){return s!=null&&s.constructor===void 0},zt.prototype.setState=function(s,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=$t({},this.state),typeof s=="function"&&(s=s($t({},t),this.props)),s&&$t(t,s),s!=null&&this.__v&&(e&&this._sb.push(e),yi(this))},zt.prototype.forceUpdate=function(s){this.__v&&(this.__e=!0,s&&this.__h.push(s),yi(this))},zt.prototype.render=le,Xt=[],Vr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Xr=function(s,e){return s.__v.__b-e.__v.__b},co.__r=0,Do=Math.random().toString(8),eo="__d"+Do,sa="__a"+Do,Gr=/(PointerCapture)$|Capture$/i,Bn=0,pn=xi(!1),mn=xi(!0);const wi=new URLSearchParams(location.search),Nc={touch:wi.has("touch")?wi.get("touch")!=="0":matchMedia("(pointer: coarse)").matches},ne={TEX:256,CHUNK:32,CELL:4,SEA:0,PROP_HMAX:9.5,VIEW:108,ROAD_L:256},xe={FOV:34,SCALE_MIN:.45,SCALE_MAX:1.5,SCALE_START:.8,SCALE_LITE:.62,ENTITY_DPR_MAX:2,MAX_CASTERS:24,MAX_LIGHTS:8,MAX_BLIPS:32},Ls={behind:[.36,10.5],above:[.8,15.5]},Pt={SEED:20261123,DAY_SECONDS:720,START_HOUR:9.5,SAVE_KEY:"brushwild.save.v1",MAX_MONSTERS:26,PLAYER_SPEED:5.4},No=Math.PI*2,Ie=(s,e,t)=>s<e?e:s>t?t:s,Fc=s=>s<0?0:s>1?1:s,Q=(s,e,t)=>s+(e-s)*t,j=(s,e,t)=>{const a=Fc((t-s)/(e-s));return a*a*(3-2*a)},Yt=(s,e,t,a)=>Q(s,e,1-Math.exp(-t*a));function Oc(s,e){let t=(e-s)%No;return t>Math.PI&&(t-=No),t<-Math.PI&&(t+=No),t}const fa=(s,e,t,a)=>s+Oc(s,e)*(1-Math.exp(-t*a)),Ye={sub:(s,e)=>[s[0]-e[0],s[1]-e[1],s[2]-e[2]],add:(s,e)=>[s[0]+e[0],s[1]+e[1],s[2]+e[2]],scale:(s,e)=>[s[0]*e,s[1]*e,s[2]*e],dot:(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2],cross:(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],norm:s=>{const e=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/e,s[1]/e,s[2]/e]}},Fo={perspective(s,e,t,a,o){const n=1/Math.tan(e/2),i=1/(a-o);return s.fill(0),s[0]=n/t,s[5]=n,s[10]=(o+a)*i,s[11]=-1,s[14]=2*o*a*i,s},view(s,e,t,a,o){return s[0]=t[0],s[4]=t[1],s[8]=t[2],s[12]=-Ye.dot(t,e),s[1]=a[0],s[5]=a[1],s[9]=a[2],s[13]=-Ye.dot(a,e),s[2]=-o[0],s[6]=-o[1],s[10]=-o[2],s[14]=Ye.dot(o,e),s[3]=0,s[7]=0,s[11]=0,s[15]=1,s},mul(s,e,t){for(let a=0;a<4;a++){const o=t[a*4],n=t[a*4+1],i=t[a*4+2],r=t[a*4+3];s[a*4]=e[0]*o+e[4]*n+e[8]*i+e[12]*r,s[a*4+1]=e[1]*o+e[5]*n+e[9]*i+e[13]*r,s[a*4+2]=e[2]*o+e[6]*n+e[10]*i+e[14]*r,s[a*4+3]=e[3]*o+e[7]*n+e[11]*i+e[15]*r}return s}},Xe=[],sl=new Map;function Fe(s){return s.index=Xe.length,s.snow=s.snow||0,s.leaf=s.leaf||[0],Xe.push(s),sl.set(s.id,s),s}const al=s=>sl.get(s),Bc=[[.455,.659,.353],[.91,.643,.188],[.91,.588,.588],[.33,.533,.463],[.588,.698,.471],[.878,.361,.275],[.957,.804,.376],[.376,.62,.502],[.7,.79,.47],[.53,.65,.51],[.8,.52,.56],[.6,.73,.74]],Wt=(s,e,t,a=.08)=>j(e-a,e+a,s)*(1-j(t-a,t+a,s));Fe({id:"meadow",name:"云雀草甸",score:()=>.62,ground:[.455,.659,.353],ground2:[.588,.698,.471],rock:[.588,.557,.518],grass:1,sand:0,flowers:.8,leaf:[0,4,6],props:[["tree",.02,.5],["birch",.006,.08],["bush",.03,.1,0],["rock",.012,.02],["stump",.004,.02]],monsters:[["sproutling",6],["puffcap",3],["bristlehog",2]],particles:"pollen"});Fe({id:"grove",name:"花瓣林",score:s=>.5+(s.magic-.66)*4.5,ground:[.5,.68,.42],ground2:[.62,.72,.5],rock:[.82,.64,.59],grass:1,sand:0,flowers:1,leaf:[2,2,10,4],props:[["tree",.1,.55],["birch",.02,.06,8],["bush",.04,.1,2],["rock",.01,.02]],monsters:[["wisp",4],["sproutling",3],["puffcap",3]],variant:{prefix:"花瓣",pencil:[232,150,150]},particles:"petals"});Fe({id:"pinewood",name:"深杉林",score:s=>.5+(.4-s.temp)*4+(s.moist-.5)*1.5+j(8,13,s.elev)*.5,ground:[.455,.612,.541],ground2:[.44,.58,.4],rock:[.5,.52,.56],grass:.55,sand:0,flowers:.15,leaf:[3,3,7],props:[["pine",.2,.75,3],["rock",.03,.03],["bush",.02,.05,7],["mushroom",.01,.03],["stump",.01,.03],["deadtree",.005,.02]],monsters:[["bristlehog",5],["puffcap",4],["wisp",2]],variant:{prefix:"冷杉",pencil:[86,128,112]},particles:"pollen"});Fe({id:"amberwood",name:"琥珀林",score:s=>.5+(s.temp-.66)*3.2+(.5-s.moist)*1,ground:[.86,.76,.46],ground2:[.69,.72,.45],rock:[.69,.5,.33],grass:.85,sand:0,flowers:.3,leaf:[1,5,6],props:[["tree",.07,.6],["bush",.03,.08,1],["rock",.02,.02],["stump",.01,.02],["deadtree",.004,.01]],monsters:[["bristlehog",5],["sproutling",3],["cragling",2]],variant:{prefix:"琥珀",pencil:[240,158,74]},particles:"leaves"});Fe({id:"shore",name:"盐岸",score:s=>.5+Math.min((1.15-s.elev)*1.8,.9)-j(.66,.8,s.moist)*s.far*.9,ground:[.886,.737,.51],ground2:[.92,.82,.62],rock:[.588,.557,.518],grass:0,sand:1,flowers:0,leaf:[7],props:[["palm",.05,.1,7],["rock",.03,.03],["bush",.01,.02,7],["reeds",.01,.02]],monsters:[["shellsnap",6],["sproutling",1]],variant:{prefix:"潮汐",pencil:[70,150,150]},particles:"pollen"});Fe({id:"highland",name:"天坠高地",score:s=>.5+(s.elev-15)*.35,ground:[.59,.66,.5],ground2:[.588,.557,.518],rock:[.52,.54,.6],grass:.5,sand:0,flowers:.1,leaf:[3],props:[["rock",.1,.12],["pine",.04,.18,3],["crystal",.012,.012],["cairn",.012,.012]],monsters:[["cragling",6],["wisp",2]],variant:{prefix:"山岩",pencil:[112,118,140]},particles:"snow"});Fe({id:"wheat",name:"麦秆泽",score:s=>.5+Wt(s.temp,.46,.66)*Wt(s.moist,.3,.56)*Wt(s.wild,0,.42)*s.far*.6-j(6,10,s.elev),ground:[.93,.8,.42],ground2:[.88,.7,.34],rock:[.69,.5,.33],grass:.9,sand:0,flowers:.35,leaf:[0,6],props:[["haystack",.035,.05],["fence",.03,.03],["tree",.012,.1],["scarecrow",.006,.006],["bush",.01,.03,6]],monsters:[["sproutling",5],["bristlehog",4],["puffcap",1]],variant:{prefix:"麦秆",pencil:[232,164,48]},particles:"pollen"});Fe({id:"marsh",name:"芦苇沼泽",score:s=>.5+j(.66,.8,s.moist)*(1-j(3.5,7,s.elev))*s.far*1.1,ground:[.5,.63,.5],ground2:[.6,.66,.44],rock:[.5,.52,.5],grass:.8,sand:0,flowers:.2,leaf:[9,9,7],props:[["reeds",.16,.2],["willow",.05,.3],["deadtree",.02,.04],["mushroom",.02,.04],["bush",.02,.05,9],["stump",.01,.02]],monsters:[["shellsnap",4],["wisp",3],["puffcap",3]],variant:{prefix:"沼泽",pencil:[96,140,120]},particles:"fireflies"});Fe({id:"frost",name:"白霜林",score:s=>.5+j(.3,.16,s.temp)*s.far*.9,ground:[.72,.8,.86],ground2:[.62,.72,.8],rock:[.52,.56,.66],grass:.1,sand:0,flowers:0,snow:.92,leaf:[11,3],props:[["pine",.1,.5,11],["deadtree",.02,.04],["rock",.03,.03],["crystal",.012,.02],["stump",.005,.02]],monsters:[["cragling",4],["wisp",3],["bristlehog",3]],variant:{prefix:"霜",pencil:[176,198,222]},particles:"snow"});Fe({id:"heath",name:"玫瑰荒原",score:s=>.5+Wt(s.wild,.58,.8)*Wt(s.temp,.3,.7,.1)*s.far*.6-j(.62,.75,s.moist)*.3,ground:[.78,.6,.62],ground2:[.62,.68,.5],rock:[.6,.56,.58],grass:.75,sand:0,flowers:.6,leaf:[10,8],props:[["bush",.12,.2,10],["stone",.01,.01],["cairn",.012,.012],["rock",.03,.03],["birch",.01,.12,8],["deadtree",.005,.01]],monsters:[["wisp",4],["sproutling",3],["bristlehog",3]],variant:{prefix:"石南",pencil:[206,124,136]},particles:"petals"});Fe({id:"capwood",name:"菌盖林",score:s=>.5+j(.34,.2,s.magic)*j(.42,.6,s.moist)*s.far*.9,ground:[.42,.56,.56],ground2:[.5,.58,.46],rock:[.46,.5,.58],grass:.6,sand:0,flowers:.1,leaf:[7,3],props:[["bigcap",.12,.6],["mushroom",.06,.1],["stump",.02,.03],["bush",.02,.04,7],["rock",.015,.02]],monsters:[["puffcap",7],["sproutling",2],["wisp",2]],variant:{prefix:"幽暗",pencil:[84,108,156]},particles:"fireflies"});Fe({id:"birchwood",name:"银桦林",score:s=>.5+Wt(s.temp,.28,.46)*Wt(s.moist,.34,.6)*Wt(s.magic,.36,.6)*s.far*.5,ground:[.66,.76,.5],ground2:[.74,.78,.52],rock:[.62,.6,.58],grass:1,sand:0,flowers:.7,leaf:[8,6,0],props:[["birch",.12,.7],["bush",.03,.06,8],["rock",.012,.02],["stump",.01,.02],["mushroom",.006,.02]],monsters:[["sproutling",5],["puffcap",3],["wisp",2]],variant:{prefix:"白桦",pencil:[214,204,172]},particles:"leaves"});Fe({id:"cinder",name:"余烬岗",score:s=>.5+j(.76,.9,s.wild)*j(.4,.6,s.temp)*s.far*1.2,ground:[.5,.42,.42],ground2:[.62,.46,.38],rock:[.34,.33,.38],grass:.2,sand:0,flowers:0,leaf:[5,1],props:[["deadtree",.08,.2],["rock",.08,.1],["campfire",.012,.012],["cairn",.02,.02],["crystal",.006,.01]],monsters:[["cragling",6],["wisp",3],["bristlehog",2]],variant:{prefix:"余烬",pencil:[122,62,44]},particles:"leaves"});Fe({id:"crypt",name:"墓穴",hidden:!0,score:()=>-10,ground:[.7,.65,.58],ground2:[.62,.59,.54],rock:[.56,.53,.5],grass:0,sand:0,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"});Fe({id:"cave",name:"洞窟",hidden:!0,score:()=>-10,ground:[.62,.54,.44],ground2:[.55,.5,.43],rock:[.5,.48,.46],grass:0,sand:.3,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"});function ea(s,e,t){let a=Math.imul(s|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)|0;return a=Math.imul(a^a>>>15,2246822507),a=Math.imul(a^a>>>13,3266489909),(a^a>>>16)>>>0}const ce=(s,e,t)=>ea(s,e,t)/4294967296,Ha=[1,-1,1,-1,1.4142,-1.4142,0,0],Da=[1,1,-1,-1,0,0,1.4142,-1.4142];function He(s,e,t=0){const a=Math.floor(s),o=Math.floor(e),n=s-a,i=e-o,r=n*n*n*(n*(n*6-15)+10),l=i*i*i*(i*(i*6-15)+10),c=ea(a,o,t)&7,d=ea(a+1,o,t)&7,p=ea(a,o+1,t)&7,u=ea(a+1,o+1,t)&7,f=Ha[c]*n+Da[c]*i,m=Ha[d]*(n-1)+Da[d]*i,g=Ha[p]*n+Da[p]*(i-1),v=Ha[u]*(n-1)+Da[u]*(i-1),x=f+(m-f)*r,b=g+(v-g)*r;return x+(b-x)*l}function st(s,e,t,a=0,o=2.03,n=.5){let i=1,r=0,l=0;for(let c=0;c<t;c++)r+=i*He(s,e,a+c*131),l+=i,s*=o,e*=o,i*=n;return r/l}function jc(s,e,t,a=0){let o=1,n=0,i=0,r=1;for(let l=0;l<t;l++){let c=1-Math.abs(He(s,e,a+l*71));c*=c,n+=c*o*r,i+=o,r=c,s*=2.1,e*=2.1,o*=.5}return n/i}function Uc(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ol=new Map;function Ft(s,e){ol.set(s,typeof e=="function"?e:()=>e)}const Kc=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;function Vc(s={}){const e={WORLD_TEX:ne.TEX.toFixed(1),CELL:ne.CELL.toFixed(1),CELLS:ne.TEX/ne.CELL|0,SEA:ne.SEA.toFixed(2),PROP_HMAX:ne.PROP_HMAX.toFixed(2),VIEW_DIST:ne.VIEW.toFixed(1),MAX_CASTERS:xe.MAX_CASTERS,MAX_LIGHTS:xe.MAX_LIGHTS,MAX_BLIPS:xe.MAX_BLIPS,...s};return Object.entries(e).map(([t,a])=>`#define ${t} ${a}`).join(`
`)+`
`}function ki(s,e){const t=new Set,a=o=>o.replace(/^[ \t]*#include <([\w./-]+)>[ \t]*$/gm,(n,i)=>{if(t.has(i))return"";t.add(i);const r=ol.get(i);if(!r)throw new Error(`Unknown shader chunk <${i}>`);return a(r())});return Kc+Vc(e)+a(s)}const Rs=[],nl=new Map;function te(s){return s.type=Rs.length+1,s.scale=s.scale||[1,1],Rs.push(s),nl.set(s.id,s),s}const fo=s=>nl.get(s);Ft("props",()=>`
struct Prop { int type; vec3 base; float rot; float scale; float seed; float pal; };
${Rs.map(s=>s.glsl).join(`
`)}
float propSdf(vec3 q, Prop pr, out float mat) {
  mat = 0.0;
  switch (pr.type) {
${Rs.map(s=>`    case ${s.type}: return sdf_${s.id}(q, pr, mat);`).join(`
`)}
  }
  return 1e3;
}
bool propSeeThrough(int type, float mat) {
  if (mat < 0.5 || mat > 1.5) return false;
  return ${Rs.filter(s=>s.seeThrough).map(s=>`type == ${s.type}`).join(" || ")||"false"};
}
void propMat(vec3 q, float mat, Prop pr, inout Surf s) {
  switch (pr.type) {
${Rs.map(s=>`    case ${s.type}: mat_${s.id}(q, mat, pr, s); break;`).join(`
`)}
  }
}
`);te({id:"tree",seeThrough:!0,reach:1.5,height:4.5,collide:.34,scale:[.82,1.2],map:[.25,.45,.22],glsl:`
float sdf_tree(vec3 q, Prop pr, out float mat) {
q.xz += 0.035 * sin(uTime * 1.2 + pr.seed * 30.0) * max(q.y - 1.2, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.06, 2.3, 0.02), 0.2, 0.1);
float bound = length(q - vec3(0.0, 3.0, 0.0)) - 1.75;
if (bound > 0.7) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
vec3 w = vec3(pr.seed - 0.5, 0.0, fract(pr.seed * 7.3) - 0.5) * 0.3;
float can = length(q - vec3(0.0, 3.0, 0.0)) - 1.05;
can = smin(can, length(q - vec3(0.66, 2.5, 0.3) - w) - 0.78, 0.16);
can = smin(can, length(q - vec3(-0.6, 2.6, -0.4) + w) - 0.76, 0.16);
can = smin(can, length(q - vec3(-0.15, 2.45, 0.74) - w.zyx) - 0.68, 0.16);
can = smin(can, length(q - vec3(0.2, 3.75, -0.2) + w.zyx) - 0.66, 0.16);
can += 0.06 * sin(q.x * 4.7 + pr.seed * 17.0) * sin(q.y * 5.1) * sin(q.z * 4.9 + 1.3);
can += 0.022 * sin(q.x * 10.3 + 2.0) * sin(q.y * 9.1 + pr.seed * 9.0) * sin(q.z * 9.7);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void leafSurf(vec3 q, Prop pr, inout Surf s, float lo, float hi) {
vec3 leaf = uLeafPal[int(pr.pal + 0.5)];
float clump = vnoise3(q * 2.3 + pr.seed * 10.0);
float lift = smoothstep(lo, hi, q.y);
s.albedo = mix(leaf, mix(leaf, P_BUTTER, 0.45), smoothstep(0.56, 0.66, clump) * mix(0.35, 0.9, lift));
s.cover = mix(0.62, 0.9, clump);
s.soft = 1.0;
s.ink = penLine((clump - 0.44) / 1.9) * 0.42;
s.wrap = 0.5; s.leafy = 1.0;
s.occ = mix(0.55, 1.0, lift) * mix(0.72, 1.0, smoothstep(0.22, 0.42, clump));
}
void barkSurf(vec3 q, Prop pr, inout Surf s) {
float a = atan(q.z, q.x);
float streak = vnoise(vec2(a * 3.0, q.y * 1.6 + pr.seed * 10.0));
s.albedo = mix(P_BARK, P_UMBER, streak * 0.55);
s.cover = 0.78;
s.ink = penLine((abs(fract(a * 1.3 + vnoise(vec2(q.y * 2.0, pr.seed * 7.0)) * 0.8) - 0.5)) / 1.3 * 0.18) * step(0.55, streak) * 0.5;
}
void mat_tree(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 2.1, 4.2);
if (fract(pr.seed * 7.13) < 0.3 && pr.pal < 0.5) {
vec2 v = voronoi(q.xy * 2.6 + q.z * 1.9 + pr.seed * 20.0);
float fruit = smoothstep(0.13, 0.09, v.x) * step(0.72, v.y);
s.albedo = mix(s.albedo, P_POPPY, fruit);
s.cover = mix(s.cover, 0.95, fruit);
}
}
`});te({id:"pine",seeThrough:!0,reach:1.42,height:5.7,collide:.3,scale:[.8,1.25],map:[.13,.32,.27],glsl:`
float sdf_pine(vec3 q, Prop pr, out float mat) {
q.xz += 0.02 * sin(uTime * 1.1 + pr.seed * 30.0) * max(q.y - 1.0, 0.0) * vec2(0.7, 0.4);
float trunk = sdCylinder(q, 0.15, 1.6);
float fr = 0.07 * sin(q.x * 5.0 + pr.seed * 20.0) * sin(q.z * 5.0 + q.y * 2.0);
float c1 = sdConeUp(q - vec3(0.0, 0.9, 0.0), 1.3 + fr, 2.3);
float c2 = sdConeUp(q - vec3(0.0, 2.3, 0.0), 1.05 + fr, 2.1);
float c3 = sdConeUp(q - vec3(0.0, 3.6, 0.0), 0.75 + fr, 2.0);
float can = min(c1, min(c2, c3)) - 0.05;
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.82;
}
void mat_pine(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 5.4);
float tier = fract((q.y - 0.9) / 1.35);
s.occ *= mix(0.6, 1.0, smoothstep(0.0, 0.6, tier));
s.ink = max(s.ink * 0.6, penLine(tier * 1.35) * 0.75);
s.cover = mix(s.cover, 0.12, gSnow * smoothstep(0.55, 0.95, tier));
}
`});te({id:"bush",seeThrough:!0,reach:1,height:1.1,collide:0,scale:[.7,1.25],map:[.3,.5,.25],glsl:`
float sdf_bush(vec3 q, Prop pr, out float mat) {
mat = 1.0;
q.xz += 0.02 * sin(uTime * 1.6 + pr.seed * 30.0) * q.y;
float d = length(q - vec3(0.0, 0.42, 0.0)) - 0.6;
d = smin(d, length(q - vec3(0.48, 0.33, 0.15)) - 0.44, 0.2);
d = smin(d, length(q - vec3(-0.4, 0.36, -0.25)) - 0.48, 0.2);
d += 0.04 * sin(q.x * 7.0 + pr.seed * 9.0) * sin(q.y * 7.5) * sin(q.z * 6.5);
return d * 0.82;
}
void mat_bush(vec3 q, float mat, Prop pr, inout Surf s) {
leafSurf(q, pr, s, 0.1, 0.9);
vec2 v = voronoi(q.xz * 5.0 + q.y * 3.0 + pr.seed * 20.0);
float berry = smoothstep(0.16, 0.1, v.x) * step(0.6, v.y) * step(0.35, q.y);
bool bloom = pr.pal > 1.5 && pr.pal < 2.5;
s.albedo = mix(s.albedo, bloom ? PAPER : P_POPPY, berry);
s.cover = mix(s.cover, bloom ? 0.0 : 0.95, berry);
}
`});te({id:"palm",seeThrough:!0,reach:1.7,height:4,collide:.26,scale:[.85,1.05],map:[.3,.52,.4],glsl:`
float sdf_palm(vec3 q, Prop pr, out float mat) {
vec3 b = vec3(0.22, 1.6, 0.0), c = vec3(0.55, 3.1, 0.0);
float trunk = min(sdTaper(q, vec3(0.0), b, 0.17, 0.12), sdTaper(q, b, c, 0.12, 0.09));
vec3 h = q - c;
h.xz -= 0.04 * sin(uTime * 1.3 + pr.seed * 30.0);
float bound = length(h) - 1.2;
if (bound > 0.6) { mat = 0.0; return min(trunk, bound); }
float sec = TAU / 7.0;
float a = mod(atan(h.z, h.x) + sec * 0.5, sec) - sec * 0.5;
float r = length(h.xz);
vec3 f = vec3(r * cos(a), h.y, r * sin(a));
float droop = 0.35 * f.x - 0.48 * f.x * f.x;
vec3 g = vec3(f.x - 0.57, f.y - droop, f.z);
float frond = sdRoundBox(g, vec3(0.55, 0.025, 0.17 * (1.0 - 0.75 * abs(g.x) / 0.55) + 0.03), 0.02) * 0.6;
float nuts = length(h - vec3(0.0, -0.12, 0.0)) - 0.17;
mat = trunk < min(frond, nuts) ? 0.0 : (frond < nuts ? 1.0 : 2.0);
return min(trunk, min(frond, nuts));
}
void mat_palm(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = mix(P_TAN, P_BARK, 0.5);
s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 2.6) - 0.5)) / 2.6) * 0.6;
} else if (mat < 1.5) {
leafSurf(q, pr, s, 2.2, 3.6);
s.ink = max(s.ink * 0.4, 0.0);
} else { s.albedo = P_UMBER; s.cover = 0.9; }
}
`});te({id:"mushroom",reach:.75,height:1.3,collide:.2,scale:[.7,1.5],map:[.7,.3,.25],glsl:`
float sdf_mushroom(vec3 q, Prop pr, out float mat) {
float stem = sdTaper(q, vec3(0.0), vec3(0.04, 0.72, 0.0), 0.14, 0.09);
vec3 c = q - vec3(0.04, 0.7, 0.0);
float cap = max(length(c * vec3(1.0, 1.55, 1.0)) - 0.6, -c.y - 0.03) * 0.65;
vec3 c2 = q - vec3(-0.42, 0.3, 0.3);
float small = min(sdCapsule(q, vec3(-0.4, 0.0, 0.28), vec3(-0.42, 0.3, 0.3), 0.06),
max(length(c2 * vec3(1.0, 1.5, 1.0)) - 0.26, -c2.y - 0.02) * 0.65);
float caps = min(cap, small);
mat = stem < caps ? 0.0 : 1.0;
return min(stem, caps);
}
void mat_mushroom(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.3; return; }
vec2 v = voronoi(q.xz * 4.5 + pr.seed * 20.0);
float under = step(q.y, q.x < -0.2 ? 0.3 : 0.69);
float spot = smoothstep(0.22, 0.16, v.x) * (1.0 - under);
s.albedo = mix(pr.seed > 0.5 ? P_POPPY : P_SLATE, P_TAN, under);
s.cover = mix(mix(0.86, 0.35, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.19) / 4.5) * (1.0 - under) * 0.6,
under * smoothstep(0.2, 0.0, abs(fract(atan(q.z, q.x - 0.04) * 3.0) - 0.5)) * 0.5);
s.glow = spot * uNight * 0.8;
}
`});te({id:"rock",reach:1.25,height:1.5,collide:.8,scale:[.5,1.35],map:[.5,.5,.52],glsl:`
const vec3 ROCK_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, 0.9, 0.31));
float rockBody(vec3 c, float r, float seed) {
float d = length(c * vec3(1.0, 1.2, 1.0)) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, ROCK_N[i]) - r * (0.62 + 0.25 * fract(seed * (7.0 + float(i) * 3.3))));
return d - 0.04;
}
float sdf_rock(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.3, 0.0), 0.95, pr.seed);
vec3 c2 = q - vec3(0.75, 0.1, 0.35);
c2.xz = c2.zx;
return min(d, rockBody(c2, 0.45, pr.seed + 0.37)) * 0.9;
}
void mat_rock(vec3 q, float mat, Prop pr, inout Surf s) {
float strata = vnoise(vec2(q.y * 6.0 + vnoise(q.xz * 2.0) * 2.0, pr.seed * 9.0));
s.albedo = uRockCol;
s.cover = mix(0.5, 0.8, strata);
s.ink = smoothstep(0.04, 0.0, abs(fract(strata * 2.0 + 0.25) - 0.5)) * 0.65;
s.moss = 1.0;
}
`});te({id:"crystal",reach:.9,height:2,collide:.55,scale:[.8,1.5],map:[.5,.8,.95],light:{color:[.35,.75,1],radius:5,y:1,always:!0},glsl:`
float crystalShard(vec3 q, float r, float h) {
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
float d = max(hx - r, -q.y);
return max(d, (q.y - h) * 0.55 + hx * 0.85) * 0.8;
}
float sdf_crystal(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = crystalShard(q, 0.26, 1.9);
vec3 a = q; a.xy = rot2(0.5) * a.xy;
d = min(d, crystalShard(a - vec3(0.12, 0.0, 0.1), 0.18, 1.3));
vec3 b = q; b.zy = rot2(-0.6) * b.zy; b.xy = rot2(-0.35) * b.xy;
d = min(d, crystalShard(b - vec3(-0.1, 0.0, -0.05), 0.16, 1.15));
return d;
}
void mat_crystal(vec3 q, float mat, Prop pr, inout Surf s) {
float band = 0.5 + 0.5 * sin(q.y * 5.0 + q.x * 3.0 + uTime * 1.5);
s.albedo = mix(P_TEAL, P_SKY, band);
s.cover = mix(0.75, 0.1, smoothstep(0.55, 0.9, band));
s.glow = 0.25 + 0.3 * band;
}
`});te({id:"stone",reach:.6,height:2.6,collide:.5,scale:[.9,1.2],map:[.6,.6,.65],glsl:`
float sdf_stone(vec3 q, Prop pr, out float mat) {
mat = 0.0;
q.xy = rot2(0.06 * (pr.seed - 0.5) * 4.0) * q.xy;
float w = 0.42 - 0.06 * q.y;
return sdRoundBox(q - vec3(0.0, 1.2, 0.0), vec3(w, 1.25, 0.22), 0.1) * 0.9;
}
void mat_stone(vec3 q, float mat, Prop pr, inout Surf s) {
float n = vnoise(q.xy * 5.0 + pr.seed * 9.0);
s.albedo = uRockCol;
s.cover = mix(0.5, 0.75, n);
vec2 r = vec2(q.x, q.y - 1.5);
float sp = abs(fract(length(r) * 3.2 - atan(r.y, r.x) / TAU) - 0.5);
float rune = smoothstep(0.1, 0.03, sp) * step(length(r), 0.3) * step(0.15, abs(q.z));
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.9, rune);
s.glow = rune * uNight * 0.7;
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.4;
s.moss = 0.6;
}
`});te({id:"house",reach:3.4,height:4.5,collide:2.5,map:[.75,.42,.3],light:{color:[1,.72,.4],radius:6,y:1.4,forward:2.3},glsl:`
float sdf_house(vec3 q, Prop pr, out float mat) {
float body = sdBox(q - vec3(0.0, 1.25, 0.0), vec3(2.2, 1.25, 1.7));
vec2 rz = vec2(abs(q.z), q.y);
float side = dot(rz - vec2(2.15, 2.3), vec2(0.572, 0.82));
float roof = max(max(side, 2.3 - q.y), abs(q.x) - 2.5);
float gable = max(max(side + 0.22, 2.3 - q.y), abs(q.x) - 2.2);
float chim = sdBox(q - vec3(1.25, 3.5, 0.7), vec3(0.27, 0.75, 0.27));
float walls = min(body, gable);
float step_ = sdBox(q - vec3(0.0, 0.08, 1.9), vec3(0.6, 0.08, 0.25));
mat = 0.0;
float d = walls;
if (roof < d) { d = roof; mat = 1.0; }
if (chim < d) { d = chim; mat = 2.0; }
if (step_ < d) { d = step_; mat = 2.0; }
return d;
}
void mat_house(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec2 pv = pavers(q.xy * 3.0 + q.z * 2.0);
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY;
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0) * 0.8;
return;
}
if (mat > 0.5) {
float run = abs(q.z) * 3.2 - q.y * 0.4;
float row = fract(run);
if (pr.seed < 0.34) {
s.albedo = mix(P_WOOD, P_HONEY, 0.35); s.cover = 0.72;
float straw = vnoise(vec2(q.x * 9.0, run * 0.7));
s.ink = max(penLine(row / 3.2) * 0.65, penLine((abs(fract(q.x * 3.5 + straw) - 0.5)) / 3.5) * step(0.5, straw) * 0.5);
} else {
s.albedo = pr.seed < 0.67 ? mix(P_BRICK, P_POPPY, 0.4) : P_SLATE;
float col = fract(q.x * 2.4 + floor(run) * 0.5);
s.cover = mix(0.6, 0.9, hash12(vec2(floor(q.x * 2.4 + floor(run) * 0.5), floor(run))));
s.ink = max(penLine(row / 3.2) * 0.75, penLine(col / 2.4) * 0.4);
}
s.cover = mix(s.cover, 0.08, gSnow * 0.85);
return;
}
bool front = abs(q.z) > 1.69;
vec2 f = front ? vec2(q.x, q.y) : vec2(q.z, q.y);
float tim = min(abs(f.y - 2.4) - 0.1, abs(abs(f.x) - (front ? 2.1 : 1.6)) - 0.09);
tim = min(tim, f.y - 0.2);
tim = min(tim, max(abs(f.y - 3.0) - 0.05, 2.5 - f.y));
s.albedo = P_CREAM; s.cover = 0.16;
if (tim < 0.0) { s.albedo = P_BARK; s.cover = 0.85; }
s.ink = penLine(tim) * 0.8;
vec2 w = vec2(abs(f.x) - (front ? 1.25 : 0.0), f.y - 1.45);
float dw = max(abs(w.x) - 0.36, abs(w.y) - 0.42);
float lit = step(0.25, fract(pr.seed * 7.3 + floor(f.x + 3.0) * 0.37 + (front ? 0.0 : 0.5)));
if (dw < 0.0) {
s.albedo = P_SLATE; s.cover = mix(0.7, 0.0, uNight * lit);
s.glow = uNight * lit;
s.ink = max(penLine(w.x), penLine(w.y)) * 0.8;
}
s.ink = max(s.ink, penLine(dw) * 0.9);
if (q.z > 1.69) {
float dd = max(abs(q.x) - 0.42, q.y - 1.55);
if (dd < 0.0) {
s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; s.glow = 0.0;
s.ink = penLine((abs(fract(q.x * 3.5) - 0.5)) / 3.5) * 0.5;
float knob = step(length(vec2(q.x - 0.27, q.y - 0.8)), 0.06);
s.albedo = mix(s.albedo, P_HONEY, knob); s.cover = mix(s.cover, 0.95, knob);
}
s.ink = max(s.ink, penLine(dd) * 0.9);
}
}
`});te({id:"lamp",reach:.35,height:3,collide:.15,map:[1,.85,.5],light:{color:[1,.7,.36],radius:9,y:2.5},glsl:`
float sdf_lamp(vec3 q, Prop pr, out float mat) {
float post = min(sdCylinder(q, 0.055, 2.35), sdCylinder(q, 0.13, 0.25));
float glass = sdRoundBox(q - vec3(0.0, 2.55, 0.0), vec3(0.15, 0.2, 0.15), 0.04);
float cap = sdConeUp(q - vec3(0.0, 2.74, 0.0), 0.27, 0.22);
float iron = min(post, cap);
mat = glass < iron ? 1.0 : 0.0;
return min(iron, glass);
}
void mat_lamp(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CHARCOAL; s.cover = 0.9; return; }
s.albedo = P_BUTTER;
s.cover = mix(0.45, 0.0, uNight);
s.glow = uNight;
}
`});te({id:"waystone",reach:1.1,height:3.9,collide:.75,map:[.4,.9,1],light:{color:[.35,.8,1],radius:8,y:3.2,always:!0},glsl:`
float sdf_waystone(vec3 q, Prop pr, out float mat) {
float base = min(sdCylinder(q, 1.05, 0.16), sdCylinder(q, 0.75, 0.32));
float w = 0.4 - 0.065 * q.y;
float mono = sdRoundBox(q - vec3(0.0, 1.7, 0.0), vec3(w, 1.45, w * 0.72), 0.06) * 0.9;
float orb = length(q - vec3(0.0, 3.55 + 0.08 * sin(uTime * 1.4), 0.0)) - 0.2;
float stone = min(base, mono);
mat = orb < stone ? 1.0 : 0.0;
return min(stone, orb);
}
void mat_waystone(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_SKY; s.cover = 0.12; s.glow = 0.8; return; }
float n = vnoise(q.xy * 4.0 + q.z * 3.0);
s.albedo = mix(P_STONE, P_SLATE, 0.3);
s.cover = mix(0.5, 0.78, n);
float lines = smoothstep(0.08, 0.02, abs(fract(q.y * 1.6 + 0.2 * sin(q.x * 9.0)) - 0.5)) * step(0.5, q.y) * step(q.y, 3.0) * step(abs(q.x), 0.2);
float ring = smoothstep(0.06, 0.02, abs(length(q.xz) - 0.9)) * step(q.y, 0.2);
float rune = max(lines, ring);
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.92, rune);
s.glow = rune * (0.3 + 0.5 * uNight) * (0.6 + 0.4 * sin(uTime * 1.4 - q.y * 2.0));
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.35;
}
`});te({id:"stall",reach:1.75,height:2.6,collide:1.3,map:[.85,.6,.35],glsl:`
float sdf_stall(vec3 q, Prop pr, out float mat) {
float counter = sdBox(q - vec3(0.0, 0.5, 0.0), vec3(1.2, 0.5, 0.55));
vec3 a = vec3(abs(q.x) - 1.18, q.y, abs(q.z) - 0.55);
float posts = sdCylinder(a, 0.05, 2.1);
vec3 r = q - vec3(0.0, 2.2, 0.15);
r.zy = rot2(0.28) * r.zy;
float awn = sdBox(r, vec3(1.4, 0.035, 0.95));
float goods = length(vec3(mod(q.x + 0.3, 0.6) - 0.3, q.y - 1.08, q.z)) - 0.15;
goods = max(goods, abs(q.x) - 1.1);
float wood = min(counter, posts);
mat = 0.0;
float d = wood;
if (awn < d) { d = awn; mat = 1.0; }
if (goods < d) { d = goods; mat = 2.0; }
return d;
}
void mat_stall(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = P_WOOD; s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 3.0 + q.x * 0.6) - 0.5)) / 3.0) * 0.55;
return;
}
if (mat < 1.5) {
float stripe = step(0.5, fract(q.x * 1.6));
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE;
s.cover = mix(0.06, 0.82, stripe);
s.ink = penLine((abs(fract(q.x * 3.2) - 0.5)) / 3.2) * 0.5;
return;
}
float k = floor((q.x + 0.3) / 0.6);
float pick = fract(k * 0.37 + pr.seed);
s.albedo = pick < 0.33 ? P_APRICOT : (pick < 0.66 ? P_LEAF : P_BUTTER);
s.cover = 0.85;
}
`});te({id:"well",reach:1.1,height:2.5,collide:.9,map:[.55,.55,.6],glsl:`
float sdf_well(vec3 q, Prop pr, out float mat) {
float ring = max(sdCylinder(q, 0.78, 0.7), -(length(q.xz) - 0.56));
float water = sdCylinder(q, 0.6, 0.45);
vec3 a = vec3(abs(q.x) - 0.7, q.y, q.z);
float posts = sdCylinder(a, 0.06, 1.9);
float roof = sdConeUp(q - vec3(0.0, 1.85, 0.0), 1.05, 0.62);
mat = 0.0;
float d = ring;
if (posts < d) { d = posts; mat = 1.0; }
if (roof < d) { d = roof; mat = 2.0; }
if (water < d) { d = water; mat = 3.0; }
return d;
}
void mat_well(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
vec2 pv = pavers(vec2(atan(q.z, q.x) * 2.2, q.y * 3.2));
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : mix(P_STONE, P_CLAY, 0.5);
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0 * 0.75) * 0.8;
} else if (mat < 1.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 2.5) {
s.albedo = P_SLATE; s.cover = 0.8;
s.ink = penLine((abs(fract(q.y * 6.0) - 0.5)) / 6.0) * 0.5;
} else { s.albedo = P_TEAL; s.cover = 0.6; s.soft = 1.0; }
}
`});te({id:"birch",seeThrough:!0,reach:1.15,height:4.7,collide:.2,scale:[.85,1.2],map:[.6,.72,.45],glsl:`
float sdf_birch(vec3 q, Prop pr, out float mat) {
q.xz += 0.03 * sin(uTime * 1.3 + pr.seed * 30.0) * max(q.y - 1.5, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.16 * (pr.seed - 0.5), 3.6, 0.0), 0.11, 0.05);
float bound = length(q - vec3(0.0, 3.5, 0.0)) - 1.4;
if (bound > 0.6) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
float can = length((q - vec3(0.0, 3.9, 0.0)) * vec3(1.0, 0.8, 1.0)) - 0.76;
can = smin(can, length(q - vec3(0.5, 3.2, 0.2)) - 0.55, 0.14);
can = smin(can, length(q - vec3(-0.45, 3.35, -0.3)) - 0.53, 0.14);
can = smin(can, length(q - vec3(-0.1, 2.85, 0.5)) - 0.45, 0.14);
can += 0.04 * sin(q.x * 6.0 + pr.seed * 17.0) * sin(q.y * 6.3) * sin(q.z * 5.9);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.75;
}
void mat_birch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { leafSurf(q, pr, s, 2.6, 4.4); return; }
s.albedo = P_CREAM; s.cover = 0.1;
float dash = step(0.6, vnoise(vec2(atan(q.z, q.x) * 2.0 + pr.seed * 9.0, floor(q.y * 3.3 + pr.seed))));
s.ink = dash * penLine((abs(fract(q.y * 3.3 + pr.seed) - 0.5)) / 3.3) * 0.85;
}
`});te({id:"willow",seeThrough:!0,reach:1.72,height:3.9,collide:.3,scale:[.85,1.08],map:[.4,.55,.42],glsl:`
float sdf_willow(vec3 q, Prop pr, out float mat) {
float trunk = sdTaper(q, vec3(0.0), vec3(0.1, 2.0, 0.05), 0.24, 0.14);
vec3 c = q - vec3(0.0, 2.3, 0.0);
c.xz += 0.04 * sin(uTime * 1.1 + pr.seed * 30.0 + q.y * 1.5) * max(2.3 - q.y, 0.0);
float dome = length(c * vec3(1.0, 0.82, 1.0)) - 1.55;
float hollow = length((c + vec3(0.0, 0.5, 0.0)) * vec3(1.0, 0.7, 1.0)) - 1.25;
float can = max(max(dome, -hollow), 0.55 - q.y);
can += 0.07 * sin(atan(c.z, c.x) * 9.0 + pr.seed * 20.0) * smoothstep(1.6, 0.6, q.y);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void mat_willow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 3.6);
float strand = abs(fract(atan(q.z, q.x) * 4.5 + pr.seed * 3.0) - 0.5) / 4.5 * 1.2;
s.ink = max(s.ink * 0.4, penLine(strand) * smoothstep(2.6, 1.2, q.y) * 0.45);
}
`});te({id:"deadtree",reach:1.12,height:3.5,collide:.22,scale:[.8,1.25],map:[.5,.45,.4],glsl:`
float sdf_deadtree(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = sdTaper(q, vec3(0.0), vec3(0.1, 2.4, 0.0), 0.2, 0.09);
d = min(d, sdTaper(q, vec3(0.06, 1.5, 0.0), vec3(0.9, 2.6, 0.2), 0.08, 0.03));
d = min(d, sdTaper(q, vec3(0.05, 1.9, 0.0), vec3(-0.75, 2.9, -0.25), 0.07, 0.03));
d = min(d, sdTaper(q, vec3(0.1, 2.4, 0.0), vec3(0.25, 3.4, 0.45), 0.06, 0.02));
d = min(d, sdTaper(q, vec3(0.6, 2.25, 0.13), vec3(1.05, 2.3, -0.3), 0.04, 0.02));
return d;
}
void mat_deadtree(vec3 q, float mat, Prop pr, inout Surf s) {
barkSurf(q, pr, s);
s.albedo = mix(s.albedo, P_STONE, 0.5);
s.cover = 0.66;
}
`});te({id:"reeds",reach:.62,height:1.75,collide:0,scale:[.8,1.3],map:[.42,.56,.36],glsl:`
float sdf_reeds(vec3 q, Prop pr, out float mat) {
float sec = TAU / 5.0;
float k = floor(atan(q.z, q.x) / sec + 0.5);
float ca = k * sec;
float h = 1.1 + 0.5 * fract(sin(k * 12.9898 + pr.seed * 78.233) * 43758.5453);
vec3 root = vec3(cos(ca) * 0.26, 0.0, sin(ca) * 0.26);
vec3 top = vec3(root.x * 1.7 + 0.05 * sin(uTime * 1.8 + pr.seed * 30.0 + k), h, root.z * 1.7);
float stem = sdCapsule(q, root, top, 0.026);
float head = sdCapsule(q, mix(root, top, 0.72), mix(root, top, 0.94), 0.058);
mat = head < stem ? 1.0 : 0.0;
return min(stem, head) * 0.8;
}
void mat_reeds(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_UMBER; s.cover = 0.95; }
else { s.albedo = P_GREEN; s.cover = 0.9; }
}
`});te({id:"bigcap",seeThrough:!0,reach:1.66,height:3.8,collide:.36,scale:[.75,1.2],map:[.6,.35,.3],glsl:`
float sdf_bigcap(vec3 q, Prop pr, out float mat) {
float lean = 0.24 * (pr.seed - 0.5);
float stem = sdTaper(q, vec3(0.0), vec3(lean, 2.7, 0.0), 0.3, 0.2);
vec3 c = q - vec3(lean, 2.7, 0.0);
float bound = length(c) - 1.72;
if (bound > 0.6) { mat = stem < bound ? 0.0 : 1.0; return min(stem, bound); }
float cap = max(length(c * vec3(1.0, 1.7, 1.0)) - 1.6, -c.y - 0.05) * 0.58;
mat = stem < cap ? 0.0 : 1.0;
return min(stem, cap);
}
void mat_bigcap(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.26; s.ink = penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.25) * 0.4; return; }
vec3 c = q - vec3(0.24 * (pr.seed - 0.5), 2.7, 0.0);
float under = step(c.y, 0.0);
vec2 v = voronoi(c.xz * 1.7 + pr.seed * 20.0);
float spot = smoothstep(0.26, 0.2, v.x) * (1.0 - under);
float pick = fract(pr.seed * 5.3);
s.albedo = mix(pick < 0.3 ? P_POPPY : (pick < 0.6 ? P_SLATE : (pick < 0.8 ? P_TEAL : P_HONEY)), P_TAN, under);
s.cover = mix(mix(0.86, 0.4, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.23) / 1.7) * (1.0 - under) * 0.6,
under * penLine((abs(fract(atan(c.z, c.x) * 5.0) - 0.5)) / 5.0 * length(c.xz)) * 0.5);
s.soft = 1.0;
s.glow = spot * uNight * 0.8;
}
`});te({id:"stump",reach:.68,height:.5,collide:.4,scale:[.8,1.3],map:[.6,.48,.32],glsl:`
float sdf_stump(vec3 q, Prop pr, out float mat) {
float d = sdCylinder(q, 0.34 + 0.04 * sin(atan(q.z, q.x) * 5.0 + pr.seed * 9.0), 0.42);
float root = sdTaper(vec3(abs(q.x), q.y, abs(q.z)), vec3(0.24, 0.14, 0.24), vec3(0.5, 0.0, 0.5), 0.09, 0.04);
mat = (q.y > 0.4 && d < root) ? 1.0 : 0.0;
return min(d, root) * 0.85;
}
void mat_stump(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
s.albedo = P_WOOD; s.cover = 0.5;
s.ink = penLine((abs(fract(length(q.xz) * 9.0 + 0.3) - 0.5)) / 9.0) * 0.6;
}
`});te({id:"cairn",reach:.72,height:1.45,collide:.6,scale:[.8,1.4],map:[.5,.5,.52],glsl:`
float sdf_cairn(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.28, 0.0), 0.55, pr.seed);
vec3 b = q - vec3(0.05, 0.75, 0.0);
b.xz = b.zx;
d = min(d, rockBody(b, 0.38, pr.seed + 0.3));
d = min(d, rockBody(q - vec3(-0.03, 1.12, 0.04), 0.24, pr.seed + 0.6));
return d * 0.9;
}
void mat_cairn(vec3 q, float mat, Prop pr, inout Surf s) { mat_rock(q, mat, pr, s); s.moss = 0.4; }
`});te({id:"chest",reach:.8,height:.95,collide:.6,map:[.87,.7,.43],glsl:`
float sdf_chest(vec3 q, Prop pr, out float mat) {
float box = sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.52, 0.29, 0.36), 0.03);
vec3 l = q - vec3(0.0, 0.58, 0.0);
if (pr.pal > 0.5) { l = q - vec3(0.0, 0.58, -0.36); l.yz = rot2(1.3) * l.yz; l.z -= 0.36; }
float lid = max(max(length(l.yz * vec2(1.0, 0.86)) - 0.31, -l.y), abs(l.x) - 0.54);
float latch = sdRoundBox(q - vec3(0.0, 0.5, 0.38), vec3(0.07, 0.1, 0.03), 0.012);
float d = min(box, lid);
mat = latch < d ? 2.0 : (lid < box ? 1.0 : 0.0);
return min(d, latch) * 0.9;
}
void mat_chest(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) { s.albedo = P_BUTTER; s.cover = 0.9; return; }
s.albedo = mix(P_WOOD, P_BARK, 0.3 + 0.35 * mat); s.cover = 0.82;
s.ink = max(penLine(abs(abs(q.x) - 0.3) - 0.035), penLine(fract(q.y * 6.0 + 0.2) - 0.5) * 0.35 * (1.0 - mat));
}
`});te({id:"beacon",reach:1.5,height:9.2,collide:1.2,map:[.95,.6,.3],light:{color:[1,.7,.36],radius:13,y:8.4,always:!0},glsl:`
float sdf_beacon(vec3 q, Prop pr, out float mat) {
float tower = sdTaper(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 7.3, 0.0), 1.2, 0.82);
float gallery = sdCylinder(q - vec3(0.0, 7.2, 0.0), 1.2, 0.28);
float bowl = sdCylinder(q - vec3(0.0, 7.48, 0.0), 0.55, 0.32);
float fire = sdEllipsoid(q - vec3(0.0, 8.35, 0.0), vec3(0.42, 0.66, 0.42));
float stone = min(tower, min(gallery, bowl));
mat = fire < stone ? 1.0 : 0.0;
return min(stone, fire) * 0.85;
}
void mat_beacon(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_APRICOT; s.cover = mix(0.5, 0.0, uNight); s.glow = 1.0; return; }
s.albedo = mix(P_STONE, P_TAN, 0.25 + 0.2 * pr.seed); s.cover = 0.72;
float course = fract(q.y / 0.62);
float ang = atan(q.z, q.x) * 3.0 + floor(q.y / 0.62) * 1.7;
s.ink = max(penLine(course - 0.5) * 0.5 * step(q.y, 7.2), penLine(fract(ang) - 0.5) * 0.3 * step(q.y, 7.2));
if (q.z > 0.6 && abs(q.x) < 0.3 && q.y < 1.3) { s.albedo = P_CHARCOAL; s.cover = 0.9; s.ink = 0.0; }
}
`});te({id:"haystack",reach:1,height:1.45,collide:.85,scale:[.8,1.2],map:[.9,.72,.3],glsl:`
float sdf_haystack(vec3 q, Prop pr, out float mat) {
mat = 0.0;
return max(sdEllipsoid(q - vec3(0.0, 0.5, 0.0), vec3(0.95, 0.92, 0.95)), -q.y);
}
void mat_haystack(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_HONEY, P_WOOD, 0.5); s.cover = 0.78; s.soft = 1.0;
float straw = vnoise(vec2(atan(q.z, q.x) * 6.0 + pr.seed * 9.0, q.y * 2.0));
s.ink = penLine((abs(fract(atan(q.z, q.x) * 3.0 + straw * 0.6) - 0.5)) / 3.0 * 0.6) * step(0.45, straw) * 0.5;
}
`});te({id:"fence",reach:1.28,height:1,collide:0,map:[.7,.55,.35],glsl:`
float sdf_fence(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float posts = min(sdCylinder(vec3(abs(q.x) - 1.1, q.y, q.z), 0.07, 1.0), sdCylinder(q, 0.07, 0.95));
float rails = min(sdBox(q - vec3(0.0, 0.75, 0.0), vec3(1.2, 0.05, 0.03)), sdBox(q - vec3(0.0, 0.4, 0.0), vec3(1.2, 0.05, 0.03)));
return min(posts, rails);
}
void mat_fence(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = P_WOOD; s.cover = 0.66;
s.ink = step(0.6, vnoise(q.xy * vec2(3.0, 18.0) + pr.seed * 9.0)) * 0.35;
}
`});te({id:"scarecrow",reach:.82,height:2.25,collide:.2,map:[.7,.4,.3],glsl:`
float sdf_scarecrow(vec3 q, Prop pr, out float mat) {
float pole = min(sdCylinder(q, 0.05, 1.9), sdCapsule(q, vec3(-0.75, 1.35, 0.0), vec3(0.75, 1.35, 0.0), 0.045));
float shirt = min(sdRoundBox(q - vec3(0.0, 1.12, 0.0), vec3(0.3, 0.36, 0.13), 0.08), sdCapsule(q, vec3(-0.62, 1.35, 0.0), vec3(0.62, 1.35, 0.0), 0.1));
float head = length(q - vec3(0.0, 1.78, 0.0)) - 0.2;
float hat = min(sdCylinder(q - vec3(0.0, 1.9, 0.0), 0.36, 0.035), sdConeUp(q - vec3(0.0, 1.9, 0.0), 0.2, 0.3));
mat = 0.0;
float d = pole;
if (shirt < d) { d = shirt; mat = 1.0; }
if (head < d) { d = head; mat = 2.0; }
if (hat < d) { d = hat; mat = 3.0; }
return d;
}
void mat_scarecrow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 1.5) {
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE; s.cover = 0.8;
s.ink = penLine(max(abs(q.x - 0.1) - 0.09, abs(q.y - 1.05) - 0.09)) * 0.7;
} else if (mat < 2.5) {
s.albedo = P_TAN; s.cover = 0.4;
vec2 e = vec2(abs(q.x) - 0.07, q.y - 1.8);
s.ink = max(penLine(abs(e.x) - abs(e.y)) * step(max(abs(e.x), abs(e.y)), 0.04), penLine(q.y - 1.7) * step(abs(q.x), 0.07)) * step(0.0, q.z);
} else { s.albedo = mix(P_WOOD, P_HONEY, 0.4); s.cover = 0.75; }
}
`});te({id:"windmill",reach:2.35,height:6.2,collide:1.25,map:[.85,.8,.7],glsl:`
float sdf_windmill(vec3 q, Prop pr, out float mat) {
float tower = max(sdTaper(q, vec3(0.0), vec3(0.0, 4.2, 0.0), 1.05, 0.7), q.y - 4.2);
float cap = sdConeUp(q - vec3(0.0, 4.2, 0.0), 0.86, 0.9);
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
float sails = min(sdBox(h - vec3(1.25, 0.15, 0.0), vec3(0.92, 0.2, 0.025)), sdBox(h - vec3(1.1, 0.0, 0.0), vec3(1.15, 0.035, 0.035)));
sails = min(sails, sdCapsule(q, vec3(0.0, 3.9, 0.6), vec3(0.0, 3.9, 0.98), 0.09));
mat = 0.0;
float d = tower;
if (cap < d) { d = cap; mat = 1.0; }
if (sails < d) { d = sails; mat = 2.0; }
return d * 0.85;
}
void mat_windmill(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
s.albedo = P_CREAM; s.cover = 0.14;
s.ink = max(penLine((abs(fract(h.x * 4.0) - 0.5)) / 4.0), penLine(h.y - 0.15)) * 0.6 * step(0.05, h.y);
if (h.y < 0.05) { s.albedo = P_BARK; s.cover = 0.85; }
return;
}
if (mat > 0.5) { s.albedo = pr.seed < 0.5 ? P_SLATE : mix(P_BRICK, P_POPPY, 0.4); s.cover = 0.82; s.ink = penLine((abs(fract(q.y * 5.0) - 0.5)) / 5.0) * 0.5; return; }
s.albedo = P_CREAM; s.cover = 0.14;
float a = atan(q.x, q.z);
vec2 pv = pavers(vec2(a * 3.0, q.y * 2.6));
float foot = smoothstep(1.4, 0.3, q.y);
if (foot > 0.4) { s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY; s.cover = mix(0.3, 0.65, pv.y); }
s.ink = penLine(0.5 * pv.x / 2.6) * 0.7 * foot;
float door = max(abs(a) * 1.0 - 0.3, q.y - 1.35);
if (door < 0.0) { s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; }
float win = max(abs(a) - 0.2, abs(q.y - 2.7) - 0.26);
if (win < 0.0) { s.albedo = P_SLATE; s.cover = mix(0.72, 0.0, uNight); s.glow = uNight; }
s.ink = max(s.ink, max(penLine(door * 0.9), penLine(win * 0.8)) * 0.85);
}
`});te({id:"tent",reach:1.62,height:1.5,collide:1.2,map:[.85,.75,.6],glsl:`
float sdf_tent(vec3 q, Prop pr, out float mat) {
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
float cloth = max(max(side, -q.y), abs(q.x) - 1.2);
float poles = sdCylinder(vec3(abs(q.x) - 1.2, q.y, q.z), 0.04, 1.52);
mat = poles < cloth ? 1.0 : 0.0;
return min(cloth, poles);
}
void mat_tent(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_BARK; s.cover = 0.85; return; }
float stripe = step(0.5, fract(q.x * 1.25 + 0.25));
s.albedo = pr.seed < 0.4 ? P_BRICK : (pr.seed < 0.75 ? P_SLATE : P_SAGE);
s.cover = mix(0.08, 0.8, stripe);
s.ink = penLine((abs(fract(q.x * 2.5 + 0.5) - 0.5)) / 2.5) * 0.45;
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
if (abs(q.x) > 1.19 && side < -0.34) { s.albedo = P_UMBER; s.cover = 0.92; s.ink = 0.0; }
if (abs(q.x) > 1.19) s.ink = max(s.ink, penLine(side + 0.34) * 0.8);
}
`});te({id:"campfire",reach:.68,height:.95,collide:.5,map:[.9,.5,.3],light:{color:[1,.7,.36],radius:8,y:.6,always:!0},glsl:`
float sdf_campfire(vec3 q, Prop pr, out float mat) {
float sec = TAU / 7.0;
float ca = floor(atan(q.z, q.x) / sec + 0.5) * sec;
float stones = length(q - vec3(cos(ca) * 0.5, 0.07, sin(ca) * 0.5)) - 0.13;
float logs = min(sdCapsule(q, vec3(-0.3, 0.1, -0.12), vec3(0.3, 0.16, 0.14), 0.07), sdCapsule(q, vec3(-0.14, 0.12, 0.28), vec3(0.16, 0.16, -0.3), 0.07));
float tk = floor(uTime * 12.0);
float fl = 0.5 + 0.12 * sin(tk * 2.1 + pr.seed * 9.0);
vec3 f = q - vec3(0.03 * sin(tk * 1.7), 0.2, 0.0);
float flame = sdEllipsoid(f - vec3(0.0, fl * 0.5, 0.0), vec3(0.17, fl * 0.55, 0.17));
mat = 0.0;
float d = stones;
if (logs < d) { d = logs; mat = 1.0; }
if (flame < d) { d = flame; mat = 2.0; }
return d * 0.9;
}
void mat_campfire(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = uRockCol; s.cover = 0.7; }
else if (mat < 1.5) { s.albedo = P_UMBER; s.cover = 0.9; }
else {
float rim = smoothstep(0.03, 0.14, length(q.xz));
s.albedo = mix(P_SUN, P_POPPY, smoothstep(0.25, 0.75, q.y));
s.cover = mix(0.08, 0.85, rim);
s.glow = 0.5 * (1.0 - rim);
s.soft = 1.0;
}
}
`});te({id:"pillar",reach:.62,height:3.5,collide:.42,map:[.82,.74,.66],glsl:`
float sdf_pillar(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float h = 1.0 + 2.4 * pr.seed;
float shaft = sdCylinder(q, 0.3 + 0.02 * cos(atan(q.z, q.x) * 10.0), h);
shaft = max(shaft, dot(q - vec3(0.0, h - 0.15, 0.0), vec3(0.432, 0.864, 0.259)));
float base = sdBox(q - vec3(0.0, 0.1, 0.0), vec3(0.42, 0.1, 0.42));
return min(shaft, base) * 0.9;
}
void mat_pillar(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_PEACH, P_STONE, 0.4 + 0.3 * vnoise(q.xy * 3.0 + pr.seed * 9.0));
s.cover = 0.46;
s.ink = max(penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.3) * 0.5 * step(0.2, q.y),
penLine((abs(fract(q.y * 0.9 + pr.seed) - 0.5)) / 0.9) * 0.7);
s.moss = 0.8;
}
`});te({id:"signpost",reach:.78,height:1.75,collide:.15,map:[.7,.55,.35],glsl:`
float sdf_signpost(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.06, 1.7);
float boards = min(sdBox(q - vec3(0.28, 1.45, 0.0), vec3(0.42, 0.13, 0.03)), sdBox(q - vec3(-0.25, 1.1, 0.0), vec3(0.38, 0.12, 0.03)));
mat = boards < post ? 1.0 : 0.0;
return min(post, boards);
}
void mat_signpost(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; return; }
s.albedo = P_WOOD; s.cover = 0.35;
float row = q.y > 1.3 ? q.y - 1.45 : q.y - 1.1;
s.ink = penLine(row + 0.02 * sin(q.x * 40.0)) * step(0.3, fract(q.x * 3.1 + pr.seed)) * 0.8;
}
`});te({id:"delve",reach:2,height:3.3,collide:1.35,map:[.35,.35,.4],glsl:`
float sdf_delve(vec3 q, Prop pr, out float mat) {
mat = 0.0;
vec3 d = q - vec3(0.0, 0.0, 0.95);
float door = min(sdBox(vec3(d.x, d.y - 0.62, 0.0), vec3(0.62, 0.62, 1.0)), length(d.xy - vec2(0.0, 1.22)) - 0.62);
float hole = max(door, abs(d.z) - 0.62);
float body;
if (pr.pal < 0.5) {
body = sdRoundBox(q - vec3(0.0, 1.25, 0.0), vec3(1.6, 1.25, 1.0), 0.06);
body = min(body, sdRoundBox(q - vec3(0.0, 2.62, 0.0), vec3(1.85, 0.16, 1.2), 0.05));
body = min(body, sdRoundBox(q - vec3(0.0, 2.98, 0.0), vec3(0.5, 0.24, 0.5), 0.05));
} else {
body = length((q - vec3(0.0, 0.4, -0.2)) * vec3(0.55, 0.75, 0.72)) - 1.2;
body = smin(body, length((q - vec3(1.0, 0.25, -0.5)) * vec3(0.8, 1.0, 0.9)) - 0.95, 0.45);
body = smin(body, length((q - vec3(-1.05, 0.2, -0.3)) * vec3(0.85, 1.0, 0.9)) - 0.9, 0.45);
body += 0.06 * sin(q.x * 5.1 + pr.seed * 7.0) * sin(q.y * 4.3) * sin(q.z * 4.7);
}
float d0 = max(body, -hole);
if (door < 0.02 && q.z < 0.45) mat = 1.0;
return d0 * 0.85;
}
void mat_delve(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_CHARCOAL; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; return; }
if (pr.pal < 0.5) {
s.albedo = mix(P_STONE, P_CLAY, 0.2 + 0.25 * vnoise(q.xy * 2.0 + pr.seed * 5.0));
s.cover = 0.55;
float course = abs(fract(q.y * 1.6) - 0.5) / 1.6;
float joint = abs(fract(q.x * 0.9 + step(0.5, fract(q.y * 0.8)) * 0.5) - 0.5) / 0.9;
s.ink = max(penLine(course) * 0.6, penLine(joint) * 0.45 * step(q.y, 2.45));
s.moss = 0.7;
} else {
s.albedo = mix(uRockCol, P_STONE, 0.35);
s.cover = 0.62;
s.ink = penLine(abs(fract(vnoise(q.xz * 1.3 + pr.seed) * 3.0) - 0.5) * 0.3) * 0.4;
s.moss = 0.5;
}
}
`});te({id:"torch",reach:.4,height:2.35,collide:.15,map:[1,.7,.4],light:{color:[1,.7,.36],radius:8,y:2.05,always:!0},glsl:`
float sdf_torch(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.055, 1.78);
float cup = sdCylinder(q - vec3(0.0, 1.72, 0.0), 0.16, 0.16) - 0.01;
float flame = length((q - vec3(0.0, 2.08 + 0.03 * sin(uTime * 9.0 + pr.seed * 20.0), 0.0)) * vec3(1.0, 0.6, 1.0)) - 0.14;
float iron = min(post, cup);
mat = flame < iron ? 1.0 : 0.0;
return min(iron, flame);
}
void mat_torch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = q.y > 1.68 ? P_CHARCOAL : P_BARK; s.cover = 0.85; return; }
s.albedo = P_APRICOT; s.cover = 0.08; s.glow = 1.0;
}
`});const Bt=ne.ROAD_L,gn=new Map;function vs(s,e,t=1,a=null){gn.set(s,{build:e,weight:t,suits:a})}const ds=(s,e,t,a)=>Math.atan2(-(t-s),a-e),_i=["青栎","雾岚","石涧","霜叶","晨露","星落","月牙","松风","云栖","芦苇","麦浪","苔石","蕨影","榆荫","杉木","白桦","红枫","晚霞","深潭","清泉","野麦","银杉","暖阳","风铃","晨星","暮云"],Mi=["镇","村","港","堡","谷","原","林","溪","湖","丘","甸","屯","驿","坪","湾"];function il(s,e,t){return _i[Math.floor(ce(s,e,t+601)*_i.length)]+Mi[Math.floor(ce(s,e,t+602)*Mi.length)]}function Xc(s,e,t){const a=new Map,o=5;function n(r,l){const c=Math.floor((r+2)/o),d=Math.floor((l+2)/o);return c===0&&d===0?!1:r===c*o-2+Math.floor(ce(c,d,s+551)*o)&&l===d*o-2+Math.floor(ce(c,d,s+552)*o)}function i(r,l){const c=r+","+l;if(a.has(c))return a.get(c);const d=r*Bt,p=l*Bt,u=e(d,p),f=t(d,p,u);let m=null;if(r===0&&l===0)m="town";else if(n(r,l))m="market";else if(ce(r,l,s+501)<.82){const v=[...gn].filter(([b,y])=>b!=="town"&&b!=="market"&&(!y.suits||y.suits.includes(f)));let x=ce(r,l,s+503)*v.reduce((b,[,y])=>b+y.weight,0);for(const[b,y]of v)if(x-=y.weight,x<=0){m=b;break}}let g=null;if(m){const v=x=>ce(r*7+x,l*13-x,s+510+x);g=gn.get(m).build({x:d,z:p,i:r,j:l,natural:u,biome:f,name:il(r,l,s),rand:v}),g&&Object.assign(g,{kind:m,x:d,z:p,i:r,j:l,key:c,ground:g.ground||"cobble"})}return a.set(c,g),g}return{siteAt:i,near:(r,l)=>i(Math.round(r/Bt),Math.round(l/Bt)),inRange(r,l,c){const d=[],p=Math.floor((r-c)/Bt),u=Math.ceil((r+c)/Bt),f=Math.floor((l-c)/Bt),m=Math.ceil((l+c)/Bt);for(let g=p;g<=u;g++)for(let v=f;v<=m;v++){const x=i(g,v);x&&Math.hypot(x.x-r,x.z-l)<=c&&d.push(x)}return d}}}const za=s=>s.natural>1.6&&s.natural<15;function rl(s,e,t){const a=[{id:"waystone",x:s,z:e,rot:0}];for(let o=0;o<4;o++){for(const i of[-18,18]){const r=(45+o*90+i)*Math.PI/180,l=s+Math.cos(r)*19.5,c=e+Math.sin(r)*19.5;a.push({id:"house",x:l,z:c,rot:ds(l,c,s,e),seed:((o*2+(i>0?1:0))/8+.05+t)%1})}const n=(45+o*90)*Math.PI/180;a.push({id:"lamp",x:s+Math.cos(n)*12.5,z:e+Math.sin(n)*12.5,rot:0})}return a.push({id:"stall",x:s+9.5,z:e-4.5,rot:ds(s+9.5,e-4.5,s,e),seed:(.2+t)%1}),a.push({id:"stall",x:s-9.5,z:e-4.5,rot:ds(s-9.5,e-4.5,s,e),seed:(.8+t)%1}),a.push({id:"well",x:s-6.5,z:e+8.5,rot:.4}),a.push({id:"chest",x:s,z:e-12.5,rot:0}),a}const ll=(s,e,t)=>[{id:"alchemist",name:t[0],role:"alchemist",x:s+10.36,z:e-4.91},{id:"warden",name:t[1],role:"warden",x:s-10.36,z:e-4.91},{id:"smith",name:t[2],role:"smith",x:s+5.5,z:e+9.5},{id:"stash",name:t[3],role:"stash",x:s+1.6,z:e-10.6}];vs("town",({x:s,z:e})=>({name:"炉湾",r:26,fade:22,h:3,plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:rl(s,e,0),npcs:ll(s,e,["奥黛特","布拉姆","塔姆辛","佩尔"])}));const zi=["阿格妮丝","瓦特","希尔德","奥斯里克","莫德","埃达","罗尔夫","伊索尔德","吉尔","贝尔莎","卡斯伯特","莉丝","阿尔多","内尔","皮尔斯","伊内丝"];vs("market",s=>{if(!(s.natural>.9&&s.natural<17))return null;const{x:e,z:t}=s,a=o=>zi[Math.floor(s.rand(40+o)*zi.length)];return{name:s.name,r:26,fade:22,h:Math.max(1.6,s.natural),plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:rl(e,t,s.rand(1)),npcs:ll(e,t,[a(1),a(2),a(3),a(4)])}},0);vs("shrine",s=>{if(!za(s))return null;const{x:e,z:t}=s,a=[{id:"waystone",x:e,z:t,rot:s.rand(1)*6.28}];for(let o=0;o<4;o++){if(s.rand(10+o)<.2)continue;const n=(45+o*90)*Math.PI/180,i=e+Math.cos(n)*7.2,r=t+Math.sin(n)*7.2;a.push({id:"stone",x:i,z:r,rot:ds(i,r,e,t),seed:s.rand(20+o)})}return a.push({id:"signpost",x:e+6.4,z:t+1.6,rot:s.rand(2)*6.28}),{name:`${s.name}神龛`,r:9.5,fade:10,h:s.natural,plaza:4.6,clear:10.5,safe:0,waystone:!0,structures:a,npcs:[]}},3);vs("camp",s=>{if(!za(s))return null;const{x:e,z:t}=s,a=[{id:"campfire",x:e,z:t,rot:s.rand(1)*6.28}],o=[[6,6],[-6,6],[6,-6],[-6,-6]],n=Math.floor(s.rand(2)*4);o.forEach(([l,c],d)=>{if(d===n){a.push({id:"stump",x:e+l*.9,z:t+c*.9,rot:s.rand(30+d)*6.28,seed:s.rand(40+d)});return}a.push({id:"tent",x:e+l,z:t+c,rot:ds(e+l,t+c,e,t)+Math.PI/2,seed:s.rand(20+d)})}),a.push({id:"signpost",x:e+1.6,z:t+6.6,rot:s.rand(3)*6.28});const[i,r]=o[n];return{name:`${s.name}营地`,r:11,fade:9,h:s.natural,plaza:3.2,ground:"dirt",clear:12,safe:14,structures:a,npcs:[{id:"tinker",name:`${s.name.slice(0,2)}匠人`,role:"tinker",x:e+i*.45,z:t+r*.45}]}},2);vs("ruin",s=>{if(!za(s))return null;const{x:e,z:t}=s,a=[{id:"cairn",x:e,z:t,rot:s.rand(1)*6.28,scale:1.3}];for(let o=0;o<8;o++){if(s.rand(10+o)<.3)continue;const n=(22.5+o*45)*Math.PI/180;a.push({id:"pillar",x:e+Math.cos(n)*7,z:t+Math.sin(n)*7,rot:s.rand(20+o)*6.28,seed:s.rand(30+o)})}return{name:`${s.name}遗迹`,r:10.5,fade:10,h:s.natural,plaza:8.6,clear:12,safe:0,den:!0,structures:a,npcs:[]}},2);vs("farm",s=>{if(!za(s)||s.natural>9)return null;const{x:e,z:t}=s,a=s.rand(1)<.5?1:-1,o=(d,p)=>[e+d*a,t+p],[n,i]=o(-7,-7),[r,l]=o(8,-8),c=[{id:"house",x:n,z:i,rot:ds(n,i,e,t),seed:s.rand(2)},{id:"windmill",x:r,z:l,rot:ds(r,l,e,t),seed:s.rand(3)},{id:"scarecrow",x:o(-8,7)[0],z:o(-8,7)[1],rot:s.rand(4)*6.28,seed:s.rand(5)},{id:"signpost",x:o(2.2,6.4)[0],z:o(2.2,6.4)[1],rot:s.rand(6)*6.28}];for(const[d,[p,u]]of[[6.5,6],[10.5,10],[6,10.5]].entries()){const[f,m]=o(p,u);c.push({id:"haystack",x:f,z:m,rot:s.rand(10+d)*6.28,seed:s.rand(20+d),scale:.85+.3*s.rand(30+d)})}return{name:`${s.name}农场`,r:13,fade:10,h:s.natural,plaza:5,ground:"dirt",clear:14.5,safe:16,structures:c,npcs:[]}},2,["meadow","wheat","amberwood","birchwood","grove"]);const Gc=["pinewood","highland","frost","cinder","capwood","marsh","shore"];vs("dungeon",s=>{if(!za(s))return null;const{x:e,z:t}=s,a=Gc.includes(s.biome),o=[{id:"delve",x:e,z:t,rot:0,pal:a?1:0,seed:s.rand(1)},{id:"signpost",x:e+5.2,z:t+4.4,rot:s.rand(2)*6.28},{id:a?"rock":"stone",x:e-6,z:t-3,rot:s.rand(3)*6.28,seed:s.rand(4),scale:.8},{id:a?"rock":"stone",x:e+6.5,z:t-2.5,rot:s.rand(5)*6.28,seed:s.rand(6),scale:.7}];return{name:a?s.name.endsWith("谷")?`${s.name}洞窟`:`${s.name}地窟`:`${s.name}墓穴`,r:9,fade:9,h:s.natural,plaza:4.5,ground:"dirt",clear:10.5,safe:0,structures:o,npcs:[],delve:a?"cave":"crypt",door:{x:e,z:t+2.1},biome:s.biome}},1.6);const jt=96,Ge=ne.CELL,so={cache:{weight:5,clear:4.5,name:()=>"藏匿物",build:(s,e,t)=>[{id:"chest",x:s,z:e,rot:t(1)*6.28},{id:"cairn",x:s+(t(2)<.5?Ge:-Ge),z:e+(t(3)<.5?Ge:0),rot:t(4)*6.28,scale:1.25}]},stones:{weight:3,clear:7,name:s=>`${s} 立石`,build:(s,e,t)=>[{id:"crystal",x:s,z:e,rot:t(1)*6.28,scale:1.3},{id:"stone",x:s+Ge,z:e+Ge,rot:.8,seed:t(2),scale:.62},{id:"stone",x:s-Ge,z:e+Ge,rot:-.8,seed:t(3),scale:.62},{id:"stone",x:s,z:e-Ge,rot:3.14,seed:t(4),scale:.62}]},beacon:{weight:2,clear:8,name:s=>`${s} 信标`,build:(s,e,t)=>[{id:"beacon",x:s,z:e,rot:t(1)*6.28},{id:"signpost",x:s+Ge,z:e+Ge,rot:t(2)*6.28}]}},Yc=Object.values(so).reduce((s,e)=>s+e.weight,0);function Wc(s,e,t){const a=new Map;function o(n,i){const r="f"+n+","+i;if(a.has(r))return a.get(r);let l=null;if(ce(n,i,s+701)<.62){const c=(Math.floor((n+.2+.6*ce(n,i,s+702))*jt/Ge)+.5)*Ge,d=(Math.floor((i+.2+.6*ce(n,i,s+703))*jt/Ge)+.5)*Ge,p=e(c,d),u=t.near(c,d),f=Math.abs(e(c+3,d)-p)<1.2&&Math.abs(e(c,d+3)-p)<1.2;if(p>1.4&&p<15&&f&&!(u&&Math.hypot(u.x-c,u.z-d)<u.clear+16)){let m=ce(n,i,s+704)*Yc,g="cache";for(const b in so)if(m-=so[b].weight,m<=0){g=b;break}const v=so[g],x=b=>ce(n*5+b,i*11-b,s+710+b);l={key:r,kind:g,x:c,z:d,i:n,j:i,clear:v.clear,name:v.name(il(n+400,i-300,s)),structures:v.build(c,d,x)}}}return a.set(r,l),l}return{findAt:o,near:(n,i)=>o(Math.floor(n/jt),Math.floor(i/jt)),inRange(n,i,r){const l=[];for(let c=Math.floor((n-r)/jt);c<=Math.floor((n+r)/jt);c++)for(let d=Math.floor((i-r)/jt);d<=Math.floor((i+r)/jt);d++){const p=o(c,d);p&&Math.hypot(p.x-n,p.z-i)<=r&&l.push(p)}return l}}}const J=ne.CHUNK,xt=ne.CELL,at=J/xt,Ut=ne.ROAD_L;function Zc(s){const e=s|0;function t(b,y){const k=b+60*He(b*.003,y*.003,e+1),_=y+60*He(b*.003+31.7,y*.003-12.3,e+2);return st(k*.0019,_*.0019,4,e+3)*1.6+.2+.75*Math.exp(-(b*b+y*y)/9e4)}const a=(b,y)=>Ie(.5+.95*st(b*.0014-500,y*.0014+150,2,e+12),0,1);function o(b,y){const k=t(b,y),_=Math.hypot(b,y);let z=k<0?Math.max(k*14,-7):7*(1-Math.exp(-k*3));const C=j(0,.12,k),$=1+2.6*j(-.2,.5,He(b*.0031+5.1,y*.0031+9.2,e+4));z+=st(b*.011,y*.011,4,e+5)*$*C;let F=j(.08,.5,st(b*.0016+90.1,y*.0016-40.7,3,e+6)+.12);F*=j(.1,.4,k)*j(150,330,_),F>0&&(z+=F*F*(jc(b*.0058,y*.0058,4,e+7)*38+4));const O=Math.abs(st(b*.0027+200.3,y*.0027+77.7,2,e+8)),X=(1-j(.008,.04,O))*(1-j(5,10,z))*j(70,150,_);X>0&&(z=Q(z,Math.min(z,-.55),X));const me=j(.66,.82,.5+.5*st(b*.006+70,y*.006-30,2,e+17))*C*j(170,300,_)*(1-F);me>0&&(z=Q(z,Math.min(z,-2.4),me*.92));const we=j(.68,.84,a(b,y))*(1-j(3,7.5,z))*C*j(130,250,_);return we>0&&(z=Q(z,.32+1.15*st(b*.05,y*.05,2,e+16),we)),z}const n=Xc(e,o,(b,y,k)=>Xe[f(p(b,y,k))].id),i=Wc(e,(b,y)=>l(b,y),n),r=new Set;function l(b,y){let k=o(b,y);const _=n.near(b,y);if(_){const z=1-j(_.r,_.r+_.fade,Math.hypot(b-_.x,y-_.z));z>0&&(k=Q(k,_.h,z))}return k}function c(b,y){const k=b-Math.round(b/Ut)*Ut,_=y-Math.round(y/Ut)*Ut,z=j(24,96,Math.hypot(k,_)),C=b+26*z*He(b*.007,y*.007,e+9),$=y+26*z*He(b*.007+50,y*.007+50,e+10);return Math.min(Math.abs(C-Math.round(C/Ut)*Ut),Math.abs($-Math.round($/Ut)*Ut))}const d={elev:0,temp:0,moist:0,magic:0,wild:0,far:0};function p(b,y,k){const _=Math.hypot(b,y),z=1-j(110,250,_);return d.elev=k,d.temp=Q(Ie(.5+1.05*st(b*.0013+300,y*.0013+300,2,e+11),0,1),.5,z),d.moist=Q(a(b,y),.5,z),d.magic=Q(Ie(.5+1*st(b*.0024+900,y*.0024-900,2,e+13),0,1),.45,z),d.wild=Q(Ie(.5+1.05*st(b*.0019+1300,y*.0019+700,2,e+15),0,1),.45,z),d.far=j(150,330,_),d}const u=new Float32Array(16);function f(b){let y=0,k=-1e9,_=0;for(let z=0;z<Xe.length;z++){const C=Xe[z].score(b);u[z]=C,C>k&&(k=C,y=z)}for(let z=0;z<Xe.length;z++){const C=Math.exp(Math.max(-30,9*(u[z]-k)));u[z]=C,_+=C}for(let z=0;z<Xe.length;z++)u[z]/=_;return y}const m=(b,y)=>j(-.12,.3,st(b*.009,y*.009,3,e+14));function g(b,y){const k=(b+.5)*xt,_=(y+.5)*xt,z=n.near(k,_);if(z&&Math.hypot(k-z.x,_-z.z)<z.clear)return null;const C=i.near(k,_);if(C&&Math.hypot(k-C.x,_-C.z)<C.clear)return null;const $=l(k,_);if($<.3||c(k,_)<4.2)return null;const F=p(k,_,$);f(F);let O=ce(b,y,e+21),X=0;for(;X<Xe.length-1&&(O-=u[X],!(O<=0));X++);const me=Xe[X].props,we=m(k,_);let G=ce(b,y,e+22),Me=null;for(let q=0;q<me.length;q++)if(G-=Q(me[q][1],me[q][2],we),G<=0){Me=me[q];break}if(!Me)return null;const Oe=fo(Me[0]),ks=Q(Oe.scale[0],Oe.scale[1],ce(b,y,e+23)),Ot=Math.max(0,xt/2-Oe.reach*ks-.04),S=k+(ce(b,y,e+24)*2-1)*Ot,T=_+(ce(b,y,e+25)*2-1)*Ot,R=l(S,T);if(R<(Oe.id==="reeds"?.05:.5)||Math.hypot(l(S+1,T)-R,l(S,T+1)-R)>(Oe.id==="rock"?1.1:.62)||Oe.id!=="rock"&&Oe.id!=="crystal"&&Oe.id!=="cairn"&&R>23+3*ce(b,y,e+27))return null;let M=Me[3];if(M===void 0){const q=Xe[X].leaf,Y=.5+.5*st(S*.004+40,T*.004-80,2,e+29),N=ce(b,y,e+30);M=q[Math.floor((N<.22?ce(b,y,e+31):Ie(Y*1.6-.3,0,.999))*q.length)]}return{def:Oe,type:Oe.type,x:S,y:R-.06,z:T,scale:ks,rot:ce(b,y,e+26)*6.2832,seed:ce(b,y,e+28),pal:M}}function v(b){return b.built||(b.built=b.structures.map((y,k)=>{const _=fo(y.id);return{def:_,type:_.type,x:y.x,y:l(y.x,y.z)-.04,z:y.z,scale:y.scale||1,rot:y.rot||0,seed:y.seed??ce(k,b.i*31+b.j,e+40),pal:y.pal||0,site:b,..._.id==="chest"&&r.has(b.key)?{pal:1}:null}})),b.built}function x(b,y){const k=b*J,_=y*J,z=J+2,C=new Float32Array(z*z);let $=1e9,F=-1e9;for(let P=0;P<z;P++)for(let M=0;M<z;M++){const q=l(k+M-1,_+P-1);C[P*z+M]=q,q<$&&($=q),q>F&&(F=q)}const O=4,X=J/O+1,me=new Float32Array(X*X*4);for(let P=0;P<X;P++)for(let M=0;M<X;M++){const q=p(k+M*O,_+P*O,0);me.set([q.temp,q.moist,q.magic,q.wild],(P*X+M)*4)}const we=(P,M,q)=>{const Y=P/O,N=M/O,Z=Math.min(Y|0,X-2),B=Math.min(N|0,X-2),W=Y-Z,H=N-B,U=(B*X+Z)*4+q,ae=Q(me[U],me[U+4],W),qe=Q(me[U+X*4],me[U+X*4+4],W);return Q(ae,qe,H)},G={cx:b,cz:y,minH:$,maxH:F,height:new Float32Array(J*J*4),color:new Uint8Array(J*J*4),mat:new Uint8Array(J*J*4),propsA:new Float32Array(at*at*4),propsB:new Uint8Array(at*at*4),biome:new Uint8Array(J*J),props:[]},Me=n.near(k+J/2,_+J/2),Oe=j(150,330,Math.hypot(k+J/2,_+J/2));for(let P=0;P<J;P++)for(let M=0;M<J;M++){const q=k+M,Y=_+P,N=(P*J+M)*4,Z=C[(P+1)*z+M+1],B=Math.hypot((C[(P+1)*z+M+2]-C[(P+1)*z+M])/2,(C[(P+2)*z+M+1]-C[P*z+M+1])/2);d.elev=Z,d.temp=we(M,P,0),d.moist=we(M,P,1),d.magic=we(M,P,2),d.wild=we(M,P,3),d.far=Oe,G.biome[P*J+M]=f(d);const W=.5+.5*st(q*.045,Y*.045,2,e+30);let H=0,U=0,ae=0,qe=0,et=0,_s=0,La=0,Ra=0,$a=0,pi=0;for(let zs=0;zs<Xe.length;zs++){const Be=u[zs];if(Be<.004)continue;const tt=Xe[zs];H+=Be*Q(tt.ground[0],tt.ground2[0],W),U+=Be*Q(tt.ground[1],tt.ground2[1],W),ae+=Be*Q(tt.ground[2],tt.ground2[2],W),La+=Be*tt.rock[0],Ra+=Be*tt.rock[1],$a+=Be*tt.rock[2],qe+=Be*tt.grass,et+=Be*tt.sand,_s+=Be*tt.flowers,pi+=Be*tt.snow}const Ms=1-j(.35,1.3,Z);Ms>0&&(H=Q(H,.886,Ms),U=Q(U,.76,Ms),ae=Q(ae,.55,Ms)),et=Math.max(et,Ms),qe*=1-Ms;const ss=j(.62,1,B)*j(.2,1.5,Z);H=Q(H,La,ss),U=Q(U,Ra,ss),ae=Q(ae,$a,ss);const mi=He(q*.05,Y*.05,e+31),Xs=Math.max(j(21,26,Z+3*mi),pi*j(-.75,.1,mi+(Z>.3?.4:-1)))*(1-ss*.75);H=Q(H,.93,Xs),U=Q(U,.95,Xs),ae=Q(ae,1,Xs);let bt=(1-j(1.3,2.6,c(q,Y)))*j(.1,.5,Z)*(1-j(.55,.8,B)),as=0;if(Me){const zs=Math.hypot(q-Me.x,Y-Me.z),Be=1-j(Me.plaza-1.2,Me.plaza+.6,zs+1.2*He(q*.3,Y*.3,e+32));Me.ground==="dirt"?bt=Math.max(bt,Be):as=Be}bt>0&&(H=Q(H,.886,bt*.9),U=Q(U,.737,bt*.9),ae=Q(ae,.51,bt*.9)),as>0&&(H=Q(H,.925,as),U=Q(U,.78,as),ae=Q(ae,.69,as)),bt=Math.max(bt*.5,as);const Tc=Math.max(ss,Xs,Math.max(bt*2,as));qe*=1-Math.min(1,Tc),G.height[N]=Z,G.height[N+2]=_s*qe,G.height[N+3]=j(.9,0,Z),G.color[N]=H*255,G.color[N+1]=U*255,G.color[N+2]=ae*255,G.color[N+3]=bt*255,G.mat[N]=qe*255,G.mat[N+1]=et*(1-ss)*255,G.mat[N+2]=Xs*255,G.mat[N+3]=ss*255}const ks=b*at,Ot=y*at,S=P=>{const M=P.def.reach*P.scale*1.35,q=Math.min(.85,.3+P.def.height*.12),Y=Math.max(0,Math.floor(P.x-M-k)),N=Math.min(J-1,Math.ceil(P.x+M-k)),Z=Math.max(0,Math.floor(P.z-M-_)),B=Math.min(J-1,Math.ceil(P.z+M-_));for(let W=Z;W<=B;W++)for(let H=Y;H<=N;H++){const U=q*(1-j(.35*M,M,Math.hypot(k+H-P.x,_+W-P.z))),ae=(W*J+H)*4+1;U>G.height[ae]&&(G.height[ae]=U)}},T=(P,M,q)=>{const Y=(q*at+M)*4;return G.propsA[Y+3]!==0?!1:(G.propsA[Y]=P.x-(k+(M+.5)*xt),G.propsA[Y+1]=P.z-(_+(q+.5)*xt),G.propsA[Y+2]=P.y,G.propsA[Y+3]=P.type,G.propsB[Y]=(P.rot/6.2832%1+1)%1*255,G.propsB[Y+1]=Ie(P.scale/2,0,1)*255,G.propsB[Y+2]=P.seed*255,G.propsB[Y+3]=P.pal,!0)},R=[];Me&&Math.hypot(Me.x-(k+J/2),Me.z-(_+J/2))<Me.clear+J&&R.push(Me);for(const P of i.inRange(k+J/2,_+J/2,J))R.push(P);for(const P of R)for(const M of v(P)){const q=M.def.reach*M.scale;if(!(M.x+q<k-2||M.x-q>k+J+2||M.z+q<_-2||M.z-q>_+J+2)){S(M),M.x>=k&&M.x<k+J&&M.z>=_&&M.z<_+J&&G.props.push(M);for(let Y=0;Y<at;Y++)for(let N=0;N<at;N++){const Z=Ie(M.x,k+N*xt,k+(N+1)*xt),B=Ie(M.z,_+Y*xt,_+(Y+1)*xt);Math.hypot(Z-M.x,B-M.z)<q&&!T(M,N,Y)&&console.warn(`${P.name}: ${M.def.id} overlaps another structure in one cell`)}}}for(let P=-1;P<=at;P++)for(let M=-1;M<=at;M++){const q=g(ks+M,Ot+P);q&&(S(q),!(M<0||P<0||M>=at||P>=at)&&T(q,M,P)&&G.props.push(q))}for(const P of G.props)P.y+P.def.height*P.scale>G.maxH&&(G.maxH=P.y+P.def.height*P.scale);return G}return{seed:e,height:l,naturalHeight:o,roadDist:c,sampleClimate:p,biomeWeights:f,generateChunk:x,sites:n,finds:i,opened:r,forest:m}}const be=ne.CHUNK,Oo=(s,e)=>(s+32768)*65536+(e+32768);class cl{constructor(e,t){this.seed=e,this.gen=t||Zc(e),this.sites=this.gen.sites,this.finds=this.gen.finds,this.chunks=new Map,this.last=null}chunk(e,t){const a=this.last;if(a&&a.cx===e&&a.cz===t)return a;const o=Oo(e,t);let n=this.chunks.get(o);return n||this.chunks.set(o,n=this.gen.generateChunk(e,t)),this.last=n}openFind(e){this.gen.opened.add(e.key),e.built=null;const t=Math.floor(e.x/be),a=Math.floor(e.z/be);return this.chunks.delete(Oo(t,a)),this.last=null,[t,a]}refreshAt(e,t){const a=Math.floor(e/be),o=Math.floor(t/be);return this.chunks.delete(Oo(a,o)),this.last=null,[a,o]}prune(e,t,a=14){if(this.chunks.size<700)return;const o=Math.floor(e/be),n=Math.floor(t/be);for(const[i,r]of this.chunks)(Math.abs(r.cx-o)>a||Math.abs(r.cz-n)>a)&&this.chunks.delete(i);this.last=null}texel(e,t){const a=Math.floor(e/be),o=Math.floor(t/be);return this.chunk(a,o).height[((t-o*be)*be+(e-a*be))*4]}height(e,t){const a=Math.floor(e),o=Math.floor(t),n=e-a,i=t-o,r=this.texel(a,o),l=this.texel(a+1,o),c=this.texel(a,o+1),d=this.texel(a+1,o+1);return r+(l-r)*n+(c+(d-c)*n-(r+(l-r)*n))*i}surface(e,t){return Math.max(this.height(e,t),ne.SEA)}waterDepth(e,t){return Math.max(0,ne.SEA-this.height(e,t))}slope(e,t){return Math.hypot(this.height(e+.6,t)-this.height(e-.6,t),this.height(e,t+.6)-this.height(e,t-.6))/1.2}biome(e,t){const a=Math.round(e),o=Math.round(t),n=Math.floor(a/be),i=Math.floor(o/be);return Xe[this.chunk(n,i).biome[(o-i*be)*be+(a-n*be)]]}walkable(e,t){return this.height(e,t)>ne.SEA-.75&&this.slope(e,t)<.95}forEachProp(e,t,a,o){const n=a+4,i=Math.floor((e-n)/be),r=Math.floor((e+n)/be),l=Math.floor((t-n)/be),c=Math.floor((t+n)/be);for(let d=l;d<=c;d++)for(let p=i;p<=r;p++){const u=this.chunk(p,d).props;for(let f=0;f<u.length;f++){const m=u[f],g=m.x-e,v=m.z-t;g*g+v*v<=n*n&&o(m)}}}moveCircle(e,t,a,o,n,i){let r=e+a,l=t+o;return this.walkable(r,l)||(this.walkable(r,t)?l=t:this.walkable(e,l)?r=e:(r=e,l=t)),this.forEachProp(r,l,n,c=>{const d=c.def.collide*c.scale;if(d<=0)return;const p=r-c.x,u=l-c.z,f=Math.hypot(p,u),m=d+n;f<m&&f>1e-4&&(r=c.x+p/f*m,l=c.z+u/f*m)}),i.x=r,i.z=l,i}raycast(e,t,a=220){let o=0;for(let n=0;n<260&&o<a;n++){const i=e[0]+t[0]*o,r=e[1]+t[1]*o,l=e[2]+t[2]*o,c=r-this.surface(i,l);if(c<.02)return{x:i,y:r-c,z:l,t:o};o+=Math.max(.05,c*.45)}return null}}function Qc(s){const e=s.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw new Error("This game needs WebGL2, which this browser does not provide.");const t={floatTargets:!!e.getExtension("EXT_color_buffer_float"),halfFloatTargets:!!e.getExtension("EXT_color_buffer_half_float"),floatLinear:!!e.getExtension("OES_texture_float_linear")};if(!t.floatTargets&&!t.halfFloatTargets)throw new Error("This GPU cannot render to float textures.");return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.caps=t,{gl:e,caps:t}}function Pi(s,e,t,a){const o=s.createShader(e);if(s.shaderSource(o,t),s.compileShader(o),!s.getShaderParameter(o,s.COMPILE_STATUS)){const n=s.getShaderInfoLog(o)||"",i=t.split(`
`),r=[...n.matchAll(/ERROR: \d+:(\d+)/g)].slice(0,4).map(l=>{const c=+l[1];return i.slice(Math.max(0,c-3),c+1).map((d,p)=>`${Math.max(1,c-2)+p}: ${d}`).join(`
`)}).join(`
---
`);throw new Error(`Shader "${a}" failed to compile:
${n}
${r}`)}return o}const Jc={5126:(s,e,t,a)=>a>1||t.length?s.uniform1fv(e,t):s.uniform1f(e,t),35664:(s,e,t)=>s.uniform2fv(e,t),35665:(s,e,t)=>s.uniform3fv(e,t),35666:(s,e,t)=>s.uniform4fv(e,t),5124:(s,e,t,a)=>a>1||t.length?s.uniform1iv(e,t):s.uniform1i(e,t),35676:(s,e,t)=>s.uniformMatrix4fv(e,!1,t),35675:(s,e,t)=>s.uniformMatrix3fv(e,!1,t)};class ua{constructor(e,t,a,o,n){this.gl=e,this.name=t;const i=this.handle=e.createProgram(),r=Pi(e,e.VERTEX_SHADER,ki(a,n),t+" (vertex)"),l=Pi(e,e.FRAGMENT_SHADER,ki(o,n),t+" (fragment)");if(e.attachShader(i,r),e.attachShader(i,l),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(`Program "${t}" failed to link: ${e.getProgramInfoLog(i)}`);e.deleteShader(r),e.deleteShader(l),this.uniforms={};const c=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){const p=e.getActiveUniform(i,d),u=p.name.replace(/\[0\]$/,"");this.uniforms[u]={loc:e.getUniformLocation(i,p.name),type:p.type,size:p.size}}this.unit=0}use(){return this.gl.useProgram(this.handle),this.unit=0,this}set(e,t){const a=this.uniforms[e];return a&&Jc[a.type](this.gl,a.loc,t,a.size),this}tex(e,t,a=this.gl.TEXTURE_2D){const o=this.uniforms[e];if(!o)return this;const n=this.gl;return n.activeTexture(n.TEXTURE0+this.unit),n.bindTexture(a,t),n.uniform1i(o.loc,this.unit++),this}}function dl(s,{width:e,height:t,internal:a,format:o,type:n,filter:i=s.NEAREST,wrap:r=s.CLAMP_TO_EDGE,data:l=null}){const c=s.createTexture();return s.bindTexture(s.TEXTURE_2D,c),s.texImage2D(s.TEXTURE_2D,0,a,e,t,0,o,n,l),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,r),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,r),c}let Bo=class{constructor(e,t,a=!1){this.gl=e,this.spec=t,this.useDepth=a,this.width=0,this.height=0,this.textures=[],this.fbo=null}resize(e,t){const a=this.gl;if(e=Math.max(1,e|0),t=Math.max(1,t|0),e===this.width&&t===this.height)return!1;this.dispose(),this.width=e,this.height=t,this.fbo=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),this.textures=this.spec.map((n,i)=>{const r=n.precise&&a.caps&&a.caps.floatTargets,l=dl(a,{width:e,height:t,internal:r?a.RGBA32F:a.RGBA16F,format:a.RGBA,type:r?a.FLOAT:a.HALF_FLOAT,filter:n.filter==="nearest"||r?a.NEAREST:a.LINEAR});return a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+i,a.TEXTURE_2D,l,0),l}),this.useDepth&&(this.depth=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,this.depth),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,t),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depth));const o=a.checkFramebufferStatus(a.FRAMEBUFFER);if(o!==a.FRAMEBUFFER_COMPLETE)throw new Error("Render target incomplete: 0x"+o.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),!0}bind(e=this.textures.length){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),t.drawBuffers(this.textures.map((a,o)=>o<e?t.COLOR_ATTACHMENT0+o:t.NONE))}dispose(){const e=this.gl;this.textures.forEach(t=>e.deleteTexture(t)),this.depth&&e.deleteRenderbuffer(this.depth),this.fbo&&e.deleteFramebuffer(this.fbo),this.textures=[],this.depth=null,this.fbo=null}};function e0(s,e,t){s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,e,t)}function vn(s){s.drawArrays(s.TRIANGLES,0,3)}Ft("common",`
#define PI 3.14159265
#define TAU 6.2831853
#define saturate(x) clamp(x, 0.0, 1.0)
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * 0.1031);
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xx + p3.yz) * p3.zy);
}
float hash13(vec3 p3) {
p3 = fract(p3 * 0.1031);
p3 += dot(p3, p3.zyx + 31.32);
return fract((p3.x + p3.y) * p3.z);
}
vec3 hash31(float p) {
vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xxy + p3.yzz) * p3.zyx);
}
float vnoise(vec2 p) {
vec2 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
float vnoise3(vec3 p) {
vec3 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(
mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y),
f.z);
}
float fbm(vec2 p) {
float a = 0.5, s = 0.0;
for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
return s / 0.9375;
}
vec2 voronoi(vec2 p) {
vec2 i = floor(p), f = fract(p);
float best = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
vec2 o = hash22(i + g);
float d = length(g + o - f);
if (d < best) { best = d; id = hash12(i + g + 7.7); }
}
return vec2(best, id);
}
vec2 pavers(vec2 p) {
vec2 i = floor(p), f = fract(p);
float f1 = 8.0, f2 = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
float d = length(g + hash22(i + g) * 0.8 + 0.1 - f);
if (d < f1) { f2 = f1; f1 = d; id = hash12(i + g + 7.7); } else if (d < f2) f2 = d;
}
return vec2(f2 - f1, id);
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdEllipsoid(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-4); }
float sdBox(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }
float sdRoundBox(vec3 p, vec3 b, float r) { return sdBox(p, b - r) - r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - r;
}
float sdTaper(vec3 p, vec3 a, vec3 b, float ra, float rb) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - mix(ra, rb, h);
}
float sdCylinder(vec3 p, float r, float h) {
vec2 d = vec2(length(p.xz) - r, abs(p.y - h * 0.5) - h * 0.5);
return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}
float sdConeUp(vec3 p, float r, float h) {
vec2 w = vec2(length(p.xz), p.y);
vec2 n = normalize(vec2(h, r));
return max(dot(w - vec2(r, 0.0), n), -p.y);
}
float sdTorusY(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
vec2 octEncode(vec3 n) {
n /= (abs(n.x) + abs(n.y) + abs(n.z));
vec2 e = n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
return e;
}
vec3 octDecode(vec2 e) {
vec3 n = vec3(e.x, 1.0 - abs(e.x) - abs(e.y), e.y);
float t = max(-n.y, 0.0);
n.x += n.x >= 0.0 ? -t : t;
n.z += n.z >= 0.0 ? -t : t;
return normalize(n);
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`);const yn=`
out vec2 vUv;
void main() {
vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
vUv = p;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,aa=ne.TEX,qt=ne.CHUNK,ge=aa/qt,Si=aa/ne.CELL,Ti=qt/ne.CELL;class t0{constructor(e,t){this.gl=e,this.world=t;const a=(o,n,i,r)=>dl(e,{width:o,height:o,internal:n,format:e.RGBA,type:i,filter:r,wrap:e.REPEAT});this.height=a(aa,e.RGBA16F,e.FLOAT,e.LINEAR),this.color=a(aa,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.mat=a(aa,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.propsA=a(Si,e.RGBA16F,e.FLOAT,e.NEAREST),this.propsB=a(Si,e.RGBA8,e.UNSIGNED_BYTE,e.NEAREST),this.slots=new Array(ge*ge).fill(null),this.maxY=40,this.pending=[]}setWorld(e){this.world=e,this.slots.fill(null)}update(e,t,a=2){const o=Math.floor(e/qt+.5),n=Math.floor(t/qt+.5),i=this.pending;i.length=0;let r=-1e9;for(let c=n-ge/2;c<n+ge/2;c++)for(let d=o-ge/2;d<o+ge/2;d++){const p=(c%ge+ge)%ge*ge+(d%ge+ge)%ge,u=this.slots[p];if(u&&u.cx===d&&u.cz===c){u.maxH>r&&(r=u.maxH);continue}i.push({cx:d,cz:c,si:p,d:Math.hypot(d+.5-e/qt,c+.5-t/qt)})}i.sort((c,d)=>c.d-d.d);const l=Math.min(a,i.length);for(let c=0;c<l;c++){const d=i[c],p=this.world.chunk(d.cx,d.cz);this.upload(p,d.si),p.maxH>r&&(r=p.maxH)}return this.maxY=r+.5,i.length-l}refresh(e,t){const a=(t%ge+ge)%ge*ge+(e%ge+ge)%ge,o=this.slots[a];o&&o.cx===e&&o.cz===t&&this.upload(this.world.chunk(e,t),a)}upload(e,t){const a=this.gl,o=t%ge,n=t/ge|0,i=(r,l,c,d)=>{a.bindTexture(a.TEXTURE_2D,r),a.texSubImage2D(a.TEXTURE_2D,0,o*l,n*l,l,l,a.RGBA,c,d)};i(this.height,qt,a.FLOAT,e.height),i(this.color,qt,a.UNSIGNED_BYTE,e.color),i(this.mat,qt,a.UNSIGNED_BYTE,e.mat),i(this.propsA,Ti,a.FLOAT,e.propsA),i(this.propsB,Ti,a.UNSIGNED_BYTE,e.propsB),this.slots[t]={cx:e.cx,cz:e.cz,maxH:e.maxH}}bind(e){e.tex("uHeightTex",this.height).tex("uColorTex",this.color).tex("uMatTex",this.mat).tex("uPropTexA",this.propsA).tex("uPropTexB",this.propsB).set("uMaxY",this.maxY)}}Ft("pencil",`
const vec3 PAPER = vec3(0.910, 0.886, 0.831);
const vec3 INK_SEPIA = vec3(0.384, 0.235, 0.118);
const vec3 INK_SOFT = vec3(0.502, 0.376, 0.259);
const vec3 INK_DARK = vec3(0.180, 0.140, 0.150);
const vec3 INK_BLACK = vec3(0.141, 0.137, 0.180);
const vec3 INK_LEAF = vec3(0.180, 0.478, 0.275);
const vec3 INK_WET = vec3(0.227, 0.502, 0.659);
const vec3 P_BUTTER = vec3(0.973, 0.816, 0.361), P_SUN = vec3(0.957, 0.745, 0.243), P_HONEY = vec3(0.910, 0.643, 0.188);
const vec3 P_APRICOT = vec3(0.941, 0.620, 0.290), P_POPPY = vec3(0.878, 0.361, 0.275), P_TAN = vec3(0.886, 0.737, 0.510);
const vec3 P_BARK = vec3(0.690, 0.502, 0.329), P_UMBER = vec3(0.478, 0.243, 0.173), P_CREAM = vec3(0.973, 0.910, 0.745);
const vec3 P_BRICK = vec3(0.737, 0.329, 0.235), P_LEAF = vec3(0.455, 0.659, 0.353), P_GREEN = vec3(0.376, 0.620, 0.329);
const vec3 P_SAGE = vec3(0.588, 0.698, 0.471), P_PINE = vec3(0.455, 0.612, 0.541), P_TEAL = vec3(0.275, 0.588, 0.588);
const vec3 P_SKY = vec3(0.533, 0.706, 0.847), P_SLATE = vec3(0.329, 0.424, 0.612), P_DUSK = vec3(0.259, 0.298, 0.612);
const vec3 P_INDIGO = vec3(0.157, 0.196, 0.502), P_STONE = vec3(0.588, 0.557, 0.518), P_WOOD = vec3(0.871, 0.698, 0.431);
const vec3 P_ROSE = vec3(0.878, 0.439, 0.502), P_PEACH = vec3(0.925, 0.780, 0.690), P_CLAY = vec3(0.820, 0.640, 0.590);
const vec3 P_MUSTARD = vec3(0.886, 0.690, 0.204), P_VERMILION = vec3(0.839, 0.275, 0.204), P_CHARCOAL = vec3(0.290, 0.300, 0.370);
uniform vec4 uPencil;
uniform vec3 uPaperAnchor;
uniform vec3 uPaperRight, uPaperUp, uPaperFwd;
uniform vec3 uPaperRightB, uPaperUpB, uPaperFwdB;
uniform float uPaperMix;
const float SLANT = 1.082;
const float PITCH0 = 1.0 / 64.0;
vec2 pencilLod(float viewDepth) {
float l = max(log2(max(uPencil.x * uPencil.y * viewDepth, 1e-5) / PITCH0), 0.0);
return vec2(floor(l), fract(l));
}
vec2 paperCoords(vec3 worldPos, vec3 right, vec3 up) {
vec3 d = worldPos - uPaperAnchor;
return vec2(dot(d, right), dot(d, up));
}
float pullPressure(float i, float along, vec2 lod, float seed) {
float id = i * exp2(lod.x);
float rh = hash11(id * 0.731 + seed * 57.0);
float pa = vnoise(vec2(along * 0.06, id * 0.37 + seed));
float pb = vnoise(vec2(along * 0.03, id * 0.37 + seed));
float keep = 1.0 - mod(i, 2.0) * smoothstep(0.2, 0.95, lod.y);
return mix(0.82, 1.06, rh) * mix(0.66, 1.12, mix(pa, pb, lod.y)) * keep;
}
float pullWeight(float i, vec2 lod, float seed) {
return mix(0.84, 1.1, hash11(i * exp2(lod.x) * 0.731 + seed * 57.0));
}
float pencilLay(vec2 uv, vec2 lod, float cover, float soft, float ang, float seed) {
if (cover < 0.015) return 0.0;
float pitch = PITCH0 * exp2(lod.x);
float w = lod.y, wide = mix(1.0, 2.0, w);
float tooth = 0.6 * mix(vnoise(uv / (pitch * 0.45) + seed * 3.1), vnoise(uv / (pitch * 0.9) + seed * 3.1), w)
+ 0.4 * mix(vnoise(uv / (pitch * 0.19) + 7.7), vnoise(uv / (pitch * 0.38) + 7.7), w);
vec2 wander = (vec2(vnoise(uv * 1.3 + seed), vnoise(uv * 1.3 + seed + 31.7)) - 0.5) * 0.022;
vec2 dir = vec2(cos(ang), sin(ang));
float along = dot(uv + wander, dir) / pitch;
float across = (dot(uv + wander, vec2(-dir.y, dir.x)) + seed * 0.37) / pitch;
if (soft > 0.5) {
float i0 = floor(across), f = across - i0;
float odd0 = mod(i0, 2.0);
float iE = i0 + odd0, iO = i0 + 1.0 - odd0, iE2 = 2.0 * iO - iE;
float pE = pullWeight(iE, lod, seed), pE2 = pullWeight(iE2, lod, seed);
float pO = mix(pullWeight(iO, lod, seed), 0.5 * (pE + pE2), smoothstep(0.2, 0.95, w));
float t = f * f * (3.0 - 2.0 * f);
float streak = odd0 < 0.5 ? mix(pE, pO, t) : mix(pO, pE, t);
float drift = mix(0.78, 1.12, vnoise(uv * vec2(0.9, 0.9) + dir * dot(uv, dir) * 0.6 + seed * 5.0));
float p = mix(0.36, 1.0, cover) * streak * drift;
return smoothstep(tooth - 0.42, tooth + 0.3, p * 0.86);
}
float i = floor(across + 0.5), fy = across - i;
float rh = hash11(i * exp2(lod.x) * 0.317 + seed * 11.0);
float halfW = 0.5 * mix(0.6, 1.5, cover) * wide * (1.0 - 0.45 * mod(i, 2.0) * w);
float centre = (rh - 0.5) * 0.3 * wide;
float shape = 1.0 - smoothstep(halfW - 0.3 * wide, halfW, abs(fy - centre));
float p = mix(0.45, 1.0, cover) * pullPressure(i, along, lod, seed);
return max(shape, 0.3 * step(0.6, cover)) * smoothstep(tooth - 0.34, tooth + 0.22, p * 0.88);
}
vec3 shadowPencil(vec3 c) {
float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
float sat = (mx - mn) / max(mx, 1e-3);
vec3 deep = mix(c, c * c * 1.15, 0.62);
float warm = saturate((c.r - c.b) * 2.4 - max(c.g - c.r, 0.0) * 6.0);
deep = mix(deep, P_BRICK * (0.62 + 0.45 * mx), warm * 0.5);
float own = mix(smoothstep(0.12, 0.34, sat), smoothstep(0.3, 0.55, sat), warm);
return mix(vec3(0.50, 0.55, 0.69), deep, own);
}
vec3 nightPencil(vec3 c) {
return mix(P_INDIGO * 1.15, c * vec3(0.62, 0.72, 0.95), 0.42);
}
vec3 paperSheet(vec2 px) {
float g = vnoise(px * 0.55) * 0.5 + vnoise(px * 0.13) * 0.3 + hash12(floor(px)) * 0.2;
return PAPER * (1.0 + (g - 0.5) * 0.07);
}
vec3 layOn(vec3 page, vec3 pigment, float density) { return mix(page, pigment * (page / PAPER), density); }
vec3 shadeOn(vec3 page, vec3 pigment, float density) { return page * mix(vec3(1.0), pigment, density); }
vec3 inkOn(vec3 page, vec3 ink, float amount) { return mix(page, ink, amount); }
`);Ft("frame",`
uniform vec3 uCamPos, uCamRight, uCamUp, uCamFwd;
uniform vec2 uTanFov;
uniform vec3 uFocus;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunDisk, uMoonDisk;
uniform float uNight;
uniform float uGold;
uniform float uCloud;
uniform vec2 uWind;
`);Ft("sky",`
vec3 skyLay(vec3 rd, out float cover, out float ink) {
float h = max(rd.y, 0.0);
ink = 0.0;
vec3 pig = P_SKY;
cover = mix(0.1, 0.5, smoothstep(0.02, 0.5, h));
float low = exp(-h * 6.0);
pig = mix(pig, mix(P_APRICOT, P_ROSE, 0.3), uGold * low * 0.9);
cover = mix(cover, 0.4, uGold * low);
pig = mix(pig, mix(P_INDIGO, P_DUSK, 0.4), uNight);
cover = mix(cover, mix(0.6, 0.86, smoothstep(0.0, 0.5, h)), uNight);
if (rd.y > 0.01) {
vec2 uv = rd.xz / (rd.y + 0.16) * 1.1 + uWind * uTime * 0.012;
float edge = 0.6 - uCloud * 0.28;
float cloud = smoothstep(edge - 0.02, edge + 0.06, fbm(uv)) * smoothstep(0.01, 0.14, rd.y);
cover *= 1.0 - cloud * mix(0.96, 0.5, uNight);
if (uNight > 0.05) {
vec2 sp = rd.xz / (rd.y + 0.35) * 42.0;
vec2 cell = floor(sp);
float star = hash12(cell);
vec2 so = hash22(cell + 3.1) - 0.5;
cover *= 1.0 - smoothstep(0.1, 0.04, length(fract(sp) - 0.5 - so * 0.6)) * step(0.8, star) * uNight;
}
}
cover *= 1.0 - smoothstep(0.9984, 0.9990, dot(rd, uSunDisk)) * (1.0 - uNight) * step(0.0, rd.y);
float md = dot(rd, uMoonDisk);
float moon = smoothstep(0.9986, 0.9991, md) * (1.0 - 0.9 * smoothstep(0.9986, 0.9991, dot(rd, normalize(uMoonDisk + vec3(0.022, 0.013, 0.0)))));
cover *= 1.0 - moon * uNight;
vec2 az = normalize(rd.xz + 1e-5);
float r1 = 0.02 + 0.1 * fbm(az * 2.2 + 4.0);
float r2 = 0.01 + 0.06 * fbm(az * 3.6 + 11.0);
float m1 = smoothstep(r1 + 0.002, r1, rd.y), m2 = smoothstep(r2 + 0.002, r2, rd.y);
vec3 far1 = mix(P_SKY, P_SAGE, 0.4), far2 = mix(P_SAGE, P_PINE, 0.45);
far1 = mix(far1, nightPencil(far1), uNight); far2 = mix(far2, nightPencil(far2), uNight);
pig = mix(pig, far1, m1); cover = mix(cover, mix(0.26, 0.6, uNight), m1);
pig = mix(pig, far2, m2); cover = mix(cover, mix(0.36, 0.72, uNight), m2);
ink = max(smoothstep(0.003, 0.0, abs(rd.y - r1)), smoothstep(0.003, 0.0, abs(rd.y - r2))) * 0.3;
float mist = smoothstep(-0.005, 0.03, rd.y);
cover *= mist; ink *= mist;
return pig;
}
`);Ft("lighting",`
struct Surf { vec3 albedo; float cover; float ink; float soft; float solid; float glow; float wrap; float leafy; float moss; float occ; };
Surf newSurf() { return Surf(P_STONE, 0.8, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0); }
uniform vec4 uLightPos[MAX_LIGHTS];
uniform vec3 uLightCol[MAX_LIGHTS];
uniform int uLightCount;
float gSun = 1.0;
float gPen = 0.02;
float penLine(float d) { return 1.0 - smoothstep(gPen * 0.55, gPen * 1.15, abs(d)); }
float lightPool(vec3 p, vec3 N) {
float acc = 0.0;
for (int i = 0; i < MAX_LIGHTS; i++) {
if (i >= uLightCount) break;
vec3 d = uLightPos[i].xyz - p;
float r = uLightPos[i].w, d2 = dot(d, d);
if (d2 < r * r) {
float att = 1.0 - d2 / (r * r);
float nl = dot(N, d * inversesqrt(d2 + 1e-4)) * 0.5 + 0.5;
acc += uLightCol[i].r * att * att * mix(0.5, 1.0, nl);
}
}
return saturate(acc);
}
float shadeAmount(Surf s, vec3 N, float shadow, float ao) {
float ndl = dot(N, uSunDir);
float i = saturate((ndl + s.wrap) / (1.0 + s.wrap)) * shadow;
float lit = 0.45 * smoothstep(0.015, 0.075, i) + 0.55 * smoothstep(0.3, 0.38, i);
float sh = max(1.0 - lit, (1.0 - ao) * 0.85);
return max(sh, (1.0 - gSun) * 0.9);
}
float sphereShadow(vec3 ro, vec3 rd, vec4 sph, float k) {
vec3 oc = ro - sph.xyz;
float b = dot(oc, rd);
float c = dot(oc, oc) - sph.w * sph.w;
float h = b * b - c;
return (b > 0.0) ? step(-0.0001, c) : smoothstep(0.0, 1.0, h * k / b);
}
`);Ft("terrain",`
uniform sampler2D uHeightTex;
uniform sampler2D uColorTex;
uniform sampler2D uMatTex;
uniform sampler2D uPropTexA;
uniform sampler2D uPropTexB;
uniform float uMaxY;
const float INV_T = 1.0 / WORLD_TEX;
vec4 hSample(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0); }
float hAt(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0).r; }
vec3 terrainNormal(vec2 xz) {
const float e = 0.7;
return normalize(vec3(hAt(xz - vec2(e, 0.0)) - hAt(xz + vec2(e, 0.0)), 2.0 * e,
hAt(xz - vec2(0.0, e)) - hAt(xz + vec2(0.0, e))));
}
bool cellProp(ivec2 cell, out Prop pr) {
ivec2 tc = cell & (CELLS - 1);
vec4 a = texelFetch(uPropTexA, tc, 0);
pr.type = int(a.w + 0.5);
if (pr.type == 0) return false;
vec4 b = texelFetch(uPropTexB, tc, 0);
vec2 c = (vec2(cell) + 0.5) * CELL + a.xy;
pr.base = vec3(c.x, a.z, c.y);
pr.rot = b.x * TAU; pr.scale = b.y * 2.0; pr.seed = b.z; pr.pal = b.w * 255.0;
return true;
}
mat2 propRot(Prop pr) { return rot2(pr.rot); }
vec3 toProp(vec3 p, Prop pr, mat2 r) { vec3 q = p - pr.base; q.xz = r * q.xz; return q / pr.scale; }
float cellExit(vec2 xz, vec2 dir) {
vec2 f = fract(xz / CELL);
vec2 e = mix(f, 1.0 - f, step(0.0, dir)) * CELL / (abs(dir) + 1e-5);
return min(e.x, e.y) + 0.02;
}
struct Hit { float t; int kind; float mat; Prop pr; ivec2 cell; };
bool gReveal = false;
float gRevealT = 0.0;
void marchScene(vec3 ro, vec3 rd, float tMin, float tMax, out Hit hit) {
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
float t = tMin, tPrev = tMin;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < MARCH_STEPS; i++) {
vec3 p = ro + rd * t;
float above = p.y - hAt(p.xz);
float eps = 0.0016 * t + 0.003;
if (above < eps) {
float a = tPrev, b = t;
for (int k = 0; k < 5; k++) {
float m = 0.5 * (a + b);
vec3 q = ro + rd * m;
if (q.y - hAt(q.xz) < eps) b = m; else a = m;
}
hit.t = b; hit.kind = 1;
return;
}
float d;
if (above < PROP_HMAX) {
d = above * 0.5;
ivec2 cell = ivec2(floor(p.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(p, pr, pm), pr, m) * pr.scale;
if (dp < eps) {
if (!(gReveal && t < gRevealT && propSeeThrough(pr.type, m))) {
hit.t = t; hit.kind = 2; hit.mat = m; hit.pr = pr; hit.cell = cell;
return;
}
dp = 0.3;
}
d = min(d, dp);
}
d = min(d, cellExit(p.xz, rd.xz));
} else {
d = (above - PROP_HMAX) * 0.5 + 0.35;
}
tPrev = t;
t += max(d, 0.02);
if (t > tMax) break;
}
}
float shadowMarch(vec3 p, vec3 L) {
float res = 1.0, t = 0.1;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < SHADOW_STEPS; i++) {
vec3 q = p + L * t;
float above = q.y - hAt(q.xz);
if (above < -0.03) return 0.0;
float d = above * 0.6 + 0.06;
if (t > 1.5) res = min(res, 16.0 * above / t);
if (above < PROP_HMAX) {
ivec2 cell = ivec2(floor(q.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(q, pr, pm), pr, m) * pr.scale;
if (dp < 0.01) return 0.0;
res = min(res, 11.0 * dp / t);
d = min(d, dp);
}
d = min(d, cellExit(q.xz, L.xz));
}
t += clamp(d, 0.07, 5.0);
if (res < 0.02 || q.y > uMaxY || t > 46.0) break;
}
return saturate(res);
}
float cloudShadow(vec2 xz) {
float d = fbm(xz * 0.011 + uWind * uTime * 0.02);
float edge = 0.66 - uCloud * 0.3;
return 1.0 - 0.3 * smoothstep(edge - 0.08, edge + 0.08, d) * (1.0 - uNight * 0.6);
}
`);Ft("ground",`
float gGrass = 0.0;
void groundSurf(vec3 p, float t, inout vec3 N, out Surf s, out float canopy) {
s = newSurf();
vec2 uv = (p.xz + 0.5) * INV_T;
vec4 ct = textureLod(uColorTex, uv, 0.0);
vec4 mt = textureLod(uMatTex, uv, 0.0);
vec4 hs = textureLod(uHeightTex, uv, 0.0);
canopy = hs.g;
float grass = mt.r, sand = mt.g, snow = mt.b, rock = mt.a, path = ct.a;
float lod = smoothstep(85.0, 24.0, t);
vec3 col = ct.rgb;
float swatch = fbm(p.xz * 0.07);
float swatch2 = fbm(p.xz * 0.023 + 40.0);
col = mix(col, mix(col, P_BUTTER, 0.42), smoothstep(0.5, 0.78, swatch2) * grass * 0.75);
col = mix(col, mix(col, P_PINE, 0.5), smoothstep(0.45, 0.2, swatch2) * grass * 0.6);
s.soft = 1.0;
s.cover = mix(0.4, 0.68, swatch) * mix(0.75, 1.0, grass);
gGrass = grass * lod;
float fl = hs.b * grass * lod;
if (fl > 0.02) {
vec2 fv = voronoi(p.xz * 1.9 + 31.0);
float bloom = smoothstep(0.14, 0.1, fv.x) * step(1.0 - fl * 0.3, fract(fv.y * 3.7));
col = mix(col, fv.y < 0.66 ? P_ROSE : P_SUN, bloom);
s.cover = mix(s.cover, fv.y < 0.33 ? 0.0 : 0.95, bloom);
s.ink = max(s.ink, smoothstep(0.04, 0.02, fv.x) * step(fv.y, 0.33) * bloom * 0.7);
gGrass *= 1.0 - bloom;
}
if (path > 0.03) {
float cob = smoothstep(0.6, 0.85, path);
float on = smoothstep(0.03, 0.3, path);
float pf = mix(2.4, 1.2, cob);
vec2 pv = pavers(p.xz * pf);
float joint = penLine(0.5 * pv.x / pf);
vec3 dirt = mix(P_TAN, P_BARK, 0.25 * pv.y);
float dirtCover = mix(0.16, 0.34, swatch);
float dirtInk = joint * step(0.82, pv.y) * 0.55;
float tone = fract(pv.y * 7.31);
vec3 stone = tone < 0.4 ? P_PEACH : (tone < 0.75 ? P_CLAY : mix(P_STONE, P_CREAM, 0.5));
float stoneCover = mix(0.36, 0.8, fract(pv.y * 3.17));
col = mix(col, mix(dirt, stone, cob), on);
s.cover = mix(s.cover, mix(dirtCover, stoneCover, cob), on);
s.ink = max(s.ink, mix(dirtInk, joint * 0.8, cob) * on * mix(0.4, 1.0, lod));
gGrass *= 1.0 - smoothstep(0.08, 0.35, path);
}
if (sand > 0.04) {
vec2 sv = voronoi(p.xz * 3.1);
col = mix(col, mix(P_TAN, P_CREAM, 0.45), sand);
s.cover = mix(s.cover, 0.14 + 0.3 * hs.a + 0.1 * swatch, sand);
s.ink = max(s.ink, smoothstep(0.07, 0.035, sv.x) * step(0.8, sv.y) * 0.5 * sand * lod);
}
if (rock > 0.04) {
float strata = vnoise(vec2(p.y * 3.2 + vnoise(p.xz * 0.5) * 3.0, dot(p.xz, vec2(0.4, 0.3))));
col = mix(col, uRockCol, rock * 0.85);
s.cover = mix(s.cover, mix(0.5, 0.78, strata), rock);
s.ink = max(s.ink, smoothstep(0.05, 0.0, abs(fract(strata * 3.0) - 0.5)) * 0.6 * rock * lod);
N = normalize(N + vec3(strata - 0.5, 0.0, 0.5 - strata) * 0.5 * rock);
}
if (snow > 0.04) {
float drift = vnoise(vec2(dot(p.xz, vec2(0.8, 0.6)) * 0.22, dot(p.xz, vec2(-0.6, 0.8)) * 1.3));
col = mix(col, mix(P_SKY, P_SLATE, 0.2), snow);
s.cover = mix(s.cover, 0.015 + 0.13 * smoothstep(0.5, 0.15, drift * 0.6 + swatch * 0.6), snow);
}
s.albedo = col;
}
`);const s0=`
in vec2 vUv;
layout(location = 0) out vec4 oLay;
layout(location = 1) out vec4 oGbuf;
layout(location = 2) out vec4 oMark;
layout(location = 3) out vec4 oSheet;
uniform vec3 uRockCol;
uniform vec3 uLeafPal[12];
uniform vec4 uCasters[MAX_CASTERS];
uniform int uCasterCount;
uniform vec4 uReveal;
uniform float uPen;
float gSnow = 0.0;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
#include <props>
#include <terrain>
#include <ground>
#include <sky>
float casterShadow(vec3 p) {
float s = 1.0;
for (int i = 0; i < MAX_CASTERS; i++) {
if (i >= uCasterCount) break;
s = min(s, sphereShadow(p, uSunDir, uCasters[i], 4.0));
}
return s;
}
float casterContact(vec3 p) {
float o = 0.0;
for (int i = 0; i < MAX_CASTERS; i++) {
if (i >= uCasterCount) break;
vec4 c = uCasters[i];
float flat_ = 1.0 - smoothstep(0.35 * c.w, 1.15 * c.w, length(p.xz - c.xz));
o = max(o, flat_ * (1.0 - smoothstep(0.0, 1.3 * c.w, abs(p.y - (c.y - c.w)))));
}
return o;
}
vec3 propNormal(vec3 q, Prop pr) {
const vec2 e = vec2(1.0, -1.0) * 0.012;
float m;
return normalize(e.xyy * propSdf(q + e.xyy, pr, m) + e.yyx * propSdf(q + e.yyx, pr, m) +
e.yxy * propSdf(q + e.yxy, pr, m) + e.xxx * propSdf(q + e.xxx, pr, m));
}
void lightSurf(inout Surf s, vec3 p, vec3 N, float shadow, float ao, out float shade) {
shade = shadeAmount(s, N, shadow, ao * s.occ);
float facing = smoothstep(0.55, 0.95, dot(N, uSunDir)) * (1.0 - shade);
s.cover *= 1.0 - 0.28 * facing;
float pool = lightPool(p, N);
s.cover *= (1.0 - 0.88 * max(pool, s.glow));
shade *= (1.0 - max(pool, s.glow));
s.albedo = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - pool));
s.cover = mix(s.cover, min(1.0, s.cover * 1.22 + 0.08 * step(0.02, s.cover)), uNight * (1.0 - pool) * (1.0 - s.glow));
}
void main() {
vec2 ndc = vUv * 2.0 - 1.0;
vec3 ro = uCamPos;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 oc = ro.xz - uFocus.xz;
float qa = dot(rd.xz, rd.xz), qb = dot(oc, rd.xz), qc = dot(oc, oc) - VIEW_DIST * VIEW_DIST;
float disc = qb * qb - qa * qc;
float tMax = (qa > 1e-6 && disc > 0.0) ? min((-qb + sqrt(disc)) / qa, 420.0) : 420.0;
float tMin = 0.05;
if (ro.y > uMaxY) tMin = rd.y < 0.0 ? (uMaxY - ro.y) / rd.y : tMax;
vec2 fromHero = (ndc - uReveal.xy) * vec2(uTanFov.x / uTanFov.y, 1.0);
gReveal = length(fromHero) < uReveal.z * (0.86 + 0.28 * vnoise(vUv * 26.0));
gRevealT = uReveal.w - 0.7;
Hit hit;
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
if (tMin < tMax) marchScene(ro, rd, tMin, tMax, hit);
float tw = (rd.y < -1e-4 && ro.y > SEA) ? (SEA - ro.y) / rd.y : 1e9;
bool wet = tw < hit.t;
Surf s = newSurf();
vec3 N = vec3(0.0, 1.0, 0.0);
float depth = hit.t, id = 0.0, shade = 0.0, grass = 0.0, kind = 0.0;
vec2 sheet = vec2(8.0);
if (hit.kind == 0 && !wet) {
float skyInk;
s.albedo = skyLay(rd, s.cover, skyInk);
s.ink = skyInk;
kind = 1.0;
depth = 9000.0;
id = -1.0;
} else {
vec3 p = ro + rd * hit.t;
gPen = max(hit.t * uPen, 0.004);
if (hit.kind == 1) {
N = terrainNormal(p.xz);
vec3 Nd = N;
float canopy;
groundSurf(p, hit.t, Nd, s, canopy);
float sh = wet ? 1.0 : shadowMarch(p + N * 0.05, uSunDir);
gSun = cloudShadow(p.xz);
sh = min(sh, casterShadow(p + N * 0.03));
float ao = (1.0 - 0.3 * canopy) * (1.0 - 0.55 * casterContact(p));
lightSurf(s, p, Nd, sh, ao, shade);
grass = gGrass;
kind = s.soft;
id = 0.02;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * hit.t;
} else if (hit.kind == 2) {
mat2 pm = propRot(hit.pr);
vec3 q = toProp(p, hit.pr, pm);
vec3 n = propNormal(q, hit.pr);
vec2 buv = (hit.pr.base.xz + 0.5) * INV_T;
vec4 bm = textureLod(uMatTex, buv, 0.0);
gSnow = bm.b;
propMat(q, hit.mat, hit.pr, s);
vec3 ng = n;
if (s.leafy > 0.5) {
vec3 j = vec3(vnoise3(q * 2.6 + 1.7), vnoise3(q * 2.6 + 5.3), vnoise3(q * 2.6 + 9.1)) - 0.5;
n = normalize(n + j * 1.1 + vec3(0.0, 0.22, 0.0));
}
if (s.moss > 0.0) {
float mossy = smoothstep(0.55, 0.8, n.y) * s.moss * max(bm.r, bm.b);
s.albedo = mix(s.albedo, mix(textureLod(uColorTex, buv, 0.0).rgb, P_SAGE, 0.3), mossy);
}
mat2 back = transpose(pm);
N = vec3(back * n.xz, n.y).xzy;
vec3 Ng = vec3(back * ng.xz, ng.y).xzy;
gSun = cloudShadow(p.xz);
float sh = shadowMarch(p + Ng * 0.08, uSunDir);
float open = saturate(propSdf(q + ng * 0.4, hit.pr, hit.mat) / 0.4);
float ao = (0.6 + 0.4 * saturate(q.y * 0.5)) * mix(0.5, 1.0, open);
lightSurf(s, p, N, sh, ao, shade);
kind = s.soft;
id = 0.1 + 0.9 * hash12(floor(hit.pr.base.xz * 2.0 + 0.5));
vec3 stand = hit.pr.base + vec3(0.0, 1.5 * hit.pr.scale, 0.0) - ro;
sheet = max(vec2(dot(stand, uPaperFwd), dot(stand, uPaperFwdB)), 1.0);
} else {
s.albedo = P_SLATE; s.cover = 0.7;
}
if (wet) {
vec3 wp = ro + rd * tw;
float depthV = max(SEA - hAt(wp.xz), 0.0);
float k = saturate(depthV / 3.0);
float wob = vnoise(wp.xz * 1.3 + uTime * 0.2);
float lip = 1.0 - smoothstep(0.04, 0.14 + 0.1 * wob, depthV);
float band = smoothstep(0.72, 0.9, sin(depthV * 11.0 - uTime * 1.6 + wob * 4.0));
band *= (1.0 - smoothstep(0.3, 1.0, depthV)) * step(0.35, wob + 0.15);
float foam = saturate(lip + band * 0.7);
vec3 water = mix(P_SKY, mix(P_TEAL, P_SLATE, 0.45), k);
s.albedo = mix(mix(s.albedo, water, saturate(0.45 + depthV * 0.9)), nightPencil(water), uNight);
s.cover = mix(0.32, 0.72, k) * (1.0 - foam) * mix(1.0, 1.15, uNight);
s.ink = 0.0;
shade = (1.0 - cloudShadow(wp.xz)) * 0.6 * (1.0 - foam);
N = vec3(0.0, 1.0, 0.0);
depth = tw; p = wp; id = 0.05; grass = 0.0;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * tw;
kind = 2.0 - foam;
}
float thin = 1.0 - 0.42 * smoothstep(26.0, 100.0, depth);
float edge = 1.0 - smoothstep(VIEW_DIST * 0.66, VIEW_DIST * 0.97, length(p.xz - uFocus.xz));
s.cover *= thin * edge;
shade *= thin * edge;
s.ink *= mix(1.0, 0.55, smoothstep(26.0, 100.0, depth)) * edge;
grass *= edge;
id = edge < 0.03 ? -1.0 : id;
}
oLay = vec4(s.albedo, s.cover);
oGbuf = vec4(octEncode(N), depth, id);
oMark = vec4(shade, s.ink, grass, kind);
oSheet = vec4(sheet, 0.0, 1.0);
}
`,a0={high:{MARCH_STEPS:120,SHADOW_STEPS:28},low:{MARCH_STEPS:84,SHADOW_STEPS:12}};class o0{constructor(e){this.gl=e,this.programs={}}program(e){return this.programs[e]||(this.programs[e]=new ua(this.gl,"world:"+e,yn,s0,a0[e]))}render(e,t,a,o,n){const i=this.gl,r=this.program(n).use();e.bind(),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),o(r),a.bind(r),r.set("uCasters",t.casters).set("uCasterCount",t.casterCount),r.set("uPen",2*t.camera.tan[1]/e.height*1.3),vn(i)}}const Vn=new Map,Is=24;function Tt(s){return Vn.set(s.id,s),s}const n0=`
layout(location = 0) in vec4 iPosScale;
layout(location = 1) in vec4 iPose;
layout(location = 2) in vec4 iLook;
layout(location = 3) in vec4 iColA;
layout(location = 4) in vec4 iColB;
layout(location = 5) in vec4 iColC;
uniform mat4 uViewProj;
uniform vec3 uCamRight, uCamUp;
uniform vec2 uBound;
out vec3 vWorld;
flat out vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
float s = iPosScale.w;
vec3 c = iPosScale.xyz + vec3(0.0, uBound.x * s, 0.0);
vec3 wp = c + (uCamRight * corner.x + uCamUp * corner.y) * (uBound.y * s * 1.22 + 0.12);
vWorld = wp;
vPosScale = iPosScale; vPose = iPose; vLook = iLook; vColA = iColA; vColB = iColB; vColC = iColC;
gl_Position = uViewProj * vec4(wp, 1.0);
}
`,i0=s=>`
in vec3 vWorld;
flat in vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oAux;
uniform vec2 uBound;
uniform float uFar, uPixel;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
vec4 ePose, eLook;
vec3 eColA, eColB, eColC;
float eMove, eExtra, eSpare;
${s.glsl}
vec3 entNormal(vec3 p) {
const vec2 e = vec2(1.0, -1.0) * 0.006;
float m;
return normalize(e.xyy * entMap(p + e.xyy, m) + e.yyx * entMap(p + e.yyx, m) +
e.yxy * entMap(p + e.yxy, m) + e.xxx * entMap(p + e.xxx, m));
}
void main() {
ePose = vec4(vPose.yzw, vColA.w); eLook = vLook;
eColA = vColA.rgb; eColB = vColB.rgb; eColC = vColC.rgb;
eMove = vColA.w; eExtra = vColB.w; eSpare = vColC.w;
float scale = vPosScale.w;
mat2 R = rot2(vPose.x);
vec3 rdW = normalize(vWorld - uCamPos);
vec3 lo = (uCamPos - vPosScale.xyz) / scale;
lo.xz = R * lo.xz;
vec3 ld = rdW;
ld.xz = R * ld.xz;
vec3 oc = lo - vec3(0.0, uBound.x, 0.0);
float b = dot(oc, ld), h = b * b - (dot(oc, oc) - uBound.y * uBound.y * 1.21);
if (h < 0.0) discard;
h = sqrt(h);
float t = max(-b - h, 0.0), tEnd = -b + h;
entPose();
float pix = uPixel / scale;
float mat = 0.0, minD = 1e3, tEdge = t, inner = 0.0;
bool hit = false;
float w = max(OUTLINE_PX * pix * t, 0.03);
for (int i = 0; i < ${s.steps||56}; i++) {
float d = entMap(lo + ld * t, mat);
if (d < 0.5 * pix * t) { hit = true; break; }
if (d < minD) { minD = d; tEdge = t; }
else if (minD < w * 0.6 && d > minD + w * 0.5) inner = max(inner, smoothstep(w * 0.6, w * 0.25, minD));
t += d * 0.92;
if (t > tEnd) break;
}
vec3 pe = lo + ld * tEdge;
float press = mix(0.72, 1.0, vnoise(pe.xy * 5.0 + eLook.x * 31.0));
float contour = hit ? 0.0 : smoothstep(w, w * 0.5, minD);
float again = hit ? 0.0 : smoothstep(1.85 * w, 1.65 * w, minD) * smoothstep(1.2 * w, 1.35 * w, minD)
* step(0.76, vnoise(pe.xy * 1.6 + eLook.x * 9.0)) * ${(s.again??.3).toFixed(2)};
float edge = max(max(contour, inner) * press, again);
if (!hit && edge < 0.02) discard;
float flags = eLook.w;
bool hover = mod(flags, 4.0) >= 2.0;
vec3 ink = hover ? P_VERMILION * 0.85 : INK_DARK;
vec3 col = ink;
float alpha = edge, tOut = tEdge, lineOut = edge;
if (hit) {
vec3 p = lo + ld * t;
vec3 n = entNormal(p);
Surf s = newSurf();
gPen = max(pix * t * 1.5 * uPencil.w, 0.006);
entSurf(p, mat, s);
mat2 back = transpose(R);
vec3 N = vec3(back * n.xz, n.y).xzy;
vec3 wp = uCamPos + rdW * (t * scale);
float shade = max(smoothstep(0.2, -0.45, N.y) * 0.85, (1.0 - eLook.z) * 0.75) * s.occ;
float pool = lightPool(wp, N);
float lift = max(s.glow, eLook.y);
vec3 pig = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - max(pool, s.glow)) * 0.8);
float cover = s.cover * (1.0 - 0.9 * lift);
shade *= (1.0 - lift) * (1.0 - 0.5 * pool);
float sheet = max(dot(vPosScale.xyz - uCamPos, uCamFwd), 0.5);
vec3 rel = uCamPos + rdW * (sheet / dot(rdW, uCamFwd)) - vPosScale.xyz;
vec2 boil = (hash22(vec2(uPencil.z, eLook.x * 91.0)) - 0.5) * 0.01;
vec2 uv = vec2(dot(rel, uCamRight), dot(rel, uCamUp)) + vec2(eLook.x * 7.3, eLook.x * 3.1) + boil;
vec2 lod = pencilLod(sheet);
vec3 page = paperSheet(gl_FragCoord.xy);
float m1 = mix(pencilLay(uv, lod, cover, s.soft, SLANT, eLook.x), step(0.02, cover), s.solid);
col = layOn(page, pig, m1);
float m2 = mix(pencilLay(uv, lod, shade * 0.8, 0.0, SLANT - 0.105, eLook.x + 5.0), pencilLay(uv, lod, shade * 0.8, 1.0, SLANT - 0.105, eLook.x + 5.0), 0.5) * (1.0 - s.solid);
col = shadeOn(col, shadowPencil(pig), m2);
float marks = max(inner * press, smoothstep(0.25, 0.5, s.ink) * 0.85);
col = inkOn(col, ink, marks);
alpha = 1.0; tOut = t; lineOut = marks;
}
float tw = tOut * scale;
oColor = vec4(col * alpha, alpha);
oAux = vec4(tw, mod(flags, 2.0), hit ? lineOut * 0.5 : edge, 1.0);
gl_FragDepth = clamp(tw / uFar, 0.0, 0.9999);
}
`;class r0{constructor(e){this.gl=e,this.programs=new Map,this.vao=e.createVertexArray(),this.vbo=e.createBuffer(),this.capacity=0,e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);for(let t=0;t<6;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,Is*4,t*16),e.vertexAttribDivisor(t,1);e.bindVertexArray(null)}program(e){let t=this.programs.get(e);if(!t){const a=Vn.get(e);if(!a)throw new Error(`Unknown archetype "${e}"`);t=new ua(this.gl,"entity:"+e,n0,i0(a),{OUTLINE_PX:"1.6"}),t.def=a,a.init?.(this.gl),this.programs.set(e,t)}return t}render(e,t,a,o){const n=this.gl;e.bind(),n.clearColor(0,0,0,0),n.clearDepth(1),n.depthMask(!0),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.vbo);for(const[i,r]of a){if(!r.count)continue;const l=this.program(i).use();o(l),l.set("uTime",t.timeTwos),l.set("uViewProj",t.camera.viewProj).set("uBound",[l.def.boundY,l.def.boundR]),l.set("uFar",t.far).set("uPixel",2*t.camera.tan[1]/e.height),l.def.bind?.(l,n);const c=r.count*Is*4;c>this.capacity&&(this.capacity=c*2,n.bufferData(n.ARRAY_BUFFER,this.capacity,n.DYNAMIC_DRAW)),n.bufferSubData(n.ARRAY_BUFFER,0,r.data,0,r.count*Is),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,r.count)}n.bindVertexArray(null),n.disable(n.DEPTH_TEST),n.disable(n.BLEND)}}const uo=[],hl=new Map,oa=16;function he(s,e){const t={id:s,type:uo.length,glsl:e};return uo.push(t),hl.set(s,t),t}const l0=s=>hl.get(s).type,c0=`
layout(location = 0) in vec4 iPosSize;
layout(location = 1) in vec4 iParams;
layout(location = 2) in vec4 iColor;
layout(location = 3) in vec4 iMore;
uniform mat4 uViewProj;
uniform vec3 uCamPos, uCamRight, uCamUp;
uniform float uFar;
out vec2 vUv;
out float vT;
out vec3 vWorld;
flat out vec4 vParams, vColor, vMore, vPosSize;
#include <common>
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
vec3 wp;
if (iMore.x > 1.5) {
float cp = cos(iMore.w);
vec3 ax = vec3(sin(iParams.w) * cp, sin(iMore.w), cos(iParams.w) * cp);
vec3 side = cross(ax, uCamPos - iPosSize.xyz);
side = length(side) > 1e-4 ? normalize(side) : uCamRight;
wp = iPosSize.xyz + (side * corner.x + ax * corner.y * iMore.y) * iPosSize.w;
} else {
vec2 c = rot2(iParams.w) * (corner * (iMore.x > 0.5 ? vec2(1.35, 1.35 * iMore.y) : vec2(1.0)));
wp = iMore.x > 0.5
? iPosSize.xyz + vec3(c.x, 0.0, c.y) * iPosSize.w
: iPosSize.xyz + (uCamRight * c.x + uCamUp * c.y * iMore.y) * iPosSize.w;
}
vUv = corner; vParams = iParams; vColor = iColor; vMore = iMore; vPosSize = iPosSize; vWorld = wp;
gl_Position = uViewProj * vec4(wp, 1.0);
vT = length(wp - uCamPos);
gl_Position.z = (clamp(vT / uFar, 0.0, 0.999) * 2.0 - 1.0) * gl_Position.w;
}
`,d0=()=>`
in vec2 vUv;
in float vT;
in vec3 vWorld;
flat in vec4 vParams, vColor, vMore, vPosSize;
layout(location = 0) out vec4 oColor;
uniform sampler2D uGbuf;
uniform vec2 uInvRes;
uniform vec3 uCamPos;
uniform float uTime, uDpr;
#include <common>
const vec3 FX_PAPER = vec3(0.910, 0.886, 0.831);
const vec3 FX_INK = vec3(0.384, 0.235, 0.118);
float gPx = 0.01;
vec2 gPx2 = vec2(0.01);
float pen(float d) { return 1.0 - smoothstep(1.1 * gPx, 2.1 * gPx, abs(d)); }
float body(float d) { return 1.0 - smoothstep(-gPx, gPx, d); }
vec4 mark(vec3 c, float a) { return vec4(c * a, a); }
vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }
float hatch(vec2 uv, float seed) {
float s = dot(uv, vec2(-0.883, 0.469)) / (4.2 * gPx);
return smoothstep(0.3, 0.5, 0.5 + 0.5 * sin(s * 6.2832)) * (0.75 + 0.25 * hash12(floor(uv / (2.0 * gPx)) + seed));
}
float wobbly(vec2 uv, float seed) {
float a = atan(uv.y, uv.x);
return length(uv) * (1.0 - 0.035 * sin(a * 3.0 + seed * 20.0) - 0.02 * sin(a * 7.0 + seed * 9.0));
}
${uo.map(s=>s.glsl).join(`
`)}
void main() {
float sceneT = texture(uGbuf, gl_FragCoord.xy * uInvRes).z;
float soft = saturate((sceneT - vT) * 1.6 + 0.7);
vec2 uv = vUv;
if (vMore.x > 0.5 && vMore.x < 1.5) {
vec3 at = uCamPos + normalize(vWorld - uCamPos) * sceneT;
vec2 d = at.xz - vPosSize.xz;
if (abs(at.y - vPosSize.y) > 0.9 + 0.6 * length(d)) discard;
float c = cos(vParams.w), s = sin(vParams.w);
uv = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / (vPosSize.w * vec2(1.0, vMore.y));
if (max(abs(uv.x), abs(uv.y)) > 1.0) discard;
soft = 1.0;
}
if (soft <= 0.0) discard;
gPx2 = min(fwidth(uv) * uDpr, vec2(0.12));
gPx = min(length(gPx2) * 0.7, 0.09);
float steps = max(vMore.z * 12.0, 2.0);
float life = floor(vParams.y * steps) / steps;
vec4 c = vec4(0.0);
switch (int(vParams.x + 0.5)) {
${uo.map(s=>`    case ${s.type}: c = fx_${s.id}(uv, life, vParams.z, vColor); break;`).join(`
`)}
  }
  c *= step(0.5, soft);
  if (c.a < 0.01) discard;
  oColor = c;
}
`;he("mote",`
vec4 fx_mote(vec2 uv, float life, float seed, vec4 col) {
float show = step(0.08, life) * step(life, 0.92);
return mark(col.rgb, body(length(uv) - 0.55) * show * min(col.a, 1.0) * 0.85);
}
`);he("leaf",`
vec4 fx_leaf(vec2 uv, float life, float seed, vec4 col) {
float flip = cos(life * 22.0 + seed * 40.0);
vec2 q = vec2(uv.x, uv.y / max(abs(flip), 0.25));
float d = length(q * vec2(1.0, 1.9)) - 0.8;
float show = step(0.05, life) * step(life, 0.95) * col.a;
return over(mark(FX_INK, pen(d) * 0.7 * show), mark(mix(FX_PAPER, col.rgb, 0.85), body(d) * show));
}
`);he("spark",`
vec4 fx_spark(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv) / mix(1.0, 0.35, life);
float d = min(a.x * 4.5 + a.y, a.y * 4.5 + a.x) - 0.95;
return over(mark(FX_INK, pen(d) * 0.9), mark(mix(FX_PAPER, col.rgb, 0.55 * hatch(uv, seed)), body(d)));
}
`);he("burst",`
vec4 fx_burst(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float front = mix(0.4, 0.95, sqrt(life));
float spike = abs(fract(ang * 1.4324 + seed) - 0.5) * 2.0;
float d = r - front * mix(0.5, 1.0, spike);
float rays = step(0.86, fract(ang * 2.2282 + seed * 3.0)) * step(front * 0.95, r) * step(r, front * 1.25 + 0.05);
float show = step(life, 0.8);
vec4 star = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, 0.5 * hatch(uv, seed)), body(d)));
return over(mark(FX_INK, rays * 0.9), star) * show;
}
`);he("slash",`
vec4 fx_slash(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.x, uv.y);
float head = mix(1.9, -1.5, smoothstep(0.0, 0.55, life));
float along = ang - head;
float sweep = step(0.0, along) * step(along, 1.9);
float taper = saturate(1.0 - along / 1.9);
float outer = r - 0.97, inner = (0.97 - 0.3 * taper) - r;
float d = max(outer, inner);
float show = step(life, 0.72) * sweep;
float lines = (pen(r - 0.8) + pen(r - 0.66)) * step(1.0, along) * step(along, 2.6) * step(life, 0.6) * 0.7;
vec4 blade = over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.35 * hatch(uv, seed)), body(d) * show));
return over(blade, mark(FX_INK, lines));
}
`);he("ring",`
vec4 fx_ring(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.25, 0.92, 1.0 - (1.0 - life) * (1.0 - life));
float a = pen(wobbly(uv, seed) - front) + pen(wobbly(uv, seed + 0.37) - front * 0.94) * 0.6;
return mark(col.rgb * 0.82, saturate(a) * step(life, 0.9) * min(col.a, 1.0));
}
`);he("orb",`
vec4 fx_orb(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float turn = floor(uTime * 12.0) * 0.7;
float d = wobbly(uv, seed + turn * 0.1) - 0.55;
float swirl = smoothstep(0.25, 0.1, abs(fract(r * 2.6 - ang / 6.2832 + turn * 0.3) - 0.5));
float rays = step(0.8, fract(ang * 1.2732 + turn * 0.21)) * step(0.68, r) * step(r, 0.95);
vec4 ball = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, swirl * 0.9), body(d)));
return over(ball, mark(col.rgb * 0.8, rays * 0.9));
}
`);he("puff",`
vec4 fx_puff(vec2 uv, float life, float seed, vec4 col) {
float d = length(uv - vec2(0.0, 0.05)) - 0.5;
d = min(d, length(uv - vec2(0.38, -0.1)) - 0.36);
d = min(d, length(uv - vec2(-0.4, -0.08)) - 0.38);
d += 0.5 * smoothstep(0.3, 1.0, life);
float show = step(life, 0.9) * min(col.a * 1.6, 1.0);
return over(mark(FX_INK, pen(d) * 0.8 * show), mark(mix(FX_PAPER, col.rgb, 0.3), body(d) * show));
}
`);he("heal",`
vec4 fx_heal(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = min(max(a.x - 0.22, a.y - 0.75), max(a.y - 0.22, a.x - 0.75));
float show = step(0.08, life) * step(life, 0.85);
return over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.4 + 0.6 * hatch(uv, seed)), body(d) * show));
}
`);he("mark",`
vec4 fx_mark(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x) + floor(uTime * 6.0) * 0.26;
float dash = step(0.3, abs(fract(ang / 6.2832 * 5.0) - 0.5) * 2.0);
float a = pen(wobbly(uv, seed) - 0.84) * dash + pen(wobbly(uv, seed + 0.5) - 0.7) * 0.35;
return mark(col.rgb * 0.85, saturate(a) * min(col.a, 1.0));
}
`);he("click",`
vec4 fx_click(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.9, 0.3, life);
vec2 a = abs(uv);
float m = pen(wobbly(uv, seed) - front) + pen(min(a.x, a.y)) * step(max(a.x, a.y), 0.16);
return mark(FX_INK, saturate(m) * step(life, 0.85));
}
`);he("beam",`
vec4 fx_beam(vec2 uv, float life, float seed, vec4 col) {
float wide = 0.42 * sin(saturate(life) * 3.1416);
float d = abs(uv.x + 0.03 * sin(uv.y * 5.0 + seed * 9.0)) - wide;
float within = step(-0.95, uv.y) * step(uv.y, 0.98);
float rise = floor(uTime * 12.0) / 12.0;
vec2 tk = vec2(uv.x * 3.0, uv.y * 2.2 - rise * 3.0);
vec2 tc = floor(tk);
float tick = step(0.6, hash12(tc + seed)) * pen((fract(tk.x) - 0.5) / 3.0) * step(abs(fract(tk.y) - 0.5), 0.3) * body(d);
vec4 shaft = over(mark(FX_INK, pen(d) * 0.8 * within), mark(FX_PAPER, body(d) * within * 0.92));
return over(mark(col.rgb * 0.85, tick * within), shaft);
}
`);he("zone",`
vec4 fx_zone(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float rim = pen(r - 0.93) + pen(wobbly(uv, seed + 0.37) - 0.88) * 0.5;
float fill = body(r - 0.9 * mix(0.12, 1.0, life)) * hatch(uv, seed) * 0.5;
return mark(col.rgb * 0.82, saturate(max(rim, fill)) * min(col.a, 1.0));
}
`);he("lane",`
vec4 fx_lane(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float sides = (1.0 - smoothstep(1.1 * gPx2.x, 2.1 * gPx2.x, abs(a.x - 0.9))) * step(a.y, 0.98)
+ (1.0 - smoothstep(1.1 * gPx2.y, 2.1 * gPx2.y, abs(a.y - 0.98))) * step(a.x, 0.9) * 0.6;
float along = uv.y * 4.0 - 0.5;
float v = fract(along) - 0.5;
float arrows = pen(abs(uv.x) * 0.55 + v * 0.5 - 0.1) * step(a.x, 0.62) * 0.7;
float fill = step(uv.y, mix(-1.0, 1.0, life)) * step(a.x, 0.9) * hatch(uv * vec2(1.0, 4.0), seed) * 0.42;
return mark(col.rgb * 0.82, saturate(max(max(sides, arrows), fill)) * min(col.a, 1.0));
}
`);he("cloud",`
vec4 fx_cloud(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x), r = length(uv);
float turn = floor(uTime * 6.0) * 0.21;
float edge = 0.86 + 0.07 * abs(sin(ang * 5.5 + seed * 9.0 + turn));
float fade = smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.82, 1.0, life));
float rim = pen(r - edge);
float fill = body(r - edge) * hatch(uv, seed + turn) * 0.34;
vec2 g = uv * 5.0 + vec2(turn, -turn * 0.7);
float specks = body(length(fract(g) - 0.5 - (hash22(floor(g) + seed) - 0.5) * 0.5) - 0.11) * body(r - edge) * step(0.55, hash12(floor(g) + seed * 3.0));
return mark(col.rgb * 0.8, saturate(max(max(rim * 0.8, fill), specks * 0.8)) * fade * min(col.a, 1.0));
}
`);he("streak",`
vec4 fx_streak(vec2 uv, float life, float seed, vec4 col) {
float along = smoothstep(-1.0, 0.2, uv.y) * (1.0 - smoothstep(0.7, 1.0, uv.y));
float lines = pen(uv.x * 1.6) + pen(uv.x * 1.6 - 0.32 - 0.1 * seed) * 0.5 * step(0.0, -uv.y);
return mark(mix(FX_INK, col.rgb, 0.4), saturate(lines) * along * (1.0 - life) * min(col.a, 1.0));
}
`);he("ripple",`
vec4 fx_ripple(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.2, 0.9, life);
return mark(vec3(0.227, 0.502, 0.659), pen(wobbly(uv, seed) - front) * step(life, 0.85) * min(col.a, 1.0));
}
`);he("laser",`
vec4 fx_laser(vec2 uv, float life, float seed, vec4 col) {
float w = mix(1.0, 0.18, smoothstep(0.3, 1.0, life));
float ends = smoothstep(1.0, 0.82, abs(uv.y));
float x = abs(uv.x + 0.05 * sin(uv.y * 31.0 - uTime * 40.0 + seed * 17.0) * w);
float bands = 0.5 + 0.5 * sin(uv.y * 18.0 - uTime * 30.0 + seed * 5.0);
float rim = 0.95 * w * ends, mid = 0.55 * w * ends, core = 0.22 * w * ends;
vec4 c = mark(col.rgb * 0.75, body(x - rim) * hatch(uv * vec2(1.0, 5.0), seed) * 0.6);
c = over(mark(mix(col.rgb, vec3(1.0), 0.15 + 0.3 * bands), body(x - mid)), c);
c = over(mark(vec3(1.0), body(x - core)), c);
c = over(mark(FX_INK, pen(x - mid) * 0.7), c);
return c * min(col.a, 1.0);
}
`);he("arc",`
vec4 fx_arc(vec2 uv, float life, float seed, vec4 col) {
float flick = floor(uTime * 20.0 + seed * 7.0);
float k = (uv.y + 1.0) * 5.0;
float i = floor(k), f = fract(k);
float a = hash12(vec2(i, flick + seed * 13.0)) - 0.5, b = hash12(vec2(i + 1.0, flick + seed * 13.0)) - 0.5;
float x = abs(uv.x - mix(a, b, f) * 1.1 * smoothstep(1.0, 0.7, abs(uv.y)));
float fade = 1.0 - smoothstep(0.55, 1.0, life);
vec4 c = mark(col.rgb * 0.75, body(x - 0.42) * hatch(uv * vec2(1.0, 4.0), seed) * 0.5);
c = over(mark(mix(col.rgb, vec3(1.0), 0.55), body(x - 0.15)), c);
c = over(mark(FX_INK, pen(x - 0.15) * 0.8), c);
return c * fade * step(abs(uv.y), 0.99) * min(col.a, 1.0);
}
`);he("sigil",`
float sgTri(vec2 p, float r) {
float d = -1e3;
for (int i = 0; i < 3; i++) {
float a = float(i) * 2.0944 + 1.5708;
d = max(d, dot(p, vec2(cos(a), sin(a))));
}
return d - r;
}
vec4 fx_sigil(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float spin = uTime * 0.9 + seed * 6.2832;
float grow = smoothstep(0.0, 0.16, life), fade = 1.0 - smoothstep(0.84, 1.0, life);
float s = mix(0.55, 1.0, grow);
float rings = pen(r - 0.95 * s) + pen(r - 0.87 * s) * 0.8 + pen(r - 0.3 * s) * 0.7;
float ticks = step(0.55, fract((ang + spin) / 6.2832 * 36.0)) * step(0.87 * s, r) * step(r, 0.95 * s) * 0.85;
float dashes = pen(r - 0.62 * s) * step(0.4, fract((ang - spin * 1.7) / 6.2832 * 10.0));
float hexa = max(pen(sgTri(rot2(spin * 0.6) * uv, 0.3 * s)), pen(sgTri(rot2(spin * 0.6 + 1.0472) * uv, 0.3 * s))) * step(r, 0.62 * s);
float fill = body(r - 0.95 * s) * hatch(uv, seed) * 0.22;
return mark(mix(col.rgb, vec3(1.0), 0.15), saturate(rings + ticks + dashes + hexa + fill) * grow * fade * min(col.a, 1.0));
}
`);he("vortex",`
vec4 fx_vortex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float grow = smoothstep(0.0, 0.14, life), fade = 1.0 - smoothstep(0.86, 1.0, life);
float sw = ang * 3.0 + 7.0 / (r + 0.25) + uTime * 9.0 + seed * 6.0;
float arms = smoothstep(0.35, 0.8, 0.5 + 0.5 * sin(sw)) * smoothstep(1.0, 0.6, r) * smoothstep(0.08, 0.3, r);
float lines = pen((fract(sw / 6.2832) - 0.5) * 0.25 * r) * smoothstep(1.0, 0.5, r) * step(0.15, r);
float rim = pen(wobbly(uv, seed) - 0.95 * grow);
vec4 c = mark(col.rgb * 0.85, saturate(arms * (0.35 + 0.65 * hatch(uv * 1.5, seed)) + rim));
c = over(mark(FX_INK, saturate(lines * 0.8)), c);
c = over(mark(vec3(0.06, 0.04, 0.1), body(r - 0.2 * grow)), c);
return c * grow * fade * min(col.a, 1.0);
}
`);he("hex",`
vec4 fx_hex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv);
float grow = smoothstep(0.0, 0.1, life), fade = 1.0 - smoothstep(0.88, 1.0, life);
vec2 g = uv * 4.5 + vec2(0.0, uTime * 0.6);
vec2 hs = vec2(1.0, 1.7320508);
vec2 a = mod(g, hs) - hs * 0.5, b = mod(g - hs * 0.5, hs) - hs * 0.5;
vec2 h = abs(dot(a, a) < dot(b, b) ? a : b);
float edge = 0.5 - max(dot(h, vec2(0.5, 0.8660254)), h.x);
float inside = body(r - 0.95);
float fres = smoothstep(0.4, 0.95, r) * inside;
float cells = (1.0 - smoothstep(0.0, 0.07, edge)) * inside;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.25), saturate(cells * (0.3 + 0.7 * fres) + fres * 0.35 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(r - 0.95) * 0.8), c);
return c * grow * fade * min(col.a, 1.0);
}
`);he("bit",`
vec4 fx_bit(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = max(a.x, a.y) - 0.62;
float show = step(life, 0.92) * step(0.22, hash12(vec2(seed * 91.0, floor(uTime * 14.0))));
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.35 * step(max(a.x, a.y), 0.28)), body(d));
c = over(mark(FX_INK, pen(d) * 0.8), c);
return c * show * min(col.a, 1.0);
}
`);he("shock",`
vec4 fx_shock(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float front = mix(0.15, 0.95, 1.0 - pow(1.0 - life, 3.0));
float d = abs(r - front) - (0.12 * (1.0 - life) + 0.02);
float ang = atan(uv.y, uv.x);
float streaks = step(0.7, fract(ang / 6.2832 * 28.0 + seed)) * step(r, front) * step(front * 0.55, r) * (1.0 - life) * 0.8;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.3), body(d) * (0.4 + 0.5 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(d) * 0.85), c);
c = over(mark(col.rgb * 0.8, streaks), c);
return c * step(life, 0.95) * min(col.a, 1.0);
}
`);class h0{constructor(e){this.gl=e,this.compiled=null,this.vao=e.createVertexArray(),this.vbo=e.createBuffer(),this.capacity=0,e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);for(let t=0;t<4;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,oa*4,t*16),e.vertexAttribDivisor(t,1);e.bindVertexArray(null)}program(){return this.compiled||(this.compiled=new ua(this.gl,"fx",c0,d0()))}render(e,t,a,o,n){if(!o)return;const i=this.gl,r=this.program().use();e.bind(1),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA);const l=t.camera;r.set("uViewProj",l.viewProj).set("uCamPos",l.pos).set("uCamRight",l.right).set("uCamUp",l.up),r.set("uFar",t.far).set("uTime",t.time).set("uInvRes",[1/e.width,1/e.height]).set("uDpr",t.dpr),r.tex("uGbuf",n),i.bindVertexArray(this.vao),i.bindBuffer(i.ARRAY_BUFFER,this.vbo);const c=o*oa*4;c>this.capacity&&(this.capacity=c*2,i.bufferData(i.ARRAY_BUFFER,this.capacity,i.DYNAMIC_DRAW)),i.bufferSubData(i.ARRAY_BUFFER,0,a,0,o*oa),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,o),i.bindVertexArray(null),i.depthMask(!0),i.disable(i.DEPTH_TEST),i.disable(i.BLEND)}}const f0=`
in vec2 vUv;
out vec4 oEdge;
uniform sampler2D uGbuf;
uniform vec2 uTexel;
#include <common>
#include <frame>
float family(float id) { return id < 0.08 ? step(0.0, id) * 0.02 : id; }
void main() {
vec4 gc = texture(uGbuf, vUv);
vec4 n[4];
n[0] = texture(uGbuf, vUv - vec2(uTexel.x, 0.0)); n[1] = texture(uGbuf, vUv + vec2(uTexel.x, 0.0));
n[2] = texture(uGbuf, vUv - vec2(0.0, uTexel.y)); n[3] = texture(uGbuf, vUv + vec2(0.0, uTexel.y));
float fc = family(gc.w);
vec3 n0 = octDecode(gc.xy);
float mean = 0.0, sil = 0.0, fold = 0.0, far = 0.0;
for (int i = 0; i < 4; i++) {
mean += n[i].z * 0.25;
far = max(far, n[i].z);
float fn = family(n[i].w);
bool differ = abs(fn - fc) > 0.004;
bool behind = n[i].z < gc.z * 0.985;
bool level = abs(n[i].z - gc.z) <= gc.z * 0.015;
if (differ && (behind || (level && fn > fc))) sil = 1.0;
fold = max(fold, 1.0 - dot(n0, octDecode(n[i].xy)));
}
float crease = smoothstep(0.02, 0.06, abs(mean - gc.z) * 4.0 / max(gc.z, 1.0)) * step(mean, gc.z);
fold = smoothstep(0.35, 0.8, fold) * step(0.08, gc.w);
float line = max(max(crease, sil), fold * 0.85);
if (gc.z > 5000.0 && far > 5000.0) line = 0.0;
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
float t = min(gc.z, far);
vec3 p = uCamPos + rd * t;
float fade = (1.0 - 0.55 * smoothstep(30.0, 100.0, t)) * (1.0 - smoothstep(VIEW_DIST * 0.7, VIEW_DIST * 0.95, length(p.xz - uFocus.xz)));
oEdge = vec4(line, fract(gc.w * 37.0), fade, 1.0);
}
`,u0=`
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uLay, uGbuf, uMark, uSheet, uEdge, uEnt, uEntAux;
uniform vec2 uRes;
uniform vec2 uInner;
uniform float uHurt, uFade;
#include <common>
#include <frame>
#include <pencil>
#include <minimap>
vec2 sheetAt(vec2 uv) {
vec2 st = uv * uInner - 0.5;
ivec2 i = ivec2(floor(st)), hi = ivec2(uInner) - 1;
vec2 f = fract(st);
vec2 a = texelFetch(uSheet, clamp(i, ivec2(0), hi), 0).rg, b = texelFetch(uSheet, clamp(i + ivec2(1, 0), ivec2(0), hi), 0).rg;
vec2 c = texelFetch(uSheet, clamp(i + ivec2(0, 1), ivec2(0), hi), 0).rg, d = texelFetch(uSheet, clamp(i + ivec2(1, 1), ivec2(0), hi), 0).rg;
vec2 near = f.x < 0.5 ? (f.y < 0.5 ? a : c) : (f.y < 0.5 ? b : d);
float tol = near.x * 0.04;
a = abs(a.x - near.x) > tol ? near : a; b = abs(b.x - near.x) > tol ? near : b;
c = abs(c.x - near.x) > tol ? near : c; d = abs(d.x - near.x) > tol ? near : d;
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float grassTufts(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = uv / 0.85;
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > amount * 0.24) return 0.0;
vec2 q = (g - cell - vec2(0.2 + 0.6 * r.y, 0.12 + 0.3 * fract(r.x * 7.7))) * 0.85;
float m = 0.0;
for (int k = -1; k <= 1; k++) {
float lean = float(k) * 0.55 + (r.y - 0.5) * 0.5;
float h = 0.15 + 0.13 * fract(r.x * 13.0 + float(k) * 0.37);
vec2 b = vec2(lean * h, h);
float tt = clamp(dot(q, b) / dot(b, b), 0.0, 1.0);
m = max(m, (1.0 - smoothstep(pen * 0.5, pen, length(q - b * tt))) * mix(1.0, 0.5, tt));
}
return m;
}
float waveLines(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = vec2((uv.x + uTime * 0.12) / 1.7, uv.y / 0.55);
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > 0.34 * amount) return 0.0;
vec2 q = (g - cell - 0.5) * vec2(1.7, 0.55);
float y = 0.03 * sin(q.x * 13.0 + r.y * 6.0);
return (1.0 - smoothstep(pen * 0.5, pen, abs(q.y - y))) * step(abs(q.x), 0.28 + 0.3 * r.y);
}
vec3 drawLays(vec3 page, vec3 rd, float sheet, vec3 right, vec3 up, vec3 fwd, bool sky, float dpr) {
vec2 uv;
if (sky) {
uv = vec2(atan(rd.x, rd.z), asin(clamp(rd.y, -1.0, 1.0))) * 8.0;
sheet = 8.0;
} else {
uv = paperCoords(uCamPos + rd * (sheet / max(dot(rd, fwd), 0.2)), right, up);
}
vec2 lod = pencilLod(sheet);
float pen = uPencil.x * sheet * 1.5 * dpr;
float kind0 = texture(uMark, vUv).a;
float row = floor((dot(uv, vec2(-sin(SLANT), cos(SLANT)))) / (PITCH0 * exp2(lod.x)) + 0.5);
float ends = (hash11(row * exp2(lod.x) * 0.913 + 4.2) - 0.42) * mix(2.6, 6.5, saturate(kind0)) * dpr;
vec2 at = vUv + vec2(cos(SLANT), sin(SLANT)) * ends / uRes;
vec4 lay = texture(uLay, at);
vec4 mark = texture(uMark, at);
float soft = step(0.5, mark.a);
vec3 col = page;
float base = pencilLay(uv, lod, lay.a * uFade, soft, SLANT, 0.0);
col = layOn(col, lay.rgb, base);
float chroma = max(lay.r, max(lay.g, lay.b)) - min(lay.r, min(lay.g, lay.b));
float shadeCover = mark.r * mix(0.56, 0.82, smoothstep(0.12, 0.4, chroma)) * uFade;
float shade = mix(pencilLay(uv, lod, shadeCover, 0.0, SLANT - 0.105, 5.0), pencilLay(uv, lod, shadeCover, 1.0, SLANT - 0.105, 5.0), 0.5);
col = shadeOn(col, shadowPencil(lay.rgb), shade);
vec3 inkLeaf = mix(INK_LEAF, INK_DARK, uNight * 0.6);
col = inkOn(col, inkLeaf, grassTufts(uv, mark.b, pen) * 0.66 * uFade);
col = inkOn(col, mix(INK_WET, INK_DARK, uNight * 0.5), waveLines(uv, saturate(mark.a - 1.0), pen) * 0.7 * uFade);
return col;
}
void main() {
vec2 px = vUv * uRes;
float dpr = uPencil.w;
vec3 page = paperSheet(px);
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 sheet = sheetAt(vUv);
bool sky = texture(uGbuf, vUv).z > 5000.0;
vec3 col = drawLays(page, rd, sheet.x, uPaperRight, uPaperUp, uPaperFwd, sky, dpr);
if (uPaperMix > 0.004) col = mix(col, drawLays(page, rd, sheet.y, uPaperRightB, uPaperUpB, uPaperFwdB, sky, dpr), uPaperMix);
vec2 wob = (vec2(vnoise(px * 0.045 / dpr), vnoise(px * 0.045 / dpr + 9.0)) - 0.5) * 2.4 * dpr / uRes;
vec2 h = 0.5 / uInner;
vec4 ed = 0.25 * (texture(uEdge, vUv + wob + vec2(h.x, h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, h.y)) +
texture(uEdge, vUv + wob + vec2(h.x, -h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, -h.y)));
float line = smoothstep(0.3, 0.5, ed.r);
vec2 off = vec2(1.9, -1.4) * dpr / uRes;
float again = smoothstep(0.3, 0.5, texture(uEdge, vUv + wob * 1.7 + off).r) * step(0.74, vnoise(px * 0.011 / dpr + 3.0)) * 0.4;
float pressure = mix(0.55, 0.95, vnoise(px * 0.028 / dpr + ed.g * 40.0));
float marks = smoothstep(0.28, 0.5, texture(uMark, vUv + wob).g);
vec3 ink = mix(INK_SEPIA, INK_DARK, uNight * 0.7);
col = inkOn(col, ink, marks * 0.6 * pressure * uFade);
col = inkOn(col, ink, max(line, again) * pressure * ed.b * uFade);
vec4 e = texture(uEnt, vUv);
if (e.a > 0.003) {
vec4 aux = texture(uEntAux, vUv);
vec2 gt = 1.0 / uInner;
float sd = texture(uGbuf, vUv).z;
sd = max(sd, max(texture(uGbuf, vUv + vec2(gt.x, 0.0)).z, texture(uGbuf, vUv - vec2(gt.x, 0.0)).z));
sd = max(sd, max(texture(uGbuf, vUv + vec2(0.0, gt.y)).z, texture(uGbuf, vUv - vec2(0.0, gt.y)).z));
float hidden = step(sd + 0.05 + 0.006 * sd, aux.r);
vec3 shown = mix(col * (1.0 - e.a) + e.rgb, mix(col, page, e.a), 1.0 - uFade);
vec3 ghost = inkOn(col, INK_SOFT, aux.b * aux.g * 0.8);
col = mix(shown, ghost, hidden);
}
vec2 q = vUv - 0.5;
float hurt = uHurt * smoothstep(0.56, 0.86, length(q));
if (hurt > 0.01) col = layOn(col, P_VERMILION, pencilLay(px / uRes.y * 6.0, vec2(1.0, 0.3), hurt * 0.4, 0.0, SLANT, 9.0));
col = drawMinimap(col, px, page);
oColor = vec4(col, 1.0);
}
`;class p0{constructor(e){this.gl=e,this.ink=new ua(e,"ink",yn,f0),this.final=new ua(e,"final",yn,u0)}runInk(e,t){const a=this.gl,o=this.ink.use();e.edge.bind(),t(o),o.tex("uGbuf",e.scene.textures[1]),o.set("uTexel",[1/e.scene.width,1/e.scene.height]),vn(a)}runFinal(e,t,a,o,n,i){const r=this.gl,l=this.final.use();e0(r,a,o),i(l),l.tex("uLay",e.scene.textures[0]).tex("uGbuf",e.scene.textures[1]).tex("uMark",e.scene.textures[2]).tex("uSheet",e.scene.textures[3]).tex("uEdge",e.edge.textures[0]).tex("uEnt",e.ent.textures[0]).tex("uEntAux",e.ent.textures[1]),l.set("uRes",[a,o]).set("uInner",[e.scene.width,e.scene.height]).set("uHurt",t.look.hurt).set("uFade",t.look.fade),n.bind(l,t,o),vn(r)}}Ft("minimap",`
uniform sampler2D uHeightTex, uColorTex, uPropTexA;
uniform vec4 uMapRect;
uniform vec3 uMapPlayer;
uniform vec4 uBlips[MAX_BLIPS];
uniform int uBlipCount;
vec3 blipColor(float kind) {
if (kind < 0.5) return P_MUSTARD;
if (kind < 1.5) return P_SLATE;
if (kind < 2.5) return P_TEAL;
if (kind < 3.5) return PAPER;
if (kind < 4.5) return P_VERMILION;
return P_SUN;
}
vec3 drawMinimap(vec3 col, vec2 px, vec3 page) {
if (uMapRect.z < 1.0) return col;
vec2 d = px - uMapRect.xy;
float r = length(d);
if (r > uMapRect.z + 1.0) return col;
float dpr = uPencil.w;
vec2 mapR = normalize(uCamRight.xz), mapF = normalize(uCamFwd.xz + 1e-5);
vec2 off = (mapR * d.x + mapF * d.y) * uMapRect.w;
vec2 w = uMapPlayer.xy + off;
vec2 uv = (w + 0.5) / WORLD_TEX;
float h = textureLod(uHeightTex, uv, 0.0).r;
vec4 ct = textureLod(uColorTex, uv, 0.0);
float stroke = dot(px, vec2(-0.883, 0.469)) / (3.6 * dpr);
float hatch = mix(0.72, 1.0, smoothstep(0.25, 0.6, 0.5 + 0.5 * sin(stroke * 6.2832))) * (0.75 + 0.25 * hash12(floor(px / (1.5 * dpr))));
vec3 m = page;
if (h < SEA) m = mix(m, mix(P_SKY, P_SLATE, saturate(-h / 4.0)), 0.75 * hatch + 0.12);
else m = mix(m, ct.rgb, (0.6 * hatch + 0.08) * (1.0 - ct.a * 0.9));
ivec2 cell = ivec2(floor(w / CELL));
vec4 pa = texelFetch(uPropTexA, cell & (CELLS - 1), 0);
if (pa.w > 0.5) {
vec2 c = (vec2(cell) + 0.5) * CELL + pa.xy;
m = mix(m, INK_SEPIA, smoothstep(1.7, 1.2, length(w - c)) * 0.55);
}
for (int i = 0; i < MAX_BLIPS; i++) {
if (i >= uBlipCount) break;
float bd = length((uBlips[i].xy - w) / uMapRect.w);
float s = uBlips[i].w;
m = mix(m, INK_DARK, smoothstep(s + 2.0 * dpr, s + 1.0 * dpr, bd));
m = mix(m, blipColor(uBlips[i].z), smoothstep(s + 0.6 * dpr, s - 0.2 * dpr, bd));
}
vec2 north = vec2(dot(vec2(0.0, -1.0), mapR), dot(vec2(0.0, -1.0), mapF)) * (uMapRect.z - 9.0 * dpr);
float nd = length(d - north);
m = mix(m, PAPER, smoothstep(8.5 * dpr, 7.5 * dpr, nd));
m = mix(m, INK_SEPIA, smoothstep(8.5 * dpr, 7.5 * dpr, nd) * smoothstep(6.0 * dpr, 7.0 * dpr, nd));
vec2 nq = (d - north) / (3.4 * dpr);
float nGlyph = (abs(nq.y) < 1.0 && abs(nq.x) < 1.0) ? min(abs(abs(nq.x) - 0.8), abs(nq.x + nq.y * 0.8)) : 1.0;
m = mix(m, INK_SEPIA, smoothstep(0.34, 0.2, nGlyph));
vec2 face = vec2(-sin(uMapPlayer.z), cos(uMapPlayer.z));
vec2 a = vec2(dot(off, vec2(face.y, -face.x)), dot(off, face)) / (uMapRect.w * uMapRect.z * 0.085);
float arrow = max(abs(a.x) * 1.5 + a.y * 0.8 - 0.75, -a.y - 0.75 + abs(a.x) * 0.9);
m = mix(m, INK_DARK, smoothstep(0.42, 0.18, arrow));
m = mix(m, P_VERMILION, smoothstep(0.08, -0.1, arrow));
return mix(col, m, smoothstep(uMapRect.z, uMapRect.z - 1.5, r));
}
`);class m0{constructor(e){this.worldTex=e,this.blips=new Float32Array(xe.MAX_BLIPS*4),this.scaled=new Float32Array(xe.MAX_BLIPS*4),this.count=0,this.rect=[0,0,0,.6],this.player=[0,0,0]}clear(){this.count=0}add(e,t,a,o=2.4){this.count>=xe.MAX_BLIPS||this.blips.set([e,t,a,o],this.count++*4)}bind(e,t,a){const o=t.dpr,[n,i,r,l]=this.rect;e.tex("uHeightTex",this.worldTex.height).tex("uColorTex",this.worldTex.color).tex("uPropTexA",this.worldTex.propsA),e.set("uMapRect",[n*o,a-i*o,r*o,l/o]).set("uMapPlayer",this.player);const c=this.scaled;c.set(this.blips);for(let d=0;d<this.count;d++)c[d*4+3]*=o;e.set("uBlips",c).set("uBlipCount",this.count)}}const fl=`
vec3 hHip, hChest, hHead, hHandL, hHandR, hFootL, hFootR, hBlade;
float hDraw;
bool gCannon = false;
float gearBit(float b) { return mod(floor(eSpare / b + 0.01), 2.0); }
float faceOf() { return floor(eSpare / 8.0 + 0.01); }
bool robed() { return eExtra > 1.5 && eExtra < 2.5; }
float hemY() { return robed() ? hHip.y - 0.3 : hHip.y - 0.11; }
vec3 kneeOf(float side) { return hHip + vec3(0.09 * side, -0.04, 0.0); }
float sdFrustum(vec3 p, float h, float r1, float r2) {
vec2 q = vec2(length(p.xz), p.y);
vec2 k1 = vec2(r2, h), k2 = vec2(r2 - r1, 2.0 * h);
vec2 ca = vec2(q.x - min(q.x, q.y < 0.0 ? r1 : r2), abs(q.y) - h);
vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
float s = cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0;
return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}
float sdBoot(vec3 p, vec3 foot, vec3 knee, float tall) {
vec3 up = normalize(knee - foot);
float shaft = sdTaper(p, foot + vec3(0.0, -0.02, 0.0), foot + up * tall, 0.066, 0.07);
float toe = max(sdEllipsoid(p - foot - vec3(0.0, -0.018, 0.055), vec3(0.074, 0.052, 0.118)), foot.y - 0.068 - p.y);
float cuff = sdTaper(p, foot + up * (tall - 0.012), foot + up * (tall + 0.03), 0.08, 0.084);
return min(smin(shaft, toe, 0.05), cuff);
}
void basePose() {
float w = ePose.x, act = ePose.y, at = ePose.z, mv = ePose.w;
float s = sin(w), c = cos(w);
hDraw = 0.0;
float idle = sin(uTime * 2.0 + eLook.x * 6.28);
float run = smoothstep(0.8, 1.0, mv);
float apart = s * s;
float bob = mix(abs(c) * 0.05, apart * 0.15 - 0.04, run) * mv + 0.01 * idle * (1.0 - mv);
float lean = mv * mix(0.05, 0.14, run);
hHip = vec3(0.0, 0.47 + bob, 0.0);
hChest = hHip + vec3(0.0, 0.27 - 0.015 * run, lean);
hHead = hChest + vec3(0.0, 0.43 - 0.01 * run, lean * 0.6 - 0.02 * run * apart);
float reach = 0.4 * mv;
float lift = mix(0.1, 0.25, run) * min(1.0, mv * 1.5);
float air = run * mv * apart * 0.11;
float early = 0.6 * run;
hFootL = vec3(-0.12, 0.07 + max(cos(w - early), 0.0) * lift + air, s * reach - 0.05 * run);
hFootR = vec3(0.12, 0.07 + max(-cos(w - early), 0.0) * lift + air, -s * reach - 0.05 * run);
float pump = mix(0.2, 0.32, run) * mv;
float rise = 0.09 * run * mv;
hHandL = hChest + vec3(-0.3 + 0.04 * run, -0.24 + 0.01 * idle + rise * max(-s, 0.0), -s * pump + 0.02);
hHandR = hChest + vec3(0.3 - 0.03 * run, -0.24 + 0.01 * idle + rise * max(s, 0.0), s * pump * 0.7 + 0.02);
hBlade = normalize(vec3(0.25, 0.85 - 0.2 * run, 0.45 - 0.5 * run));
if (act > 0.5 && act < 1.5) {
float wind = smoothstep(0.0, 0.22, at), cut = smoothstep(0.22, 0.5, at), rec = smoothstep(0.62, 1.0, at);
float ang = mix(mix(0.4, 2.2, wind), -1.1, cut);
float lift = wind * (1.0 - cut);
vec3 strike = hChest + vec3(sin(ang) * 0.46, 0.12 + 0.28 * lift, cos(ang) * 0.46);
hBlade = normalize(mix(normalize(vec3(sin(ang), 0.25 + 0.6 * lift, cos(ang))), hBlade, rec));
hHandR = mix(strike, hHandR, rec);
hChest.x += 0.04 * (cut - rec);
hHead.z += 0.04 * cut * (1.0 - rec);
} else if (act > 1.5 && act < 2.5) {
float gather = smoothstep(0.0, 0.38, at) * (1.0 - smoothstep(0.42, 0.52, at));
float push = smoothstep(0.38, 0.5, at) * (1.0 - smoothstep(0.72, 1.0, at));
vec3 gL = hChest + vec3(-0.2, 0.16, 0.1), gR = hChest + vec3(0.2, 0.2, 0.08);
vec3 pL = hChest + vec3(-0.14, 0.1, 0.44), pR = hChest + vec3(0.14, 0.13, 0.44);
hHandL = mix(mix(hHandL, gL, gather), pL, push);
hHandR = mix(mix(hHandR, gR, gather), pR, push);
hChest.z += 0.05 * push - 0.03 * gather;
hHead.z += 0.04 * push - 0.02 * gather;
hBlade = normalize(mix(hBlade, vec3(0.0, 0.5, 0.86), max(gather, push)));
} else if (act > 2.5 && act < 3.5) {
float k = 1.0 - at;
hChest.z -= 0.08 * k; hHead.z -= 0.14 * k;
hHandL.y += 0.1 * k; hHandR.y += 0.1 * k;
} else if (act > 3.5 && act < 4.5) {
hHip = vec3(0.0, 0.4, 0.0);
hChest = hHip + vec3(0.0, 0.24, 0.17);
hHead = hChest + vec3(0.0, 0.4, 0.13);
hFootL = vec3(-0.11, 0.09, 0.46);
hFootR = vec3(0.11, 0.24, -0.5);
hHandL = hChest + vec3(-0.27, -0.08, -0.34);
hHandR = hChest + vec3(0.3, -0.14, -0.3);
hBlade = normalize(vec3(0.2, 0.22, -0.95));
} else if (act > 4.5 && act < 5.5 && gCannon) {
float raise = smoothstep(0.0, 0.14, at) * (1.0 - smoothstep(0.72, 1.0, at));
float kick = smoothstep(0.3, 0.36, at) * (1.0 - smoothstep(0.36, 0.6, at));
hHandR = mix(hHandR, hChest + vec3(0.14, 0.12 + 0.03 * kick, 0.42 - 0.07 * kick), raise);
hHandL = mix(hHandL, hChest + vec3(-0.02, 0.02, 0.3), raise * 0.85);
hChest.z -= 0.025 * kick;
hHead.z -= 0.02 * kick;
hDraw = raise;
} else if (act > 4.5 && act < 5.5) {
float raise = smoothstep(0.0, 0.18, at), rec = smoothstep(0.7, 1.0, at);
float pull = smoothstep(0.1, 0.5, at) * (1.0 - smoothstep(0.52, 0.58, at));
float loose = smoothstep(0.52, 0.6, at) * (1.0 - rec);
hChest.x -= 0.04 * raise * (1.0 - rec);
hHead.x -= 0.03 * raise * (1.0 - rec);
vec3 bowHand = hChest + vec3(-0.06, 0.16, 0.46);
vec3 nock = hChest + vec3(-0.02, 0.17, 0.28);
vec3 cheek = hChest + vec3(0.1, 0.24, -0.04);
vec3 flick = hChest + vec3(0.3, 0.26, -0.12);
hHandL = mix(hHandL, bowHand, raise * (1.0 - rec));
hHandR = mix(hHandR, mix(mix(nock, cheek, pull), flick, loose), raise * (1.0 - rec));
hDraw = pull;
}
}
`;Tt({id:"humanoid",boundY:.8,boundR:1.08,steps:60,glsl:`
${fl}
void entPose() { basePose(); }
float entMap(vec3 p, out float mat) {
vec3 hp = p - hHead;
float d = length(hp) - 0.33;
mat = 0.0;
float hair = length(hp - vec3(0.0, 0.035, -0.035)) - 0.365;
hair = max(hair, hp.z * 0.85 - hp.y * 0.55 - 0.17 - 0.025 * sin(hp.x * 24.0));
hair = smin(hair, length(hp - vec3(0.02, 0.33, -0.1)) - 0.09, 0.1);
float accent = 1e3, wood = 1e3, metal = 1e3, glow = 1e3, shield = 1e3;
if (eExtra < 0.5) {
hair = smin(hair, sdCapsule(hp, vec3(0.0, 0.05, -0.3), vec3(0.0, -0.2, -0.42 - 0.05 * ePose.w), 0.07), 0.08);
vec3 neck = hChest + vec3(0.0, 0.15, 0.0);
accent = sdTorusY(p - neck, 0.13, 0.06);
float sway = sin(uTime * 3.0 + eLook.x * 9.0);
vec3 ta = neck + vec3(0.06, 0.0, -0.13);
vec3 tb = ta + vec3(0.05 + 0.05 * sway, -0.14 + 0.1 * ePose.w, -0.26 - 0.14 * ePose.w);
accent = smin(accent, sdTaper(p, ta, tb, 0.055, 0.035), 0.05);
float big = gearBit(2.0);
metal = sdTaper(p, hHandR + hBlade * 0.1, hHandR + hBlade * mix(0.82, 1.16, big), mix(0.042, 0.056, big), 0.014);
vec3 side = normalize(cross(hBlade, vec3(0.0, 0.0, 1.0)) + 1e-3);
wood = min(sdCapsule(p, hHandR - hBlade * mix(0.07, 0.2, big), hHandR + hBlade * 0.08, 0.03),
sdCapsule(p, hHandR + hBlade * 0.1 - side * 0.1, hHandR + hBlade * 0.1 + side * 0.1, 0.028));
if (gearBit(1.0) > 0.5) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
shield = max(length(sq.xy * vec2(1.0, 0.86)) - 0.23, abs(sq.z) - 0.028) - 0.008;
}
} else if (eExtra < 1.5) {
accent = min(sdCylinder(hp - vec3(0.0, 0.2, 0.0), 0.52, 0.045), sdConeUp(hp - vec3(0.0, 0.2, 0.0), 0.27, 0.3) - 0.02);
accent = min(accent, sdRoundBox(p - hChest - vec3(0.0, -0.2, 0.15), vec3(0.14, 0.2, 0.035), 0.03));
} else if (eExtra < 2.5) {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hHip + vec3(0.0, -0.2, -0.16), 0.2, 0.26), 0.1);
vec3 st = hHandR + vec3(0.02, 0.0, 0.05);
wood = sdCapsule(p, st - vec3(0.0, 0.62, 0.0), st + vec3(0.0, 0.85, 0.0), 0.03);
glow = length(p - st - vec3(0.0, 0.95, 0.0)) - 0.09;
} else {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hChest + vec3(0.0, -0.16, -0.22), 0.17, 0.12), 0.08);
if (gearBit(4.0) > 0.5) {
metal = sdTaper(p, hHandR + hBlade * 0.08, hHandR + hBlade * 0.44, 0.032, 0.008);
wood = sdCapsule(p, hHandR - hBlade * 0.05, hHandR + hBlade * 0.07, 0.028);
} else {
vec3 b = p - hHandL;
float bend = 0.55 - 0.08 * hDraw;
float arc = length(vec2(length(b.yz - vec2(0.0, -bend)) - bend, b.x)) - 0.028;
wood = max(arc, -(b.z + 0.3));
vec3 top = hHandL + vec3(0.0, 0.49, -0.3), low = hHandL + vec3(0.0, -0.49, -0.3);
vec3 pullTo = mix((top + low) * 0.5, hHandR, hDraw);
metal = min(sdCapsule(p, top, pullTo, 0.007), sdCapsule(p, pullTo, low, 0.007));
if (hDraw > 0.05) metal = min(metal, sdCapsule(p, hHandR, hHandL + normalize(hHandL - hHandR) * 0.18, 0.011));
}
}
if (hair < d) { d = hair; mat = 1.0; }
float torso = sdTaper(p, hHip + vec3(0.0, 0.1, 0.0), hChest + vec3(0.0, 0.04, 0.0), 0.162, 0.15);
float hemTop = hHip.y + 0.06, hemBot = hemY(), hh = (hemTop - hemBot) * 0.5;
vec3 sp = p - vec3(hHip.x, hemBot + hh, hHip.z);
float wave = 0.011 * sin(atan(sp.x, sp.z) * 5.0 + eLook.x * 6.28 + 2.0 * ePose.x) * smoothstep(hh, -hh, sp.y);
float skirt = sdFrustum(sp, hh, robed() ? 0.24 : 0.19, 0.152) - 0.012 - wave;
float tunic = smin(torso, skirt, 0.04);
tunic = min(tunic, sdTaper(p, hChest + vec3(-0.17, 0.05, 0.0), hHandL, 0.068, 0.055));
tunic = min(tunic, sdTaper(p, hChest + vec3(0.17, 0.05, 0.0), hHandR, 0.068, 0.055));
if (tunic < d) { d = tunic; mat = 2.0; }
float hands = min(length(p - hHandL), length(p - hHandR)) - 0.072;
if (hands < d) { d = hands; mat = 0.0; }
vec3 kneeL = kneeOf(-1.0), kneeR = kneeOf(1.0);
float legs = min(sdTaper(p, kneeL, hFootL + vec3(0.0, 0.06, 0.0), 0.07, 0.056),
sdTaper(p, kneeR, hFootR + vec3(0.0, 0.06, 0.0), 0.07, 0.056));
if (legs < d) { d = legs; mat = 3.0; }
float tall = eExtra > 2.5 ? 0.24 : 0.19;
float boots = min(sdBoot(p, hFootL, kneeL, tall), sdBoot(p, hFootR, kneeR, tall));
if (boots < d) { d = boots; mat = 4.0; }
if (accent < d) { d = accent; mat = 5.0; }
if (metal < d) { d = metal; mat = 6.0; }
if (wood < d) { d = wood; mat = 7.0; }
if (glow < d) { d = glow; mat = 8.0; }
if (shield < d) { d = shield; mat = 9.0; }
return d;
}
vec3 browShape(float face) {
if (face < 0.5) return vec3(0.125, -0.15, 4.0);
if (face < 1.5) return vec3(0.105, 0.42, 1.5);
if (face < 2.5) return vec3(0.12, -0.6, 0.0);
if (face < 3.5) return vec3(0.14, -0.1, 6.0);
if (face < 4.5) return vec3(0.128, -0.55, 1.0);
if (face < 5.5) return vec3(0.16, 0.0, 8.0);
return vec3(0.12, -0.2, 0.0);
}
float browInk(vec3 f) {
if (f.z < 0.05) return 0.0;
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
vec3 b = browShape(faceOf());
return penLine((e.y - (b.x + b.y * e.x * side - b.z * e.x * e.x)) * 0.75) * step(abs(e.x), 0.05);
}
void entFace(vec3 f, inout Surf s) {
float face = faceOf();
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
float u = e.x * side;
vec2 mo = vec2(f.x, f.y + 0.118);
float open = face < 1.5 || (face > 3.5 && face < 5.5) ? 1.0 : 0.0;
float blink = step(0.965, fract(uTime * 0.27 + eLook.x)) * open;
vec2 sz = vec2(0.05, 0.08) * (face > 4.5 && face < 5.5 ? 1.2 : 1.0) * (1.0 + 0.06 * side);
float eye = open * (1.0 - blink) * smoothstep(1.0, 0.85, length(e / sz));
float glint = smoothstep(0.024, 0.014, length(e - vec2(-0.016, 0.03))) + smoothstep(0.011, 0.006, length(e - vec2(0.016, -0.03)));
float ink = blink * penLine(e.y + 0.004 - 5.0 * e.x * e.x) * step(abs(e.x), 0.048);
float mouth = 0.0, fill = 0.0, rim = 0.0, tongue = 0.0;
if (face < 0.5) {
mouth = penLine(mo.y - 0.002 - 8.0 * mo.x * mo.x) * step(abs(mo.x), 0.042);
} else if (face < 1.5) {
mouth = penLine(mo.y + 3.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 2.5) {
float cu = u + 0.032;
ink = max(ink, penLine(abs(e.y) - 0.7 * cu) * step(0.0, cu) * step(cu, 0.075));
vec2 r = vec2(0.046, 0.024);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.y);
} else if (face < 3.5) {
ink = max(ink, penLine(e.y - 0.012 + 10.0 * e.x * e.x) * step(abs(e.x), 0.046));
vec2 dm = (mo - vec2(0.0, 0.012)) / vec2(0.052, 0.05);
fill = step(length(dm), 1.0) * step(mo.y, 0.012);
rim = max(penLine((length(dm) - 1.0) * 0.05) * step(mo.y, 0.012), penLine(mo.y - 0.012) * step(abs(mo.x), 0.052));
tongue = step(length((mo - vec2(0.0, -0.026)) / vec2(0.026, 0.014)), 1.0);
} else if (face < 4.5) {
mouth = penLine(mo.y + 0.004 + 7.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 5.5) {
vec2 r = vec2(0.019, 0.026);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.x);
} else {
ink = max(ink, (penLine(e.y - e.x) + penLine(e.y + e.x)) * step(abs(e.x), 0.034) * step(abs(e.y), 0.034));
mouth = penLine(mo.y) * step(abs(mo.x), 0.03);
}
s.ink = max(ink, max(max(browInk(f), mouth), rim));
vec2 c = vec2(abs(f.x) - 0.205, f.y + 0.095);
float ticks = smoothstep(0.3, 0.1, abs(fract((c.x * 0.9 + c.y * 0.45) * 46.0) - 0.5)) * step(length(c * vec2(1.0, 1.7)), 0.055);
if (ticks > 0.1) { s.albedo = P_ROSE; s.cover = ticks * 0.85; }
if (fill > 0.5) { s.albedo = tongue > 0.5 ? P_ROSE : P_UMBER * 0.6; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; }
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - min(glint, 1.0); s.solid = 1.0; s.ink = 0.0; }
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
s.albedo = P_APRICOT; s.cover = 0.1; s.wrap = 0.35;
vec3 f = p - hHead;
if (f.z > 0.05 && length(f) < 0.36) entFace(f, s);
} else if (m == 1) {
float streak = vnoise(vec2(atan(p.x - hHead.x, p.z - hHead.z) * 5.0, p.y * 3.0));
s.albedo = eColC; s.cover = mix(0.78, 0.95, streak);
s.ink = max(smoothstep(0.12, 0.0, abs(fract(streak * 3.0) - 0.5)) * 0.55, browInk(p - hHead));
} else if (m == 2) {
s.albedo = eColA; s.cover = 0.84;
float belt = abs(p.y - hHip.y - 0.1) - 0.03;
if (belt < 0.0) {
bool buckle = abs(p.x - hHip.x) < 0.04 && p.z > hHip.z;
s.albedo = buckle ? P_MUSTARD : P_UMBER; s.cover = 0.95;
}
s.ink = penLine(belt) * 0.9;
float low = step(p.y, hHip.y + 0.06);
float trim = p.y - hemY() - 0.04;
if (trim < 0.0 && low > 0.5) { s.albedo = eColB; s.cover = 0.9; }
s.ink = max(s.ink, penLine(trim) * low * 0.8);
float fold = penLine(sin(atan(p.x - hHip.x, p.z - hHip.z) * 3.0 + 1.3) * 0.05);
s.ink = max(s.ink, fold * low * smoothstep(hemY() + 0.12, hemY() + 0.05, p.y) * step(0.0, trim) * 0.4);
} else if (m == 3) { s.albedo = P_STONE; s.cover = 0.72; }
else if (m == 4) {
vec3 foot = length(p - hFootL) < length(p - hFootR) ? hFootL : hFootR;
float along = dot(p - foot, normalize(kneeOf(sign(foot.x)) - foot));
float tall = eExtra > 2.5 ? 0.24 : 0.19;
s.albedo = P_UMBER; s.cover = 0.86;
if (along > tall - 0.014) { s.albedo = P_BARK; s.cover = 0.8; }
s.ink = penLine(along - tall + 0.014) * 0.8;
float sole = p.y - (foot.y - 0.05);
if (sole < 0.0) { s.albedo = INK_DARK; s.cover = 0.9; }
s.ink = max(s.ink, penLine(sole) * 0.9);
if (eExtra > 2.5 && along > 0.06 && along < tall - 0.03 && p.z > foot.z && abs(p.x - foot.x) < 0.035) s.ink = max(s.ink, penLine((fract(along * 30.0) - 0.5) * 0.033) * 0.7);
}
else if (m == 5) {
s.albedo = eColB; s.cover = 0.86;
if (eExtra > 0.5 && eExtra < 1.5 && p.y < hChest.y) { s.albedo = P_CREAM; s.cover = 0.14; }
} else if (m == 6) { s.albedo = P_SLATE; s.cover = 0.1; s.ink = 0.0; }
else if (m == 7) { s.albedo = P_BARK; s.cover = 0.8; }
else if (m == 9) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
float r = length(sq.xy * vec2(1.0, 0.86));
s.albedo = r < 0.06 ? P_SLATE : eColB;
s.cover = r < 0.06 ? 0.2 : 0.86;
s.ink = max(penLine(r - 0.2) * 0.9, penLine(r - 0.06) * 0.7);
}
else { s.albedo = P_SKY; s.cover = 0.1; s.glow = 1.0; }
}
`});const Xn=`
void paintEyes(inout Surf s, vec3 f, float spread, vec2 size, float seed) {
float blink = step(0.96, fract(uTime * 0.21 + seed));
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 sz = size * (1.0 + 0.07 * side);
vec2 e = vec2(f.x - side * spread, f.y);
float eye = smoothstep(1.0, 0.85, length(e / vec2(sz.x, mix(sz.y, sz.y * 0.12, blink))));
float glint = smoothstep(sz.x * 0.42, sz.x * 0.26, length(e - vec2(-sz.x * 0.33, sz.y * 0.36))) * (1.0 - blink);
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - glint; s.solid = 1.0; s.ink = 0.0; }
}
`;Tt({id:"sproutling",boundY:.42,boundR:.82,steps:44,glsl:Xn+`
float sHop, sSq, sLunge, sAir;
void entPose() {
float mv = ePose.w, at = ePose.z;
float ht = fract(ePose.x / TAU);
sAir = sin(ht * PI) * mv;
sHop = sAir * 0.24;
sSq = 1.0 - 0.15 * cos(ht * TAU) * mv + 0.03 * sin(uTime * 2.4 + eLook.x * 6.0);
sLunge = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { sLunge = sin(saturate(at) * PI) * 0.34; sSq += 0.2 * sin(saturate(at) * PI); }
if (ePose.y > 2.5) sSq -= 0.25 * (1.0 - at);
}
float entMap(vec3 p, out float mat) {
p.z -= sLunge; p.y -= sHop;
vec3 r = vec3(0.33 * (1.0 + (1.0 - sSq) * 0.55), 0.3 * sSq, 0.33 * (1.0 + (1.0 - sSq) * 0.55));
vec3 b = p - vec3(0.0, r.y + 0.03, 0.0);
float d = sdEllipsoid(b, r);
mat = 0.0;
float feet = min(length(p - vec3(-0.14, 0.05 - sAir * 0.03, 0.06)), length(p - vec3(0.14, 0.05 - sAir * 0.03, 0.06))) - 0.085;
if (feet < d) { d = feet; mat = 2.0; }
vec3 top = vec3(0.0, r.y * 2.0 + 0.02, 0.0);
float stem = sdCapsule(p, top, top + vec3(0.0, 0.15, 0.0), 0.028);
vec3 l = p - top - vec3(0.0, 0.15, 0.0);
l.x = abs(l.x);
l.xy = rot2(0.55 - sAir * 0.5 + 0.08 * sin(uTime * 3.0 + eLook.x * 5.0)) * l.xy;
vec3 lr = vec3(0.17, 0.035, 0.095);
float leaf = sdEllipsoid(l - vec3(0.15, 0.0, 0.0), lr);
leaf = min(leaf, stem);
if (leaf < d) { d = leaf; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
p.z -= sLunge; p.y -= sHop;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.88; return; }
if (mat > 0.5) {
s.albedo = eColB; s.cover = 0.84; s.wrap = 0.4;
s.ink = penLine(p.z) * 0.7;
return;
}
vec3 f = p - vec3(0.0, 0.33 * sSq + 0.03, 0.0);
float belly = smoothstep(0.02, -0.16, f.y) * step(0.0, f.z);
s.albedo = eColA; s.cover = mix(0.82, 0.12, belly); s.wrap = 0.35;
if (f.z > 0.0) {
paintEyes(s, f - vec3(0.0, 0.05, 0.0), 0.115, vec2(0.042, 0.06), eLook.x);
if (s.solid < 0.5) {
float lid = penLine(f.y - 0.115) * step(abs(abs(f.x) - 0.115), 0.06);
float mouth = penLine(f.y + 0.03) * step(abs(f.x), 0.03);
s.ink = max(lid, mouth);
}
}
}
`});Tt({id:"puffcap",boundY:.48,boundR:.85,steps:44,glsl:Xn+`
float pTilt, pLean, pBob;
vec3 puffLocal(vec3 p) {
p.y -= pBob;
p.xy = rot2(pTilt) * p.xy;
p.zy = rot2(pLean) * p.zy;
return p;
}
void entPose() {
float mv = ePose.w;
pTilt = sin(ePose.x) * 0.13 * mv;
pBob = abs(cos(ePose.x)) * 0.04 * mv + 0.012 * sin(uTime * 2.0 + eLook.x * 6.0);
pLean = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) pLean = sin(saturate(ePose.z) * PI) * 0.75;
if (ePose.y > 2.5) pLean = -0.35 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
float up = cos(ePose.x) * ePose.w;
float feet = min(length(p - vec3(-0.12, 0.06 + max(up, 0.0) * 0.09, 0.04 + s * 0.12)),
length(p - vec3(0.12, 0.06 + max(-up, 0.0) * 0.09, 0.04 - s * 0.12))) - 0.085;
vec3 q = puffLocal(p);
float body = sdTaper(q, vec3(0.0, 0.14, 0.0), vec3(0.0, 0.42, 0.0), 0.2, 0.165);
vec3 c = q - vec3(0.0, 0.5, 0.0);
float cap = max(length(c * vec3(1.0, 1.4, 1.0)) - 0.46, -c.y - 0.03) * 0.68;
cap = smin(cap, sdTorusY(c, 0.43, 0.05), 0.05);
float arms = min(sdCapsule(q, vec3(-0.19, 0.33, 0.02), vec3(-0.3, 0.24 + 0.05 * s, 0.08), 0.04),
sdCapsule(q, vec3(0.19, 0.33, 0.02), vec3(0.3, 0.24 - 0.05 * s, 0.08), 0.04));
float d = min(body, arms);
mat = 0.0;
if (cap < d) { d = cap; mat = 1.0; }
if (feet < d) { d = feet; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 1.5) { s.albedo = P_TAN; s.cover = 0.7; return; }
vec3 q = puffLocal(p);
if (mat > 0.5) {
vec3 c = q - vec3(0.0, 0.5, 0.0);
float under = step(c.y, 0.005);
float rim = step(c.y, 0.07) * step(0.36, length(c.xz)) * (1.0 - under);
vec2 v = voronoi(c.xz * 4.2 + eLook.x * 20.0);
float spot = smoothstep(0.24, 0.18, v.x) * (1.0 - under) * (1.0 - rim);
s.albedo = mix(eColA, eColB, rim);
s.cover = mix(0.86, 0.0, spot);
s.ink = penLine((v.x - 0.21) / 4.2) * (1.0 - under) * (1.0 - rim) * 0.6;
if (under > 0.5) {
s.albedo = P_TAN; s.cover = 0.4;
s.ink = smoothstep(0.2, 0.0, abs(fract(atan(c.z, c.x) * 3.5) - 0.5)) * 0.5;
}
return;
}
s.albedo = eColC; s.cover = 0.22; s.wrap = 0.3;
vec3 f = q - vec3(0.0, 0.31, 0.0);
if (f.z > 0.0) {
paintEyes(s, f, 0.085, vec2(0.034, 0.05), eLook.x);
if (s.solid < 0.5) {
float brow = penLine(f.y - 0.075 - 0.3 * (abs(f.x) - 0.085)) * step(abs(abs(f.x) - 0.085), 0.055);
float mouth = penLine(f.y + 0.085 + f.x * f.x * 3.0) * step(abs(f.x), 0.04);
s.ink = max(brow, mouth);
}
}
}
`});Tt({id:"bristlehog",boundY:.4,boundR:.95,steps:48,glsl:`
float bBob, bCharge, bNod;
void entPose() {
float mv = ePose.w;
bBob = abs(cos(ePose.x)) * 0.06 * mv + 0.01 * sin(uTime * 2.2 + eLook.x * 6.0);
bCharge = 0.0; bNod = 0.06 * sin(uTime * 1.3 + eLook.x * 9.0) * (1.0 - mv) + 0.09 * sin(ePose.x * 2.0) * mv;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); bCharge = k * 0.3; bNod = -k * 0.25; }
if (ePose.y > 2.5) bCharge = -0.1 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
vec3 lp = p; lp.z -= bCharge * 0.4;
float sx = sign(lp.x), sz = sign(lp.z);
float ph = s * sx * sz;
vec3 hipJ = vec3(0.15 * sx, 0.26 + bBob, 0.2 * sz);
float lifted = max(cos(ePose.x) * sx * sz, 0.0) * ePose.w;
vec3 foot = vec3(0.16 * sx, 0.05 + lifted * 0.13, 0.21 * sz + ph * 0.2);
float legs = sdTaper(lp, hipJ, foot, 0.07, 0.055);
p.z -= bCharge; p.y -= bBob;
vec3 br = vec3(0.25, 0.225, 0.37);
float body = sdEllipsoid(p - vec3(0.0, 0.38, -0.03), br);
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
float head = length(h) - 0.2;
head = smin(head, sdTaper(h, vec3(0.0, -0.03, 0.1), vec3(0.0, -0.06, 0.3), 0.12, 0.085), 0.08);
float ears = length(vec3(abs(h.x) - 0.14, h.y - 0.17, h.z + 0.02)) - 0.06;
float d = smin(body, head, 0.08);
d = min(d, ears);
mat = 0.0;
if (legs < d) { d = legs; mat = 0.0; }
float tusk = sdTaper(vec3(abs(h.x), h.y, h.z), vec3(0.09, -0.1, 0.22), vec3(0.14, 0.0, 0.3), 0.03, 0.01);
if (tusk < d) { d = tusk; mat = 2.0; }
vec3 q = p - vec3(0.0, 0.57, -0.03);
if (abs(q.z) < 0.34) {
float qz = mod(q.z + 0.055, 0.11) - 0.055;
float lift = 0.03 * (1.0 - abs(q.z) / 0.34) - q.z * q.z * 0.5;
vec3 sp = vec3(q.x, q.y - lift + 0.03, qz);
sp.zy = rot2(-0.5) * sp.zy;
float spike = sdConeUp(sp, 0.05, 0.17) * 0.8;
if (spike < d) { d = spike; mat = 1.0; }
}
float tail = sdCapsule(p, vec3(0.0, 0.42, -0.38), vec3(0.0, 0.52 + 0.03 * sin(uTime * 6.0), -0.47), 0.025);
if (tail < d) { d = tail; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.9; return; }
p.z -= bCharge; p.y -= bBob;
float belly = smoothstep(0.34, 0.2, p.y);
float stripe = smoothstep(0.1, 0.04, abs(p.x)) * smoothstep(0.4, 0.5, p.y);
s.albedo = eColA;
s.cover = mix(mix(0.82, 0.98, stripe), 0.12, belly);
s.ink = step(0.72, vnoise(p.xz * 26.0 + p.y * 17.0)) * (1.0 - belly) * 0.5;
s.wrap = 0.25;
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
if (h.z > 0.02) {
float snout = smoothstep(0.1, 0.085, length(vec2(h.x, h.y + 0.06))) * step(0.26, h.z);
if (snout > 0.5) { s.albedo = eColC; s.cover = 0.6; s.ink = 0.0; }
float nostril = smoothstep(0.02, 0.012, length(vec2(abs(h.x) - 0.035, h.y + 0.055))) * step(0.3, h.z);
vec2 e = vec2(abs(h.x) - 0.105, h.y - 0.055);
float eye = smoothstep(0.034, 0.026, length(e));
float glint = smoothstep(0.014, 0.008, length(vec2(h.x - sign(h.x) * 0.105 + 0.01, e.y - 0.012)));
if (max(eye, nostril) > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0 - glint * eye; s.solid = 1.0; s.ink = 0.0; }
else s.ink = max(s.ink, penLine(e.y - 0.045 + e.x * 0.5) * step(abs(e.x), 0.055));
}
}
`});Tt({id:"wisp",boundY:.85,boundR:.75,steps:40,glsl:Xn+`
vec3 wCore; float wFlap, wPuff;
void entPose() {
float t = uTime * 2.0 + eLook.x * 6.28;
wCore = vec3(0.04 * sin(t * 0.7), 0.88 + 0.1 * sin(t), 0.0);
wFlap = sin(t * 2.4) * 0.35;
wPuff = 1.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); wCore.z += k * 0.3; wPuff += k * 0.3; }
if (ePose.y > 2.5) wPuff -= 0.25 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 c = p - wCore;
float d = length(c) - 0.22 * wPuff;
float t = uTime * 3.0 + eLook.x * 6.28;
vec3 a = vec3(0.0);
for (int i = 1; i <= 4; i++) {
float fi = float(i);
vec3 b = vec3(0.07 * sin(t - fi * 0.9), -0.15 * fi, -0.06 * fi - 0.08 * ePose.w * fi);
d = smin(d, length(c - b) - (0.17 - 0.036 * fi) * wPuff, 0.12);
}
mat = 0.0;
vec3 f = c; f.x = abs(f.x);
f.xy = rot2(-0.3 + wFlap) * (f.xy - vec2(0.18, 0.0));
vec3 fr = vec3(0.17, 0.035, 0.085);
float fin = sdEllipsoid(f - vec3(0.14, 0.0, 0.0), fr);
if (fin < d) { d = fin; mat = 1.0; }
float halo = sdTorusY(c - vec3(0.0, 0.34 + 0.02 * sin(t), 0.0), 0.15, 0.018);
if (halo < d) { d = halo; mat = 2.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 c = p - wCore;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.9; return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.72; s.wrap = 0.6; s.ink = penLine(c.z) * 0.5; return; }
float fall = smoothstep(-0.6, 0.15, c.y);
s.albedo = mix(eColB, eColA, fall);
s.cover = mix(0.7, 0.06, fall);
s.glow = fall * 0.6;
s.wrap = 0.8;
if (c.z > 0.0 && length(c) < 0.3) paintEyes(s, c - vec3(0.0, 0.02, 0.0), 0.085, vec2(0.032, 0.055), eLook.x);
}
`});Tt({id:"cragling",boundY:.65,boundR:1.05,steps:52,glsl:`
const vec3 CRAG_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, -0.9, 0.31));
float lump(vec3 c, float r, float seed) {
float d = length(c) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, CRAG_N[i]) - r * (0.66 + 0.22 * fract(seed * (5.0 + float(i) * 2.7))));
return d - 0.03;
}
vec3 cFistL, cFistR; float cBob, cStomp;
void entPose() {
float s = sin(ePose.x) * ePose.w;
cBob = abs(cos(ePose.x)) * 0.05 * ePose.w + 0.012 * sin(uTime * 1.6 + eLook.x * 6.0);
cStomp = s;
cFistL = vec3(-0.5, 0.4 + cBob, 0.08 - s * 0.2);
cFistR = vec3(0.5, 0.4 + cBob, 0.08 + s * 0.2);
if (ePose.y > 0.5 && ePose.y < 1.5) {
float up = smoothstep(0.0, 0.4, ePose.z), down = smoothstep(0.4, 0.58, ePose.z), rec = smoothstep(0.7, 1.0, ePose.z);
vec3 hi = vec3(0.3, 1.25, 0.1), lo = vec3(0.26, 0.2, 0.62);
vec3 tgt = mix(mix(cFistR, hi, up), lo, down);
tgt = mix(tgt, cFistR, rec);
cFistR = tgt; cFistL = tgt * vec3(-1.0, 1.0, 1.0);
}
if (ePose.y > 2.5) cBob -= 0.06 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
mat = 0.0;
float d = lump(p - vec3(0.0, 0.55 + cBob, 0.0), 0.44, eLook.x);
d = min(d, lump(p - vec3(0.0, 1.02 + cBob, 0.06), 0.25, eLook.x + 0.31));
vec3 fl = p - cFistL; fl.xz = fl.zx;
d = min(d, lump(fl, 0.21, eLook.x + 0.53));
d = min(d, lump(p - cFistR, 0.21, eLook.x + 0.71));
vec3 lg = vec3(abs(p.x) - 0.17, p.y - 0.12 - max(cStomp * sign(p.x), 0.0) * 0.08, p.z - cStomp * sign(p.x) * 0.1);
d = min(d, sdRoundBox(lg, vec3(0.11, 0.12, 0.13), 0.04));
return d * 0.92;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec2 pv = pavers(p.xy * 3.4 + p.z * 2.3 + eLook.x * 20.0);
s.albedo = eColA;
s.cover = mix(0.5, 0.82, pv.y);
s.ink = penLine(0.5 * pv.x / 3.4) * 0.8;
float fist = step(min(length(p - cFistL), length(p - cFistR)), 0.3);
if (fist > 0.5) { s.albedo = eColB; s.cover = mix(0.7, 0.92, pv.y); }
float moss = smoothstep(0.75, 0.85, p.y - cBob) * step(p.y - cBob, 0.92) * step(0.45, vnoise(p.xz * 9.0));
if (moss > 0.5 && fist < 0.5) { s.albedo = P_SAGE; s.cover = 0.8; s.ink *= 0.4; }
vec3 f = p - vec3(0.0, 1.03 + cBob, 0.06);
if (f.z > 0.1) {
vec2 e = vec2(abs(f.x) - 0.09, f.y - 0.02);
float socket = smoothstep(0.055, 0.045, length(e * vec2(1.0, 1.4)));
float pupil = smoothstep(0.024, 0.016, length(e));
if (socket > 0.5) { s.albedo = eColB; s.cover = 0.9; s.ink = 0.0; }
if (pupil > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
}
}
`});Tt({id:"shellsnap",boundY:.25,boundR:.85,steps:48,glsl:`
float cSway, cSnap, cBob;
void entPose() {
cSway = sin(ePose.x * 2.0) * 0.03 * ePose.w;
cBob = 0.012 * sin(uTime * 2.6 + eLook.x * 6.0) + abs(sin(ePose.x * 2.0)) * 0.02 * ePose.w;
cSnap = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) cSnap = sin(saturate(ePose.z) * PI);
if (ePose.y > 2.5) cBob -= 0.05 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(cSway, cBob, 0.0);
vec3 sr = vec3(0.37, 0.17, 0.29);
float shell = sdEllipsoid(q - vec3(0.0, 0.24, 0.0), sr);
shell = max(shell, 0.17 - q.y) ;
float under = sdEllipsoid(q - vec3(0.0, 0.2, 0.0), vec3(0.33, 0.1, 0.25));
float d = min(shell, under);
mat = shell < under ? 0.0 : 2.0;
vec3 a = vec3(abs(q.x), q.y, q.z);
float sgn = sign(q.x);
float legs = 1e3;
for (int i = 0; i < 3; i++) {
float z = -0.16 + 0.14 * float(i);
float ph = sin(ePose.x * 2.0 + float(i) * 2.1 + sgn * 1.2) * ePose.w;
vec3 knee = vec3(0.44, 0.24 + max(ph, 0.0) * 0.06, z * 1.3);
vec3 tip = vec3(0.56, 0.0 + max(ph, 0.0) * 0.07 - cBob, z * 1.6 + ph * 0.05);
legs = min(legs, min(sdCapsule(a, vec3(0.28, 0.2, z), knee, 0.035), sdTaper(a, knee, tip, 0.032, 0.015)));
}
if (legs < d) { d = legs; mat = 2.0; }
vec3 cl = vec3(0.38 - 0.1 * cSnap, 0.24 + 0.14 * cSnap, 0.3 + 0.22 * cSnap);
float arm = sdCapsule(a, vec3(0.26, 0.2, 0.18), cl, 0.045);
vec3 cq = a - cl;
float claw = length(cq * vec3(1.0, 1.15, 0.85)) - 0.13;
claw = max(claw, -sdBox(cq - vec3(0.0, 0.0, 0.12), vec3(0.2, 0.02 + 0.03 * (1.0 - cSnap), 0.1)));
claw = min(claw, arm);
if (claw < d) { d = claw; mat = 1.0; }
float stalk = sdCapsule(a, vec3(0.09, 0.3, 0.22), vec3(0.1, 0.46, 0.26), 0.022);
float eye = length(a - vec3(0.1, 0.48, 0.26)) - 0.055;
if (stalk < d) { d = stalk; mat = 2.0; }
if (eye < d) { d = eye; mat = 3.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(cSway, cBob, 0.0);
if (mat > 2.5) {
s.albedo = P_CREAM; s.cover = 0.06;
vec3 e = vec3(abs(q.x), q.y, q.z) - vec3(0.1, 0.48, 0.26);
if (length(e.xy - vec2(0.0, 0.005)) < 0.03 && e.z > 0.0) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
return;
}
if (mat > 1.5) { s.albedo = eColC; s.cover = mix(0.7, 0.15, step(q.y, 0.2) * step(length(q.xz), 0.3)); return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.88; return; }
float r = length(q.xz / vec2(0.37, 0.29));
vec2 v = voronoi(q.xz * 9.0 + eLook.x * 20.0);
float freckle = smoothstep(0.16, 0.1, v.x) * step(0.5, v.y);
s.albedo = eColA;
s.cover = mix(mix(0.78, 0.92, smoothstep(0.5, 1.0, r)), 0.0, freckle);
s.ink = penLine((abs(fract(r * 2.5) - 0.5)) / 2.5 * 0.3) * 0.6;
}
`});Tt({id:"drop",boundY:.32,boundR:.42,steps:36,glsl:`
float dBob; mat2 dSpin;
void entPose() {
dBob = 0.2 + 0.05 * sin(uTime * 2.6 + eLook.x * 6.28) + ePose.w;
dSpin = rot2(uTime * 1.8 + eLook.x * 6.28);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
mat = 0.0;
if (eExtra < 0.5) {
float c1 = max(length(q.xy) - 0.14, abs(q.z) - 0.025);
float c2 = max(length(q.xy - vec2(0.12, -0.06)) - 0.11, abs(q.z + 0.07) - 0.022);
return min(c1, c2) - 0.008;
}
if (eExtra < 1.5) {
float sack = length(q * vec3(1.0, 1.15, 1.0) + vec3(0.0, 0.02, 0.0)) - 0.15;
float neck = sdCapsule(q, vec3(0.0, 0.1, 0.0), vec3(0.0, 0.19, 0.0), 0.05);
float tie = sdTorusY(q - vec3(0.0, 0.13, 0.0), 0.055, 0.016);
float d = smin(sack, neck, 0.05);
if (tie < d) { d = tie; mat = 1.0; }
return d;
}
if (eExtra < 2.5) {
float flask = length(q + vec3(0.0, 0.03, 0.0)) - 0.13;
float neck = sdCylinder(q - vec3(0.0, 0.06, 0.0), 0.045, 0.1);
float cork = sdCylinder(q - vec3(0.0, 0.16, 0.0), 0.05, 0.04);
float d = smin(flask, neck, 0.03);
if (cork < d) { d = cork; mat = 1.0; }
return d;
}
if (eExtra > 3.5) {
if (eExtra < 4.5) {
float blade = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.034, 0.19, 0.011)) - 0.006;
blade = max(blade, q.y - 0.27 + abs(q.x) * 1.4);
float guard = sdBox(q - vec3(0.0, -0.12, 0.0), vec3(0.1, 0.018, 0.025));
float grip = sdCapsule(q, vec3(0.0, -0.14, 0.0), vec3(0.0, -0.24, 0.0), 0.022);
float pommel = length(q - vec3(0.0, -0.26, 0.0)) - 0.032;
float hilt = min(min(guard, grip), pommel);
if (hilt < blade) mat = 1.0;
return min(blade, hilt);
}
if (eExtra < 5.5) {
float shaft = sdCapsule(q, vec3(-0.06, -0.26, 0.0), vec3(0.05, 0.22, 0.0), 0.024);
float head = length(q - vec3(0.06, 0.26, 0.0)) - 0.06;
if (head < shaft) mat = 1.0;
return min(shaft, head);
}
if (eExtra < 6.5) {
float body = sdRoundBox(q - vec3(0.0, -0.01, 0.0), vec3(0.11, 0.15, 0.04), 0.03);
float arms = min(sdCapsule(q, vec3(-0.1, 0.1, 0.0), vec3(-0.19, -0.03, 0.0), 0.04), sdCapsule(q, vec3(0.1, 0.1, 0.0), vec3(0.19, -0.03, 0.0), 0.04));
float collar = sdTorusY(q - vec3(0.0, 0.14, 0.0), 0.05, 0.018);
if (collar < min(body, arms)) mat = 1.0;
return min(min(body, arms), collar);
}
if (eExtra < 7.5) {
float band = length(vec2(length(q.xy) - 0.1, q.z)) - 0.022;
float stone = length(q - vec3(0.0, 0.12, 0.0)) - 0.045;
if (stone < band) mat = 1.0;
return min(band, stone);
}
float disc = max(length(q.xy) - 0.17, abs(q.z) - 0.025) - 0.01;
float boss = length(q - vec3(0.0, 0.0, 0.03)) - 0.045;
if (boss < disc) mat = 1.0;
return min(disc, boss);
}
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
return max(hx - 0.12 + abs(q.y) * 0.7, abs(q.y) - 0.17) * 0.8;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
if (eExtra < 0.5) {
s.albedo = P_SUN; s.cover = 0.85;
s.ink = penLine(length(q.xy) - 0.095) * 0.6;
} else if (eExtra < 1.5) {
s.albedo = mat > 0.5 ? P_BRICK : P_TAN; s.cover = mat > 0.5 ? 0.9 : 0.7;
} else if (eExtra < 2.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : mix(0.06, 0.88, step(q.y, 0.0));
s.ink = mat > 0.5 ? 0.0 : penLine(q.y) * 0.7;
} else if (eExtra > 3.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : 0.7;
if (eExtra < 4.5 && mat < 0.5) { s.albedo = mix(P_SLATE, eColA, 0.6); s.cover = 0.35; }
if (eExtra > 6.5 && eExtra < 7.5 && mat > 0.5) { s.albedo = eColA; s.cover = 0.9; s.glow = 0.3; }
} else {
s.albedo = eColA; s.cover = mix(0.85, 0.15, step(0.0, q.x * 0.6 + q.y));
s.glow = 0.25;
}
}
`});Tt({id:"arrow",boundY:0,boundR:.4,steps:40,glsl:`
mat2 aTilt;
void entPose() { aTilt = rot2(-ePose.x); }
float entMap(vec3 p, out float mat) {
vec3 q = p;
q.yz = aTilt * q.yz;
float shaft = sdCapsule(q, vec3(0.0, 0.0, -0.3), vec3(0.0, 0.0, 0.2), 0.017);
vec3 h = q - vec3(0.0, 0.0, 0.18);
float head = max(length(h.xy) - 0.052 * (1.0 - h.z / 0.15), max(-h.z, h.z - 0.15)) * 0.8;
vec3 f = q - vec3(0.0, 0.0, -0.24);
float sweep = 0.5 * clamp(f.z + 0.07, 0.0, 0.14);
float fl = min(sdBox(f, vec3(0.05 - sweep, 0.004, 0.07)), sdBox(f, vec3(0.004, 0.05 - sweep, 0.07)));
mat = 0.0;
float d = shaft;
if (head < d) { d = head; mat = 1.0; }
if (fl < d) { d = fl; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.75; }
else if (mat < 1.5) { s.albedo = P_SLATE; s.cover = 0.25; }
else { s.albedo = eColA; s.cover = 0.9; }
}
`});const Na={dims:[90,97,91],cube:384,file:"static/cyborg-head"};let It=null;const g0=s=>new Promise((e,t)=>{const a=new Image;a.onload=()=>e(a),a.onerror=()=>t(new Error(`Could not load ${s}`)),a.src=s});async function v0(s){const[t,a]=await Promise.all([fetch(`./${Na.file}.bin`).then(d=>{if(!d.ok)throw new Error(`head ${d.status}`);return d.arrayBuffer()}),g0(`./${Na.file}.jpg`)]),[o,n,i]=Na.dims;if(t.byteLength!==o*n*i)throw new Error("head volume has the wrong size");s.bindTexture(s.TEXTURE_3D,It.sdf),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage3D(s.TEXTURE_3D,0,s.R8,o,n,i,0,s.RED,s.UNSIGNED_BYTE,new Uint8Array(t)),s.pixelStorei(s.UNPACK_ALIGNMENT,4);const r=Na.cube,l=document.createElement("canvas");l.width=r*6,l.height=r;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0),s.bindTexture(s.TEXTURE_CUBE_MAP,It.col);for(let d=0;d<6;d++){const p=new Uint8Array(c.getImageData(d*r,0,r,r).data.buffer);s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,s.RGBA,r,r,0,s.RGBA,s.UNSIGNED_BYTE,p)}s.generateMipmap(s.TEXTURE_CUBE_MAP),s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),It.ready=1}function y0(s){if(It)return;const e=s.createTexture();s.bindTexture(s.TEXTURE_3D,e),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MAG_FILTER,s.LINEAR);for(const a of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T,s.TEXTURE_WRAP_R])s.texParameteri(s.TEXTURE_3D,a,s.CLAMP_TO_EDGE);s.texImage3D(s.TEXTURE_3D,0,s.R8,1,1,1,0,s.RED,s.UNSIGNED_BYTE,new Uint8Array([255]));const t=s.createTexture();s.bindTexture(s.TEXTURE_CUBE_MAP,t);for(let a=0;a<6;a++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,new Uint8Array([70,56,50,255]));s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAG_FILTER,s.LINEAR),It={sdf:e,col:t,ready:0},v0(s).catch(a=>console.warn("Cyborg head unavailable:",a))}function b0(s,e){It&&(s.tex("uHeadSdf",It.sdf,e.TEXTURE_3D).tex("uHeadCol",It.col,e.TEXTURE_CUBE_MAP),s.set("uHeadReady",It.ready))}Tt({id:"cyborg",boundY:.82,boundR:1.12,steps:84,again:0,init:y0,bind:b0,glsl:`
${fl}
uniform highp sampler3D uHeadSdf;
uniform samplerCube uHeadCol;
uniform float uHeadReady;
const vec3 HEAD_LO = vec3(-0.41336, -0.44391, -0.42063);
const vec3 HEAD_HI = vec3(0.42364, 0.45819, 0.42567);
const vec3 HEAD_LENS = vec3(0.1157, -0.0279, 0.289);
const vec3 HEAD_EYE = vec3(0.0, 0.02, -0.02);
const float HEAD_RANGE = 0.06;
const float HEAD_K = 0.88;
const vec3 CY_GLOW = vec3(0.36, 0.92, 1.0);
const vec3 CY_PLATE = vec3(0.9, 0.91, 0.94);
const vec3 CY_SUIT = vec3(0.19, 0.2, 0.26);
const vec3 CY_METAL = vec3(0.34, 0.36, 0.44);
vec3 cShL, cShR, cElL, cElR, cHipL, cHipR, cKnL, cKnR, cAim, cMuzzle, cHeadAt, cBadge;
float cGlow;
vec3 joint(vec3 a, vec3 b, float la, float lb, vec3 pole) {
vec3 ab = b - a;
float len = max(length(ab), 1e-3);
vec3 dir = ab / len;
float d = min(len, la + lb - 1e-3);
float x = (la * la - lb * lb + d * d) / (2.0 * d);
float h = sqrt(max(la * la - x * x, 0.0));
return a + dir * x + normalize(pole - dir * dot(pole, dir) + 1e-4) * h;
}
void entPose() {
gCannon = true;
basePose();
cShL = hChest + vec3(-0.25, 0.06, -0.01);
cShR = hChest + vec3(0.25, 0.06, -0.01);
cElL = joint(cShL, hHandL, 0.17, 0.18, vec3(-0.35, -0.2, -1.0));
cElR = joint(cShR, hHandR, 0.17, 0.18, vec3(0.35, -0.2, -1.0));
cHipL = hHip + vec3(-0.1, -0.03, 0.0);
cHipR = hHip + vec3(0.1, -0.03, 0.0);
cKnL = joint(cHipL, hFootL + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cKnR = joint(cHipR, hFootR + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cAim = normalize(hHandR - cElR);
cMuzzle = hHandR + cAim * 0.14;
cHeadAt = hHead + vec3(0.0, 0.03, 0.0);
cBadge = hChest + vec3(0.0, 0.0, 0.152);
cGlow = 0.6 + 0.4 * hDraw;
}
float headMap(vec3 p) {
vec3 q = (p - cHeadAt) / HEAD_K;
if (uHeadReady < 0.5) return (length(q - vec3(0.0, 0.0, 0.03)) - 0.31) * HEAD_K;
float box = sdBox(q - (HEAD_LO + HEAD_HI) * 0.5, (HEAD_HI - HEAD_LO) * 0.5);
if (box > 0.0) return (box + 0.036) * HEAD_K;
float s = texture(uHeadSdf, (q - HEAD_LO) / (HEAD_HI - HEAD_LO)).r;
return (s - 0.5) * 2.0 * HEAD_RANGE * HEAD_K;
}
float entMap(vec3 p, out float mat) {
float d = headMap(p);
mat = 0.0;
float suit = sdCapsule(p, hChest + vec3(0.0, 0.06, -0.01), cHeadAt + vec3(0.0, -0.22, -0.05), 0.072);
suit = min(suit, sdTaper(p, hHip + vec3(0.0, 0.06, 0.0), hChest + vec3(0.0, -0.1, 0.0), 0.125, 0.15));
suit = min(suit, min(sdCapsule(p, cShL, cElL, 0.05), sdCapsule(p, cShR, cElR, 0.05)));
suit = min(suit, min(length(p - cElL) - 0.058, length(p - cElR) - 0.058));
suit = min(suit, min(sdCapsule(p, cHipL, cKnL, 0.058), sdCapsule(p, cHipR, cKnR, 0.058)));
if (suit < d) { d = suit; mat = 2.0; }
float plate = sdEllipsoid(p - hChest - vec3(0.0, -0.005, 0.005), vec3(0.235, 0.18, 0.158));
plate = min(plate, sdEllipsoid(p - hHip - vec3(0.0, 0.02, 0.0), vec3(0.168, 0.092, 0.132)));
vec3 pl = p - cShL - vec3(-0.035, 0.035, 0.0), pr = p - cShR - vec3(0.035, 0.035, 0.0);
plate = min(plate, max(min(sdEllipsoid(pl, vec3(0.125, 0.092, 0.125)), sdEllipsoid(pr, vec3(0.125, 0.092, 0.125))), hChest.y - 0.05 - p.y));
vec3 fl = normalize(hHandL - cElL);
plate = min(plate, sdTaper(p, cElL + fl * 0.03, hHandL - fl * 0.02, 0.06, 0.068));
plate = min(plate, min(sdTaper(p, cHipL + vec3(0.0, -0.03, 0.012), cKnL, 0.076, 0.064), sdTaper(p, cHipR + vec3(0.0, -0.03, 0.012), cKnR, 0.076, 0.064)));
plate = min(plate, min(sdTaper(p, cKnL, hFootL + vec3(0.0, 0.1, 0.0), 0.064, 0.058), sdTaper(p, cKnR, hFootR + vec3(0.0, 0.1, 0.0), 0.064, 0.058)));
if (plate < d) { d = plate; mat = 1.0; }
vec3 e = p - cBadge;
float badge = max(length(e.xy) - 0.098, abs(e.z) - 0.026) - 0.008;
if (badge < d) { d = badge; mat = 3.0; }
float metal = sdTaper(p, cElR - cAim * 0.02, cMuzzle, 0.082, 0.075);
metal = max(metal, -sdCapsule(p, cMuzzle - cAim * 0.06, cMuzzle + cAim * 0.06, 0.042));
metal = min(metal, length(p - hHandL) - 0.066);
metal = min(metal, min(sdBoot(p, hFootL, cKnL, 0.17), sdBoot(p, hFootR, cKnR, 0.17)));
metal = min(metal, sdTorusY(p - hHip - vec3(0.0, 0.08, 0.0), 0.15, 0.026));
vec3 bp = p - hChest - vec3(0.0, -0.02, -0.17);
metal = min(metal, sdRoundBox(bp, vec3(0.13, 0.15, 0.06), 0.035));
vec2 nz = vec2(abs(bp.x) - 0.075, bp.z);
metal = min(metal, max(length(nz) - 0.038, abs(bp.y + 0.19) - 0.05));
if (metal < d) { d = metal; mat = 5.0; }
float accent = sdTorusY(p - hChest - vec3(0.0, 0.135, -0.005), 0.112, 0.038);
accent = min(accent, min(length(p - cKnL - vec3(0.0, 0.01, 0.05)) - 0.046, length(p - cKnR - vec3(0.0, 0.01, 0.05)) - 0.046));
if (accent < d) { d = accent; mat = 6.0; }
float glow = length(p - cMuzzle + cAim * 0.03) - 0.036;
glow = min(glow, length(p - hHip - vec3(0.0, 0.08, 0.162)) - 0.03);
float burn = 0.05 + 0.16 * eMove + 0.05 * sin(uTime * 37.0 + eLook.x * 11.0);
vec3 fq = vec3(nz.x, bp.y + 0.24, nz.y);
glow = min(glow, sdTaper(fq, vec3(0.0), vec3(0.0, -burn, 0.0), 0.03, 0.006));
if (glow < d) { d = glow; mat = 4.0; }
float lens = length(p - cHeadAt - HEAD_LENS * HEAD_K) - 0.042 * HEAD_K;
if (lens < d) { d = lens; mat = 7.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
vec3 dq = (p - cHeadAt) / HEAD_K - HEAD_EYE;
vec3 d = normalize(dq);
vec3 c = uHeadReady > 0.5 ? texture(uHeadCol, d).rgb : P_TAN;
vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
vec3 t2 = cross(d, t1);
float e = gPen * 0.55 / (HEAD_K * max(length(dq), 0.05));
vec3 gx = texture(uHeadCol, normalize(d + t1 * e)).rgb - texture(uHeadCol, normalize(d - t1 * e)).rgb;
vec3 gy = texture(uHeadCol, normalize(d + t2 * e)).rgb - texture(uHeadCol, normalize(d - t2 * e)).rgb;
float lum = dot(c, vec3(0.3, 0.55, 0.15));
s.albedo = c;
s.cover = mix(0.96, 0.8, smoothstep(0.3, 0.75, lum));
s.solid = 0.62; s.wrap = 0.3; s.occ = 0.4;
s.ink = uHeadReady > 0.5 ? smoothstep(0.42, 0.7, length(gx) + length(gy)) * 0.65 : 0.0;
float lens = smoothstep(0.12, 0.3, min(c.g, c.b) - c.r) * step(0.5, c.b);
if (lens > 0.5) { s.albedo = mix(CY_GLOW, vec3(1.0), 0.3 + 0.3 * cGlow); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0; s.ink *= 0.4; }
} else if (m == 1) {
s.albedo = CY_PLATE; s.cover = 0.2; s.wrap = 0.25;
vec3 c = p - hChest;
bool torso = abs(c.y) < 0.19 && length(c.xz) < 0.26;
if (torso) {
float seam = abs(c.y + 0.115) - 0.006;
if (seam < 0.0 && c.z > 0.04) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = max(penLine(c.y - 0.07) * step(abs(c.x), 0.2) * 0.6, penLine(abs(c.x) - 0.13) * step(0.03, c.z) * step(c.y, 0.07) * 0.5);
}
if (p.y > hChest.y + 0.02 && abs(c.x) > 0.17) {
s.albedo = eColA; s.cover = 0.85;
s.ink = penLine(p.y - hChest.y - 0.1) * 0.7;
}
if (p.y < hHip.y - 0.04) {
vec3 kn = length(p - cKnL) < length(p - cKnR) ? cKnL : cKnR;
float stripe = abs(p.x - kn.x) - 0.011;
if (stripe < 0.0 && p.z > kn.z + 0.03) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = penLine(p.y - kn.y + 0.01) * 0.6;
}
float fore = dot(p - cElL, normalize(hHandL - cElL));
if (length(p - hHandL) < 0.22 && abs(fore - 0.1) < 0.008) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
} else if (m == 2) {
s.albedo = CY_SUIT; s.cover = 0.9;
s.ink = penLine(sin((p.y + p.x * 0.3) * 120.0) * 0.004) * 0.25;
} else if (m == 3) {
vec3 e = p - cBadge;
float r = length(e.xy), ang = atan(e.y, e.x);
vec2 h = abs(rot2(uTime * 0.6) * e.xy);
float hexa = smoothstep(0.007, 0.003, abs(max(dot(h, vec2(0.5, 0.8660254)), h.x) - 0.046));
float ring = smoothstep(0.009, 0.004, abs(r - 0.088));
float ticks = step(0.5, fract(ang / 6.2832 * 12.0 - uTime * 0.4)) * smoothstep(0.006, 0.002, abs(r - 0.069));
float core = smoothstep(0.026, 0.018, r);
float lit = max(max(ring, hexa), max(ticks, core)) * step(0.0, e.z);
s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0;
if (lit > 0.4) { s.albedo = mix(CY_GLOW, vec3(1.0), core * 0.7); s.glow = 0.8 + 0.2 * sin(uTime * 4.0); }
s.ink = penLine(r - 0.104) * 0.9;
} else if (m == 4) {
s.albedo = mix(CY_GLOW, vec3(1.0), 0.3); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
} else if (m == 7) {
vec3 l = p - cHeadAt - HEAD_LENS * HEAD_K;
float r = length(l.xy) / (0.042 * HEAD_K);
s.albedo = mix(vec3(1.0), CY_GLOW, smoothstep(0.2, 0.5, r * (1.1 - 0.25 * cGlow)));
if (r > 0.78) s.albedo = CY_GLOW * 0.8;
s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
s.ink = smoothstep(0.86, 0.94, r) * 0.7;
} else if (m == 5) {
s.albedo = CY_METAL; s.cover = 0.72; s.wrap = 0.2;
float along = dot(p - cElR, cAim);
if (length(p - hHandR) < 0.3) {
s.ink = penLine((fract(along * 12.0) - 0.5) * 0.08) * 0.7;
if (along > length(cMuzzle - cElR) - 0.05) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; s.ink = 0.0; }
}
} else {
s.albedo = eColA; s.cover = 0.86;
}
}
`});const Ci=.3;class x0{constructor(e,t,a={}){this.canvas=e;const{gl:o}=Qc(e);this.gl=o,this.worldTex=new t0(o,t),this.minimap=new m0(this.worldTex),this.worldPass=new o0(o),this.quality=a.lite?"low":"high",this.worldPass.program(this.quality),this.toWarm=null,this.entityPass=new r0(o),this.fxPass=new h0(o),this.post=new p0(o),this.targets={scene:new Bo(o,[{},{filter:"nearest",precise:!0},{},{filter:"nearest",precise:!0}]),edge:new Bo(o,[{}]),ent:new Bo(o,[{},{filter:"nearest"}],!0)},this.vao=o.createVertexArray(),this.leafPal=new Float32Array(Bc.flat()),this.pencil=new Float32Array(4),this.paperAnchor=new Float32Array(3),this.paper={a:null,b:null,mix:0,fade:0,still:0,last:null},this.scale=a.lite?xe.SCALE_LITE:xe.SCALE_START,this.perf={ema:16.7,gpu:0,timer:0,calm:0,futile:0,lastDown:0,hold:0},this.gpuTimer=o.getExtension("EXT_disjoint_timer_query_webgl2"),this.query=null,this.timing=!1,this.size={cssW:1,cssH:1,dpr:1,width:1,height:1},this.frameFn=n=>this.applyFrame(n),this.steady=!1}setWorld(e){this.worldTex.setWorld(e)}resize(e,t,a){const o=this.size;o.cssW=e,o.cssH=t,o.dpr=a,o.width=Math.round(e*a),o.height=Math.round(t*a),(this.canvas.width!==o.width||this.canvas.height!==o.height)&&(this.canvas.width=o.width,this.canvas.height=o.height);const n=Math.round(e*this.scale),i=Math.round(t*this.scale);this.targets.scene.resize(n,i),this.targets.edge.resize(n,i);const r=Math.min(a,xe.ENTITY_DPR_MAX);this.targets.ent.resize(Math.round(e*r),Math.round(t*r))}adapt(e){const t=this.perf;if(e>100||(t.ema+=(e-t.ema)*.08,t.timer+=e,t.timer<700))return;t.timer=0;let a=this.scale;this.gpuTimer?(t.gpu>19&&this.scale<=xe.SCALE_MIN+.001&&(this.quality="low"),t.gpu>13?a-=t.gpu>20?.12:.05:t.gpu>0&&t.gpu<8.5&&(a+=.05)):t.ema>21.5?(t.ema>30&&this.scale<=xe.SCALE_MIN+.001&&(this.quality="low"),t.lastDown&&t.lastDown-t.ema<1?++t.futile>=2&&(a=xe.SCALE_START,t.hold=30):(t.futile=0,a-=.06),t.lastDown=t.ema):t.ema<17.6&&++t.calm>=5&&(a+=.05,t.calm=0,t.lastDown=0),t.hold>0&&(t.hold--,a=this.scale),a=Ie(a,xe.SCALE_MIN,xe.SCALE_MAX),Math.abs(a-this.scale)>.001&&(this.scale=a,this.resize(this.size.cssW,this.size.cssH,this.size.dpr))}warm(){this.toWarm||(this.toWarm=[...Vn.keys()]);const e=this.toWarm.pop();return e?this.entityPass.program(e):this.fxPass.program(),!this.toWarm.length&&!e}beginTiming(){const e=this.gl,t=this.gpuTimer;if(t){if(this.query){if(!e.getQueryParameter(this.query,e.QUERY_RESULT_AVAILABLE))return;if(!e.getParameter(t.GPU_DISJOINT_EXT)){const a=e.getQueryParameter(this.query,e.QUERY_RESULT)/1e6;this.perf.gpu+=(a-this.perf.gpu)*(this.perf.gpu?.15:1)}e.deleteQuery(this.query),this.query=null}this.query=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,this.query),this.timing=!0}}endTiming(){this.timing&&(this.gl.endQuery(this.gpuTimer.TIME_ELAPSED_EXT),this.timing=!1)}applyFrame(e){const t=this.frame,a=t.camera,o=t.env;e.set("uCamPos",a.pos).set("uCamRight",a.right).set("uCamUp",a.up).set("uCamFwd",a.fwd).set("uTanFov",a.tan),e.set("uFocus",t.focus).set("uTime",t.time).set("uReveal",t.reveal),e.set("uSunDir",o.keyDir).set("uSunDisk",o.sunDir).set("uMoonDisk",o.moonDir),e.set("uNight",o.night).set("uGold",o.gold).set("uCloud",o.cloud).set("uWind",o.wind),e.set("uRockCol",o.rockCol).set("uLeafPal",this.leafPal),e.set("uLightPos",t.lightPos).set("uLightCol",t.lightCol).set("uLightCount",t.lightCount),e.set("uPencil",this.pencil).set("uPaperAnchor",this.paperAnchor);const n=this.paper.a,i=this.paper.b||this.paper.a;e.set("uPaperRight",n.right).set("uPaperUp",n.up).set("uPaperFwd",n.fwd),e.set("uPaperRightB",i.right).set("uPaperUpB",i.up).set("uPaperFwdB",i.fwd).set("uPaperMix",this.paper.mix)}holdPaper(e,t){const a=this.paper,o=c=>({right:[...c.right],up:[...c.up],fwd:[...c.fwd]});if(!a.a){a.a=o(e),a.last=[...e.fwd];return}const n=(c,d)=>c[0]*d[0]+c[1]*d[1]+c[2]*d[2],i=(c,d)=>Math.acos(Math.min(1,Math.max(-1,n(c,d)))),r=i(e.fwd,a.last)/Math.max(t,1e-4);if(a.last=[...e.fwd],a.still=r<.03?a.still+t:0,a.b){a.mix+=t/a.fade,a.mix>=1&&(a.a=a.b,a.b=null,a.mix=0);return}const l=Math.max(i(e.fwd,a.a.fwd),i(e.right,a.a.right));if(l>Ci){const c=Math.min(Ci*.6,r*.3),d=l>1e-4?c/l:0,p={right:[0,0,0],up:[0,0,0],fwd:[0,0,0]};for(const v of["right","fwd"]){let x=0;for(let b=0;b<3;b++)p[v][b]=e[v][b]+(e[v][b]-a.a[v][b])*d,x+=p[v][b]**2;x=Math.sqrt(x);for(let b=0;b<3;b++)p[v][b]/=x}const u=p.right,f=p.fwd,m=n(u,f);let g=0;for(let v=0;v<3;v++)u[v]-=f[v]*m,g+=u[v]**2;g=Math.sqrt(g);for(let v=0;v<3;v++)u[v]/=g;p.up=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]],a.b=p,a.mix=0,a.fade=.2}else l>.012&&a.still>.3&&(a.b=o(e),a.mix=0,a.fade=.45)}render(e){const t=this.gl,a=this.targets,o=this.size;this.holdPaper(e.camera,Math.max(0,e.time-(this.lastTime??e.time))),this.lastTime=e.time,this.frame=e,e.dpr=o.dpr,this.pencil[0]=2*e.camera.tan[1]/o.height,this.pencil[1]=4.6*o.dpr,this.pencil[2]=this.steady?0:Math.floor(e.time*6),this.pencil[3]=o.dpr,this.paperAnchor[0]=Math.floor(e.focus[0]/64)*64,this.paperAnchor[2]=Math.floor(e.focus[2]/64)*64,this.beginTiming(),t.bindVertexArray(this.vao),this.worldPass.render(a.scene,e,this.worldTex,this.frameFn,this.quality),this.post.runInk(a,this.frameFn),this.entityPass.render(a.ent,e,e.batches,this.frameFn),this.fxPass.render(a.ent,e,e.fx.data,e.fx.count,a.scene.textures[1]),t.bindVertexArray(this.vao),this.post.runFinal(a,e,o.width,o.height,this.minimap,this.frameFn),this.endTiming()}}const w0=1.5;class k0{constructor(){this.target=[0,0,0],this.yaw=Math.PI*.25,this.pitch=.8,this.distance=15.5,this.goal={yaw:this.yaw,pitch:this.pitch,distance:this.distance},this.fov=xe.FOV*Math.PI/180,this.aspect=1,this.pos=[0,10,10],this.right=[1,0,0],this.up=[0,1,0],this.fwd=[0,0,-1],this.tan=[1,1],this.view=new Float32Array(16),this.proj=new Float32Array(16),this.viewProj=new Float32Array(16),this.shake=0,this.still=!1,this.shift=0,this.portrait=!1}rotate(e,t){this.goal.yaw+=e,this.goal.pitch=Ie(this.goal.pitch+t,.2,1.35)}zoom(e){this.goal.distance=Ie(this.goal.distance*e,7,42)}update(e,t,a,o){this.aspect=a,this.yaw=fa(this.yaw,this.goal.yaw,12,e),this.pitch=Yt(this.pitch,this.goal.pitch,12,e),this.distance=Yt(this.distance,this.goal.distance,8,e);for(let u=0;u<3;u++)this.target[u]=Yt(this.target[u],t[u],9,e);const n=Math.cos(this.pitch),i=Math.sin(this.pitch),r=[Math.sin(this.yaw)*n,i,Math.cos(this.yaw)*n];let l=this.distance;const c=this.portrait?-.25:w0*(1-j(.24,.62,this.pitch)),d=[this.target[0]-this.right[0]*this.shift,this.target[1]+c,this.target[2]-this.right[2]*this.shift];if(this.pos=Ye.add(d,Ye.scale(r,l)),o){const u=o(this.pos[0],this.pos[2])+1.2;this.pos[1]<u&&(this.pos[1]=u)}if(this.shake>0&&!this.still){const u=this.shake*this.shake*.35;this.pos[0]+=(Math.random()-.5)*u,this.pos[1]+=(Math.random()-.5)*u,this.shake=Math.max(0,this.shake-e*2.5)}this.fwd=Ye.norm(Ye.sub(d,this.pos)),this.right=Ye.norm(Ye.cross(this.fwd,[0,1,0])),this.up=Ye.cross(this.right,this.fwd);const p=Math.tan(this.fov/2);this.tan=[p*a,p],Fo.view(this.view,this.pos,this.right,this.up,this.fwd),Fo.perspective(this.proj,this.fov,a,.2,600),Fo.mul(this.viewProj,this.proj,this.view)}ray(e,t){const a=this.right,o=this.up,n=this.fwd;return{origin:this.pos,dir:Ye.norm([n[0]+a[0]*e*this.tan[0]+o[0]*t*this.tan[1],n[1]+a[1]*e*this.tan[0]+o[1]*t*this.tan[1],n[2]+a[2]*e*this.tan[0]+o[2]*t*this.tan[1]])}}project(e,t,a){const o=this.viewProj,n=o[3]*e+o[7]*t+o[11]*a+o[15];return n<=.05?null:{x:(o[0]*e+o[4]*t+o[8]*a+o[12])/n*.5+.5,y:.5-(o[1]*e+o[5]*t+o[9]*a+o[13])/n*.5,w:n}}}class _0{handlers=new Map;on(e,t){let a=this.handlers.get(e);return a||this.handlers.set(e,a=[]),a.push(t),()=>{const o=a.indexOf(t);o>=0&&a.splice(o,1)}}emit(e,...t){const a=this.handlers.get(e);if(!a||!a.length)return;const o=t[0],n=a.length===1?a:a.slice();for(let i=0;i<n.length;i++)try{n[i](o)}catch(r){console.error(`Listener for "${e}" failed:`,r)}}}const Ei=["A","B","X","Y","LB","RB","LT","RT","Back","Start","LS","RS","Up","Down","Left","Right"],Vt={moveUp:{label:"向前走",group:"Movement"},moveDown:{label:"向后退",group:"Movement"},moveLeft:{label:"向左走",group:"Movement"},moveRight:{label:"向右走",group:"Movement"},evade:{label:"闪避",group:"Movement"},interact:{label:"攻击、交谈、使用",group:"Movement"},slot1:{label:"技能槽 1（主技能）",group:"Combat",mouse:!0},slot2:{label:"技能槽 2",group:"Combat",mouse:!0},slot3:{label:"技能槽 3",group:"Combat",mouse:!0},slot4:{label:"技能槽 4",group:"Combat",mouse:!0},slot5:{label:"技能槽 5",group:"Combat",mouse:!0},slot6:{label:"技能槽 6",group:"Combat",mouse:!0},potion:{label:"饮用药剂",group:"Combat"},nextTarget:{label:"切换目标",group:"Combat"},standStill:{label:"原地站立（原地攻击）",group:"Combat"},camLeft:{label:"视角左转",group:"Camera"},camRight:{label:"视角右转",group:"Camera"},camUp:{label:"视角上抬",group:"Camera"},camDown:{label:"视角下压",group:"Camera"},zoomIn:{label:"拉近视角",group:"Camera"},zoomOut:{label:"拉远视角",group:"Camera"},inventory:{label:"背包",group:"Interface"},character:{label:"角色",group:"Interface"},skills:{label:"技能树",group:"Interface"},map:{label:"地图与路石",group:"Interface"},journal:{label:"任务日志",group:"Interface"},view:{label:"操作说明",group:"Interface"},showLabels:{label:"显示全部物品名（按住）",group:"Interface"},menu:{label:"菜单／关闭",group:"Interface"}},jo=Object.keys(Vt),Gn={moveUp:["KeyW","ArrowUp"],moveDown:["KeyS","ArrowDown"],moveLeft:["KeyA","ArrowLeft"],moveRight:["KeyD","ArrowRight"],evade:["Space",null],interact:["KeyF",null],slot1:["Mouse0",null],slot2:["Mouse2",null],slot3:["Digit1",null],slot4:["Digit2",null],slot5:["Digit3",null],slot6:["Digit4",null],potion:["KeyR",null],nextTarget:["Tab",null],standStill:["ShiftLeft",null],camLeft:["KeyQ",null],camRight:["KeyE",null],camUp:[null,null],camDown:[null,null],zoomIn:["Equal",null],zoomOut:["Minus",null],inventory:["KeyI","KeyB"],character:["KeyC",null],skills:["KeyK",null],map:["KeyM","KeyT"],journal:["KeyJ",null],view:["KeyV",null],showLabels:["AltLeft",null],menu:["Escape",null]},Yn={moveUp:null,moveDown:null,moveLeft:null,moveRight:null,evade:"LT",interact:"A",slot1:null,slot2:"X",slot3:"Y",slot4:"B",slot5:"RB",slot6:"RT",potion:"LB",nextTarget:"Right",standStill:null,camLeft:null,camRight:null,camUp:null,camDown:null,zoomIn:"Up",zoomOut:"Down",inventory:"Back",character:null,skills:"Left",map:null,journal:null,view:null,showLabels:"RS",menu:"Start"},Ai={Mouse0:"左键",Mouse1:"中键",Mouse2:"右键",Space:"空格",Escape:"Esc",Tab:"Tab",Enter:"Enter",Backquote:"`",ShiftLeft:"Shift",ShiftRight:"右 Shift",ControlLeft:"Ctrl",ControlRight:"右 Ctrl",AltLeft:"Alt",AltRight:"右 Alt",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",CapsLock:"大写锁定"};function na(s){return s?Ai[s]?Ai[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?"小键盘 "+s.slice(6):s:""}function po(s){return s?{Up:"方向键 ↑",Down:"方向键 ↓",Left:"方向键 ←",Right:"方向键 →",Back:"视图键",Start:"菜单键"}[s]??s:""}const qi=10,M0=7,Uo=.2,z0=new Set(["Tab","Enter","NumpadEnter","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class P0{canvas;keys=new Set;pressed=new Set;mouse={x:0,y:0,nx:0,ny:0,inside:!1,left:!1,right:!1};clicks=[];wheel=0;dragX=0;dragY=0;any=!1;down=null;stick={x:0,y:0};acting=!1;pinch=1;touches=new Map;padConnected=!1;padHeld=new Set;padPressed=new Set;padLeft={x:0,y:0};padRight={x:0,y:0};lastDevice="mouse";keyBindings;padBindings;capture=null;constructor(e,t,a){this.canvas=e,this.keyBindings=t,this.padBindings=a;const o=l=>l.target instanceof HTMLElement&&/INPUT|TEXTAREA|SELECT/.test(l.target.tagName)&&l.target.type!=="range"&&l.target.type!=="checkbox",n=l=>{if(!z0.has(l.code))return!1;const c=document.activeElement;return!!c&&c!==document.body&&c!==e&&!!c.closest("#ui, #app")};addEventListener("keydown",l=>{if(this.capture){l.preventDefault();const c=this.capture;this.capture=null,c(l.code,"key");return}o(l)||l.metaKey||l.ctrlKey||n(l)||(this.keys.has(l.code)||this.pressed.add(l.code),this.keys.add(l.code),this.any=!0,this.lastDevice="mouse",/^(Space|Tab|Arrow|Digit|Key|Alt)/.test(l.code)&&l.preventDefault())}),addEventListener("keyup",l=>this.keys.delete(l.code)),addEventListener("blur",()=>this.release());const i=l=>{const c=e.getBoundingClientRect(),d=this.mouse;d.x=l.clientX-c.left,d.y=l.clientY-c.top,d.nx=d.x/c.width*2-1,d.ny=1-d.y/c.height*2};e.addEventListener("pointerdown",l=>{if(this.capture&&l.pointerType!=="touch"){const c=this.capture;this.capture=null,c("Mouse"+l.button,"key");return}i(l);try{e.setPointerCapture(l.pointerId)}catch{}if(this.any=!0,l.pointerType==="touch"){if(this.lastDevice="touch",this.mouse.inside=!1,this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,moved:0,multi:!1}),this.touches.size>1)for(const c of this.touches.values())c.multi=!0;return}this.lastDevice="mouse",this.down={x:l.clientX,y:l.clientY,button:l.button,moved:0,lx:l.clientX,ly:l.clientY},l.button===0?this.mouse.left=!0:this.mouse.right=!0}),e.addEventListener("pointermove",l=>{if(l.pointerType==="touch"){const d=this.touches.get(l.pointerId);if(!d)return;if(this.touches.size===1)d.moved+=Math.abs(l.clientX-d.x)+Math.abs(l.clientY-d.y),d.moved>qi&&(this.dragX+=l.clientX-d.x,this.dragY+=l.clientY-d.y);else if(this.touches.size===2){let p=null;for(const[u,f]of this.touches)u!==l.pointerId&&(p=f);if(p){const u=Math.hypot(d.x-p.x,d.y-p.y),f=Math.hypot(l.clientX-p.x,l.clientY-p.y);u>24&&f>24&&(this.pinch*=u/f)}}d.x=l.clientX,d.y=l.clientY;return}i(l),this.mouse.inside=!0;const c=this.down;c&&(c.moved+=Math.abs(l.clientX-c.lx)+Math.abs(l.clientY-c.ly),c.button!==0&&(this.dragX+=l.clientX-c.lx,this.dragY+=l.clientY-c.ly),c.lx=l.clientX,c.ly=l.clientY)});const r=l=>{if(l.pointerType==="touch"){const d=this.touches.get(l.pointerId);this.touches.delete(l.pointerId),d&&!d.multi&&d.moved<=qi&&l.type==="pointerup"&&(i(l),this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:0,touch:!0}));return}i(l);const c=this.down;c&&c.moved<M0&&(this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:c.button}),c.button!==0&&this.pressed.add("Mouse"+c.button)),this.down=null,this.mouse.left=this.mouse.right=!1};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>this.mouse.inside=!1),e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("wheel",l=>{this.wheel+=Math.sign(l.deltaY),l.preventDefault()},{passive:!1}),addEventListener("gamepadconnected",()=>{this.padConnected=!0}),addEventListener("gamepaddisconnected",()=>{this.padConnected=!!navigator.getGamepads?.().some(Boolean)})}release(){this.keys.clear(),this.touches.clear(),this.mouse.left=this.mouse.right=!1,this.down=null,this.stick.x=this.stick.y=0,this.acting=!1}captureNext(e){this.capture=e}get capturing(){return!!this.capture}held(e){return this.keys.has(e)}steering(){return this.mouse.left&&!!this.down&&this.down.button===0}actionHeld(e){const[t,a]=this.keyBindings[e];if(t&&this.keys.has(t)||a&&this.keys.has(a))return!0;const o=this.padBindings[e];return!!o&&this.padHeld.has(o)}actionHit(e){const[t,a]=this.keyBindings[e];if(t&&this.pressed.has(t)||a&&this.pressed.has(a))return!0;const o=this.padBindings[e];return!!o&&this.padPressed.has(o)}mouseButtonOf(e){for(const t of this.keyBindings[e])if(t&&t.startsWith("Mouse"))return+t.slice(5);return-1}poll(){const e=navigator.getGamepads?navigator.getGamepads():[];let t=null;for(const o of e)if(o&&o.connected&&o.mapping==="standard"){t=o;break}if(!t){for(const o of e)if(o&&o.connected){t=o;break}}if(this.padPressed.clear(),!t){this.padHeld.clear(),this.padLeft.x=this.padLeft.y=this.padRight.x=this.padRight.y=0;return}this.padConnected=!0;for(let o=0;o<Ei.length;o++){const n=t.buttons[o],i=Ei[o],r=!!n&&(n.pressed||n.value>.5);if(r&&!this.padHeld.has(i)&&(this.padPressed.add(i),this.any=!0,this.lastDevice="pad",this.capture)){const l=this.capture;this.capture=null,l(i,"pad"),this.padPressed.delete(i)}r?this.padHeld.add(i):this.padHeld.delete(i)}const a=(o,n,i)=>{const r=Math.hypot(n,i);if(r<Uo){o.x=o.y=0;return}const l=Math.min(1,(r-Uo)/(1-Uo))/r;o.x=n*l,o.y=-i*l,this.lastDevice="pad"};a(this.padLeft,t.axes[0]??0,t.axes[1]??0),a(this.padRight,t.axes[2]??0,t.axes[3]??0)}rumble(e,t){const a=navigator.getGamepads?navigator.getGamepads():[];for(const o of a){const n=o?.vibrationActuator;n?.playEffect&&n.playEffect("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6}).catch(()=>{})}}endFrame(){this.pressed.clear(),this.clicks.length=0,this.wheel=0,this.dragX=0,this.dragY=0,this.pinch=1,this.any=!1}}class pa{s;constructor(e){this.s=e>>>0||2654435769}static hash(e,t=0){let a=(2166136261^t)>>>0;for(let o=0;o<e.length;o++)a^=e.charCodeAt(o),a=Math.imul(a,16777619)>>>0;return a>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}angle(){return this.next()*Math.PI*2}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(const o of e)t+=Math.max(0,o[1]);let a=this.next()*t;for(const o of e)if(a-=Math.max(0,o[1]),a<0)return o[0];return e[e.length-1][0]}shuffle(e){for(let t=e.length-1;t>0;t--){const a=Math.floor(this.next()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}uid(e=""){const t=Math.floor(this.next()*4294967295).toString(36),a=Math.floor(this.next()*4294967295).toString(36);return e+t+a}}const Ko={version:1,autoPickup:!0,pauseOnMenu:!0,confirmValuable:!0,damageNumbers:"all",damageNumberScale:1,enemyBars:"combat",lootLabels:"magic",aimAssist:.6,uiScale:1,textScale:1,font:"hand",highContrast:!1,colorVision:"none",dangerColor:"mustard",telegraphScale:1,hudOpacity:1,reducedMotion:"system",screenShake:1,hitStop:!0,flashes:!0,steadyLines:!1,smoothFigures:!1,captions:!1,threatIndicators:!0,monoAudio:!1,gameSpeed:1,toastSeconds:1,volMaster:.9,volMusic:.7,volSfx:1,volAmbience:.8,volUi:.8,muteUnfocused:!0,keys:Gn,pad:Yn,camSensitivity:1,invertCamX:!1,invertCamY:!1,vibration:!0,autoAttack:!0,quality:"auto",fpsCap:0,showFps:!1},ul="brushwild.settings.v1";function S0(s=globalThis.localStorage??null){let e={};try{e=JSON.parse(s?.getItem(ul)??"{}")??{}}catch{e={}}const t={...Ko};for(const a of Object.keys(Ko)){const o=e[a];o!==void 0&&typeof o==typeof Ko[a]&&(t[a]=o)}return t.keys={...Gn,...e.keys??{}},t.pad={...Yn,...e.pad??{}},t}function T0(s,e=globalThis.localStorage??null){try{e?.setItem(ul,JSON.stringify(s))}catch{}}function pl(s){return s.reducedMotion==="on"?!0:s.reducedMotion==="off"?!1:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}const ys={none:{common:"#7a5f48",magic:"#3f64b3",rare:"#b8860b",legendary:"#c8561a",unique:"#8a5a2b"},protanopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#b89b0b",legendary:"#e07b00",unique:"#6b5aa8"},deuteranopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#c2a10f",legendary:"#d26a00",unique:"#7a52b0"},tritanopia:{common:"#7a5f48",magic:"#0f7f8a",rare:"#c2185b",legendary:"#d84315",unique:"#5d4037"}},ml={mustard:[226/255,176/255,52/255],magenta:[.86,.2,.62],white:[.97,.96,.92]},ht=(s,e)=>Math.atan2(-s,e),Vo=s=>[-Math.sin(s),Math.cos(s)],Li=s=>s.map(e=>e.map(t=>t/255));let Xo=1;const C0=()=>(Xo=Xo*16807%2147483647,Xo/2147483647);function ma(s,e){return{id:0,kind:s,archetype:e,x:0,y:0,z:0,yaw:0,scale:1,grow:1,radius:.4,height:1.4,move:0,walk:0,action:0,actionT:0,actionDur:.4,flash:0,shade:1,seed:C0(),colors:[[1,1,1],[1,1,1],[1,1,1]],extra:0,lift:0,ghost:!1,hover:!1,dead:!1,gone:!1,name:"",level:1}}class E0{list=[];byId=new Map;nextId=1;add(e){return e.id=this.nextId++,this.list.push(e),this.byId.set(e.id,e),e}sweep(){const e=this.list;let t=0;for(let a=0;a<e.length;a++){const o=e[a];o.gone?this.byId.delete(o.id):e[t++]=o}e.length=t}clear(e){for(const t of this.list)e(t)||(t.gone=!0);this.sweep()}nearest(e,t,a,o,n){let i=null,r=o;for(const l of this.list){if(l.kind!==e||l.dead)continue;const c=l;if(n&&!n(c))continue;const d=Math.hypot(l.x-t,l.z-a);d<r&&(r=d,i=c)}return i}}function A0(){return{hour:12,night:0,gold:0,cloud:.36,wind:[.8,.45],keyDir:[.4,.8,.3],sunDir:[.4,.8,.3],moonDir:[-.4,.6,-.3],rockCol:[.59,.56,.52]}}function q0(s,e,t){s.hour=e;const a=(e-5.5)/15,o=a*Math.PI,n=a>=0&&a<=1;s.sunDir=Ye.norm([Math.cos(o)*.9,n?Math.sin(o)*1.05:-.3,n?.42*Math.cos(o*.5)+.2:.4]);const i=n?s.sunDir[1]:-.3,r=(e+24-20.5)%24/9;s.moonDir=Ye.norm([-Math.cos(r*Math.PI)*.8,Math.max(.08,Math.sin(r*Math.PI))*.9+.2,-.45]),s.night=1-j(-.08,.12,i),s.gold=(1-j(.1,.5,i))*(1-s.night);const l=s.night>.5?s.moonDir:s.sunDir;return s.keyDir=Ye.norm([l[0],Math.max(l[1],.34),l[2]]),s.rockCol=t,s}const Go=900,Ee=(s,e,t)=>[s/255,e/255,t/255],oe={GOLD:Ee(244,190,62),WHITE:Ee(232,226,212),DUST:Ee(226,188,130),SKY:Ee(136,180,216),LEAFY:Ee(116,168,90),RED:Ee(214,70,52),FLAME:Ee(240,158,74),FROST:Ee(150,196,226),INK:Ee(74,77,94),POISON:Ee(132,170,80)},{GOLD:mt,WHITE:Pe,DUST:ao,SKY:ct,LEAFY:bn,RED:xn,FLAME:wn,FROST:L0,INK:mo,POISON:R0}=oe,ee={CYAN:Ee(92,226,255),MAGENTA:Ee(236,96,214),VOID:Ee(150,104,255),WHITE:Ee(244,250,255)},{CYAN:je,MAGENTA:os,VOID:Ps}=ee,Ri={rally:mt,laststand:xn,bloodrage:xn,haste:Pe,hawkeye:ct,unstoppable:mt,thorns:ao,overflow:ct,ambush:mo,poised:Pe,mending:bn},We={physical:Pe,fire:wn,frost:L0,storm:mt,poison:R0,shadow:mo},$0=s=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255];class I0{data=new Float32Array(Go*oa);count=0;pool=[];live=[];lights=[];ambientTimer=0;auraTimer=0;barrierMark=null;T;game;constructor(e){this.game=e;const t=["mote","leaf","spark","burst","slash","ring","orb","puff","heal","mark","click","beam","zone","lane","cloud","ripple","streak","laser","arc","sigil","vortex","hex","bit","shock"];this.T=Object.fromEntries(t.map(a=>[a,l0(a)])),this.wire()}get danger(){return ml[this.game.settings.dangerColor]}rarityPencil(e){return $0(ys[this.game.settings.colorVision][e])}spawn(e,t,a,o,n={}){if(this.live.length>=Go)return null;const i=this.pool.pop()??{};return i.type=this.T[e],i.x=t,i.y=a,i.z=o,i.vx=n.vx??0,i.vy=n.vy??0,i.vz=n.vz??0,i.size=n.size??.3,i.grow=n.grow??0,i.life=0,i.max=n.life??.5,i.color=n.color??Pe,i.alpha=n.alpha??1,i.gravity=n.gravity??0,i.drag=n.drag??0,i.rot=n.rot??0,i.spin=n.spin??0,i.ground=n.axial?2:n.ground?1:0,i.aspect=n.aspect??1,i.tilt=n.tilt??0,i.follow=n.follow??null,i.dy=n.dy??0,i.hold=n.hold??!1,i.seed=Math.random(),i.sway=n.sway??0,this.live.push(i),i}release(e){e&&(e.hold=!1,e.life=Math.max(e.life,.6))}light(e,t,a,o,n=.25){this.lights.push({x:e,y:t,z:a,r:o,life:n,max:n})}update(e){const t=this.live;let a=0;for(let n=0;n<t.length;n++){const i=t[n];if(i.hold||(i.life+=e/i.max),i.life>=1||i.follow&&i.follow.gone){this.pool.push(i);continue}if(i.follow)i.x=i.follow.x,i.y=i.follow.y+i.dy,i.z=i.follow.z;else{if(i.vy-=i.gravity*e,i.drag){const r=Math.exp(-i.drag*e);i.vx*=r,i.vy*=r,i.vz*=r}i.x+=(i.vx+Math.sin(i.life*9+i.seed*30)*i.sway)*e,i.y+=i.vy*e,i.z+=i.vz*e}i.size+=i.grow*e,i.rot+=i.spin*e,t[a++]=i}t.length=a;let o=0;for(const n of this.lights)n.life-=e,n.life>0&&(this.lights[o++]=n);this.lights.length=o,this.ambient(e),this.hero(e)}hero(e){const t=this.game,a=t.player;if(a){if(a.barrier>0&&!a.dead?this.barrierMark||(this.barrierMark=this.spawn("mark",a.x,a.y+.1,a.z,{size:1.45,color:ct,ground:!0,hold:!0,follow:a,dy:.1,alpha:1.2})):this.barrierMark&&(this.release(this.barrierMark),this.barrierMark=null),(this.auraTimer-=e)<=0&&!a.dead){this.auraTimer=.75;const o=a.statuses.find(n=>Ri[n.id]);o&&this.spawn("ring",a.x,a.y+.08,a.z,{size:1.35,life:.6,color:Ri[o.id],ground:!0,alpha:.9})}if(!a.dead&&a.statuses.some(o=>o.id==="brand")&&Math.random()<e*16){const[o,n]=[-Math.sin(a.yaw),Math.cos(a.yaw)];this.spawn("spark",a.x+o*.35+n*.25,a.y+.9+Math.random()*.5,a.z+n*.35-o*.25,{size:.15,life:.45,color:wn,vy:1.4,drag:1})}if(a.dash){const o=t.skills.heading(a.x-a.dash.x,a.y+.9,a.z-a.dash.z,a.x,a.y+.9,a.z);this.spawn("streak",a.x-a.dash.x*.5,a.y+.75,a.z-a.dash.z*.5,{size:.75,life:.16,color:Pe,alpha:.85,rot:o}),this.spawn("streak",a.x-a.dash.x*.6,a.y+.35,a.z-a.dash.z*.6,{size:.55,life:.14,color:Pe,alpha:.7,rot:o})}}}clear(){for(const e of this.live)this.pool.push(e);this.live.length=0,this.lights.length=0,this.barrierMark=null}write(){const e=this.data,t=this.live;for(let a=0;a<t.length;a++){const o=t[a],n=a*oa;e[n]=o.x,e[n+1]=o.y,e[n+2]=o.z,e[n+3]=o.size,e[n+4]=o.type,e[n+5]=o.life,e[n+6]=o.seed,e[n+7]=o.rot,e[n+8]=o.color[0],e[n+9]=o.color[1],e[n+10]=o.color[2],e[n+11]=o.alpha,e[n+12]=o.ground,e[n+13]=o.aspect,e[n+14]=o.hold?0:o.max,e[n+15]=o.tilt}this.count=t.length}hit(e,t,a,o=Pe,n=!1){this.spawn("burst",e,t,a,{size:n?1.1:.7,life:.22,color:o,rot:Math.random()*6});const i=n?9:5;for(let r=0;r<i;r++){const l=Math.random()*6.283,c=2.5+Math.random()*3.5;this.spawn("spark",e,t,a,{size:.16+Math.random()*.14,life:.25+Math.random()*.2,color:o,vx:Math.cos(l)*c,vy:1+Math.random()*3,vz:Math.sin(l)*c,gravity:9,drag:2,rot:l})}this.light(e,t,a,n?5:3.5,.14)}slash(e,t,a=Pe){this.spawn("slash",e.x,e.y+.8*e.scale,e.z,{size:t,life:.3,color:a,ground:!0,rot:-e.yaw})}dust(e,t,a,o=2,n=ao){for(let i=0;i<o;i++)this.spawn("puff",e+(Math.random()-.5)*.3,t+.1,a+(Math.random()-.5)*.3,{size:.14+Math.random()*.1,grow:.5,life:.45,color:n,alpha:.55,vx:(Math.random()-.5)*.6,vy:.5+Math.random()*.4,vz:(Math.random()-.5)*.6,drag:2})}poof(e,t=Pe){for(let a=0;a<9;a++){const o=Math.random()*6.283,n=1+Math.random()*1.6;this.spawn("puff",e.x,e.y+e.height*.4,e.z,{size:.3+Math.random()*.25,grow:.8,life:.55,color:t,alpha:.85,vx:Math.cos(o)*n,vy:.6+Math.random()*1.6,vz:Math.sin(o)*n,drag:2.5})}this.spawn("ring",e.x,e.y+.08,e.z,{size:1.5,life:.4,color:t,ground:!0})}levelUp(e){this.spawn("beam",e.x,e.y+2.4,e.z,{size:.42,aspect:5.5,life:1,color:mt,alpha:1.3,follow:e,dy:2.4});for(let t=0;t<3;t++)setTimeout(()=>this.spawn("ring",e.x,e.y+.08,e.z,{size:2.6,life:.7,color:mt,ground:!0}),t*160);for(let t=0;t<26;t++){const a=Math.random()*6.283,o=.3+Math.random()*.8;this.spawn("spark",e.x+Math.cos(a)*o,e.y+Math.random()*.5,e.z+Math.sin(a)*o,{size:.2,life:.8+Math.random()*.7,color:mt,vy:1.5+Math.random()*2.5,drag:.6})}this.light(e.x,e.y+1.5,e.z,9,.9)}heal(e,t=bn){for(let a=0;a<7;a++)this.spawn("heal",e.x+(Math.random()-.5)*.9,e.y+.3+Math.random()*.8,e.z+(Math.random()-.5)*.9,{size:.16,life:.8+Math.random()*.4,color:t,vy:.9+Math.random()*.6});this.spawn("ring",e.x,e.y+.08,e.z,{size:1.6,life:.5,color:t,ground:!0})}sparkle(e,t,a,o=mt,n=6){for(let i=0;i<n;i++){const r=Math.random()*6.283;this.spawn("spark",e,t,a,{size:.14+Math.random()*.1,life:.4+Math.random()*.3,color:o,vx:Math.cos(r)*1.4,vy:1.5+Math.random()*1.5,vz:Math.sin(r)*1.4,gravity:3,drag:1.5})}}click(e,t,a){this.spawn("click",e,t+.1,a,{size:.75,life:.5,color:Pe,ground:!0})}splash(e,t){this.spawn("ripple",e,.04,t,{size:.9,life:.7,color:ct,alpha:1,ground:!0})}blast(e,t,a,o,n,i=!1){const r=We[n];this.spawn("ring",e,t+.08,a,{size:o,life:.42,color:r,ground:!0}),this.spawn("burst",e,t+.6,a,{size:Math.min(2.2,.6+o*.35),life:.26,color:r,rot:Math.random()*6});const l=Math.round(6+o*3);for(let c=0;c<l;c++){const d=Math.random()*6.283,p=1.5+Math.random()*o*1.2;n==="fire"?this.spawn("spark",e,t+.3,a,{size:.2,life:.5,color:wn,vx:Math.cos(d)*p,vy:2+Math.random()*3,vz:Math.sin(d)*p,gravity:6,drag:1.5}):n==="frost"?this.spawn("mote",e+Math.cos(d)*o*.6,t+.3,a+Math.sin(d)*o*.6,{size:.08,life:.9,color:Pe,vy:1.4+Math.random(),sway:.6}):this.spawn("puff",e+Math.cos(d)*o*.4,t+.1,a+Math.sin(d)*o*.4,{size:.25,grow:.7,life:.5,color:n==="physical"?ao:r,alpha:.7,vx:Math.cos(d)*p*.6,vy:.8,vz:Math.sin(d)*p*.6,drag:2})}n==="storm"&&this.spawn("beam",e,t+2.5,a,{size:.35,aspect:6,life:.35,color:mt}),this.light(e,t+1,a,Math.max(4,o*1.6),.25),i&&this.game.shake(.35)}chain(e,t,a,o,n,i,r){const l=We[r],c=Math.max(3,Math.round(Math.hypot(o-e,i-a)*1.4));for(let d=0;d<=c;d++){const p=d/c,u=(Math.random()-.5)*.35;this.spawn("spark",e+(o-e)*p+u,t+(n-t)*p+Math.abs(u),a+(i-a)*p-u,{size:.18,life:.22,color:l,rot:Math.random()*6})}this.spawn("burst",o,n,i,{size:.6,life:.2,color:l,rot:Math.random()*6}),this.light(o,n,i,4,.12)}nova(e,t,a,o,n){this.spawn("ring",e,t+.08,a,{size:o,life:.45,color:n,ground:!0}),this.spawn("ring",e,t+.08,a,{size:o*.7,life:.35,color:n,ground:!0});for(let i=0;i<14;i++){const r=i/14*6.283;this.spawn("spark",e,t+.5,a,{size:.16,life:.35,color:n,vx:Math.cos(r)*o*2.4,vy:.4,vz:Math.sin(r)*o*2.4,drag:3})}}lootBeam(e,t){const a=t==="unique"||t==="legendary";return this.spawn("beam",e.x,e.y+(a?2.6:1.4),e.z,{size:a?.36:.22,aspect:a?6.5:3.5,life:1,color:this.rarityPencil(t),hold:!0,follow:e,dy:a?2.6:1.4,alpha:1.2})}laser(e,t,a,o,n,i,r=je,l=.3,c=.3,d="laser"){const p=o-e,u=n-t,f=i-a,m=Math.max(Math.hypot(p,u,f),.001);return this.spawn(d,e+p/2,t+u/2,a+f/2,{size:l,aspect:m/2/l,rot:Math.atan2(p,f),tilt:Math.asin(Math.max(-1,Math.min(1,u/m))),axial:!0,life:c,color:r})}muzzleOf(e){const t=Math.cos(e.yaw),a=Math.sin(e.yaw),o=e.scale;return[e.x+(t*.15-a*.6)*o,e.y+.9*o,e.z+(a*.15+t*.6)*o]}dronePos(e,t,a){const o=this.game.time,n=o*2.2+e/t*Math.PI*2;return[a.x+Math.cos(n)*1.2,a.y+1.9+.14*Math.sin(o*5+e*1.7),a.z+Math.sin(n)*1.2]}bits(e,t,a,o,n=je,i=4){for(let r=0;r<o;r++){const l=Math.random()*6.283,c=i*(.4+Math.random()*.8);this.spawn("bit",e,t,a,{size:.07+Math.random()*.08,life:.35+Math.random()*.45,color:Math.random()<.25?os:n,vx:Math.cos(l)*c,vy:1+Math.random()*i*.6,vz:Math.sin(l)*c,gravity:5,drag:1.6})}}muzzle(e,t=je,a=!1){const o=this.muzzleOf(e);return this.spawn("burst",o[0],o[1],o[2],{size:a?.75:.45,life:.16,color:t,rot:Math.random()*6}),this.spawn("ring",o[0],o[1],o[2],{size:a?.6:.35,life:.18,color:t,alpha:.9}),this.bits(o[0],o[1],o[2],a?6:3,t,3),this.light(o[0],o[1],o[2],a?7:4.5,.12),o}shock(e,t,a,o,n=je,i=.45){this.spawn("shock",e,t+.09,a,{size:o,life:i,color:n,ground:!0,rot:Math.random()*6})}pillar(e,t,a,o,n=je,i=!1){const r=Math.max(.35,o*(i?.42:.3));if(this.laser(e,t+(i?26:16),a,e,t-.2,a,n,r,i?.9:.42),this.laser(e,t+(i?26:16),a,e,t-.2,a,ee.WHITE,r*.45,i?.75:.32),this.shock(e,t,a,o*1.15,n,i?.8:.45),i){for(let l=1;l<4;l++)setTimeout(()=>this.shock(e,t,a,o*(1+l*.35),l%2?os:n,.7),l*140);this.spawn("burst",e,t+1.2,a,{size:o*.5,life:.4,color:n,rot:Math.random()*6}),this.spawn("sigil",e,t+.1,a,{size:o*1.05,life:1.2,color:n,ground:!0})}this.bits(e,t+.4,a,i?40:10,n,i?9:5);for(let l=0;l<(i?24:8);l++){const c=Math.random()*6.283,d=(i?8:4)*(.5+Math.random());this.spawn("spark",e,t+.3,a,{size:.2,life:.5,color:n,vx:Math.cos(c)*d,vy:2+Math.random()*4,vz:Math.sin(c)*d,gravity:8,drag:1.2})}this.light(e,t+2,a,i?22:8,i?.9:.3),this.game.shake(i?1:.35),i&&this.game.rumble(1,400)}glitch(e,t,a,o){this.spawn("sigil",e,t+.1,a,{size:o,life:.9,color:os,ground:!0}),this.shock(e,t,a,o,os,.55),setTimeout(()=>this.shock(e,t,a,o*.7,je,.45),90);for(let n=0;n<30;n++){const i=Math.random()*6.283,r=o*Math.sqrt(Math.random());this.spawn("bit",e+Math.cos(i)*r,t+.3+Math.random()*2.2,a+Math.sin(i)*r,{size:.08+Math.random()*.14,life:.5+Math.random()*.6,color:Math.random()<.5?os:je,vy:.6,sway:1.5})}this.light(e,t+1,a,o*1.6,.35)}hexShield(e,t){this.spawn("hex",e.x,e.y+.95*e.scale,e.z,{size:1.3*e.scale,life:t,color:je,follow:e,dy:.95*e.scale,alpha:.9}),this.shock(e.x,e.y,e.z,2.2,je,.4),this.bits(e.x,e.y+1,e.z,12,je,4)}vortex(e,t,a,o,n){return this.spawn("sigil",e,t+.1,a,{size:o*1.08,life:n,color:Ps,ground:!0}),this.spawn("vortex",e,t+.12,a,{size:o,life:n,color:Ps,ground:!0})}suck(e,t,a,o){for(let n=0;n<4;n++){const i=Math.random()*6.283,r=o*(.6+Math.random()*.4),l=.3+Math.random()*1.6;this.spawn(Math.random()<.5?"bit":"spark",e+Math.cos(i)*r,t+l,a+Math.sin(i)*r,{size:.1+Math.random()*.08,life:.45,color:Math.random()<.6?Ps:os,vx:-Math.cos(i)*r*2.1,vy:-l*1.4,vz:-Math.sin(i)*r*2.1})}}implode(e,t,a,o){this.spawn("burst",e,t+1,a,{size:Math.min(3.5,o*.45),life:.35,color:Ps,rot:Math.random()*6}),this.pillar(e,t,a,o*.6,Ps,!1),this.shock(e,t,a,o*1.3,os,.6),this.bits(e,t+1,a,26,Ps,8),this.game.shake(.7)}overclock(e,t){this.spawn("sigil",e.x,e.y+.1,e.z,{size:1.7,life:t,color:je,ground:!0,follow:e,dy:.1}),this.shock(e.x,e.y,e.z,3.4,je,.5);for(let a=0;a<6;a++){const o=a/6*6.283;this.laser(e.x+Math.cos(o)*1.4,e.y+.2,e.z+Math.sin(o)*1.4,e.x+Math.cos(o)*.3,e.y+2.6,e.z+Math.sin(o)*.3,je,.16,.35,"arc")}this.bits(e.x,e.y+1,e.z,16,je,5),this.light(e.x,e.y+1.5,e.z,9,.5)}ambient(e){const t=this.game,a=t.player;if(this.ambientTimer-=e,this.ambientTimer>0||this.live.length>Go-120||!a)return;this.ambientTimer=.09;const o=t.world!==t.overworld,n=o?"dust":t.env.night>.6?"fireflies":t.biome.particles,i=Math.random()*6.283,r=3+Math.random()*22,l=a.x+Math.cos(i)*r,c=a.z+Math.sin(i)*r,d=t.world.surface(l,c),[p,u]=t.env.wind;if(n==="fireflies")this.spawn("mote",l,d+.4+Math.random()*1.6,c,{size:.09,life:3+Math.random()*2,color:Pe,alpha:1,vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5,sway:.5});else if(n==="petals"||n==="leaves"){const f=n==="petals"?Ee(232,150,150):Math.random()<.5?Ee(232,164,48):Ee(224,92,70);this.spawn("leaf",l,d+3+Math.random()*3,c,{size:.09,life:5,color:f,vx:p*.9,vy:-.75,vz:u*.9,sway:.7,rot:Math.random()*6,spin:1.5})}else n==="snow"?this.spawn("mote",l,d+2+Math.random()*5,c,{size:.06,life:5,color:Pe,alpha:1,vx:p*.6,vy:-.9,vz:u*.6,sway:.4}):Math.random()<.6&&this.spawn("mote",l,d+.3+Math.random()*2.2,c,{size:.045,life:4,color:ao,alpha:.7,vx:p*(o?.05:.35),vy:.08,vz:u*(o?.05:.35),sway:.3})}wire(){const e=this.game.bus;e.on("damage",t=>{if(t.dot)return;const a=t.target,o=a.kind==="player"?xn:t.crit?mt:We[t.element]??Pe;this.hit(a.x,a.y+a.height*.5,a.z,o,t.crit)}),e.on("swing",t=>this.slash(t.entity,t.radius,t.color??Pe)),e.on("cast",t=>{if(t.behavior==="melee"||t.behavior==="dash"||t.behavior==="leap")return;const a=this.game.player,o=We[t.element]??Pe,n=-Math.sin(a.yaw),i=Math.cos(a.yaw),r=a.x+n*.45,l=a.y+1.35,c=a.z+i*.45;this.spawn("burst",r,l,c,{size:.42,life:.18,color:o,rot:Math.random()*6});for(let d=0;d<5;d++){const p=Math.random()*6.283;this.spawn("spark",r,l,c,{size:.12,life:.3,color:o,vx:Math.cos(p)*1.6+n*1.5,vy:.8+Math.random(),vz:Math.sin(p)*1.6+i*1.5,drag:3})}this.light(r,l,c,3.5,.12)}),e.on("monster:died",t=>this.poof(t,[t.colors[0][0],t.colors[0][1],t.colors[0][2]])),e.on("levelup",()=>this.levelUp(this.game.player)),e.on("heal",t=>this.heal(t.entity,t.focus?ct:void 0)),e.on("pickup",t=>this.sparkle(t.x,t.y+.4,t.z,t.rare?ct:mt,t.rare?12:5)),e.on("step",t=>{t.water?this.splash(t.entity.x,t.entity.z):t.entity.kind==="player"&&this.dust(t.entity.x,t.entity.y,t.entity.z,1)}),e.on("moveclick",t=>this.click(t.x,t.y,t.z)),e.on("attune",t=>{this.heal(this.game.player,ct),this.spawn("beam",t.x,t.y+3,t.z,{size:.5,aspect:6,life:1.2,color:ct})}),e.on("dash",t=>{this.dust(t.x,t.y,t.z,5,bn),this.spawn("ring",t.x,t.y+.08,t.z,{size:1.4,life:.35,color:Pe,ground:!0})}),e.on("evade",t=>{this.dust(t.x,t.y,t.z,4)}),e.on("bolt:hit",t=>{this.hit(t.x,t.y,t.z,We[t.element],!!t.big),t.big&&this.spawn("ring",t.x,t.y,t.z,{size:1.6,life:.35,color:We[t.element]})}),e.on("blast",t=>this.blast(t.x,t.y,t.z,t.r,t.element,t.heavy)),e.on("chain",t=>this.chain(t.from.x,t.from.y,t.from.z,t.to.x,t.to.y,t.to.z,t.element)),e.on("telegraph",t=>{const a=t.color??this.danger;t.lane?this.spawn("lane",t.x,t.y+.1,t.z,{size:t.w/2,aspect:t.len/t.w,rot:Math.atan2(t.dirx,t.dirz),life:t.t,color:a,ground:!0}):this.spawn(t.fill?"zone":"ring",t.x,t.y+.08,t.z,{size:t.r,life:t.t,color:a,alpha:1,ground:!0})}),e.on("hazard:cloud",t=>this.spawn("cloud",t.x,t.y+.12,t.z,{size:t.r,life:t.life,color:t.color??this.danger,ground:!0})),e.on("slam",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:t.r,life:.4,color:t.color??Pe,ground:!0}),this.dust(t.x,t.y,t.z,t.heavy?9:4),t.heavy&&this.game.shake(.45)}),e.on("shot:hit",t=>{this.hit(t.x,t.y,t.z,this.danger,!1)}),e.on("found",t=>{t.x!==void 0&&this.sparkle(t.x,(t.y??0)+.6,t.z,mt,10)}),e.on("boon",t=>this.heal(t.entity,ct)),e.on("travel:arrive",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:2.2,life:.6,color:ct,ground:!0}),this.sparkle(t.x,t.y+1,t.z,ct,8)}),e.on("charge:dust",t=>this.dust(t.x,t.y,t.z,2)),e.on("guard",t=>this.spawn("mark",t.entity.x,t.entity.y+.1,t.entity.z,{size:t.entity.radius*2.8,life:t.t,color:ct,ground:!0,follow:t.entity,dy:.1})),e.on("boss:spawn",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:4,life:.8,color:mo,ground:!0}),this.dust(t.x,t.y,t.z,12,mo)})}}const w=(s,e,t,a)=>({kind:"param",skill:s,key:e,op:t,value:a}),I=(s,e,t=!1)=>({kind:"stat",stat:s,value:e,more:t}),ie=(s,...e)=>({kind:"trigger",on:"cast",skill:s,actions:e}),H0=(s,e,...t)=>({kind:"trigger",on:"cast",tag:s,chance:e,actions:t}),gl=(s,...e)=>({kind:"trigger",on:"hit",skill:s,actions:e}),$i=(...s)=>({kind:"trigger",on:"kill",actions:s}),Te=(s,e,t=0,a=1)=>({do:"status",status:s,duration:e,potency:t,stacks:a,to:"self"}),Hs=s=>({do:"heal",pct:s}),Fs=s=>({do:"resource",amount:s}),vl=(s,e)=>({do:"barrier",pct:s,duration:e}),Wn=[{id:"sword",name:"长剑",kind:"weapon",slot:"weapon",type:"sword",hands:1,dmg:[10,14],speed:1.25,shape:4},{id:"axe",name:"战斧",kind:"weapon",slot:"weapon",type:"axe",hands:1,dmg:[11,16],speed:1.15,shape:4,implicit:[{stat:"critDamage",value:.08}]},{id:"mace",name:"战锤",kind:"weapon",slot:"weapon",type:"mace",hands:1,dmg:[12,17],speed:1.05,shape:4,implicit:[{stat:"dmgVsCC",value:.1}]},{id:"greatsword",name:"巨剑",kind:"weapon",slot:"weapon",type:"greatsword",hands:2,dmg:[18,26],speed:.95,shape:4},{id:"greataxe",name:"巨斧",kind:"weapon",slot:"weapon",type:"greataxe",hands:2,dmg:[20,28],speed:.9,shape:4,implicit:[{stat:"critDamage",value:.12}]},{id:"staff",name:"法杖",kind:"weapon",slot:"weapon",type:"staff",hands:2,dmg:[15,21],speed:1,shape:5,implicit:[{stat:"resourceMax",value:10}]},{id:"wand",name:"魔杖",kind:"weapon",slot:"weapon",type:"wand",hands:1,dmg:[9,13],speed:1.3,shape:5,implicit:[{stat:"critChance",value:.03}]},{id:"shortbow",name:"长弓",kind:"weapon",slot:"weapon",type:"bow",hands:2,dmg:[13,19],speed:1.1,shape:5},{id:"armcannon",name:"臂炮",kind:"weapon",slot:"weapon",type:"cannon",hands:2,dmg:[120,160],speed:1.5,shape:5,special:!0,implicit:[{stat:"critChance",value:.15},{stat:"attackSpeed",value:.25}]},{id:"dagger",name:"匕首",kind:"weapon",slot:"weapon",type:"dagger",hands:1,dmg:[8,12],speed:1.45,shape:4,implicit:[{stat:"critChance",value:.04}]},{id:"shield",name:"盾牌",kind:"offhand",slot:"offhand",type:"shield",armor:10,shape:8,implicit:[{stat:"block",value:.15}]},{id:"focus",name:"法器",kind:"offhand",slot:"offhand",type:"focus",shape:7,implicit:[{stat:"resourceRegen",value:.1},{stat:"critChance",value:.02}]},{id:"quiver",name:"箭袋",kind:"offhand",slot:"offhand",type:"quiver",shape:6,implicit:[{stat:"dmgRanged",value:.08},{stat:"attackSpeed",value:.03}]},{id:"hood",name:"兜帽",kind:"armor",slot:"helm",armor:6,shape:6},{id:"jerkin",name:"皮甲",kind:"armor",slot:"chest",armor:12,shape:6},{id:"plating",name:"义体装甲",kind:"armor",slot:"chest",armor:160,shape:6,special:!0,implicit:[{stat:"resistAll",value:.25},{stat:"lifePct",value:.5}]},{id:"robe",name:"长袍",kind:"armor",slot:"chest",armor:9,shape:6,implicit:[{stat:"resistAll",value:.03}]},{id:"gloves",name:"手套",kind:"armor",slot:"gloves",armor:5,shape:6},{id:"breeches",name:"马裤",kind:"armor",slot:"legs",armor:8,shape:6},{id:"boots",name:"靴子",kind:"armor",slot:"boots",armor:5,shape:6,implicit:[{stat:"moveSpeed",value:.04}]},{id:"amulet",name:"护符",kind:"jewelry",slot:"amulet",shape:7,implicit:[{stat:"resistAll",value:.04}]},{id:"ring",name:"戒指",kind:"jewelry",slot:"ring",shape:7,implicit:[{stat:"critChance",value:.02}]}],pe=Object.fromEntries(Wn.map(s=>[s.id,s])),Ii=[[1,"粗制"],[10,"精良"],[22,"杰作"],[36,"星锻"],[55,"墨缚"]],D0=s=>{let e=Ii[0][1];for(const[t,a]of Ii)s>=t&&(e=a);return e};function To(s){return s.slot==="ring"?["ring1","ring2"]:s.slot==="weapon"?["mainhand"]:[s.slot]}const Hi=["helm","chest","gloves","legs","boots"],D=s=>s,Co=[D({id:"might",stat:"might",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 力量",adj:"强健的",whole:!0}),D({id:"grace",stat:"grace",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 敏捷",adj:"优雅的",whole:!0}),D({id:"vigor",stat:"vigor",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 体魄",adj:"康健的",whole:!0}),D({id:"mind",stat:"mind",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 心智",adj:"沉思的",whole:!0}),D({id:"allAttrs",stat:"allAttrs",range:[2,3],scale:"attr",slots:["amulet"],weight:3,text:"+{v} 全属性",adj:"天赋的",whole:!0}),D({id:"life",stat:"life",range:[10,20],scale:"flat",slots:["armor","jewelry","offhand"],weight:10,text:"+{v} 最大生命",adj:"结实的",whole:!0}),D({id:"lifePct",stat:"lifePct",range:[.04,.08],scale:"pct",slots:["helm","chest","amulet"],weight:5,text:"+{v} 最大生命",adj:"旺盛的"}),D({id:"lifeRegen",stat:"lifeRegen",range:[.6,1.2],scale:"flat",slots:["armor","amulet"],weight:5,text:"每秒回复 {v} 生命",adj:"愈合的"}),D({id:"lifeOnHit",stat:"lifeOnHit",range:[1,3],scale:"flat",slots:["weapon","gloves","ring"],weight:5,text:"击中回复 {v} 生命",adj:"渴血的",whole:!0}),D({id:"lifeOnKill",stat:"lifeOnKill",range:[3,6],scale:"flat",slots:["weapon","ring"],weight:4,text:"击杀回复 {v} 生命",adj:"饱食的",whole:!0}),D({id:"armor",stat:"armor",range:[6,12],scale:"flat",slots:["armor","offhand"],weight:8,text:"+{v} 护甲",adj:"铆钉的",whole:!0}),D({id:"armorPct",stat:"armorPct",range:[.06,.12],scale:"pct",slots:["armor","offhand"],weight:5,text:"+{v} 护甲",adj:"覆甲的"}),D({id:"resistAll",stat:"resistAll",range:[.03,.06],scale:"pct",slots:["jewelry","chest","helm","legs"],weight:4,text:"+{v} 全元素抗性",adj:"守护的",group:"resist"}),D({id:"resistFire",stat:"resistFire",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 火焰抗性",adj:"耐火的",group:"resist"}),D({id:"resistFrost",stat:"resistFrost",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 冰霜抗性",adj:"衬毛的",group:"resist"}),D({id:"resistStorm",stat:"resistStorm",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 风暴抗性",adj:"绝缘的",group:"resist"}),D({id:"resistPoison",stat:"resistPoison",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 毒素抗性",adj:"解毒的",group:"resist"}),D({id:"resistShadow",stat:"resistShadow",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:3,text:"+{v} 暗影抗性",adj:"烛照的",group:"resist"}),D({id:"dodge",stat:"dodge",range:[.02,.04],scale:"pct",slots:["boots","legs","amulet"],weight:3,text:"+{v} 闪避几率",adj:"轻灵的"}),D({id:"block",stat:"block",range:[.05,.1],scale:"pct",slots:["offhand"],weight:3,text:"+{v} 格挡几率",adj:"稳固的",classes:["warden"]}),D({id:"thorns",stat:"thorns",range:[4,8],scale:"flat",slots:["chest","legs","offhand"],weight:3,text:"+{v} 荆棘",adj:"蔓刺的",whole:!0}),D({id:"damage",stat:"damage",range:[.05,.1],scale:"pct",slots:["weapon","amulet","ring"],weight:6,text:"+{v} 伤害",adj:"凶猛的"}),D({id:"dmgPhysical",stat:"dmgPhysical",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 物理伤害",adj:"磨砺的",classes:["warden","strider"]}),D({id:"dmgFire",stat:"dmgFire",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 火焰伤害",adj:"阴燃的",classes:["emberwright","warden"]}),D({id:"dmgFrost",stat:"dmgFrost",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 冰霜伤害",adj:"凝霜的",classes:["emberwright"]}),D({id:"dmgStorm",stat:"dmgStorm",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 风暴伤害",adj:"鸣雷的",classes:["emberwright"]}),D({id:"dmgPoison",stat:"dmgPoison",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 毒素伤害",adj:"剧毒的",classes:["strider"]}),D({id:"dmgShadow",stat:"dmgShadow",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:3,text:"+{v} 暗影伤害",adj:"幽暗的",classes:["strider"]}),D({id:"dmgBasic",stat:"dmgBasic",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 基础技能伤害",adj:"熟练的"}),D({id:"dmgCore",stat:"dmgCore",range:[.1,.18],scale:"pct",slots:["weapon","amulet","gloves"],weight:3,text:"+{v} 核心技能伤害",adj:"虔诚的"}),D({id:"dmgMastery",stat:"dmgMastery",range:[.1,.18],scale:"pct",slots:["weapon","amulet","helm"],weight:3,text:"+{v} 精通技能伤害",adj:"精湛的"}),D({id:"dmgDot",stat:"dmgDot",range:[.1,.18],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 持续伤害",adj:"溃烂的"}),D({id:"dmgVsElite",stat:"dmgVsElite",range:[.08,.15],scale:"pct",slots:["weapon","amulet","ring"],weight:4,text:"+{v} 对精英造成的伤害",adj:"屠魔的"}),D({id:"dmgVsVulnerable",stat:"dmgVsVulnerable",range:[.1,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:3,text:"+{v} 对易伤敌人造成的伤害",adj:"残酷的"}),D({id:"dmgVsCC",stat:"dmgVsCC",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 对眩晕或冻结敌人造成的伤害",adj:"无情的"}),D({id:"dmgVsClose",stat:"dmgVsClose",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 对近处敌人造成的伤害",adj:"缠斗的"}),D({id:"dmgVsDistant",stat:"dmgVsDistant",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 对远处敌人造成的伤害",adj:"远见的"}),D({id:"dmgVsInjured",stat:"dmgVsInjured",range:[.1,.18],scale:"pct",slots:["weapon","ring"],weight:3,text:"+{v} 对受伤敌人造成的伤害",adj:"终结的"}),D({id:"critChance",stat:"critChance",range:[.02,.05],scale:"pct",slots:["gloves","ring","amulet","weapon"],weight:6,text:"+{v} 暴击几率",adj:"敏锐的"}),D({id:"critDamage",stat:"critDamage",range:[.08,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:6,text:"+{v} 暴击伤害",adj:"凶残的"}),D({id:"attackSpeed",stat:"attackSpeed",range:[.03,.07],scale:"pct",slots:["gloves","ring","weapon","amulet"],weight:6,text:"+{v} 攻击速度",adj:"迅疾的"}),D({id:"moveSpeed",stat:"moveSpeed",range:[.04,.09],scale:"pct",slots:["boots","amulet"],weight:6,text:"+{v} 移动速度",adj:"疾风的"}),D({id:"cdr",stat:"cdr",range:[.03,.06],scale:"pct",slots:["helm","amulet","ring"],weight:5,text:"冷却时间缩短 {v}",adj:"备战的"}),D({id:"costReduction",stat:"costReduction",range:[.04,.08],scale:"pct",slots:["amulet","helm","offhand"],weight:4,text:"技能消耗降低 {v}",adj:"俭省的"}),D({id:"resourceGen",stat:"resourceGen",range:[.05,.1],scale:"pct",slots:["ring","amulet","weapon"],weight:4,text:"+{v} 资源生成",adj:"激昂的"}),D({id:"resourceMax",stat:"resourceMax",range:[5,12],scale:"none",slots:["helm","amulet","offhand"],weight:3,text:"+{v} 最大资源",adj:"深蕴的",whole:!0}),D({id:"resourceOnKill",stat:"resourceOnKill",range:[2,4],scale:"none",slots:["weapon","ring"],weight:3,text:"击杀获得 {v} 资源",adj:"收割的",whole:!0}),D({id:"potionHeal",stat:"potionHeal",range:[.08,.15],scale:"pct",slots:["chest","legs","amulet"],weight:3,text:"药剂治疗效果提高 {v}",adj:"药剂师的"}),D({id:"potionCharges",stat:"potionCharges",range:[1,1],scale:"none",slots:["legs"],weight:1,text:"额外携带 {v} 瓶药剂",adj:"鼓囊的",whole:!0,minIlvl:15}),D({id:"goldFind",stat:"goldFind",range:[.1,.2],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"+{v} 碎光获取",adj:"喜鹊的"}),D({id:"magicFind",stat:"magicFind",range:[.08,.15],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"获得更佳战利品的几率提高 {v}",adj:"幸运的"}),D({id:"xpPct",stat:"xpPct",range:[.04,.08],scale:"pct",slots:["helm","amulet"],weight:2,text:"+{v} 经验获取",adj:"好学的"}),D({id:"statusDuration",stat:"statusDuration",range:[.06,.12],scale:"pct",slots:["weapon","gloves","amulet"],weight:2,text:"你造成的效果持续时间延长 {v}",adj:"萦绕的"}),D({id:"rank",stat:"ranks",range:[1,2],scale:"none",slots:["helm","amulet","gloves","weapon"],weight:5,text:"{skill} +{v} 级",adj:"博闻的",whole:!0}),D({id:"rankCore",stat:"ranks",range:[1,1],scale:"none",slots:["amulet"],weight:2,text:"核心技能 +{v} 级",adj:"学者的",whole:!0,category:"core",minIlvl:20}),D({id:"rankBasic",stat:"ranks",range:[1,1],scale:"none",slots:["amulet","gloves"],weight:2,text:"基础技能 +{v} 级",adj:"操练的",whole:!0,category:"basic",minIlvl:10})],hs=Object.fromEntries(Co.map(s=>[s.id,s]));function ia(s,e,t){const[a,o]=s.range;let n=a+(o-a)*e;const i=Math.max(0,t-1);return s.scale==="flat"?n*=1+.2*i:s.scale==="attr"?n*=1+.12*i:s.scale==="pct"&&(n*=1+.008*i),s.whole&&(n=Math.max(1,Math.round(n))),n}const Ss=["any"],kn=[{id:"bulwark",name:"壁垒",desc:"拥有护盾时，你造成的伤害提高 {v}(×)。",range:[.1,.2],format:"pct",slots:["chest","offhand","amulet","helm"],effects:s=>[{kind:"stat",stat:"damage",value:s,more:!0,when:"barrier"}]},{id:"wayfarer",name:"远行者",desc:"+{v} 移动速度。",range:[.1,.18],format:"pct",slots:["boots","amulet","legs"],effects:s=>[I("moveSpeed",s)]},{id:"hearthward",name:"炉卫",desc:"当一次受击使你的生命降至 35% 以下时，获得相当于最大生命 {v} 的护盾。每 30 秒触发一次。",range:[.2,.35],format:"pct",slots:Hi,effects:s=>[{kind:"trigger",on:"hurt",when:"injured",icd:30,actions:[{do:"barrier",pct:s,duration:6}]}]},{id:"thirsting",name:"渴血",desc:"暴击回复 {v} 生命。",range:[.01,.02],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[{kind:"trigger",on:"crit",icd:.3,actions:[{do:"heal",pct:s}]}]},{id:"elderbane",name:"屠魔",desc:"对精英造成的伤害提高 {v}(×)。",range:[.15,.3],format:"pct",slots:["weapon","amulet","ring","gloves"],effects:s=>[I("dmgVsElite",s,!0)]},{id:"magpie",name:"喜鹊",desc:"+{v} 碎光获取，并提高获得更佳战利品的几率。",range:[.2,.4],format:"pct",slots:["helm","ring","amulet"],effects:s=>[I("goldFind",s),I("magicFind",s*.6)]},{id:"stormcall",name:"唤雷者",desc:"暴击时向目标降下闪电，造成 {v} 武器伤害。",range:[.6,1.2],format:"pct",slots:["weapon","gloves","amulet"],effects:s=>[{kind:"trigger",on:"crit",icd:.5,actions:[{do:"explode",radius:1.6,coef:s,element:"storm"}]}]},{id:"frostbitten",name:"霜噬",desc:"你的命中使敌人寒冷，强度为 {v}。",range:[.08,.15],format:"pct",slots:["weapon","gloves","ring","boots"],effects:s=>[{kind:"onHit",status:"chill",duration:3,potency:s}]},{id:"kindled",name:"引燃",desc:"你的命中拥有 20% 几率使敌人燃烧，在 3 秒内承受本次攻击 {v} 的伤害。",range:[.5,1],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[{kind:"onHit",status:"burn",chance:.2,duration:3,potency:s}]},{id:"twinblade",name:"双刃",classes:["warden"],desc:"劈斩额外命中一次，造成 {v} 的伤害。",range:[.4,.7],format:"pct",slots:["weapon","gloves","amulet"],effects:s=>[w("cleave","echo","set",s)]},{id:"earthwake",name:"地醒",classes:["warden"],desc:"跃击留下持续 3 秒的燃烧地面，每秒造成两次 {v} 武器伤害。",range:[.3,.6],format:"pct",slots:["boots","legs","weapon"],effects:s=>[w("leap","zoneDur","set",3),w("leap","zoneCoef","set",s),w("leap","zoneFire","set",1)]},{id:"unending",name:"无尽旋风",classes:["warden"],desc:"旋风斩旋转两次，消耗降低 {v}。",range:[.1,.25],format:"pct",slots:["weapon","amulet","chest"],effects:s=>[w("whirl","echo","set",1),w("whirl","cost","mul",1-s)]},{id:"ironbound",name:"铁缚",classes:["warden"],desc:"铁躯的护盾强度提高 {v}，并使你获得鼓舞。",range:[.2,.4],format:"pct",slots:Hi,effects:s=>[w("ironhide","pct","mul",1+s),ie("ironhide",Te("rally",5,.2))]},{id:"trefoil",name:"三叶",classes:["emberwright"],desc:"余烬箭额外掷出 {v} 粒余烬。",range:[1,2],format:"int",slots:["weapon","amulet","gloves"],effects:s=>[w("emberbolt","count","add",Math.round(s))]},{id:"glacier",name:"冰川之心",classes:["emberwright"],desc:"冰枪冻结敌人，持续 {v}。",range:[.8,1.5],format:"sec",slots:["weapon","amulet","helm"],effects:s=>[w("icelance","freeze","set",s)]},{id:"tempest",name:"风暴",classes:["emberwright"],desc:"连锁闪电额外弹射 {v} 次。",range:[2,4],format:"int",slots:["weapon","gloves","ring"],effects:s=>[w("chainlightning","jumps","add",Math.round(s))]},{id:"inkwell",name:"墨池",classes:["emberwright"],desc:"落墨在首个落点周围额外落下 {v} 团墨迹。",range:[1,2],format:"int",slots:["weapon","amulet","chest"],effects:s=>[w("inkfall","count","add",Math.round(s)),w("inkfall","scatter","set",2.6)]},{id:"splitting",name:"分裂",classes:["strider"],desc:"速射额外射出 {v} 支箭。",range:[1,2],format:"int",slots:["weapon","gloves","offhand"],effects:s=>[w("quickshot","count","add",Math.round(s)),w("quickshot","spread","set",.12)]},{id:"hailstorm",name:"冰雹",classes:["strider"],desc:"扇形箭额外射出 {v} 支箭，且这些箭可穿透一名敌人。",range:[2,3],format:"int",slots:["weapon","offhand","amulet"],effects:s=>[w("arrowfan","count","add",Math.round(s)),w("arrowfan","pierce","add",1)]},{id:"nightstep",name:"夜步",classes:["strider"],desc:"翻滚给予急速：3 秒内速度提高 {v}。",range:[.2,.4],format:"pct",slots:["boots","legs","chest"],effects:s=>[ie("tumble",Te("haste",3,s))]},{id:"viper",name:"毒蛇",classes:["strider"],desc:"你造成的中毒伤害提高 {v}(×)。",range:[.2,.4],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[I("dmgPoison",s,!0)]}],yl=Object.fromEntries(kn.map(s=>[s.id,s])),bl=[{id:"hearthkeeper",name:"守炉者之护",base:"shield",classes:["warden"],minIlvl:8,affixes:["might","life","armorPct"],flavor:"它在炉湾的一扇门上挂了上百个寒冬。",power:{id:"u_hearthkeeper",name:"",desc:"盾击攻击两次，眩晕几率提高 {v}。",range:[.15,.3],format:"pct",slots:Ss,effects:s=>[w("bash","hits","set",2),w("bash","stunChance","add",s)]}},{id:"ashenstaff",name:"灰烬法杖",base:"staff",classes:["emberwright"],minIlvl:8,affixes:["mind","dmgFire","critChance"],flavor:"即便身在雪中，握上去仍带着暖意。",power:{id:"u_ashenstaff",name:"",desc:"你击杀的敌人会爆散成余烬，造成 {v} 武器伤害。",range:[.8,1.4],format:"pct",slots:Ss,effects:s=>[{kind:"trigger",on:"kill",actions:[{do:"explode",radius:2.4,coef:s,element:"fire"}]}]}},{id:"wayboots",name:"长路之靴",base:"boots",minIlvl:5,affixes:["vigor","moveSpeed","dodge"],flavor:"换过的鞋底多得没人数得清。",power:{id:"u_wayboots",name:"",desc:"闪避后，你的下一次攻击伤害提高 {v}(×)。",range:[.4,.7],format:"pct",slots:Ss,effects:s=>[ie("evade",Te("ambush",3,s,1))]}},{id:"starglass",name:"星璃戒指",base:"ring",minIlvl:12,affixes:["critChance","critDamage","grace"],flavor:"一角夜空，嵌在黄铜之中。",power:{id:"u_starglass",name:"",desc:"暴击使你的冷却时间缩短 {v}。",range:[.2,.4],format:"sec",slots:Ss,effects:s=>[{kind:"trigger",on:"crit",icd:.4,actions:[{do:"cooldowns",seconds:s}]}]}},{id:"bottomless",name:"无底箭袋",base:"quiver",classes:["strider"],minIlvl:10,affixes:["grace","attackSpeed","dmgVsDistant"],flavor:"没人见过袋底。也没人认真找过。",power:{id:"u_bottomless",name:"",desc:"你的箭矢和弩矢额外穿透 {v} 名敌人。",range:[1,2],format:"int",slots:Ss,effects:s=>[{kind:"param",tag:"projectile",key:"pierce",op:"add",value:Math.round(s)}]}},{id:"longwalk",name:"远行冠冕",base:"hood",minIlvl:20,affixes:["allAttrs","xpPct","lifePct"],flavor:"取自每个国度的一缕线编织而成。",power:{id:"u_longwalk",name:"",desc:"你已掌握的每个技能 +{v} 级。",range:[1,1],format:"int",slots:Ss,effects:s=>[{kind:"ranks",value:Math.round(s)}]}}],xl=Object.fromEntries(bl.map(s=>[s.id,s])),Pa={common:{name:"普通",affixes:[0,0],sell:1},magic:{name:"魔法",affixes:[1,2],sell:2},rare:{name:"稀有",affixes:[3,4],sell:4},legendary:{name:"传奇",affixes:[3,3],sell:8},unique:{name:"独特",affixes:[3,3],sell:10}},N0=[{id:"sprout_leaf",name:"嫩芽叶",desc:"还会轻轻扭动。",value:4,color:[116,168,90]},{id:"puff_spore",name:"蓬松孢子",desc:"别在它旁边打喷嚏。",value:6,color:[224,92,70]},{id:"hog_bristle",name:"野猪鬃",desc:"硬得像钉子。",value:9,color:[176,128,84]},{id:"wisp_ember",name:"魂火余烬",desc:"摸上去冰凉。",value:12,color:[136,180,216]},{id:"crag_shard",name:"岩壳碎片",desc:"敲击时会低鸣。",value:18,color:[150,142,132]},{id:"snap_claw",name:"钳爪",desc:"小心你的手指。",value:8,color:[226,176,52]},{id:"scrap",name:"铁屑",desc:"普通与魔法装备的残片。铁匠愿意收购。",value:2,color:[150,142,132]},{id:"thread",name:"鎏金丝线",desc:"从稀有装备上拆下，用于附魔。",value:6,color:[226,176,52]},{id:"inkstone",name:"墨石",desc:"黑暗凝成的一滴硬块，得自传奇装备。",value:20,color:[74,77,94]}],Mt=Object.fromEntries(N0.map(s=>[s.id,s])),F0=["荆棘","幽暝","炉火","灰烬","尖刺","暮色","余烬","霜痕","风暴","苔痕","黑铁","空谷","鹪鹩","荆丛","墨痕","提灯","炭烬","烛脂","渡鸦","蕨叶","羽笔","盐沼","落叶","红隼"],O0={weapon:["之噬","之刃","之牙","之歌","之袭","之语","之印","之怨","之棘"],offhand:["之壁","之垒","之墙","之眼","之灯","之护"],helm:["之冠","之兜","之额","之面","之巾"],chest:["之衣","之披","之壳","之皮","之甲"],gloves:["之握","之掌","之触","之指","之拳"],legs:["长裤","护腿","裹布","腿甲"],boots:["之途","之步","之路","之径","之履"],amulet:["之符","之坠","之心","之记","之饰"],ring:["之环","之戒","之圈","之印","之诺"]},B0=78;class j0{game;batches=new Map;frame;lights=[];mark=null;markFollow=null;tick=-1;smooth=!1;constructor(e){this.game=e,this.frame={camera:e.camera,env:e.env,focus:[0,0,0],time:0,timeTwos:0,far:600,dpr:1,look:e.look,casters:new Float32Array(xe.MAX_CASTERS*4),casterCount:0,lightPos:new Float32Array(xe.MAX_LIGHTS*4),lightCol:new Float32Array(xe.MAX_LIGHTS*3),lightCount:0,batches:this.batches,fx:e.fx,reveal:[0,0,0,0]}}batch(e){let t=this.batches.get(e);return t||this.batches.set(e,t={data:new Float32Array(Is*16),count:0}),t}build(e){const t=this.game,a=t.player,o=this.frame,n=t.camera;for(const u of this.batches.values())u.count=0;const i=t.entities.list,r=[],l=Math.floor(e*12),c=this.smooth||l!==this.tick;this.tick=l,o.timeTwos=this.smooth?e:l/12;const d=t.settings.flashes&&!t.reducedMotion;for(let u=0;u<i.length;u++){const f=i[u],m=Math.hypot(f.x-a.x,f.z-a.z);if(m>B0||f.grow<=.01)continue;const g=t.world.chunk(Math.floor(f.x/ne.CHUNK),Math.floor(f.z/ne.CHUNK)).height[((Math.floor(f.z)&ne.CHUNK-1)*ne.CHUNK+(Math.floor(f.x)&ne.CHUNK-1))*4+1];f.shade+=(1-g*.75-f.shade)*.12;const v=this.batch(f.archetype);if((v.count+1)*Is>v.data.length){const C=new Float32Array(v.data.length*2);C.set(v.data),v.data=C}const x=v.data,b=v.count++*Is,y=f.colors,k=f.scale*f.grow;x[b]=f.x,x[b+1]=f.y+f.lift,x[b+2]=f.z,x[b+3]=k,(c||f.pose===void 0)&&(f.pose=[f.yaw,f.walk,f.action,f.actionT]),x[b+4]=f.pose[0],x[b+5]=f.pose[1],x[b+6]=f.pose[2],x[b+7]=f.pose[3],x[b+8]=f.seed,x[b+9]=d?f.flash:f.flash*.3,x[b+10]=f.shade,x[b+11]=(f.ghost?1:0)+(f.hover||f===a.target?2:0);const _=f.tint,z=_?.45:0;x[b+12]=y[0][0]+(_?(_[0]-y[0][0])*z:0),x[b+13]=y[0][1]+(_?(_[1]-y[0][1])*z:0),x[b+14]=y[0][2]+(_?(_[2]-y[0][2])*z:0),x[b+15]=f.kind==="drop"?0:f.move,x[b+16]=y[1][0],x[b+17]=y[1][1],x[b+18]=y[1][2],x[b+19]=f.extra,x[b+20]=y[2][0],x[b+21]=y[2][1],x[b+22]=y[2][2],x[b+23]=(f.kind==="player"?U0(f):0)+8*(f.face??0),f.kind!=="drop"&&f.kind!=="missile"&&m<45&&r.push({e:f,dist:m})}r.sort((u,f)=>u.dist-f.dist),o.casterCount=Math.min(r.length,xe.MAX_CASTERS);for(let u=0;u<o.casterCount;u++){const f=r[u].e,m=Math.max(f.radius,f.height*.33)*f.scale*f.grow;o.casters.set([f.x,f.y+m*1.05+f.lift+(f.archetype==="wisp"?.6:0),f.z,m],u*4)}this.collectLights(),this.markTarget();const p=n.project(a.x,a.y+.8,a.z);return p&&!t.paused&&!a.dead?(o.reveal[0]=p.x*2-1,o.reveal[1]=1-p.y*2,o.reveal[2]=.3,o.reveal[3]=Math.hypot(n.pos[0]-a.x,n.pos[1]-a.y-.8,n.pos[2]-a.z)):o.reveal[2]=0,o.time=e,o.focus=n.target,t.fx.write(),this.minimap(),o}minimap(){const e=this.game,t=e.player,a=e.renderer.minimap,o=t.char.journey;a.clear(),a.player=[t.x,t.z,t.yaw];const n=Math.max(8,a.rect[2]*a.rect[3]-7),i=(l,c,d,p)=>{const u=l-t.x,f=c-t.z,m=Math.hypot(u,f),g=m>n?n/m:1;a.add(t.x+u*g,t.z+f*g,d,p)};if(e.world===e.overworld){for(const d in o.known)i(o.known[d][0],o.known[d][1],5,2.8);const l=o.bounty;l&&l.x!==void 0&&l.have<l.need&&i(l.x,l.z,4,3.4),o.satchel&&i(o.satchel.x,o.satchel.z,3,3.2);const c=e.discover.lead;c&&!o.known[c.key]&&i(c.x,c.z,5,2.2);for(const d of e.world.sites.inRange(t.x,t.z,110))a.add(d.x,d.z,d.kind==="dungeon"?4:2,d.kind==="town"||d.kind==="dungeon"?4:3.2)}else{const l=e.zones.goal();l&&i(l.x,l.z,4,3.4)}for(const l of e.entities.list)if(l.kind==="npc")a.add(l.x,l.z,1,2.6);else if(l.kind==="monster"&&!l.dead){const c=l,d=o.bounty&&o.bounty.monster===c.defId;a.add(c.x,c.z,d||c.boss?4:0,c.boss?4:c.elite?3:2)}else l.kind==="drop"&&a.add(l.x,l.z,3,l.rarity==="legendary"||l.rarity==="unique"?2.4:1.4)}collectLights(){const e=this.game,t=e.player,a=this.frame,o=e.env.night,n=this.lights;n.length=0,e.world.forEachProp(t.x,t.z,44,i=>{const r=i.def.light;if(!r)return;const l=r.always?.3+.7*o:o;if(l<.05)return;const c=-Math.sin(i.rot),d=Math.cos(i.rot),p=r.forward||0;n.push({x:i.x+c*p,y:i.y+r.y*i.scale,z:i.z+d*p,r:r.radius,k:l*(r.always?.55:1)})});for(const i of e.monsters)i.def.glow&&!i.dead&&o>.05&&n.push({x:i.x,y:i.y+1,z:i.z,r:4.5,k:o*.7});for(const i of e.fx.lights)n.push({x:i.x,y:i.y,z:i.z,r:i.r,k:i.life/i.max*(.25+.75*o)});for(const i of n)i.d=Math.hypot(i.x-t.x,i.z-t.z);n.sort((i,r)=>i.d-r.d),a.lightCount=Math.min(n.length,xe.MAX_LIGHTS);for(let i=0;i<a.lightCount;i++){const r=n[i];a.lightPos.set([r.x,r.y,r.z,r.r],i*4),a.lightCol.set([r.k,0,0],i*3)}}markTarget(){const e=this.game,t=e.player.target;if(this.mark&&(!t||this.markFollow!==t)&&(e.fx.release(this.mark),this.mark=null,this.markFollow=null),t&&!this.mark&&t.kind!=="drop"){const a=t.kind==="monster"?[.84,.28,.2]:[.33,.42,.61];this.mark=e.fx.spawn("mark",t.x,t.y,t.z,{size:t.radius*2.1+.25,color:a,ground:!0,hold:!0,follow:t,dy:.1,alpha:1.2}),this.markFollow=t}}}function U0(s){const e=s.char.equipment.mainhand?pe[s.char.equipment.mainhand.base]:null,t=s.char.equipment.offhand?pe[s.char.equipment.offhand.base]:null;let a=0;return t?.type==="shield"&&(a+=1),e?.hands===2&&(e.type==="greatsword"||e.type==="greataxe")&&(a+=2),s.char.classId==="strider"&&e?.type==="dagger"&&(a+=4),a}const Zn=["might","grace","vigor","mind"],K0=["common","magic","rare","legendary","unique"],wl=["helm","chest","gloves","legs","boots","amulet","ring1","ring2","mainhand","offhand"],kl={id:"warden",name:"守火者",tagline:"炉火之盾",about:"钢铁与执拗。守火者近身搏杀，于每一次命中与受创中积攒决心，再将其化作斩开周身敌人的一击。",primary:"might",resource:{name:"决心",max:100,regen:0,startFull:!1,onHurt:1.2,decay:[6,4],color:"#b3341f"},weapons:["sword","axe","mace","greatsword","greataxe"],offhands:["shield"],kit:0,pencils:[[214/255,70/255,52/255],[84/255,108/255,156/255],[122/255,62/255,44/255]],start:["strike","cleave"],gear:["sword","jerkin"],skills:[{id:"strike",name:"打击",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"slash",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.95,generate:12,castTime:.42,reach:1.9,arc:.3,targets:1,hits:1},desc:"一记干脆利落的挥击，造成 {coef} 武器伤害，获得 {generate} 点决心。",enhance:{desc:"额外获得 4 点决心，且每次命中恢复 1% 生命。",effects:[w("strike","generate","add",4),gl("strike",Hs(.01))]},upgrades:[{name:"裂甲打击",desc:"打击使敌人陷入易伤，持续 2 秒。",effects:[w("strike","vuln","set",2)]},{name:"横扫打击",desc:"打击化作横扫，命中身前大范围弧形内的所有敌人。",effects:[w("strike","targets","set",8),w("strike","arc","set",-.2)]}]},{id:"bash",name:"盾击",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"shield",behavior:"melee",anim:"swing",targeting:"enemy",range:1.6,params:{coef:.75,generate:10,castTime:.46,reach:1.8,arc:.3,targets:1,hits:1,stun:1,stunChance:.25,knock:1.5},desc:"猛击一名敌人，造成 {coef} 武器伤害，并有 {stunChance} 的概率使其眩晕 {stun} 秒。获得 {generate} 点决心。",enhance:{desc:"眩晕概率提高 20%。",effects:[w("bash","stunChance","add",.2)]},upgrades:[{name:"震慑盾击",desc:"盾击将敌人远远击退。",effects:[w("bash","knock","set",7)]},{name:"稳固盾击",desc:"每次盾击为你提供相当于 4% 生命的护盾，持续 3 秒。",effects:[ie("bash",vl(.04,3))]}]},{id:"cleave",name:"劈斩",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"cleave",behavior:"melee",anim:"swing",targeting:"direction",range:2.6,params:{coef:1.6,cost:30,castTime:.48,hitAt:.5,reach:3,arc:0,targets:12,hits:1,knock:1.8,heavy:1},desc:"一记宽阔的斩击，劈开身前的所有敌人，造成 {coef} 武器伤害。",enhance:{desc:"劈斩的范围延长五分之一。",effects:[w("cleave","reach","mul",1.2)]},upgrades:[{name:"撕裂劈斩",desc:"被命中的敌人流血，在 4 秒内持续承受相当于此击 60% 的伤害。",effects:[w("cleave","bleed","set",.6),w("cleave","bleedDur","set",4)]},{name:"环身斩",desc:"劈斩环绕周身，但伤害降低 10%。",effects:[w("cleave","arc","set",-1),w("cleave","coef","mul",.9)]}]},{id:"whirl",name:"旋风斩",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"spiral",behavior:"nova",anim:"swing",targeting:"self",range:0,params:{coef:1.25,cost:32,castTime:.5,hitAt:.5,radius:2.7,knock:1},desc:"挥械旋身，命中周围所有敌人，造成 {coef} 武器伤害。",enhance:{desc:"旋风斩的范围扩大四分之一。",effects:[w("whirl","radius","mul",1.25)]},upgrades:[{name:"风暴之眼",desc:"旋风斩将敌人拉向你。",effects:[w("whirl","pull","set",1),w("whirl","knock","set",0)]},{name:"重整旗鼓",desc:"旋风斩每命中一名敌人，回复 4 点决心。",effects:[w("whirl","genPerHit","add",4)]}]},{id:"rally",name:"鼓舞战吼",category:"defensive",tags:["defensive","shout","buff"],element:"physical",icon:"horn",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"rally",params:{cooldown:18,castTime:.4,duration:6,potency:.2},desc:"一声战吼令你意志如钢：{duration} 秒内受到的伤害降低 {potency}，决心获取量提高 40%。",enhance:{desc:"冷却缩短 4 秒。",effects:[w("rally","cooldown","add",-4)]},upgrades:[{name:"振奋战吼",desc:"同时恢复 15% 生命。",effects:[ie("rally",Hs(.15))]},{name:"迅捷战吼",desc:"同时赋予急速：6 秒内速度提高 20%。",effects:[ie("rally",Te("haste",6,.2))]}]},{id:"ironhide",name:"铁躯",category:"defensive",tags:["defensive","buff"],element:"physical",icon:"armor",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.35,pct:.25,duration:5},desc:"如老树皮般坚硬：获得相当于 {pct} 生命的护盾，持续 {duration} 秒。",enhance:{desc:"护盾值额外提高，相当于最大生命的 10%。",effects:[w("ironhide","pct","add",.1)]},upgrades:[{name:"铁刺",desc:"护盾存在期间，攻击者每次攻击都会受到其一半的反伤。",effects:[ie("ironhide",Te("thorns",5,.5))]},{name:"不屈",desc:"你获得不可阻挡，持续 5 秒。",effects:[ie("ironhide",Te("unstoppable",5))]}]},{id:"leap",name:"跃击",category:"mobility",tags:["mobility","movement","area","physical"],element:"physical",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:8,params:{cooldown:12,castTime:.55,distance:8,radius:2.6,coef:1.1,knock:2},desc:"跃向最远 {distance} 步外的地点，落地时对周围造成 {coef} 武器伤害。",enhance:{desc:"冷却缩短 3 秒。",effects:[w("leap","cooldown","add",-3)]},upgrades:[{name:"撼地",desc:"落地时眩晕敌人 1.5 秒。",effects:[w("leap","stun","set",1.5)]},{name:"碾压落地",desc:"落地使敌人陷入易伤，持续 3 秒。",effects:[w("leap","vuln","set",3)]}]},{id:"charge",name:"冲锋",category:"mobility",tags:["mobility","movement","physical"],element:"physical",icon:"charge",behavior:"dash",anim:"lunge",targeting:"direction",range:9,params:{cooldown:10,distance:9,speed:24,width:1.3,coef:.8,knock:4,invuln:.3},desc:"向前狂奔 {distance} 步，撞开沿途所有敌人，造成 {coef} 武器伤害。",enhance:{desc:"冷却缩短 2 秒。",effects:[w("charge","cooldown","add",-2)]},upgrades:[{name:"猛进",desc:"冲锋额外获得 20 点决心。",effects:[w("charge","generate","add",20)]},{name:"破城槌",desc:"冲锋造成双倍伤害。",effects:[w("charge","coef","mul",2)]}]},{id:"earthsplitter",name:"裂地",category:"mastery",tags:["mastery","area","physical"],element:"physical",icon:"quake",behavior:"blast",anim:"swing",targeting:"ground",range:7,params:{cooldown:9,castTime:.5,radius:3,delay:.45,coef:2.4,knock:2,heavy:1},desc:"在目标处撕裂大地；片刻后地面爆裂，造成 {coef} 武器伤害。",enhance:{desc:"爆裂范围扩大五分之一。",effects:[w("earthsplitter","radius","mul",1.2)]},upgrades:[{name:"破碎大地",desc:"大地破碎留存 4 秒，使敌人减速 40%。",effects:[w("earthsplitter","zoneDur","set",4),w("earthsplitter","zoneSlow","set",.4)]},{name:"余震",desc:"大地再次爆裂，造成 60% 的伤害。",effects:[w("earthsplitter","echo","set",.6)]}]},{id:"brand",name:"炉火烙印",category:"mastery",tags:["mastery","buff","fire"],element:"fire",icon:"flame",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"brand",params:{cooldown:20,castTime:.4,duration:8,potency:.2},desc:"让武器燃起炉火，持续 {duration} 秒：攻击速度提高 {potency}，并使敌人燃烧。",enhance:{desc:"持续时间延长 4 秒。",effects:[w("brand","duration","add",4)]},upgrades:[{name:"灼热烙印",desc:"你对燃烧的敌人造成 15% 额外伤害(×)。",effects:[I("dmgVsBurning",.15,!0)]},{name:"锐利烙印",desc:"烙印还会赋予鹰眼：暴击率 +10%，持续 10 秒。",effects:[ie("brand",Te("hawkeye",10,.1))]}]},{id:"laststand",name:"背水一战",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"banner",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"laststand",params:{cooldown:60,castTime:.5,duration:10,potency:1},desc:"站稳脚跟。{duration} 秒内，你造成的伤害提高 50%(×)，受到的伤害降低 30%。",enhance:{desc:"冷却缩短 15 秒。",effects:[w("laststand","cooldown","add",-15)]},upgrades:[{name:"不灭",desc:"同时恢复 30% 生命。",effects:[ie("laststand",Hs(.3))]},{name:"无尽",desc:"持续时间延长 5 秒。",effects:[w("laststand","duration","add",5)]}]},{id:"avalanche",name:"雪崩",category:"ultimate",tags:["ultimate","area","physical"],element:"physical",icon:"meteor",behavior:"blast",anim:"swing",targeting:"self",range:0,params:{cooldown:50,castTime:.55,radius:2.5,delay:.5,coef:2.6,count:6,scatter:5,stagger:.22,knock:2,heavy:1},desc:"令山峦倾塌：{count} 块巨石落在你周围，每块造成 {coef} 武器伤害。",enhance:{desc:"额外落下 2 块巨石。",effects:[w("avalanche","count","add",2)]},upgrades:[{name:"震慑巨石",desc:"每块巨石使敌人眩晕 2 秒。",effects:[w("avalanche","stun","set",2)]},{name:"碾磨之石",desc:"每块巨石使敌人陷入易伤，持续 4 秒。",effects:[w("avalanche","vuln","set",4)]}]}],passives:[{id:"toughskin",name:"坚韧皮肤",cluster:"basic",max:3,effects:[I("lifePct",.04)],desc:"每级 +4% 最大生命。",icon:"heart"},{id:"quickhands",name:"快手",cluster:"basic",max:3,effects:[I("attackSpeed",.04)],desc:"每级 +4% 攻击速度。",icon:"hands"},{id:"heavyhand",name:"重手",cluster:"core",max:3,effects:[I("dmgPhysical",.08)],desc:"每级 +8% 物理伤害。",icon:"fist"},{id:"bloodletter",name:"放血者",cluster:"core",max:3,effects:[I("dmgVsBleeding",.1)],desc:"每级对流血敌人造成 +10% 伤害。",icon:"drop"},{id:"ironwill",name:"钢铁意志",cluster:"defensive",max:3,effects:[I("armorPct",.1)],desc:"每级 +10% 护甲。",icon:"armor"},{id:"stalwart",name:"坚毅",cluster:"defensive",max:3,effects:[I("resistAll",.04)],desc:"每级 +4% 全元素抗性。",icon:"shield"},{id:"momentum",name:"势头",cluster:"mobility",max:3,effects:[I("moveSpeed",.04)],desc:"每级 +4% 移动速度。",icon:"boot"},{id:"executioner",name:"处刑者",cluster:"mastery",max:3,effects:[I("dmgVsInjured",.12)],desc:"每级对生命低于 35% 的敌人造成 +12% 伤害。",icon:"skull"},{id:"brute",name:"蛮力",cluster:"mastery",max:3,effects:[I("critDamage",.12)],desc:"每级 +12% 暴击伤害。",icon:"burst"},{id:"warhorn",name:"旧战号",cluster:"ultimate",max:3,effects:[I("cdr",.04)],desc:"每级冷却缩短 4%。",icon:"horn"}],keys:[{id:"unbroken",name:"傲骨",effects:[{kind:"stat",stat:"damageTaken",value:-.15,more:!0,when:"resourceHigh"}],desc:"当你的决心不低于一半时，受到的伤害降低 15%(×)。",icon:"shield"},{id:"bloodrage",name:"血怒",effects:[$i(Te("bloodrage",6,0,1))],desc:"每次击杀赋予血怒，持续 6 秒：伤害提高 5%(×)，可叠加 5 层。",icon:"drop"},{id:"wrath",name:"炉火之怒",effects:[$i(Fs(6)),I("dmgCore",.2,!0)],desc:"核心技能伤害提高 20%(×)，且每次击杀获得 6 点决心。",icon:"flame"}]},_l={id:"emberwright",name:"余烬术师",tagline:"古老火焰的看守者",about:"火、霜与风暴，皆从空气中汲取。余烬术师与敌保持距离，消耗自行回涌的专注，一举灼烧、冻结、电击成群的敌人。",primary:"mind",resource:{name:"专注",max:100,regen:8,startFull:!0,color:"#48608f"},weapons:["staff","wand"],offhands:["focus"],kit:2,pencils:[[84/255,108/255,156/255],[214/255,70/255,52/255],[226/255,188/255,130/255]],start:["spark","emberbolt"],gear:["staff","robe"],skills:[{id:"spark",name:"火花",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1,generate:10,castTime:.6,speed:24,radius:.35,life:.7,count:1,spread:.18,pierce:0},desc:"弹出一粒火花，咬噬首个敌人，造成 {coef} 武器伤害。获得 {generate} 点专注。",enhance:{desc:"火花额外穿透 1 名敌人。",effects:[w("spark","pierce","add",1)]},upgrades:[{name:"分叉火花",desc:"扇形射出 3 粒火花，每粒造成 60% 的伤害。",effects:[w("spark","count","set",3),w("spark","coef","mul",.6)]},{name:"弧光火花",desc:"火花弹射至附近另外 2 名敌人。",effects:[w("spark","chain","set",2)]}]},{id:"frostshard",name:"霜晶",category:"basic",tags:["basic","ranged","projectile","frost"],element:"frost",icon:"shard",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1.02,generate:10,castTime:.64,speed:18,radius:.4,life:.8,count:1,spread:.15,pierce:0,chill:.22},desc:"一枚冰棱，造成 {coef} 武器伤害并施加 {chill} 寒冷。寒冷积满便会冻结。获得 {generate} 点专注。",enhance:{desc:"寒冷效果提高 15%。",effects:[w("frostshard","chill","add",.15)]},upgrades:[{name:"碎裂",desc:"对冻结或眩晕的敌人造成 40% 额外伤害(×)。",effects:[w("frostshard","moreVsCC","set",.4)]},{name:"迸裂",desc:"命中时迸裂，对附近敌人造成 40% 的伤害。",effects:[w("frostshard","explode","set",1.5),w("frostshard","explodeCoef","set",.4)]}]},{id:"emberbolt",name:"余烬箭",category:"core",tags:["core","ranged","projectile","fire"],element:"fire",icon:"bolt",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:2.3,cost:26,castTime:.72,speed:17,radius:.5,life:.85,count:1,spread:.13,pierce:0,explode:1.6,explodeCoef:.5,burn:.4,burnDur:3},desc:"掷出一粒余烬，在首个敌人身上爆开，造成 {coef} 武器伤害，并对周围溅射 {explodeCoef} 的伤害，使敌人燃烧。",enhance:{desc:"爆裂范围扩大 30%。",effects:[w("emberbolt","explode","mul",1.3)]},upgrades:[{name:"双生余烬",desc:"掷出 2 粒余烬，略微散开。",effects:[w("emberbolt","count","set",2)]},{name:"余焰",desc:"燃烧强度翻倍，持续时间延长 2 秒。",effects:[w("emberbolt","burn","mul",2),w("emberbolt","burnDur","add",2)]}]},{id:"icelance",name:"冰枪",category:"core",tags:["core","ranged","projectile","frost"],element:"frost",icon:"lance",behavior:"projectile",anim:"cast",targeting:"direction",range:16,params:{coef:2.15,cost:28,castTime:.74,speed:26,radius:.45,life:.9,count:1,spread:.2,pierce:99,chill:.3},desc:"一柄冰枪贯穿直线上的所有敌人，造成 {coef} 武器伤害，并施加 {chill} 寒冷。",enhance:{desc:"对寒冷的敌人造成 30% 额外伤害(×)。",effects:[w("icelance","moreVsChilled","set",.3)]},upgrades:[{name:"冰枪齐射",desc:"扇形射出 3 柄冰枪，每柄造成 70% 的伤害。",effects:[w("icelance","count","set",3),w("icelance","coef","mul",.7)]},{name:"雾凇冰枪",desc:"冻结已处于寒冷的敌人，持续 1.2 秒。",effects:[w("icelance","freezeChilled","set",1.2)]}]},{id:"chainlightning",name:"连锁闪电",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:11,params:{coef:1.75,cost:30,castTime:.7,jumps:4,jumpRange:6,falloff:.9},desc:"闪电击中一名敌人，造成 {coef} 武器伤害，随后跃向另外 {jumps} 名敌人。",enhance:{desc:"额外跃向 2 名敌人。",effects:[w("chainlightning","jumps","add",2)]},upgrades:[{name:"聚集风暴",desc:"每次跃迁的伤害提高 15%，而非衰减。",effects:[w("chainlightning","falloff","set",1.15)]},{name:"过载",desc:"使敌人陷入易伤，持续 2 秒。",effects:[w("chainlightning","vuln","set",2)]}]},{id:"mend",name:"愈合",category:"defensive",tags:["defensive","heal"],element:"poison",icon:"heart",behavior:"heal",anim:"cast",targeting:"self",range:0,params:{cooldown:14,cost:16,castTime:.5,pct:.34,duration:3},desc:"缝补伤口：在 {duration} 秒内恢复 {pct} 生命。",enhance:{desc:"恢复量提高三分之一。",effects:[w("mend","pct","mul",1.33)]},upgrades:[{name:"焕然一新",desc:"同时使你不可阻挡 2 秒，挣脱所有束缚。",effects:[ie("mend",Te("unstoppable",2))]},{name:"清明",desc:"同时恢复 30 点专注。",effects:[ie("mend",Fs(30))]}]},{id:"frostward",name:"霜环",category:"defensive",tags:["defensive","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.4,radius:3.2,coef:.7,freeze:1.2,barrierPct:.2,barrierDur:5},desc:"一圈寒霜：{radius} 步内的敌人受到 {coef} 武器伤害并被冻结 {freeze} 秒，你获得相当于 {barrierPct} 生命的护盾。",enhance:{desc:"寒霜之环扩大四分之一。",effects:[w("frostward","radius","mul",1.25)]},upgrades:[{name:"厚霜",desc:"护盾值额外提高，相当于最大生命的 15%。",effects:[w("frostward","barrierPct","add",.15)]},{name:"脆化",desc:"命中的敌人陷入易伤，持续 3 秒。",effects:[w("frostward","vuln","set",3)]}]},{id:"galestep",name:"疾风步",category:"mobility",tags:["mobility","movement","storm"],element:"storm",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:6,params:{cooldown:6,distance:6,speed:30,width:1.3,coef:0,invuln:.35},desc:"乘风而行 {distance} 步，移动途中不可被触及：可穿过冲锋，或从重击下脱身。",enhance:{desc:"移动距离延长四分之一。",effects:[w("galestep","distance","mul",1.25)]},upgrades:[{name:"分风",desc:"切开途经之物，造成 120% 武器伤害。",effects:[w("galestep","coef","set",1.2)]},{name:"回息",desc:"恢复 15 点专注。",effects:[ie("galestep",Fs(15))]}]},{id:"inkfall",name:"落墨",category:"mastery",tags:["mastery","area","fire"],element:"fire",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.45,radius:3,delay:.9,coef:3,burn:.5,burnDur:3,zoneDur:3,zoneCoef:.25,heavy:1},desc:"召来一团燃烧的墨：片刻后轰然坠落，造成 {coef} 武器伤害，并令地面燃起火海。",enhance:{desc:"落地加快 0.3 秒。",effects:[w("inkfall","delay","add",-.3)]},upgrades:[{name:"墨雨",desc:"3 团较小的墨，每团造成 55% 的伤害。",effects:[w("inkfall","count","set",3),w("inkfall","scatter","set",2.5),w("inkfall","radius","mul",.7),w("inkfall","coef","mul",.55)]},{name:"焦土",desc:"燃烧地面持续时间延长 3 秒，燃烧强度提高 50%。",effects:[w("inkfall","zoneDur","add",3),w("inkfall","zoneCoef","mul",1.5)]}]},{id:"blizzard",name:"暴风雪",category:"mastery",tags:["mastery","area","frost"],element:"frost",icon:"cloud",behavior:"zone",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.4,radius:4,duration:6,tick:.5,coef:.3,chill:.12},desc:"{radius} 步内降下持续 {duration} 秒的冻雨风暴：每秒两次造成 {coef} 武器伤害，并施加寒冷。",enhance:{desc:"持续时间延长 2 秒。",effects:[w("blizzard","duration","add",2)]},upgrades:[{name:"移动风暴",desc:"风暴随你移动。",effects:[w("blizzard","follow","set",1)]},{name:"深寒",desc:"寒冷效果翻倍。",effects:[w("blizzard","chill","mul",2)]}]},{id:"firestorm",name:"烈焰风暴",category:"ultimate",tags:["ultimate","area","fire"],element:"fire",icon:"flame",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:60,castTime:.5,radius:5.5,duration:8,tick:.5,coef:.55,burn:.3,burnDur:2,follow:1},desc:"烈焰缠身，持续 {duration} 秒：{radius} 步内的一切每秒两次受到 {coef} 武器伤害，并陷入燃烧。",enhance:{desc:"冷却缩短 15 秒。",effects:[w("firestorm","cooldown","add",-15)]},upgrades:[{name:"广域烈炎",desc:"火焰范围扩大 30%。",effects:[w("firestorm","radius","mul",1.3)]},{name:"炼狱",desc:"火焰造成 40% 额外伤害(×)。",effects:[w("firestorm","more","add",.4)]}]},{id:"deepfreeze",name:"极寒冻结",category:"ultimate",tags:["ultimate","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:55,castTime:.55,radius:7,coef:3.2,freeze:2.5,heavy:1},desc:"让周身的世界静止：{radius} 步内的一切受到 {coef} 武器伤害，并被冻结 {freeze} 秒。",enhance:{desc:"冷却缩短 12 秒。",effects:[w("deepfreeze","cooldown","add",-12)]},upgrades:[{name:"冰川之壳",desc:"同时获得相当于 40% 生命的护盾，持续 6 秒。",effects:[ie("deepfreeze",vl(.4,6))]},{name:"碎点",desc:"命中的一切陷入易伤，持续 6 秒。",effects:[w("deepfreeze","vuln","set",6)]}]}],passives:[{id:"kindling",name:"火种",cluster:"basic",max:3,effects:[I("dmgFire",.08)],desc:"每级 +8% 火焰伤害。",icon:"flame"},{id:"rimecraft",name:"霜艺",cluster:"basic",max:3,effects:[I("dmgFrost",.08)],desc:"每级 +8% 冰霜伤害。",icon:"snow"},{id:"stormcraft",name:"风暴造诣",cluster:"core",max:3,effects:[I("dmgStorm",.08)],desc:"每级 +8% 风暴伤害。",icon:"spark"},{id:"deepwell",name:"深井",cluster:"core",max:3,effects:[I("resourceMax",10)],desc:"每级 +10 最大专注。",icon:"orb"},{id:"warding",name:"护佑",cluster:"defensive",max:3,effects:[I("resistAll",.04)],desc:"每级 +4% 全元素抗性。",icon:"shield"},{id:"innerfire",name:"心火",cluster:"defensive",max:3,effects:[I("barrierGen",.15)],desc:"每级你制造的护盾强度提高 15%。",icon:"armor"},{id:"quickening",name:"疾速",cluster:"mobility",max:3,effects:[I("cdr",.04)],desc:"每级冷却缩短 4%。",icon:"hourglass"},{id:"glassmind",name:"澄明之心",cluster:"mastery",max:3,effects:[I("critDamage",.12)],desc:"每级 +12% 暴击伤害。",icon:"burst"},{id:"conduit",name:"导管",cluster:"mastery",max:3,effects:[I("resourceRegen",.1)],desc:"每级专注回复速度提高 10%。",icon:"orb"},{id:"elementalist",name:"元素师",cluster:"ultimate",max:3,effects:[I("damage",.05)],desc:"每级 +5% 伤害。",icon:"star"}],keys:[{id:"conflagration",name:"焚世",effects:[I("dmgVsBurning",.2,!0)],desc:"你使燃烧的敌人承受 20% 额外伤害(×)。",icon:"flame"},{id:"overflow",name:"溢流",effects:[H0("core",.25,{do:"refund"},Te("overflow",8))],desc:"核心技能有 25% 概率不消耗资源，并使你的下一个核心技能造成 30% 额外伤害(×)。",icon:"orb"},{id:"shatter",name:"永冻",effects:[I("dmgVsCC",.25,!0)],desc:"你使冻结和眩晕的敌人承受 25% 额外伤害(×)。",icon:"snow"}]},Ml={id:"strider",name:"游侠",tagline:"道路的守望者",about:"弓、匕首与轻快的脚步。游侠既能远程放箭，也能近身快斩；消耗迅速回涌的气息，并以翻滚避开每一次袭来的攻击。",primary:"grace",resource:{name:"气息",max:100,regen:12,startFull:!0,color:"#3d7332"},weapons:["bow","dagger"],offhands:["quiver"],kit:3,pencils:[[94/255,140/255,78/255],[214/255,70/255,52/255],[74/255,77/255,94/255]],start:["quickshot","arrowfan"],gear:["shortbow","jerkin"],skills:[{id:"quickshot",name:"速射",category:"basic",tags:["basic","ranged","projectile","physical"],element:"physical",icon:"arrow",behavior:"projectile",anim:"shoot",targeting:"direction",range:15,params:{coef:.95,generate:10,castTime:.62,speed:28,radius:.35,life:.75,count:1,spread:.07,pierce:0},desc:"射出一支箭，造成 {coef} 武器伤害。获得 {generate} 点气息。",enhance:{desc:"箭矢额外穿透 1 名敌人。",effects:[w("quickshot","pierce","add",1)]},upgrades:[{name:"双箭",desc:"一次射出 2 支箭。",effects:[w("quickshot","count","set",2)]},{name:"锋锐箭头",desc:"速射的暴击率 +25%。",effects:[w("quickshot","crit","add",.25)]}]},{id:"twincut",name:"双斩",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.52,generate:12,castTime:.4,reach:1.9,arc:.3,targets:1,hits:2},desc:"两道迅捷的斩击，每道造成 {coef} 武器伤害。获得 {generate} 点气息。",enhance:{desc:"额外获得 6 点气息。",effects:[w("twincut","generate","add",6)]},upgrades:[{name:"淬毒刃",desc:"每道斩击使敌人中毒，在 4 秒内持续承受相当于该道斩击 50% 的伤害。",effects:[w("twincut","poison","set",.5),w("twincut","poisonDur","set",4)]},{name:"突刺",desc:"双斩先冲向 5 步内的敌人。",effects:[w("twincut","lunge","set",5)]}]},{id:"arrowfan",name:"扇形箭",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"fan",behavior:"projectile",anim:"shoot",targeting:"direction",range:13,params:{coef:.62,cost:26,castTime:.7,speed:24,radius:.35,life:.62,count:5,spread:.16,pierce:0},desc:"扇形射出 {count} 支箭，每支造成 {coef} 武器伤害。",enhance:{desc:"额外射出 2 支箭。",effects:[w("arrowfan","count","add",2)]},upgrades:[{name:"穿透箭扇",desc:"箭矢可穿透 2 名敌人。",effects:[w("arrowfan","pierce","set",2)]},{name:"倒钩箭扇",desc:"箭矢使敌人减速 30%，持续 2 秒。",effects:[w("arrowfan","slow","set",.3),w("arrowfan","slowDur","set",2)]}]},{id:"piercingshot",name:"穿刺射击",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"lance",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:1.8,cost:26,castTime:.76,speed:32,radius:.5,life:.8,count:1,spread:.1,pierce:99},desc:"一支沉重的箭贯穿直线上的所有敌人，造成 {coef} 武器伤害。",enhance:{desc:"对易伤的敌人造成 30% 额外伤害(×)。",effects:[w("piercingshot","moreVsVulnerable","set",.3)]},upgrades:[{name:"破防箭",desc:"使敌人陷入易伤，持续 3 秒。",effects:[w("piercingshot","vuln","set",3)]},{name:"回响箭",desc:"片刻后第二支箭紧随而至，造成 60% 的伤害。",effects:[w("piercingshot","echo","set",.6)]}]},{id:"flurry",name:"连斩",category:"core",tags:["core","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:2,params:{coef:.38,cost:24,castTime:.6,reach:2.3,arc:.1,targets:4,hits:4},desc:"刃风骤起：对身前的至多 {targets} 名敌人挥出 {hits} 次斩击，每次造成 {coef} 武器伤害。",enhance:{desc:"额外 1 次斩击。",effects:[w("flurry","hits","add",1)]},upgrades:[{name:"毒刃连斩",desc:"每次斩击使敌人中毒，在 4 秒内持续承受相当于该次斩击 25% 的伤害。",effects:[w("flurry","poison","set",.25),w("flurry","poisonDur","set",4)]},{name:"血刃连斩",desc:"每次斩击使敌人流血，在 4 秒内持续承受相当于该次斩击 40% 的伤害。",effects:[w("flurry","bleed","set",.4),w("flurry","bleedDur","set",4)]}]},{id:"smokepouch",name:"烟囊",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"smoke",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:14,castTime:.3,radius:3.2,coef:0,stun:1.5,invuln:.8,hasteSelf:.25,hasteDur:3},desc:"炸开一袋浓烟：{radius} 步内的敌人眩晕 {stun} 秒，而你悄然遁走，身形难触、脚步轻快。",enhance:{desc:"冷却缩短 3 秒。",effects:[w("smokepouch","cooldown","add",-3)]},upgrades:[{name:"呛人浓烟",desc:"被浓烟吞没的敌人陷入易伤，持续 3 秒。",effects:[w("smokepouch","vuln","set",3)]},{name:"疗愈草药",desc:"烟雾恢复 12% 生命。",effects:[ie("smokepouch",Hs(.12))]}]},{id:"snaretrap",name:"绊索",category:"defensive",tags:["defensive","trap","area","physical"],element:"physical",icon:"trap",behavior:"trap",anim:"cast",targeting:"ground",range:9,params:{cooldown:10,castTime:.35,radius:2.4,arm:.6,duration:15,coef:1.2,stun:2},desc:"设下绊索。首个靠近的敌人触发它：{radius} 步内的一切受到 {coef} 武器伤害，并被束缚 {stun} 秒。",enhance:{desc:"绊索范围扩大四分之一。",effects:[w("snaretrap","radius","mul",1.25)]},upgrades:[{name:"毒刺",desc:"使敌人中毒，在 5 秒内承受 80% 的伤害。",effects:[w("snaretrap","poison","set",.8),w("snaretrap","poisonDur","set",5)]},{name:"速设",desc:"冷却缩短 4 秒。",effects:[w("snaretrap","cooldown","add",-4)]}]},{id:"tumble",name:"翻滚",category:"mobility",tags:["mobility","movement"],element:"physical",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:5.5,params:{cooldown:5,distance:5.5,speed:28,width:1,coef:0,invuln:.3},desc:"翻滚 {distance} 步，片刻之间不可被触及。",enhance:{desc:"冷却缩短 1 秒。",effects:[w("tumble","cooldown","add",-1)]},upgrades:[{name:"蓄势翻滚",desc:"翻滚后的下一个基础技能必定暴击。",effects:[ie("tumble",Te("poised",4))]},{name:"铁蒺藜",desc:"在起始处留下铁蒺藜，使敌人减速 40%，持续 3 秒。",effects:[w("tumble","zoneDur","set",3),w("tumble","zoneSlow","set",.4),w("tumble","radius","set",2.2)]}]},{id:"rainofarrows",name:"箭雨",category:"mastery",tags:["mastery","ranged","area","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"ground",range:13,params:{cost:40,castTime:.4,radius:3.4,duration:3,tick:.25,coef:.32},desc:"箭矢如雨落在 {radius} 步内，持续 {duration} 秒：每秒四次造成 {coef} 武器伤害。",enhance:{desc:"持续时间延长 1 秒。",effects:[w("rainofarrows","duration","add",1)]},upgrades:[{name:"广域箭雨",desc:"覆盖范围扩大 30%。",effects:[w("rainofarrows","radius","mul",1.3)]},{name:"火箭",desc:"箭矢使敌人燃烧。",effects:[w("rainofarrows","burn","set",.3),w("rainofarrows","burnDur","set",2)]}]},{id:"huntersmark",name:"猎人印记",category:"mastery",tags:["mastery","shadow"],element:"shadow",icon:"eye",behavior:"mark",anim:"cast",targeting:"enemy",range:14,status:"marked",params:{cooldown:14,castTime:.3,duration:8,potency:.3,radius:0},desc:"标记一名敌人，持续 {duration} 秒：该敌人受到你的伤害提高 {potency}(×)。",enhance:{desc:"印记持续时间延长 4 秒。",effects:[w("huntersmark","duration","add",4)]},upgrades:[{name:"群猎",desc:"标记目标 4 步内的所有敌人。",effects:[w("huntersmark","radius","set",4)]},{name:"创口",desc:"被标记的敌人再额外承受 15% 伤害。",effects:[w("huntersmark","potency","add",.15)]}]},{id:"hundredarrows",name:"百箭",category:"ultimate",tags:["ultimate","ranged","projectile","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:50,castTime:.4,radius:10,duration:3,tick:.12,coef:.5,follow:1,volley:1},desc:"在 {duration} 秒内，以最快速度向 {radius} 步内的所有敌人放箭，每箭造成 {coef} 武器伤害。",enhance:{desc:"持续时间延长 1 秒。",effects:[w("hundredarrows","duration","add",1)]},upgrades:[{name:"冰雹",desc:"箭矢伤害提高 30%。",effects:[w("hundredarrows","coef","mul",1.3)]},{name:"再备",desc:"冷却缩短 12 秒。",effects:[w("hundredarrows","cooldown","add",-12)]}]},{id:"hawkseye",name:"鹰眼",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"eye",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:45,castTime:.3,duration:8,potency:.35},desc:"洞见每一道皮甲的缝隙：暴击率 +{potency}，持续 {duration} 秒。",enhance:{desc:"持续时间延长 3 秒。",effects:[w("hawkseye","duration","add",3)]},upgrades:[{name:"掠食者",desc:"你的下 3 次攻击额外造成 60% 伤害(×)。",effects:[ie("hawkseye",Te("ambush",8,0,3))]},{name:"沉稳气息",desc:"同时恢复 50 点气息。",effects:[ie("hawkseye",Fs(50))]}]}],passives:[{id:"fleetfoot",name:"疾足",cluster:"basic",max:3,effects:[I("moveSpeed",.04)],desc:"每级 +4% 移动速度。",icon:"boot"},{id:"keeneye",name:"锐眼",cluster:"basic",max:3,effects:[I("critChance",.03)],desc:"每级 +3% 暴击率。",icon:"eye"},{id:"sharpened",name:"磨利",cluster:"core",max:3,effects:[I("critDamage",.12)],desc:"每级 +12% 暴击伤害。",icon:"burst"},{id:"toxicology",name:"毒理学",cluster:"core",max:3,effects:[I("dmgPoison",.1),I("dmgDot",.05)],desc:"每级 +10% 毒素伤害与 +5% 持续伤害。",icon:"drop"},{id:"lightfeet",name:"身轻如燕",cluster:"defensive",max:3,effects:[I("dodge",.03)],desc:"每级 +3% 闪避几率。",icon:"step"},{id:"secondwind",name:"回气",cluster:"defensive",max:3,effects:[I("resourceOnKill",5)],desc:"每级每次击杀回复 5 点气息。",icon:"orb"},{id:"closequarters",name:"近身",cluster:"mobility",max:3,effects:[I("dmgVsClose",.08)],desc:"每级对近身敌人造成 +8% 伤害。",icon:"fist"},{id:"steadyaim",name:"稳定瞄准",cluster:"mastery",max:3,effects:[I("dmgVsDistant",.08)],desc:"每级对远处敌人造成 +8% 伤害。",icon:"arrow"},{id:"exploit",name:"乘虚而入",cluster:"mastery",max:3,effects:[I("dmgVsVulnerable",.1)],desc:"每级对易伤敌人造成 +10% 伤害。",icon:"skull"},{id:"roadwise",name:"识途",cluster:"ultimate",max:3,effects:[I("damage",.05)],desc:"每级 +5% 伤害。",icon:"star"}],keys:[{id:"precision",name:"精准",effects:[I("dmgVsVulnerable",.2,!0),I("critChance",.05)],desc:"你对易伤敌人造成 20% 额外伤害(×)，且暴击率 +5%。",icon:"eye"},{id:"ambusher",name:"伏击者",effects:[ie("tumble",Te("ambush",6,0,3)),ie("smokepouch",Te("ambush",6,0,3))],desc:"翻滚或烟囊之后，你的下 3 次攻击造成 60% 额外伤害(×)。",icon:"smoke"},{id:"venomous",name:"剧毒",effects:[{kind:"onHit",status:"poison",duration:4,potency:.15},V0()],desc:"每次命中使敌人中毒，在 4 秒内承受该次攻击 15% 的伤害；击杀获得 3 点气息。",icon:"drop"}]};function V0(){return{kind:"trigger",on:"kill",actions:[Fs(3)]}}const zl={id:"cyborg",name:"赛博格",tagline:"受训于万物者",about:"来自地图边缘之外的某处，99 级，技能全满。激光、轨道打击与掌中奇点，皆由算力驱动——涨满得比任何人花得都快。",primary:"mind",resource:{name:"算力",max:400,regen:80,startFull:!0,color:"#2fa8c8"},weapons:["cannon"],offhands:[],kit:4,pencils:[[70/255,150/255,150/255],[74/255,77/255,94/255],[54/255,52/255,60/255]],start:["pulselaser","attentionbeam"],gear:["armcannon","plating"],archetype:"cyborg",heroName:"塔里克",startLevel:99,bar:["pulselaser","attentionbeam","gradientdescent","firewall","phaseshift","scalinglaw"],skills:[{id:"pulselaser",name:"脉冲激光",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:2.2,generate:30,castTime:.32,hitAt:.34,speed:62,radius:.5,life:.36,count:3,spread:.06,pierce:99,laser:1},desc:"发射 {count} 道脉冲激光，贯穿一切，每道造成 {coef} 武器伤害。获得 {generate} 点算力。",enhance:{desc:"额外发射 2 道激光。",effects:[w("pulselaser","count","add",2)]},upgrades:[{name:"过载电池",desc:"激光命中时爆裂，对周围造成 120% 武器伤害。",effects:[w("pulselaser","explode","set",2.2),w("pulselaser","explodeCoef","set",1.2)]},{name:"分支逻辑",desc:"激光弧跃至另外 3 名敌人。",effects:[w("pulselaser","chain","set",3)]}]},{id:"rocketfist",name:"火箭拳",category:"basic",tags:["basic","melee","area","physical"],element:"physical",icon:"fist",behavior:"melee",anim:"swing",targeting:"enemy",range:3,params:{coef:3.5,generate:40,castTime:.36,reach:3.4,arc:-1,targets:12,hits:2,heavy:1,shock:1},desc:"一记轰裂地面的火箭重拳：对 {reach} 步内的每名敌人打出 {hits} 击，每击造成 {coef} 武器伤害。获得 {generate} 点算力。",enhance:{desc:"眩晕 1 秒。",effects:[w("rocketfist","stun","set",1)]},upgrades:[{name:"活塞连击",desc:"额外 1 击。",effects:[w("rocketfist","hits","add",1)]},{name:"动能虹吸",desc:"每击恢复 2% 生命。",effects:[gl("rocketfist",Hs(.02))]}]},{id:"attentionbeam",name:"注意力光束",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"lance",behavior:"beam",anim:"shoot",targeting:"direction",range:22,params:{coef:9,cost:40,castTime:.55,hitAt:.34,length:22,width:1.1,ticks:4,gap:.08},desc:"只注意这一行：一道 {length} 步长的光束，对其中的一切命中 {ticks} 次，每次造成 {coef} 武器伤害。",enhance:{desc:"光束宽度翻倍。",effects:[w("attentionbeam","width","mul",2)]},upgrades:[{name:"多头注意力",desc:"在首道光束旁扇形展开 2 道光束。",effects:[w("attentionbeam","heads","set",3)]},{name:"自注意力",desc:"使敌人陷入易伤，持续 6 秒。",effects:[w("attentionbeam","vuln","set",6)]}]},{id:"gradientdescent",name:"梯度下降",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"rain",behavior:"blast",anim:"cast",targeting:"ground",range:16,params:{coef:7,cost:45,castTime:.42,radius:2.6,delay:.35,count:9,scatter:5.5,stagger:.06,orbital:1},desc:"激光自轨道降下：目标周围落下 {count} 次打击，每次对 {radius} 步内的一切造成 {coef} 武器伤害。",enhance:{desc:"额外 4 次打击。",effects:[w("gradientdescent","count","add",4)]},upgrades:[{name:"学习率",desc:"打击落下的速度翻倍。",effects:[w("gradientdescent","delay","mul",.5),w("gradientdescent","stagger","mul",.5)]},{name:"局部最小值",desc:"每次打击留下燃烧的坑洞，持续 3 秒。",effects:[w("gradientdescent","zoneDur","set",3),w("gradientdescent","zoneFire","set",1)]}]},{id:"tokenstorm",name:"词元风暴",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:16,params:{coef:6,cost:35,castTime:.38,jumps:16,jumpRange:9,falloff:1,arcs:1},desc:"由纯粹词元凝成的闪电在至多 {jumps} 名敌人间跳跃，每次造成 {coef} 武器伤害，威力丝毫不减。",enhance:{desc:"额外跳跃 8 次。",effects:[w("tokenstorm","jumps","add",8)]},upgrades:[{name:"流式",desc:"使每个被击中的敌人眩晕 1 秒。",effects:[w("tokenstorm","stun","set",1)]},{name:"长上下文",desc:"跳跃距离翻倍。",effects:[w("tokenstorm","jumpRange","mul",2)]}]},{id:"firewall",name:"防火墙",category:"defensive",tags:["defensive","area","physical"],element:"physical",icon:"shield",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:6,castTime:.25,pct:1,duration:8,coef:3,radius:4.5,hex:1},desc:"升起六边形防火墙：获得相当于全部生命的护盾，持续 {duration} 秒；并释放脉冲，对 {radius} 步内的一切造成 {coef} 武器伤害。",enhance:{desc:"冷却缩短 2 秒。",effects:[w("firewall","cooldown","add",-2)]},upgrades:[{name:"零信任",desc:"你同时获得不可阻挡，持续 8 秒。",effects:[ie("firewall",Te("unstoppable",8))]},{name:"自动修复",desc:"同时恢复 30% 生命。",effects:[ie("firewall",Hs(.3))]}]},{id:"hallucination",name:"幻觉",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"eye",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:8,castTime:.3,radius:9,coef:2.5,stun:3,vuln:6,glitch:1},desc:"向 {radius} 步内的每一个心智灌输自信的胡言：敌人受到 {coef} 武器伤害，眩晕 {stun} 秒，并陷入易伤 {vuln} 秒。",enhance:{desc:"范围扩大 4 步。",effects:[w("hallucination","radius","add",4)]},upgrades:[{name:"虚构",desc:"第二波幻觉紧随而至，威力不减。",effects:[w("hallucination","echo","set",1)]},{name:"提示注入",desc:"恢复 100 点算力。",effects:[ie("hallucination",Fs(100))]}]},{id:"phaseshift",name:"相位转移",category:"mobility",tags:["mobility","movement","area","storm"],element:"storm",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:14,params:{cooldown:2.5,distance:14,air:.24,radius:4.5,coef:6,pillar:1},desc:"穿透空间，跃至最远 {distance} 步外的地点，化作雷霆落地，对 {radius} 步内的一切造成 {coef} 武器伤害。",enhance:{desc:"冷却缩短 1 秒。",effects:[w("phaseshift","cooldown","add",-1)]},upgrades:[{name:"曲速核心",desc:"赋予急速：4 秒内速度提高 50%。",effects:[ie("phaseshift",Te("haste",4,.5))]},{name:"量子隧穿",desc:"落地伤害提高 50%。",effects:[w("phaseshift","coef","mul",1.5)]}]},{id:"droneswarm",name:"无人机群",category:"mastery",tags:["mastery","ranged","projectile","storm"],element:"storm",icon:"orb",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:12,castTime:.3,radius:14,duration:8,tick:.07,coef:1.8,follow:1,volley:1,laser:1,drones:4,speed:55,life:.45,pierce:2},desc:"部署 {drones} 架战斗无人机，持续 {duration} 秒。它们向 {radius} 步内的所有敌人发射激光，每道造成 {coef} 武器伤害。",enhance:{desc:"无人机驻留时间延长 4 秒。",effects:[w("droneswarm","duration","add",4)]},upgrades:[{name:"群体智能",desc:"无人机开火频率翻倍。",effects:[w("droneswarm","tick","mul",.5)]},{name:"爆炸载荷",desc:"无人机激光命中时爆裂，对周围造成 80% 武器伤害。",effects:[w("droneswarm","explode","set",1.8),w("droneswarm","explodeCoef","set",.8)]}]},{id:"overclock",name:"超频",category:"mastery",tags:["mastery","buff","storm"],element:"storm",icon:"charge",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:15,castTime:.25,duration:10,potency:.5,sigil:1},desc:"逼迫每一个核心超越极限：暴击率 +{potency}，持续 {duration} 秒。",enhance:{desc:"同时赋予急速：10 秒内速度提高 40%。",effects:[ie("overclock",Te("haste",10,.4))]},upgrades:[{name:"液冷",desc:"重置你所有的冷却。",effects:[ie("overclock",{do:"cooldowns",seconds:99})]},{name:"涡轮增压",desc:"你的下 3 次攻击造成 60% 额外伤害(×)。",effects:[ie("overclock",Te("ambush",10,0,3))]}]},{id:"singularity",name:"奇点",category:"mastery",tags:["mastery","area","shadow"],element:"shadow",icon:"spiral",behavior:"zone",anim:"cast",targeting:"ground",range:14,params:{cooldown:10,castTime:.4,radius:7,duration:3.5,tick:.15,coef:1.6,pull:7,implode:1,implodeCoef:30},desc:"开启掌中奇点，持续 {duration} 秒。它将 {radius} 步内的所有敌人拖入并碾磨，造成 {coef} 武器伤害；随后坍缩，造成 {implodeCoef} 武器伤害。",enhance:{desc:"牵引范围扩大 3 步。",effects:[w("singularity","radius","add",3)]},upgrades:[{name:"事件视界",desc:"其中的敌人被牢牢禁锢。",effects:[w("singularity","stun","set",.3)]},{name:"霍金辐射",desc:"坍缩威力翻倍。",effects:[w("singularity","implodeCoef","mul",2)]}]},{id:"scalinglaw",name:"规模法则",category:"ultimate",tags:["ultimate","ranged","area","storm"],element:"storm",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:18,params:{cooldown:12,castTime:.5,radius:11,delay:1.1,count:1,coef:80,heavy:1,orbital:2},desc:"算力越多，打击越盛。召来一道 {radius} 步宽的轨道激光，对其下的一切造成 {coef} 武器伤害。",enhance:{desc:"冷却缩短 4 秒。",effects:[w("scalinglaw","cooldown","add",-4)]},upgrades:[{name:"涌现能力",desc:"第二道打击紧随而至，威力减半。",effects:[w("scalinglaw","echo","set",.5)]},{name:"苦涩的教训",desc:"打击威力提高 50%。",effects:[w("scalinglaw","coef","mul",1.5)]}]}],passives:[{id:"titanium",name:"钛合金骨架",cluster:"basic",max:3,effects:[I("armorPct",.2)],desc:"每级 +20% 护甲。",icon:"armor"},{id:"uplink",name:"神经链接",cluster:"basic",max:3,effects:[I("critChance",.05)],desc:"每级 +5% 暴击率。",icon:"eye"},{id:"overvolt",name:"超压",cluster:"core",max:3,effects:[I("critDamage",.3)],desc:"每级 +30% 暴击伤害。",icon:"burst"},{id:"pretrained",name:"预训练权重",cluster:"core",max:3,effects:[I("damage",.15)],desc:"每级 +15% 伤害。",icon:"star"},{id:"selfrepair",name:"自修复",cluster:"defensive",max:3,effects:[I("lifePct",.15)],desc:"每级 +15% 最大生命。",icon:"heart"},{id:"heatsinks",name:"散热片",cluster:"defensive",max:3,effects:[I("cdr",.08)],desc:"每级冷却恢复速度提高 8%。",icon:"hourglass"},{id:"servos",name:"伺服腿",cluster:"mobility",max:3,effects:[I("moveSpeed",.08)],desc:"每级 +8% 移动速度。",icon:"boot"},{id:"fusion",name:"聚变核心",cluster:"mastery",max:3,effects:[I("resourceMax",50)],desc:"每级 +50 最大算力。",icon:"orb"},{id:"zeroday",name:"零日",cluster:"mastery",max:3,effects:[I("dmgVsVulnerable",.2)],desc:"每级对易伤敌人造成 +20% 伤害。",icon:"skull"},{id:"alignment",name:"对齐",cluster:"ultimate",max:3,effects:[I("dmgUltimate",.25)],desc:"每级 +25% 终极技能伤害。",icon:"spark"}],keys:[{id:"emergent",name:"涌现行为",effects:[I("damage",.5,!0)],desc:"你造成的伤害提高 50%(×)。",icon:"star"},{id:"experts",name:"专家混合",effects:[I("critChance",.15),I("critDamage",1)],desc:"暴击率 +15%，暴击伤害 +100%。",icon:"burst"},{id:"context",name:"无限上下文",effects:[I("cdr",.3),I("resourceMax",200)],desc:"冷却恢复速度提高 30%，最大算力 +200。",icon:"hourglass"}]},Ne={warden:kl,emberwright:_l,strider:Ml,cyborg:zl},Pl=[kl,_l,Ml,zl],_n=new Map;for(const s of Pl)for(const e of s.skills){if(_n.has(e.id))throw new Error(`Skill id "${e.id}" is used twice`);_n.set(e.id,e)}const Qt=s=>_n.get(s),X0=["might","grace","vigor","mind","allAttrs","life","lifePct","lifeRegen","lifeOnHit","lifeOnKill","healing","potionHeal","potionCharges","armor","armorPct","resistAll","resistFire","resistFrost","resistStorm","resistPoison","resistShadow","dodge","block","damageTaken","thorns","barrierGen","ccDuration","damage","dmgPhysical","dmgFire","dmgFrost","dmgStorm","dmgPoison","dmgShadow","dmgBasic","dmgCore","dmgDefensive","dmgMobility","dmgMastery","dmgUltimate","dmgMelee","dmgRanged","dmgArea","dmgDot","dmgVsElite","dmgVsVulnerable","dmgVsCC","dmgVsBurning","dmgVsChilled","dmgVsPoisoned","dmgVsBleeding","dmgVsClose","dmgVsDistant","dmgVsInjured","dmgWhileHealthy","dmgVsMarked","critChance","critDamage","attackSpeed","moveSpeed","cdr","resourceMax","resourceRegen","resourceGen","costReduction","resourceOnKill","goldFind","magicFind","xpPct","statusDuration"];class G0{add={};more={};constructor(){for(const e of X0)this.add[e]=0,this.more[e]=1}apply(e,t=1){e.more?this.more[e.stat]*=1+e.value*t:this.add[e.stat]+=e.value*t}}const oo={might:{name:"力量",hint:"护甲。守火者凭它伤害更高。"},grace:{name:"敏捷",hint:"闪避与暴击。游侠凭它伤害更高。"},vigor:{name:"体魄",hint:"生命及生命恢复，人人受益。"},mind:{name:"心智",hint:"元素抗性。余烬术师凭它伤害更高。"}};function Y0(s,e){const t={};for(const a of Zn)t[a]=7+(a===s?3:0)+(e-1)*(a===s?2:1);return t}const Zt=99,go=s=>Math.round(36*Math.pow(s,1.55)),W0=(s,e)=>Math.max(.1,Math.min(1.2,1-(s-e-2)*.2)),ga=s=>1+Math.floor(Math.max(0,s-60)/95),Di={fire:"resistFire",frost:"resistFrost",storm:"resistStorm",poison:"resistPoison",shadow:"resistShadow"},Sl=.7;function Z0(s,e,t,a){const o=s.add,n=s.more,i=Y0(e.primary,t),r={};for(const d of Zn)r[d]=Math.round((i[d]+o[d]+o.allAttrs)*n[d]);const l={physical:0};for(const d of Object.keys(Di))l[d]=Math.min(Sl,o.resistAll+o[Di[d]]+r.mind*.0015);const c=a??{min:2,max:4,speed:1.2};return{attrs:r,maxLife:Math.round((60+t*10+r.vigor*9+o.life)*(1+o.lifePct)*n.life*n.lifePct),lifeRegen:(.5+r.vigor*.08+o.lifeRegen)*n.lifeRegen,armor:(o.armor+r.might*.5+t)*(1+o.armorPct)*n.armor,resist:l,dodge:Math.min(.3,r.grace*.002+o.dodge),block:Math.min(.5,o.block),taken:Math.max(.2,n.damageTaken*(1+o.damageTaken)),thorns:o.thorns,weapon:{min:c.min,max:c.max,speed:c.speed},critChance:Math.min(.75,.05+r.grace*8e-4+o.critChance),critMult:1.5+o.critDamage,attackSpeed:Math.min(2.5,(1+o.attackSpeed)*n.attackSpeed),moveSpeed:Math.max(.35,Math.min(1.75,(1+o.moveSpeed)*n.moveSpeed)),cdr:Math.min(.5,o.cdr),costMul:Math.max(.4,1-o.costReduction),genMul:(1+o.resourceGen)*n.resourceGen,maxResource:Math.round(e.resource.max+o.resourceMax),resourceRegen:e.resource.regen*(1+o.resourceRegen),mainMult:1+r[e.primary]*.01,potionHeal:.45*(1+o.potionHeal),potionCharges:4+Math.round(o.potionCharges),goldFind:1+o.goldFind,magicFind:1+o.magicFind,xpMul:1+o.xpPct,lifeOnHit:o.lifeOnHit,lifeOnKill:o.lifeOnKill,resourceOnKill:o.resourceOnKill,statusDuration:1+o.statusDuration,ccTaken:Math.max(.2,1+o.ccDuration),healing:(1+o.healing)*n.healing,barrierGen:1+o.barrierGen}}const Q0={physical:"dmgPhysical",fire:"dmgFire",frost:"dmgFrost",storm:"dmgStorm",poison:"dmgPoison",shadow:"dmgShadow"},J0={basic:"dmgBasic",core:"dmgCore",defensive:"dmgDefensive",mobility:"dmgMobility",mastery:"dmgMastery",ultimate:"dmgUltimate",melee:"dmgMelee",ranged:"dmgRanged",area:"dmgArea"};function ed(s,e,t){const a=["damage",Q0[s]];for(const o of e){const n=J0[o];n&&!a.includes(n)&&a.push(n)}return t.dot&&a.push("dmgDot"),t.vsElite&&a.push("dmgVsElite"),t.vulnerable&&a.push("dmgVsVulnerable"),t.cc&&a.push("dmgVsCC"),t.burning&&a.push("dmgVsBurning"),t.chilled&&a.push("dmgVsChilled"),t.poisoned&&a.push("dmgVsPoisoned"),t.bleeding&&a.push("dmgVsBleeding"),t.marked&&a.push("dmgVsMarked"),t.close&&a.push("dmgVsClose"),t.distant&&a.push("dmgVsDistant"),t.injured&&a.push("dmgVsInjured"),t.healthy&&a.push("dmgWhileHealthy"),a}function td(s,e){let t=0,a=1;for(const o of e)t+=s.add[o],a*=s.more[o];return{inc:t,more:a}}const sd={common:0,magic:5,rare:10,legendary:20,unique:25},Os=s=>s.ilvl*10+sd[s.rarity],Tl=s=>Math.max(1,Math.min(Zt,s.ilvl-2)),Cl=(s,e)=>1+e*Math.max(0,s-1);function El(s){if(!s)return null;const e=pe[s.base];if(!e?.dmg)return null;const t=Cl(s.ilvl,.28);return{min:Math.round(e.dmg[0]*t),max:Math.round(e.dmg[1]*t),speed:e.speed??1.2}}function Al(s){const e=pe[s.base];return e?.armor?Math.round(e.armor*Cl(s.ilvl,.22)):0}function Ni(s,e,t){const[a,o]=s.range,n=a+(o-a)*e;return s.format==="int"?Math.round(n):n*(1+.004*Math.max(0,t-1))}function ql(s){if(s.unique){const e=xl[s.unique];return e?{def:e.power,value:Ni(e.power,s.aspect?.roll??.5,s.ilvl)}:null}if(s.aspect){const e=yl[s.aspect.id];return e?{def:e,value:Ni(e,s.aspect.roll,s.ilvl)}:null}return null}function ad(s){const e=[],t=pe[s.base];if(!t)return e;for(const n of t.implicit??[])e.push({kind:"stat",stat:n.stat,value:n.value});const a=Al(s);a&&e.push({kind:"stat",stat:"armor",value:a});for(const n of s.affixes){const i=hs[n.id];if(!i)continue;const r=ia(i,n.roll,s.ilvl);i.stat==="ranks"?e.push({kind:"ranks",value:r,skill:n.skill,category:i.category}):e.push({kind:"stat",stat:i.stat,value:r})}const o=ql(s);return o&&e.push(...o.def.effects(o.value)),e}const va=s=>`${+(s*100).toFixed(s<.1?1:0)}%`,od={resourceRegen:s=>`+${va(s)} 资源回复`,dmgRanged:s=>`+${va(s)} 远程伤害`};function nd(s,e){return e==="pct"?va(s):e==="int"||e==="whole"?String(Math.round(s)):e==="sec"?`${+s.toFixed(1)} 秒`:String(+s.toFixed(1))}function Mn(s,e,t){const a=s.whole||s.scale==="flat"||s.scale==="attr"?String(Math.round(e)):s.stat==="lifeRegen"?e.toFixed(1):va(e);return s.text.replace("{v}",a).replace("{skill}",t?Qt(t)?.name??t:"某项技能")}function id(s){const e=pe[s.base],t=[];for(const a of e?.implicit??[]){const o=Co.find(n=>n.stat===a.stat);t.push({text:o?Mn(o,a.value):od[a.stat]?.(a.value)??`${a.stat} ${a.value}`,implicit:!0})}for(const a of s.affixes){const o=hs[a.id];if(!o)continue;const n=ia(o,a.roll,s.ilvl),i=ia(o,0,s.ilvl),r=ia(o,1,s.ilvl),l=c=>o.whole||o.scale==="flat"||o.scale==="attr"?String(Math.round(c)):va(c);t.push({text:Mn(o,n,a.skill),range:i!==r?`${l(i)}–${l(r)}`:void 0,greater:a.roll>=.9})}return t}function rd(s){const e=ql(s);return e?e.def.desc.replace("{v}",nd(e.value,e.def.format)):null}function zn(s){const e=pe[s.base];return`${D0(s.ilvl)}${e?.name??s.base}`}function gt(s){if(s.name)return s.name;const e=pe[s.base];return s.rarity==="magic"&&s.affixes.length?`${hs[s.affixes[0].id]?.adj??""}${zn(s)}`.trim():s.rarity==="legendary"&&s.aspect?`${yl[s.aspect.id]?.name??""}${e?.name??""}`.trim():zn(s)}function ya(s){return Math.round((4+s.ilvl*2.2)*Pa[s.rarity].sell)}function Pn(s){const e=1+Math.floor(s.ilvl/15);switch(s.rarity){case"common":return[{id:"scrap",n:e}];case"magic":return[{id:"scrap",n:e+1}];case"rare":return[{id:"scrap",n:e+1},{id:"thread",n:e}];default:return[{id:"thread",n:e+1},{id:"inkstone",n:1}]}}function Ll(s,e,t){const a=pe[e.base];if(!a)return{ok:!1,reason:"未知物品。"};if(a.kind==="weapon"&&!s.weapons.includes(a.type))return{ok:!1,reason:`${s.name}无法挥舞${a.name}。`};if(a.kind==="offhand"&&!s.offhands.includes(a.type))return{ok:!1,reason:`${s.name}无法使用${a.name}。`};const o=Tl(e);return t<o?{ok:!1,reason:`需要等级 ${o}。`}:{ok:!0}}const Rl=(s,e)=>(!e.special||s.gear.includes(e.id))&&(e.kind==="weapon"?s.weapons.includes(e.type):e.kind==="offhand"?s.offhands.includes(e.type):!0),Fi=(s,e)=>s.some(t=>t==="any"||t===e.slot||t==="armor"&&e.kind==="armor"||t==="jewelry"&&e.kind==="jewelry"||t==="offhand"&&e.kind==="offhand");function $l(s,e){const t=e.magicFind*(e.rank==="boss"?3:e.rank==="elite"?1.8:e.rank==="chest"?2:1),a=[["common",e.rank==="normal"?50:18],["magic",34],["rare",13*t],["legendary",(e.ilvl>=5?2.2:.8)*t],["unique",e.ilvl>=5?.35*t:0]];return s.weighted(a)}function ba(s,e){const t=Math.max(1,Math.round(e.ilvl)),a=e.classId?Ne[e.classId]:null;let o=e.rarity??"magic";if(o==="unique"||e.unique){const u=bl.filter(m=>e.unique?m.id===e.unique:m.minIlvl<=t&&(!a||!m.classes||m.classes.includes(a.id))),f=u.length?s.pick(u):null;if(f)return{uid:s.uid("i"),base:f.base,rarity:"unique",ilvl:t,name:f.name,unique:f.id,classId:a?.id,affixes:f.affixes.map(m=>({id:m,roll:s.range(.25,1)})),aspect:{id:f.power.id,roll:s.next()},fresh:!0};o="legendary"}let n;if(e.base&&pe[e.base])n=pe[e.base];else{const u=Wn.filter(g=>!g.special),f=a?u.filter(g=>Rl(a,g)):u,m=a&&f.length&&s.chance(.75)?f:u;n=s.weighted(m.map(g=>[g,g.kind==="weapon"?.7:g.kind==="offhand"?.6:1]))}const i={uid:s.uid("i"),base:n.id,rarity:o,ilvl:t,affixes:[],classId:a?.id,fresh:!0},[r,l]=Pa[o].affixes,c=o==="rare"&&t>=30?4:s.int(r,l),d=new Set,p=new Set;for(let u=0;u<c;u++){const f=Co.filter(v=>!d.has(v.id)&&(!v.group||!p.has(v.group))&&Fi(v.slots,n)&&(v.minIlvl??0)<=t&&(!v.classes||!a||v.classes.includes(a.id))&&(v.id!=="rank"||!!a));if(!f.length)break;const m=s.weighted(f.map(v=>[v,v.weight]));d.add(m.id),m.group&&p.add(m.group);const g={id:m.id,roll:s.next()};m.id==="rank"&&a&&(g.skill=s.pick(a.skills.filter(v=>v.category!=="ultimate")).id),i.affixes.push(g)}if(o==="legendary"){const u=kn.filter(m=>Fi(m.slots,n)&&(!m.classes||!a||m.classes.includes(a.id))&&(!m.classes||!!a)),f=u.length?s.pick(u):s.pick(kn.filter(m=>!m.classes));i.aspect={id:f.id,roll:s.next()}}return o==="rare"&&(i.name=`${s.pick(F0)}${s.pick(O0[n.slot])}`),i}function ld(s,e,t){return{uid:s.uid("i"),base:e,rarity:"common",ilvl:1,affixes:[],classId:t}}const Oi=s=>K0.indexOf(s),Sa=[{id:"basic",name:"基础",req:0},{id:"core",name:"核心",req:1},{id:"defensive",name:"防御",req:4},{id:"mobility",name:"机动",req:7},{id:"mastery",name:"精通",req:11},{id:"ultimate",name:"终极",req:16},{id:"key",name:"关键被动",req:22}],Il=5,cd=.1,dd=2,vo=new Map(Sa.map((s,e)=>[s.id,e])),Bi=new Map;function bs(s){const e=Bi.get(s.id);if(e)return e;const t=new Map,a=new Map(Sa.map(i=>[i.id,[]])),o=i=>{t.set(i.id,i),a.get(i.cluster).push(i.id)};for(const i of s.skills)o({id:i.id,kind:"skill",cluster:i.category,max:Il,skill:i.id,name:i.name,desc:i.desc,effects:[],icon:i.icon,exclusive:i.category==="ultimate"?"ultimate":void 0}),o({id:`${i.id}+`,kind:"enhance",cluster:i.category,max:1,requires:i.id,skill:i.id,name:`强化·${i.name}`,desc:i.enhance.desc,effects:i.enhance.effects,icon:i.icon}),i.upgrades.forEach((r,l)=>o({id:`${i.id}:${l?"b":"a"}`,kind:"upgrade",cluster:i.category,max:1,requires:`${i.id}+`,exclusive:`${i.id}:up`,skill:i.id,name:r.name,desc:r.desc,effects:r.effects,icon:i.icon}));for(const i of s.passives)o({id:i.id,kind:"passive",cluster:i.cluster,max:i.max,name:i.name,desc:i.desc,effects:i.effects,icon:i.icon});for(const i of s.keys)o({id:i.id,kind:"key",cluster:"key",max:1,exclusive:"key",name:i.name,desc:i.desc,effects:i.effects,icon:i.icon});const n={classId:s.id,nodes:t,byCluster:a};return Bi.set(s.id,n),n}const it=(s,e)=>s[e]??0,Ta=s=>Object.values(s).reduce((e,t)=>e+t,0),Ca=(s,e)=>s-1+dd+e;function Qn(s,e,t){const a=vo.get(t);let o=0;for(const[n,i]of Object.entries(e)){const r=s.nodes.get(n);r&&vo.get(r.cluster)<a&&(o+=i)}return o}function Jn(s,e,t){return Qn(s,e,t)>=Sa[vo.get(t)].req}function ei(s,e,t,a){const o=s.nodes.get(t);if(!o)return{ok:!1,reason:"没有这个技能。"};if(a<=0)return{ok:!1,reason:"没有可用的技能点。提升等级即可获得。"};if(it(e,t)>=o.max)return{ok:!1,reason:"已达最高等级。"};if(!Jn(s,e,o.cluster)){const n=Sa[vo.get(o.cluster)];return{ok:!1,reason:`在上方分支再投入 ${n.req-Qn(s,e,o.cluster)} 点，以解锁${n.name}。`}}if(o.requires&&it(e,o.requires)<1)return{ok:!1,reason:`需要先学习${s.nodes.get(o.requires).name}。`};if(o.exclusive){for(const n of s.nodes.values())if(n.id!==t&&n.exclusive===o.exclusive&&it(e,n.id)>0)return{ok:!1,reason:`你已选择${n.name}。退还后才能改选此项。`}}return{ok:!0}}function Hl(s,e,t,a=[]){if(!s.nodes.get(t)||it(e,t)<=0)return{ok:!1,reason:"没有可退还的技能点。"};const n={...e,[t]:it(e,t)-1};if(n[t]===0){delete n[t];for(const i of s.nodes.values())if(i.requires===t&&it(n,i.id)>0)return{ok:!1,reason:`请先退还${i.name}。`};if(a.includes(t))return{ok:!1,reason:"至少保留一个基础技能。"}}for(const[i,r]of Object.entries(n)){if(r<=0)continue;const l=s.nodes.get(i);if(l&&!Jn(s,n,l.cluster))return{ok:!1,reason:`${l.name}上方的技能点将不再足够。`}}return{ok:!0}}function Dl(s,e){const t=[...s.nodes.values()].filter(a=>a.kind==="skill"&&a.cluster==="basic"&&it(e,a.id)>0);return t.length===1?[t[0].id]:[]}const Sn=s=>s<8?0:Math.round(4+s*2.5),ra=33,ps=6,Nl=50,ji={x:0,z:0,name:"炉湾"};function Fl(){return{found:{},known:{},ways:[{...ji}],waystone:{...ji},lands:{},boon:null,satchel:null,tips:{},bounty:null,bountiesDone:0,dungeons:{}}}function $s(s,e,t=Date.now()){const a=Ne[s],o=new pa(t),n=a.startLevel??1,i=a.startLevel?hd(s):{};if(!a.startLevel)for(const c of a.start)i[c]=1;const r={};for(const c of a.gear){const d=To(pe[c])[0];r[d]=a.startLevel?{...ba(o,{ilvl:n,rarity:"legendary",base:c,classId:s}),fresh:!1}:ld(o,c,s)}const l=new Array(ps).fill(null);return(a.bar??a.start).slice(0,ps).forEach((c,d)=>l[d]=c),{version:2,id:o.uid("c"),name:e.trim()||a.heroName||a.name,classId:s,created:Date.now(),played:0,level:n,xp:0,gold:a.startLevel?99999:20,tree:i,bonusPoints:Math.max(0,Ta(i)-Ca(n,0)),bar:l,equipment:r,bag:new Array(ra).fill(null),materials:{},potions:4,potionTier:0,difficulty:"normal",journey:Fl(),quests:{},zone:{kind:"overworld"},pos:{x:3.5,z:6.5},hour:9.5,view:null,hp:1e9,resource:a.resource.startFull?1e9:0,tally:{kills:0,deaths:0,elites:0,bosses:0,dungeons:0,legendaries:0}}}function hd(s){const e=Ne[s],t={},a=new Set;for(const o of bs(e).nodes.values())o.kind==="key"&&o.id!==e.keys[0]?.id||o.exclusive&&a.has(o.exclusive)||(o.exclusive&&a.add(o.exclusive),t[o.id]=o.max);return t}const Yo=["slot1","slot2","slot3","slot4","slot5","slot6"],fd=[["inventory","inventory"],["character","character"],["skills","skills"],["map","map"],["journal","journal"],["view","view"]];let ud=class{game;hover=null;ground=null;steerTime=0;showLabels=!1;constructor(e){this.game=e}reset(){this.hover=null,this.ground=null,this.steerTime=0}menuKeys(){const e=this.game,t=e.input;if(!t.capturing){for(const[a,o]of fd)t.actionHit(a)&&e.bus.emit("ui:toggle",o);t.actionHit("menu")&&e.bus.emit("ui:toggle","menu"),this.showLabels=t.actionHeld("showLabels")}}update(e){const t=this.game,a=t.input,o=t.camera,n=t.player,i=t.settings,r=i.camSensitivity,l=i.invertCamX?-1:1,c=i.invertCamY?-1:1;(a.dragX||a.dragY)&&o.rotate(-a.dragX*.006*r*l,a.dragY*.005*r*c),a.wheel&&o.zoom(a.wheel>0?1.12:.89),a.pinch!==1&&o.zoom(a.pinch),a.actionHeld("camLeft")&&o.rotate(1.9*e*r*l,0),a.actionHeld("camRight")&&o.rotate(-1.9*e*r*l,0),a.actionHeld("camUp")&&o.rotate(0,1.2*e*r*c),a.actionHeld("camDown")&&o.rotate(0,-1.2*e*r*c),a.actionHit("zoomIn")&&o.zoom(.85),a.actionHit("zoomOut")&&o.zoom(1.18);const d=a.padRight;(d.x||d.y)&&o.rotate(-d.x*2.4*e*r*l,d.y*1.4*e*r*c);const p=o.ray(a.mouse.nx,a.mouse.ny);this.hover&&(this.hover.hover=!1),this.hover=a.mouse.inside&&!t.paused?this.pick(p):null,this.hover&&(this.hover.hover=!0),this.ground=a.mouse.inside?t.world.raycast(p.origin,p.dir):null,t.canvas.style.cursor=this.hover?"pointer":"default";const u=n.intent;if(u.moveX=0,u.moveZ=0,this.menuKeys(),t.paused||a.capturing)return;let f=a.stick.y+a.padLeft.y,m=a.stick.x+a.padLeft.x;if(a.actionHeld("moveUp")&&(f+=1),a.actionHeld("moveDown")&&(f-=1),a.actionHeld("moveRight")&&(m+=1),a.actionHeld("moveLeft")&&(m-=1),f||m){const v=-Math.sin(o.yaw),x=-Math.cos(o.yaw),b=v*f-x*m,y=x*f+v*m,k=Math.hypot(b,y),_=Math.min(1,k)/k;u.moveX=b*_,u.moveZ=y*_}n.standStill=a.actionHeld("standStill");let g=0;for(let v=0;v<ps;v++)if(a.mouseButtonOf(Yo[v])===0){g=v;break}for(const v of a.clicks){if(v.button!==0)continue;const x=o.ray(v.nx,v.ny),b=this.pick(x,v.touch?1.8:1);if(b&&b.kind==="monster")this.engage(b,g);else if(b)this.setTarget(b,!0);else if(!t.zones.clickInteract(x)){const y=t.world.raycast(o.pos,x.dir);if(!y)continue;if(n.standStill){t.skills.useSlot(g);continue}n.moveTo={x:y.x,z:y.z},n.pursue=!1,n.queued=null,t.bus.emit("moveclick",{x:y.x,y:t.world.surface(y.x,y.z),z:y.z})}}a.steering()&&!this.hover?(this.steerTime+=e,this.steerTime>.22&&this.ground&&(n.standStill?t.skills.useSlot(g,{quiet:!0}):(n.moveTo={x:this.ground.x,z:this.ground.z},n.pursue=!1,n.queued=null))):this.steerTime=0;for(let v=0;v<ps;v++)v===g&&a.mouseButtonOf(Yo[v])===0||a.actionHit(Yo[v])&&this.useSlot(v);if(a.actionHit("potion")&&t.playerSystem.drink(),a.actionHit("evade")){const v=u.moveX||u.moveZ?[u.moveX,u.moveZ]:this.ground?[this.ground.x-n.x,this.ground.z-n.z]:null;t.skills.evade(v?.[0],v?.[1])}if(a.actionHit("nextTarget")&&this.cycleTarget(),a.actionHit("interact")&&this.act(),a.acting||a.actionHeld("interact")){const v=n.target;if(v&&v.kind==="monster"&&!v.dead)n.pursue=!0,n.queued??={slot:0};else if(!v||v.dead){const x=t.skills.assistTarget(9);x&&this.engage(x,0)}}}useSlot(e){const t=this.game,a=t.player,o=t.skills.skillInSlot(e);if(!o)return;const n=a.target&&a.target.kind==="monster"&&!a.target.dead?a.target:null;if(o.def.targeting==="enemy"&&n&&Math.hypot(n.x-a.x,n.z-a.z)>o.def.range+n.radius+.3){a.queued={slot:e},a.pursue=!0;return}t.skills.useSlot(e)}engage(e,t){const a=this.game.player;a.target=e,a.pursue=!0,a.moveTo=null,a.queued={slot:t},this.game.bus.emit("target",e)}actTarget(){const e=this.game,t=e.player,a=t.target;return a&&a.kind==="monster"&&!a.dead?a:e.skills.assistTarget(9)??e.entities.nearest("npc",t.x,t.z,7)}act(){if(this.game.zones.interact())return null;const t=this.actTarget();return t&&t.kind==="monster"?this.engage(t,0):t&&this.setTarget(t,!0),t}setTarget(e,t){const a=this.game.player;a.target=e,a.pursue=t,a.moveTo=null,a.queued=null,this.game.bus.emit("target",e)}cycleTarget(){const e=this.game,t=e.player,a=e.monsters.filter(n=>!n.dead&&Math.hypot(n.x-t.x,n.z-t.z)<18).sort((n,i)=>Math.hypot(n.x-t.x,n.z-t.z)-Math.hypot(i.x-t.x,i.z-t.z));if(!a.length)return;const o=a.indexOf(t.target);this.setTarget(a[(o+1)%a.length],!1)}pick(e,t=1){const a=e.origin,o=e.dir;let n=null,i=1e9;for(const r of this.game.entities.list){if(r.kind==="player"||r.kind==="missile"||r.dead||r.gone)continue;const l=Math.max(r.radius*1.35,r.height*.5)*(r.kind==="drop"?1.3:1)*t,c=r.x-a[0],d=r.y+r.height*.5+r.lift-a[1],p=r.z-a[2],u=c*o[0]+d*o[1]+p*o[2];if(u<0)continue;const f=c*c+d*d+p*p-u*u,m=t>1?f/(l*l):u;f<l*l&&m<i&&(i=m,n=r)}return n}};const Tn=[{name:"朱红",rgb:[214,70,52]},{name:"石板蓝",rgb:[84,108,156]},{name:"苔绿",rgb:[94,140,78]},{name:"赭黄",rgb:[196,148,52]},{name:"梅紫",rgb:[136,84,120]},{name:"青碧",rgb:[70,150,150]},{name:"炭灰",rgb:[74,77,94]}],Cn=[{name:"棕褐",rgb:[122,62,44]},{name:"麦金",rgb:[226,188,130]},{name:"墨黑",rgb:[54,52,60]},{name:"赤褐",rgb:[168,76,46]},{name:"银白",rgb:[196,196,204]},{name:"蜜金",rgb:[214,154,70]}],Ui=s=>[s.rgb[0]/255,s.rgb[1]/255,s.rgb[2]/255],Fa=(s,e,t)=>[s/255,e/255,t/255],Gs={frost:Fa(150,196,226),fire:Fa(240,158,74),poison:Fa(116,168,90),shadow:Fa(74,77,94)},pd=[{id:"burn",name:"燃烧",kind:"debuff",stacking:"refresh",dot:"fire",tint:Gs.fire,desc:"持续受到火焰伤害。"},{id:"bleed",name:"流血",kind:"debuff",stacking:"refresh",dot:"physical",desc:"持续受到物理伤害。"},{id:"poison",name:"中毒",kind:"debuff",stacking:"stack",maxStacks:5,dot:"poison",tint:Gs.poison,desc:"持续受到毒素伤害，可叠加。"},{id:"chill",name:"寒冷",kind:"debuff",stacking:"stack",maxStacks:99,cc:"slow",tint:Gs.frost,mods:s=>[{stat:"moveSpeed",value:-Math.min(.6,s),more:!0},{stat:"attackSpeed",value:-Math.min(.3,s/2),more:!0}],desc:"因寒冷而减速。寒意积满便会冻结。"},{id:"freeze",name:"冻结",kind:"debuff",stacking:"refresh",cc:"stop",tint:Gs.frost,desc:"无法移动或行动。"},{id:"stun",name:"眩晕",kind:"debuff",stacking:"refresh",cc:"stop",desc:"无法移动或行动。"},{id:"slow",name:"减速",kind:"debuff",stacking:"refresh",cc:"slow",mods:s=>[{stat:"moveSpeed",value:-Math.min(.7,s),more:!0}],desc:"移动速度降低。"},{id:"vulnerable",name:"易伤",kind:"debuff",stacking:"refresh",desc:"受到的伤害提高 20%。"},{id:"marked",name:"标记",kind:"debuff",stacking:"refresh",tint:Gs.shadow,desc:"来自标记者的伤害提高。"},{id:"rally",name:"鼓舞",kind:"buff",stacking:"refresh",mods:s=>[{stat:"damageTaken",value:-s,more:!0},{stat:"resourceGen",value:.4}],desc:"受到的伤害降低，并获得更多决心。"},{id:"haste",name:"急速",kind:"buff",stacking:"refresh",mods:s=>[{stat:"moveSpeed",value:s},{stat:"attackSpeed",value:s/2}],desc:"移动与攻击速度提高。"},{id:"unstoppable",name:"不可阻挡",kind:"buff",stacking:"refresh",desc:"不会陷入眩晕、冻结、寒冷或减速。"},{id:"thorns",name:"铁刺",kind:"buff",stacking:"refresh",mods:s=>[{stat:"thorns",value:s}],desc:"攻击者也会受到伤害。"},{id:"brand",name:"炉火烙印",kind:"buff",stacking:"refresh",mods:s=>[{stat:"attackSpeed",value:s}],desc:"攻击使敌人燃烧，且出手更快。"},{id:"laststand",name:"背水一战",kind:"buff",stacking:"refresh",mods:()=>[{stat:"damage",value:.5,more:!0},{stat:"damageTaken",value:-.3,more:!0}],desc:"造成的伤害提高，受到的伤害降低。"},{id:"bloodrage",name:"血怒",kind:"buff",stacking:"stack",maxStacks:5,mods:(s,e)=>[{stat:"damage",value:.05*e,more:!0}],desc:"每层使伤害提高 5%。"},{id:"hawkeye",name:"鹰眼",kind:"buff",stacking:"refresh",mods:s=>[{stat:"critChance",value:s}],desc:"暴击几率大幅提高。"},{id:"mending",name:"愈合",kind:"buff",stacking:"refresh",desc:"正在恢复生命。"},{id:"warded",name:"护盾",kind:"buff",stacking:"refresh",desc:"护盾会先于生命吸收伤害。"},{id:"overflow",name:"溢流",kind:"buff",stacking:"refresh",castBonus:{tag:"core",more:.3,consume:!0},desc:"你的下一个核心技能伤害提高 30%。"},{id:"ambush",name:"伏击",kind:"buff",stacking:"stack",maxStacks:3,castBonus:{more:.6,consume:!0},desc:"你的下几次攻击伤害提高 60%。"},{id:"poised",name:"蓄势",kind:"buff",stacking:"refresh",castBonus:{tag:"basic",crit:1,consume:!0},desc:"你的下一个基础技能必定暴击。"}],xa=Object.fromEntries(pd.map(s=>[s.id,s])),md=1,gd=.2,Rt={kindled:{id:"kindled",name:"引燃",desc:"你造成的伤害提高 20%。",seconds:240,effects:[{kind:"stat",stat:"damage",value:.2,more:!0}]},fleet:{id:"fleet",name:"疾行",desc:"奔跑速度提高五分之一。",seconds:240,effects:[{kind:"stat",stat:"moveSpeed",value:.2}]},hale:{id:"hale",name:"康健",desc:"生命提高四分之一。",seconds:240,effects:[{kind:"stat",stat:"lifePct",value:.25}]}},vd={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};function yd(s,e=[]){const t=Ne[s.classId],a=bs(t),o=[];for(const[i,r]of Object.entries(s.tree)){const l=a.nodes.get(i);if(!(!l||r<=0))for(const c of l.effects)o.push([c,l.kind==="passive"&&c.kind==="stat"?r:1])}for(const i of wl){const r=s.equipment[i];if(r)for(const l of ad(r))o.push([l,1])}const n=s.journey.boon&&Rt[s.journey.boon.id];if(n)for(const i of n.effects)o.push([i,1]);for(const i of e){const r=xa[i.id];if(r?.mods)for(const l of r.mods(i.potency,i.stacks))o.push([{kind:"stat",stat:l.stat,value:l.value,more:l.more},1])}return o}const bd=(s,e,t)=>(e===void 0||e===s.id)&&(t===void 0||s.tags.includes(t));function yo(s){const{char:e}=s,t=Ne[e.classId],a=bs(t),o={...vd,...s.when},n=yd(e,s.statuses),i=new G0,r=new Set,l=[],c=[],d=[],p=[];for(const[m,g]of n)switch(m.kind){case"stat":if(m.when&&(r.add(m.when),!o[m.when]))break;i.apply(m,g);break;case"param":d.push(m);break;case"ranks":p.push(m);break;case"onHit":l.push({skill:m.skill,tag:m.tag,status:m.status,chance:m.chance??1,duration:m.duration,potency:m.potency??0,stacks:m.stacks??1});break;case"trigger":m.when&&r.add(m.when),c.push({id:c.length,on:m.on,skill:m.skill,tag:m.tag,chance:m.chance??1,icd:m.icd??0,when:m.when,actions:m.actions});break}const u=Z0(i,t,e.level,El(e.equipment.mainhand)),f=new Map;for(const m of t.skills){const g=it(e.tree,m.id);if(g<=0||!a.nodes.has(m.id))continue;let v=g;for(const y of p)(y.skill===void 0||y.skill===m.id)&&(y.category===void 0||y.category===m.category)&&(v+=y.value);const x={...m.params};for(const y of["set","add","mul"])for(const k of d){if(k.op!==y||!bd(m,k.skill,k.tag))continue;const _=x[k.key]??(y==="mul"?1:0);x[k.key]=y==="set"?k.value:y==="add"?_+k.value:_*k.value}const b=1+cd*(v-1);for(const y of Object.keys(x))(y.startsWith("coef")||y==="zoneCoef"||y==="explodeCoef")&&(x[y]*=b);x.cooldown&&(x.cooldown=Math.max(.5,x.cooldown*(1-u.cdr))),x.cost&&(x.cost=Math.round(x.cost*u.costMul)),f.set(m.id,{def:m,rank:v,params:x})}return{cls:t,totals:i,derived:u,skills:f,onHit:l,triggers:c,conds:r,when:o}}function xd(s,e){for(const t of s.conds)if(s.when[t]!==e[t])return!0;return!1}const wd=10.4,Wo={x:0,z:0};function kd(s,e){const t=Ne[e.classId],a=yo({char:e}),o=e.pos.x,n=e.pos.z,i={...ma("player",t.archetype??"humanoid"),kind:"player",x:o,z:n,y:s.world.surface(o,n),yaw:2.6,radius:.36,height:1.6,ghost:!0,colors:[e.look&&Tn[e.look.tunic]?Ui(Tn[e.look.tunic]):[...t.pencils[0]],[...t.pencils[1]],e.look&&Cn[e.look.hair]?Ui(Cn[e.look.hair]):[...t.pencils[2]]],extra:t.kit,name:e.name,level:e.level,char:e,build:a,hp:1,maxHp:1,statuses:[],barrier:0,invuln:0,resource:0,intent:{moveX:0,moveZ:0},target:null,pursue:!1,moveTo:null,queued:null,cast:null,cooldowns:{},dash:null,calm:10,potionCd:0,evadeCd:0,safe:!0,respawn:0,dirty:!1,standStill:!1};return i.maxHp=a.derived.maxLife,i.hp=Math.min(i.maxHp,e.hp),i.resource=Math.min(a.derived.maxResource,Math.max(0,e.resource)),i}class _d{game;stuck=0;siteName="";when={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};constructor(e){this.game=e}reset(){this.stuck=0,this.siteName=""}recompile(e=!1){const t=this.game.player,a=this.when,o=t.build.derived.maxResource;if(a.resourceHigh=t.resource>=o*.5,a.resourceLow=t.resource<o*.25,a.healthy=t.hp>t.maxHp*.8,a.injured=t.hp<t.maxHp*.35,a.barrier=t.barrier>0,!e&&!t.dirty&&!xd(t.build,a))return;const n=t.maxHp>1?t.hp/t.maxHp:1;t.build=yo({char:t.char,statuses:t.statuses,when:{...a}}),t.dirty=!1,t.level=t.char.level;const i=t.maxHp;t.maxHp=t.build.derived.maxLife,t.hp=i>1&&t.maxHp>i?Math.min(t.maxHp,t.hp+(t.maxHp-i)):Math.min(t.maxHp,Math.max(t.hp,i<=1?t.maxHp*n:t.hp)),t.resource=Math.min(t.resource,t.build.derived.maxResource),this.game.bus.emit("build:changed")}drink(){const e=this.game,t=e.player,a=t.char;if(t.dead||t.potionCd>0)return!1;if(a.potions<=0)return e.bus.emit("log",{text:"药剂已用尽。路石可以补满。"}),e.bus.emit("deny"),!1;if(t.hp>=t.maxHp)return!1;a.potions--,t.potionCd=1.2;const o=1+a.potionTier*.25;return e.combat.healHero(t.maxHp*t.build.derived.potionHeal*o,!0),e.status.apply(t,"mending",3,t.maxHp*.1*o/3),e.bus.emit("heal",{entity:t}),e.bus.emit("drink",{item:"tonic"}),!0}update(e){const t=this.game,a=t.player,o=t.world,n=a.intent;if(a.flash=Math.max(0,a.flash-e*5),a.invuln=Math.max(0,a.invuln-e),a.dead)return this.updateDead(e);this.recompile(),a.action&&(a.actionT+=e/a.actionDur,a.actionT>=1&&(a.action=0,a.actionT=0));const i=a.build.derived,r=o.waterDepth(a.x,a.z)>.18,l=Pt.PLAYER_SPEED*i.moveSpeed*(r?.62:1),c=t.status.stopped(a);let d=0,p=0,u=!1;const f=a.target&&!a.target.gone&&!a.target.dead?a.target:a.target=null;if(a.dash){const y=a.dash;y.t-=e,d=y.x*y.speed,p=y.z*y.speed,u=!0,y.leap&&y.total&&(a.lift=Math.sin(Math.max(0,1-y.t/y.total)*Math.PI)*1.8),y.t<=0&&(a.dash=null,a.lift=0,t.skills.dashEnded())}else if(!c){if((n.moveX||n.moveZ)&&!a.standStill)d=n.moveX*l,p=n.moveZ*l,u=!0,a.moveTo=null,a.pursue=!1,a.queued=null;else if(f&&a.pursue){const y=Math.hypot(f.x-a.x,f.z-a.z);let k=.7;if(f.kind==="monster"){const _=t.skills.skillInSlot(a.queued?.slot??0);k=(_?Math.max(1.4,_.def.range):1.6)+f.radius-.2}else f.kind==="npc"&&(k=2.3);y>k&&!a.standStill&&(d=(f.x-a.x)/y*l,p=(f.z-a.z)/y*l,u=!0)}else if(a.moveTo&&!a.standStill){const y=Math.hypot(a.moveTo.x-a.x,a.moveTo.z-a.z);if(y<.25)a.moveTo=null;else{const k=Math.min(l,y/Math.max(e,1e-4));d=(a.moveTo.x-a.x)/y*k,p=(a.moveTo.z-a.z)/y*k,u=!0}}}a.cast&&!a.dash&&a.cast.t<a.cast.hitAt+.08&&(d*=.2,p*=.2);const m=a.x,g=a.z;if(u&&e>0){o.moveCircle(a.x,a.z,d*e,p*e,a.radius,Wo),a.x=Wo.x,a.z=Wo.z;const y=Math.hypot(a.x-m,a.z-g);if(!a.dash&&y<Math.hypot(d,p)*e*.25?(this.stuck+=e,this.stuck>.6&&(a.moveTo=null,this.stuck=0)):this.stuck=0,y>1e-4&&!a.cast&&(a.yaw=fa(a.yaw,ht(a.x-m,a.z-g),16,e)),!a.dash){const k=y/Math.max(e,1e-4),_=a.walk;a.walk+=y*Math.min(4.5,Math.max(1.9,wd/Math.max(k,.1))),Math.floor(_/Math.PI)!==Math.floor(a.walk/Math.PI)&&t.bus.emit("step",{entity:a,water:r})}}const v=Math.hypot(a.x-m,a.z-g)/Math.max(e,1e-4);if(a.move=Yt(a.move,Math.min(1,v/(Pt.PLAYER_SPEED*.8)),14,e),a.dash?.leap||(a.y=Yt(a.y,o.surface(a.x,a.z)-(r?.12:0),22,e)),f&&!c){const y=Math.hypot(f.x-a.x,f.z-a.z);if(f.kind==="monster"){const k=a.queued?.slot??0,_=t.skills.skillInSlot(k),z=(_?Math.max(1.4,_.def.range):1.6)+f.radius+.15;if(y<=z&&(a.pursue||!u)&&(a.cast||(a.yaw=fa(a.yaw,ht(f.x-a.x,f.z-a.z),18,e)),a.queued&&!a.cast&&!a.dash)){const C=t.skills.useSlot(k,{target:f,quiet:!0});C&&!t.settings.autoAttack&&(a.queued=null,a.pursue=!1),!C&&_&&!t.skills.canAfford(_)&&k!==0&&(a.queued={slot:0})}}else f.kind==="npc"&&y<=2.6?(a.yaw=ht(f.x-a.x,f.z-a.z),f.yaw=ht(a.x-f.x,a.z-f.z),a.target=null,a.pursue=!1,t.bus.emit("npc:talk",f)):f.kind==="drop"&&y<=1&&(a.target=null,a.pursue=!1)}a.calm+=e;const x=a.calm>5?4:1;a.hp=Math.min(a.maxHp,a.hp+i.lifeRegen*x*e);const b=a.build.cls.resource;b.regen&&(a.resource=Math.min(i.maxResource,a.resource+i.resourceRegen*(a.calm>5?1.6:1)*e)),b.decay&&a.calm>b.decay[0]&&(a.resource=Math.max(0,a.resource-b.decay[1]*e)),this.visitSites()}visitSites(){const e=this.game,t=e.player,a=t.char.journey;if(e.world!==e.overworld){t.safe=!1;return}const o=e.world.sites.near(t.x,t.z),n=o?Math.hypot(o.x-t.x,o.z-t.z):1e9,i=o&&n<o.clear+6?o.name:"";if(i!==this.siteName&&(this.siteName=i,i&&e.bus.emit("site:enter",{name:o.name,kind:o.kind})),o&&o.waystone&&n<3.2){const r=a.waystone;r.x!==o.x||r.z!==o.z?(a.waystone={x:o.x,z:o.z,name:o.name},t.hp=t.maxHp,t.char.potions=Math.max(t.char.potions,t.build.derived.potionCharges),e.bus.emit("attune",{x:o.x,y:e.world.surface(o.x,o.z),z:o.z,name:o.name})):t.char.potions<t.build.derived.potionCharges&&t.calm>2&&(t.char.potions=t.build.derived.potionCharges,e.bus.emit("log",{text:"你的药剂已补满。"}))}t.safe=!!(o&&o.safe&&n<o.safe)}updateDead(e){const t=this.game,a=t.player;if(a.grow=Math.max(0,a.grow-e*3),a.move=0,a.respawn-=e,t.look.fadeGoal=a.respawn<1.2?0:1,a.respawn<=0){t.world!==t.overworld&&t.zones.leave(!0);const o=a.char.journey.waystone;a.x=o.x+2.4,a.z=o.z+2.4,a.y=t.world.surface(a.x,a.z),a.statuses=[],a.barrier=0,a.dirty=!0,this.recompile(!0),a.hp=a.maxHp,a.resource=a.build.cls.resource.startFull?a.build.derived.maxResource*.5:0,a.char.potions=Math.max(a.char.potions,a.build.derived.potionCharges),a.dead=!1,a.grow=1,a.invuln=2,a.calm=10,t.look.fadeGoal=1,t.camera.target=[a.x,a.y+1,a.z],t.fillWorld(),t.bus.emit("player:respawn",{name:o.name})}}}const Ds={sproutling:{id:"sproutling",name:"幼芽妖",archetype:"sproutling",scale:1,radius:.36,height:.95,hp:26,atk:5,speed:2.5,range:1.15,attackTime:.8,cooldown:1.7,aggro:0,xp:9,stride:2,special:{kind:"leap",every:5.5,min:2.2,max:6.5,windup:.6,air:.42,r:1.3,mult:1.3},colors:[[150,178,120],[116,168,90],[226,176,52]],gold:[1,4],mats:[["sprout_leaf",.55,[1,2]]],potion:.05},puffcap:{id:"puffcap",name:"喷孢菇",archetype:"puffcap",scale:1.05,radius:.4,height:1.05,hp:40,atk:7,speed:2,range:1.2,attackTime:.9,cooldown:1.9,aggro:5.5,xp:14,stride:5.5,special:{kind:"cloud",every:9,min:0,max:3.2,windup:.75,r:2.5,life:4.2,mult:.45,tick:.55,element:"poison"},colors:[[224,92,70],[226,176,52],[248,232,190]],gold:[2,6],mats:[["puff_spore",.5,[1,2]]],potion:.06,resist:{poison:.5}},bristlehog:{id:"bristlehog",name:"刚鬃野猪",archetype:"bristlehog",scale:1.1,radius:.48,height:1,hp:68,atk:10,speed:3.5,range:1.35,attackTime:.7,cooldown:1.8,aggro:7.5,xp:23,stride:3.1,special:{kind:"charge",every:7,min:3.5,max:10,windup:.8,speed:13,dist:11,mult:1.9,winded:1.4},colors:[[74,77,94],[226,176,52],[226,188,130]],gold:[4,9],mats:[["hog_bristle",.5,[1,2]]],potion:.08},wisp:{id:"wisp",name:"微光鬼火",archetype:"wisp",scale:1,radius:.36,height:1.45,hp:32,atk:9,speed:3,range:1.5,attackTime:.7,cooldown:1.6,aggro:7,xp:18,stride:1,glow:!0,keep:[4.2,7],special:{kind:"shot",every:2.6,min:2.5,max:10.5,windup:.6,speed:8.5,r:.4,life:1.7,mult:1,element:"storm"},colors:[[136,180,216],[70,150,150],[226,176,52]],gold:[3,8],mats:[["wisp_ember",.5,[1,1]]],potion:.08,resist:{storm:.5}},cragling:{id:"cragling",name:"裂岩兽",archetype:"cragling",scale:1,radius:.55,height:1.5,hp:125,atk:15,speed:1.9,range:1.5,attackTime:1.15,cooldown:2.4,aggro:6,xp:40,stride:5,special:{kind:"slam",every:6.5,min:0,max:3.2,windup:1.1,r:3.3,mult:1.7,recover:1},colors:[[150,142,132],[226,176,52],[84,108,156]],gold:[8,16],mats:[["crag_shard",.55,[1,2]]],potion:.12,resist:{physical:0}},shellsnap:{id:"shellsnap",name:"咬壳蟹",archetype:"shellsnap",scale:1.05,radius:.48,height:.75,hp:50,atk:8,speed:2.9,range:1.25,attackTime:.6,cooldown:1.5,aggro:5,xp:17,stride:2.2,special:{kind:"guard",every:8,min:0,max:2.4,below:.8,hold:1.5,windup:.55,r:2.3,mult:1.4},colors:[[188,84,60],[226,176,52],[226,188,130]],gold:[3,7],mats:[["snap_claw",.5,[1,1]]],potion:.07,resist:{frost:.3}}},Eo={swift:{id:"swift",name:"迅捷",desc:"移动与攻击更快。",speedMul:1.35,cdMul:.75},stonehide:{id:"stonehide",name:"石肤",desc:"受到的伤害减少三分之一，且不会被击退。",taken:.65},blazing:{id:"blazing",name:"炽焰",desc:"在身后留下燃烧的地面。"},frostbound:{id:"frostbound",name:"霜缚",desc:"它的攻击会造成寒冷。"},vampiric:{id:"vampiric",name:"汲血",desc:"从命中的攻击中回复生命。"},warded:{id:"warded",name:"护佑",desc:"受护盾庇护；若一段时间未受攻击，护盾会重新生成。"}},Md=Object.keys(Eo),Ol={normal:{hp:1,atk:1,xp:1,size:1},elite:{hp:2.8,atk:1.45,xp:4,size:1.45},boss:{hp:6.5,atk:1.7,xp:14,size:1.9}},vt={story:{name:"剧情",hp:.6,atk:.5,xp:.8,find:.8,telegraph:1.35,desc:"为故事与漫游而设。生灵远为脆弱，预警时间更长。"},normal:{name:"普通",hp:1,atk:1,xp:1,find:1,telegraph:1,desc:"按原意踏上的旅途。"},veteran:{name:"老兵",hp:1.6,atk:1.45,xp:1.3,find:1.3,telegraph:1,desc:"更坚韧的生灵，更多经验与更好的战利品。"},nightmare:{name:"噩梦",hp:2.8,atk:2.1,xp:1.7,find:1.8,telegraph:.9,desc:"墨色深沉。一切更多，预警更少。"}};function zd(s,e,t,a){const o=e-1,n=Ol[t],i=vt[a];return{maxHp:Math.round(s.hp*(1+.32*o)*n.hp*i.hp),atk:s.atk*(1+.21*o)*n.atk*i.atk,xp:Math.round(s.xp*(1+.38*o)*n.xp*i.xp),armor:e*1.5}}const Ys=s=>s.boss?1.4:s.elite?1.25:1,Ts=(s,e,t)=>t*(e.elite?.85:1)*s.settings.telegraphScale*vt[s.player.char.difficulty].telegraph,Ue={dx:0,dz:0,done:!1},ns={dx:0,dz:0,done:!0},Ke=(s,e=0)=>typeof s=="number"?s:e,ot=(s,e)=>{s.action=1,s.actionDur=1e3,s.actionT=e},is=s=>{s.action=0},Oa=(s,e,t)=>{s.yaw=ht(e-s.x,t-s.z)},Ba=(s,e,t,a,o)=>s.bus.emit("telegraph",{x:e,y:s.world.surface(e,t),z:t,r:a,t:o,fill:!0}),Ki={leap:{begin(s,e,t){const a=s.player,o=Ke(t.r)*Ys(e),n=Ts(s,e,t.windup),i=Ke(t.air,.42);return Oa(e,a.x,a.z),Ba(s,a.x,a.z,o,n+i),{phase:0,t:0,wind:n,r:o,vx:(a.x-e.x)/i,vz:(a.z-e.z)/i}},update(s,e,t,a,o){a.t+=o;const n=Ke(t.air,.42);if(a.phase===0)return ot(e,.18*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.phase=1,a.t=0),Ue;if(a.phase===1){const i=Math.min(1,a.t/n);return e.lift=Math.sin(i*Math.PI)*1.5,ot(e,.3+.2*i),i<1?{dx:a.vx,dz:a.vz,done:!1}:(e.lift=0,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r}),Math.hypot(s.player.x-e.x,s.player.z-e.z)<a.r+.2?s.combat.hurtHero(e,t.mult,!1,t.element):s.bus.emit("miss",{target:s.player,text:"闪避"}),a.phase=2,a.t=0,Ue)}return ot(e,.5+.5*Math.min(1,a.t/.35)),a.t<.35?Ue:(is(e),ns)}},charge:{begin(s,e,t){const a=s.player,o=Math.hypot(a.x-e.x,a.z-e.z)||1,n=(a.x-e.x)/o,i=(a.z-e.z)/o,r=Ke(t.dist,11)*Ys(e),l=e.radius*2+.7,c=Ts(s,e,t.windup);return Oa(e,a.x,a.z),s.bus.emit("telegraph",{lane:!0,x:e.x+n*r/2,y:e.y,z:e.z+i*r/2,dirx:n,dirz:i,len:r,w:l,t:c}),{phase:0,t:0,wind:c,dirx:n,dirz:i,left:r,lx:e.x,lz:e.z,stuck:0}},update(s,e,t,a,o){const n=s.player,i=Ke(t.speed,13);if(a.t+=o,a.phase===0)return ot(e,.16*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.phase=1,a.t=0,a.lx=e.x,a.lz=e.z),Ue;if(a.phase===1){ot(e,.5);const r=Math.hypot(e.x-a.lx,e.z-a.lz);return a.t>o*1.5&&r<i*o*.35?a.stuck+=o:a.stuck=0,a.lx=e.x,a.lz=e.z,a.left-=i*o,!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<e.radius+n.radius+.3?(s.combat.hurtHero(e,t.mult,!1,t.element),a.phase=2,a.t=0,Ue):a.left<=0||a.stuck>.08?(s.bus.emit("miss",{target:e,text:"力竭"}),e.ai.stun=Ke(t.winded,1.4),is(e),ns):((a.dust=(a.dust??0)-o)<=0&&(a.dust=.07,s.bus.emit("charge:dust",{x:e.x,y:e.y,z:e.z})),{dx:a.dirx*i,dz:a.dirz*i,done:!1})}return ot(e,.5+.5*Math.min(1,a.t/.4)),a.t<.4?Ue:(is(e),ns)}},cloud:{begin(s,e,t){const a=Ke(t.r)*Ys(e),o=Ts(s,e,t.windup);return Ba(s,e.x,e.z,a,o),{t:0,wind:o,r:a,done:!1}},update(s,e,t,a,o){return a.t+=o,a.done?(ot(e,.5+.5*Math.min(1,a.t/.4)),a.t<.4?Ue:(is(e),ns)):(ot(e,.45*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.done=!0,a.t=0,s.hazards.cloud(e,a.r,Ke(t.life,4),t.mult,Ke(t.tick,.55),t.element??"poison")),Ue)}},shot:{begin(s,e,t){const a=Ts(s,e,t.windup);return Oa(e,s.player.x,s.player.z),s.bus.emit("telegraph",{x:e.x,y:e.y+.05,z:e.z,r:.9,t:a}),{t:0,wind:a,r:0,done:!1}},update(s,e,t,a,o){const n=s.player;if(a.t+=o,!a.done){if(Oa(e,n.x,n.z),ot(e,.4*Math.min(1,a.t/a.wind)),a.t>=a.wind){a.done=!0,a.t=0;const i=Math.hypot(n.x-e.x,n.z-e.z)||1;if(s.hazards.shot(e,(n.x-e.x)/i,(n.z-e.z)/i,t),e.boss)for(const r of[-.3,.3]){const l=(n.x-e.x)/i,c=(n.z-e.z)/i,d=Math.cos(r),p=Math.sin(r);s.hazards.shot(e,l*d-c*p,c*d+l*p,t)}}return Ue}return ot(e,.5+.5*Math.min(1,a.t/.3)),a.t<.3?Ue:(is(e),ns)}},slam:{begin(s,e,t){const a=Ke(t.r)*Ys(e),o=Ts(s,e,t.windup);return Ba(s,e.x,e.z,a,o),{t:0,wind:o,r:a,done:!1}},update(s,e,t,a,o){const n=s.player,i=Ke(t.recover,1);return a.t+=o,a.done?(ot(e,Math.min(1,.45+.55*a.t/i)),a.t<i?Ue:(is(e),ns)):(ot(e,.4*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.done=!0,a.t=0,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r,heavy:!0}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r?s.combat.hurtHero(e,t.mult,!1,t.element):!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r+3&&s.bus.emit("miss",{target:n,text:"闪避"})),Ue)}},guard:{begin(s,e,t){e.guard=!0;const a=Ke(t.hold,1.5)*s.settings.telegraphScale;return s.bus.emit("miss",{target:e,text:"防御中"}),s.bus.emit("guard",{entity:e,t:a}),{t:0,warned:!1,r:Ke(t.r)*Ys(e),snapped:!1}},update(s,e,t,a,o){const n=s.player,i=Ke(t.hold,1.5)*s.settings.telegraphScale,r=Ts(s,e,t.windup);return a.t+=o,a.snapped?(ot(e,.5+.5*Math.min(1,a.t/.45)),a.t<.45?Ue:(is(e),ns)):(e.action=3,e.actionDur=1e3,e.actionT=.2,!a.warned&&a.t>=i-r&&(a.warned=!0,Ba(s,e.x,e.z,a.r,r)),a.t>=i&&(a.snapped=!0,a.t=0,e.guard=!1,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r&&s.combat.hurtHero(e,t.mult,!1,t.element)),Ue)}}},Pd=.8,Sd=.6,Td=3.5,Cd=6,Ct=(s,e)=>s.some(t=>t.id===e);function Ed(s,e,t=!1){const a=e.statuses;return{vsElite:e.elite,vulnerable:Ct(a,"vulnerable"),cc:Ct(a,"stun")||Ct(a,"freeze"),burning:Ct(a,"burn"),chilled:Ct(a,"chill")||Ct(a,"freeze"),poisoned:Ct(a,"poison"),bleeding:Ct(a,"bleed"),marked:Ct(a,"marked"),close:e.distance<=Td,distant:e.distance>=Cd,injured:e.hpFrac<.35,healthy:s.hpFrac>.8,dot:t}}const Ad=(s,e)=>Math.min(Pd,Math.max(0,s/(s+40+9*e)));function Vi(s,e,t,a){const o=t.element,n=Ed(s,e,!!t.dot);if(e.isPlayer&&!t.dot&&e.dodge>0&&a.chance(e.dodge))return{amount:0,crit:!1,dodged:!0,blocked:!1,element:o};let i=t.base*s.mainMult*(1+(t.more??0));if(s.totals){const{inc:d,more:p}=td(s.totals,ed(o,t.tags,n));i*=(1+d)*p}if(n.vulnerable&&(i*=1+gd),s.isPlayer&&n.marked){const d=e.statuses.find(p=>p.id==="marked");i*=1+(d?.potency??.3)}const r=!t.dot&&t.canCrit&&a.chance(s.critChance+(t.critBonus??0));r&&(i*=s.critMult);const l=o==="physical"?Ad(e.armor,s.level):Math.min(.7,e.resist[o]??0);i*=(1-l)*e.taken;const c=!t.dot&&e.block>0&&a.chance(e.block);return c&&(i*=Sd),{amount:Math.max(1,Math.round(i)),crit:r,dodged:!1,blocked:c,element:o}}const Bl={gold:.6,xp:.3},qd={normal:.1},Ld={normal:1,elite:4,boss:12,chest:6};function Xi(s,e){const t=[],a=vt[e.difficulty],o=e.magicFind*a.find,n=e.def?.gold??[6,12],i=s.int(n[0],n[1])*(1+(e.level-1)*.3)*Ld[e.rank]*e.goldFind*(1+Bl.gold*e.night);i>=1&&t.push({type:"gold",n:Math.round(i)});let r=0;e.rank==="normal"?r=s.chance(qd.normal*(.7+.3*o))?1:0:e.rank==="elite"?r=1+(s.chance(.5)?1:0):e.rank==="boss"?r=3+(s.chance(.5)?1:0):r=2+(s.chance(.35)?1:0);for(let c=0;c<r;c++){let d=$l(s,{magicFind:o,rank:e.rank,ilvl:e.level});e.rank==="boss"&&c===0&&(d=s.chance(.15)?"unique":"legendary"),(e.rank==="chest"||e.rank==="boss")&&d==="common"&&(d="magic"),t.push({type:"item",item:ba(s,{ilvl:e.level,rarity:d,classId:s.chance(.85)?e.classId:void 0})})}for(const[c,d,[p,u]]of e.def?.mats??[])s.chance(Math.min(1,d*(e.rank==="normal"?1:2.5)))&&t.push({type:"material",id:c,n:s.int(p,u)});const l=e.rank==="boss"?1:e.rank==="elite"||e.rank==="chest"?.5:e.def?.potion??.05;return s.chance(l)&&t.push({type:"potion",n:1}),t}const Ws={hit:.03,crit:.06,kill:.07,elder:.13,taken:.05};class ti{game;constructor(e){this.game=e}heroAttacker(){const e=this.game.player,t=e.build.derived;return{level:e.level,totals:e.build.totals,mainMult:t.mainMult,critChance:t.critChance,critMult:t.critMult,hpFrac:e.hp/e.maxHp,isPlayer:!0}}monsterDefender(e,t){return{level:e.level,armor:e.armor,resist:e.def.resist??{},taken:1-e.dr,dodge:0,block:0,statuses:e.statuses,hpFrac:e.hp/e.maxHp,elite:e.elite,isPlayer:!1,distance:t}}monsterAttacker(e){return{level:e.level,totals:null,mainMult:1,critChance:0,critMult:1,hpFrac:e.hp/e.maxHp,isPlayer:!1}}heroDefender(e){const t=this.game.player,a=t.build.derived;return{level:t.level,armor:a.armor,resist:a.resist,taken:a.taken,dodge:a.dodge,block:a.block,statuses:t.statuses,hpFrac:t.hp/t.maxHp,elite:!1,isPlayer:!0,distance:e}}weaponRoll(){const e=this.game.player.build.derived.weapon;return this.game.rng.range(e.min,e.max+1)}heroHit(e,t){const a=this.game,o=a.player;if(!e||e.dead)return null;const n=Math.hypot(e.x-o.x,e.z-o.z),i=t.params;let r=t.more??0;if(i){const f=m=>e.statuses.some(g=>g.id===m);i.moreVsCC&&(f("stun")||f("freeze"))&&(r+=i.moreVsCC),i.moreVsChilled&&(f("chill")||f("freeze"))&&(r+=i.moreVsChilled),i.moreVsVulnerable&&f("vulnerable")&&(r+=i.moreVsVulnerable),i.moreVsBurning&&f("burn")&&(r+=i.moreVsBurning),i.more&&(r+=i.more)}const l=Vi(this.heroAttacker(),this.monsterDefender(e,n),{base:t.base,element:t.element,tags:t.tags,canCrit:!0,critBonus:(t.critBonus??0)+(i?.crit??0),more:r},a.rng),c=e.statuses.some(f=>f.id==="chill");this.damage(e,l.amount,o,l.crit,t.element,l.blocked),i&&this.leaveStatuses(e,i,l.amount,c),this.applyOnHitRules(e,t,l.amount);const d=i?.knock??0,p=i?.pull??0;if((d||p)&&!e.dead&&e.ai.state!=="special"&&!e.guard&&!e.affixes.includes("stonehide")&&!e.boss){const f=e.x-t.fromX,m=e.z-t.fromZ,g=Math.hypot(f,m)||1,v=p?-Math.min(6,g*3):d*(l.crit?1.6:1);e.ai.pushX=f/g*v,e.ai.pushZ=m/g*v}const u=o.build.derived;return u.lifeOnHit&&this.healHero(u.lifeOnHit,!0),i?.genPerHit&&this.gain(i.genPerHit),t.noTriggers||(a.skills.fireTriggers("hit",t.skill?.def??null,e,l.amount),l.crit&&a.skills.fireTriggers("crit",t.skill?.def??null,e,l.amount)),e.dead&&!t.noTriggers&&a.skills.fireTriggers("kill",t.skill?.def??null,e,l.amount),l}touch(e,t){e.dead||(e.ai.target=this.game.player,e.ai.provoked=!0,this.leaveStatuses(e,t,0,e.statuses.some(a=>a.id==="chill")))}leaveStatuses(e,t,a,o){if(e.dead)return;const n=this.game.status,i=this.game.rng,r=this.game.player.build.derived.statusDuration;t.stun&&i.chance(t.stunChance??1)&&n.apply(e,"stun",t.stun*r),t.freeze&&n.apply(e,"freeze",t.freeze*r),t.freezeChilled&&o&&n.apply(e,"freeze",t.freezeChilled*r),t.vuln&&i.chance(t.vulnChance??1)&&n.apply(e,"vulnerable",t.vuln*r),t.burn&&n.applyDot(e,"burn",a,t.burn,(t.burnDur??3)*r),t.bleed&&n.applyDot(e,"bleed",a,t.bleed,(t.bleedDur??4)*r),t.poison&&n.applyDot(e,"poison",a,t.poison,(t.poisonDur??4)*r),t.chill&&n.apply(e,"chill",3*r,t.chill),t.slow&&n.apply(e,"slow",(t.slowDur??2)*r,t.slow)}applyOnHitRules(e,t,a){if(e.dead)return;const o=this.game,n=o.player,i=o.status,r=n.build.derived.statusDuration,l=t.skill?.def;for(const c of n.build.onHit)c.skill&&c.skill!==l?.id||c.tag&&!t.tags.includes(c.tag)||o.rng.chance(c.chance)&&(c.status==="burn"||c.status==="bleed"||c.status==="poison"?i.applyDot(e,c.status,a,c.potency,c.duration*r):i.apply(e,c.status,c.duration*r,c.potency,c.stacks));t.tags.includes("melee")&&n.statuses.some(c=>c.id==="brand")&&i.applyDot(e,"burn",a,.5,3*r)}maul(e){const t=this.game,a=t.player;if(!(a.dead||a.invuln>0)){if(Math.hypot(a.x-e.x,a.z-e.z)>e.def.range+e.radius+.55){t.bus.emit("miss",{target:a,text:"闪避"});return}this.hurtHero(e,1)}}hurtHero(e,t=1,a=!1,o="physical"){const n=this.game,i=n.player;if(i.dead)return!1;if(i.invuln>0)return a||n.bus.emit("miss",{target:i,text:"无伤"}),!1;const r=1+.2*n.stakes.night(),l=Vi(this.monsterAttacker(e),this.heroDefender(Math.hypot(i.x-e.x,i.z-e.z)),{base:e.atk*t*r*(.85+n.rng.next()*.3),element:o,tags:[],canCrit:!1},n.rng);if(l.dodged)return a||n.bus.emit("miss",{target:i,text:"闪避"}),!1;this.damage(i,l.amount,e,!1,o,l.blocked),e.affixes.includes("frostbound")&&n.status.apply(i,"chill",2,.3),e.affixes.includes("vampiric")&&(e.hp=Math.min(e.maxHp,e.hp+l.amount*1.5));const c=i.statuses.find(p=>p.id==="thorns"),d=i.build.derived.thorns+(c?l.amount*c.potency:0);return d>0&&!e.dead&&Math.hypot(i.x-e.x,i.z-e.z)<4&&this.damage(e,Math.round(d),i,!1,"physical"),n.skills.fireTriggers("hurt",null,e,l.amount),!0}damage(e,t,a,o,n,i=!1,r=!1){const l=this.game;if(!e.dead){if(e.guard&&(t=Math.max(1,Math.round(t*.2))),e.barrier>0){const c=Math.min(e.barrier,t);e.barrier-=c,t-=c,e.barrier<=0&&(e.statuses=e.statuses.filter(d=>d.id!=="warded"))}if(e.hp=Math.max(0,e.hp-t),r||(e.flash=1),!r&&e.action!==1&&!(e.kind==="monster"&&e.ai.state==="special")&&(e.action=3,e.actionT=0,e.actionDur=.22),l.bus.emit("damage",{target:e,amount:t,crit:o,source:a,element:n,blocked:i,dot:r}),e.kind==="monster"){const c=e.ai;c.target=l.player,c.provoked=!0,e.calmT=0;const d=e.hp<=0;!r&&!e.guard&&l.hold(d?e.elite?Ws.elder:Ws.kill:o?Ws.crit:Ws.hit),!r&&(o||d&&e.elite)&&(l.shake(d&&e.elite?.55:.32),l.rumble(d&&e.elite?.6:.3,90)),d&&this.slay(e)}else{const c=e;if(c.calm=0,r)return void(c.hp<=0&&this.fall(c));const d=t>=c.maxHp*.08;d&&l.hold(Ws.taken),l.shake(d?.5:.25),l.rumble(d?.7:.35,d?160:80),l.look.hurt=1;const p=c.build.cls.resource.onHurt;p&&this.gain(t/c.maxHp*100*p,!1),c.hp<=0&&this.fall(c)}}}healHero(e,t=!1){const a=this.game.player;if(a.dead||e<=0)return;const o=a.hp;a.hp=Math.min(a.maxHp,a.hp+e*a.build.derived.healing),!t&&a.hp>o&&this.game.bus.emit("heal",{entity:a,amount:a.hp-o})}gain(e,t=!0){const a=this.game.player;a.resource=Math.min(a.build.derived.maxResource,a.resource+e*(t?a.build.derived.genMul:1))}barrierHero(e,t){const a=this.game.player;a.barrier=Math.max(a.barrier,a.maxHp*e*a.build.derived.barrierGen),this.game.status.apply(a,"warded",t,a.barrier)}slay(e){const t=this.game,a=t.player,o=a.char;e.dead=!0,e.deathT=0,a.target===e&&(a.target=null);const n=Math.max(1,Math.round(e.xp*W0(a.level,e.level)*(1+Bl.xp*t.stakes.night())*a.build.derived.xpMul));o.tally.kills++,e.rank==="elite"&&o.tally.elites++,e.rank==="boss"&&o.tally.bosses++,t.bus.emit("monster:died",e);const i=a.build.derived;i.lifeOnKill&&this.healHero(i.lifeOnKill,!0),i.resourceOnKill&&this.gain(i.resourceOnKill,!1),e.practice||t.loot.dropFrom(e),this.grantXp(n),t.bounties.onKill(e),t.zones.onKill(e),e.affixes.includes("blazing")&&t.hazards.patch(e,2.2,3,.35,"fire")}grantXp(e){const t=this.game,a=t.player.char;if(!(a.level>=Zt)){for(a.xp+=e,t.bus.emit("xp",{amount:e});a.level<Zt&&a.xp>=go(a.level);)a.xp-=go(a.level),a.level++,t.playerSystem.recompile(!0),t.player.hp=t.player.maxHp,t.player.resource=Math.max(t.player.resource,t.player.build.cls.resource.startFull?t.player.build.derived.maxResource:0),t.bus.emit("levelup",{level:a.level});a.level>=Zt&&(a.xp=0)}}fall(e){const t=this.game;e.dead||(e.dead=!0,e.respawn=3.2,e.target=null,e.moveTo=null,e.cast=null,e.dash=null,e.char.tally.deaths++,t.bus.emit("player:died"))}static affixNumbers(e){let t=1,a=1,o=1;for(const n of e){const i=Eo[n];i&&(t*=i.speedMul??1,a*=i.cdMul??1,o*=i.taken??1)}return{speed:t,cd:a,taken:o}}}const Rd=24,Gi=.5,Zo={x:0,z:0},$d=.45;class Id{game;constructor(e){this.game=e}update(e){const t=this.game,a=t.player,o=t.monsters,n=t.stakes.night(),i=t.world===t.overworld?Rd:60,r=t.settings.telegraphScale*vt[a.char.difficulty].telegraph;for(let l=0;l<o.length;l++){const c=o[l];if(c.flash=Math.max(0,c.flash-e*5),c.dead){c.deathT+=e,c.grow=Math.max(0,1-c.deathT*3.2),c.deathT>.4&&(c.gone=!0);continue}c.grow=Math.min(1,c.grow+e*3);const d=c.ai,p=c.def,u=p.special,f=t.status.stopped(c);c.action&&!f&&(c.actionT+=e/c.actionDur,c.actionT>=1&&(c.action=0));const m=ti.affixNumbers(c.affixes),g=p.speed*m.speed*t.status.speedMul(c)*(d.phase===2?1.25:1);d.cd-=e,d.scd=(d.scd??1+t.rng.next()*2.5)-e;let v=0,x=0;const b=Math.hypot(a.x-c.x,a.z-c.z),y=Math.hypot(c.x-d.hx,c.z-d.hz),k=!a.dead&&!a.safe;if(this.affixes(c,e,b),f)(d.state==="special"||d.state==="attack")&&(d.state="chase",d.sp=void 0,c.guard=!1,c.lift=0,c.action=0);else if(d.stun>0)d.stun-=e;else if(d.state==="idle"){if(d.timer-=e,d.timer<=0&&(d.timer=2+t.rng.next()*5,t.rng.chance(.7))){const O=t.rng.angle(),X=1.5+t.rng.next()*5;d.gx=d.hx+Math.cos(O)*X,d.gz=d.hz+Math.sin(O)*X,d.going=!0}if(d.going){const O=Math.hypot(d.gx-c.x,d.gz-c.z);O<.3?d.going=!1:(v=(d.gx-c.x)/O*g*.4,x=(d.gz-c.z)/O*g*.4)}const F=p.aggro>0&&b<p.aggro*(c.elite?1.3:1)*(1+$d*n)*(c.resident?1.6:1);k&&(F||d.provoked)&&(d.state="chase",d.target=a,t.bus.emit("monster:alert",c))}else if(d.state==="chase"){const F=p.range+c.radius*.5;if(!k||y>i)d.state="home",d.provoked=!1;else if(p.keep&&b<p.keep[1]){const O=b<p.keep[0]?-.75:0,X=(c.id%2?1:-1)*.35;v=((a.x-c.x)*O-(a.z-c.z)*X)/b*g,x=((a.z-c.z)*O+(a.x-c.x)*X)/b*g}else b>F*.9&&(v=(a.x-c.x)/b*g,x=(a.z-c.z)/b*g);u&&d.state==="chase"&&d.scd<=0&&b>=u.min&&b<=u.max&&(!u.below||c.hp<c.maxHp*u.below)?(d.state="special",d.sp=Ki[u.kind].begin(t,c,u),t.bus.emit("monster:special",c)):b<=F&&d.cd<=0&&d.state==="chase"&&(d.state="attack",d.struck=!1,c.action=1,c.actionT=0,c.actionDur=p.attackTime*r,t.bus.emit("telegraph",{x:c.x,y:c.y,z:c.z,r:p.range+c.radius+.4,t:p.attackTime*r*Gi})),c.yaw=fa(c.yaw,ht(a.x-c.x,a.z-c.z),9,e)}else if(d.state==="attack")!d.struck&&c.actionT>=Gi&&(d.struck=!0,t.combat.maul(c),t.bus.emit("monster:strike",c)),c.action!==1&&(d.state="chase",d.cd=p.cooldown*m.cd*(.8+t.rng.next()*.4));else if(d.state==="special"&&u){const F=Ki[u.kind].update(t,c,u,d.sp,e);v=F.dx,x=F.dz,F.done&&(d.state="chase",d.sp=void 0,d.scd=u.every*(c.boss?.45:c.elite?.6:1)*(d.phase===2?.7:1)*(.85+t.rng.next()*.3),d.cd=Math.max(d.cd,.6))}else d.state==="home"&&(c.hp=Math.min(c.maxHp,c.hp+c.maxHp*.25*e),y<1.2?(d.state="idle",d.timer=1):(v=(d.hx-c.x)/y*g,x=(d.hz-c.z)/y*g));if(d.pushX||d.pushZ){v+=d.pushX,x+=d.pushZ;const F=Math.exp(-9*e);d.pushX*=F,d.pushZ*=F,Math.abs(d.pushX)+Math.abs(d.pushZ)<.05&&(d.pushX=d.pushZ=0)}for(let F=0;F<o.length;F++){const O=o[F];if(O===c||O.dead)continue;const X=c.x-O.x,me=c.z-O.z,we=Math.hypot(X,me),G=c.radius+O.radius;we<G&&we>.001&&(v+=X/we*(G-we)*4,x+=me/we*(G-we)*4)}const _=c.radius+a.radius;b<_&&b>.001&&!a.dead&&(v+=(c.x-a.x)/b*(_-b)*6,x+=(c.z-a.z)/b*(_-b)*6);const z=c.x,C=c.z;(v||x)&&(t.world.moveCircle(c.x,c.z,v*e,x*e,c.radius,Zo),c.x=Zo.x,c.z=Zo.z);const $=Math.hypot(c.x-z,c.z-C);d.state!=="chase"&&d.state!=="attack"&&d.state!=="special"&&$>1e-4&&!d.pushX&&(c.yaw=fa(c.yaw,ht(c.x-z,c.z-C),8,e)),c.walk+=$*p.stride,c.move=Yt(c.move,Math.min(1,$/Math.max(e,1e-4)/(p.speed*.5)),10,e),c.lift||(c.y=Yt(c.y,t.world.surface(c.x,c.z),18,e))}}affixes(e,t,a){const o=this.game,n=e.ai;if(e.affixes.length){if(n.affixT=(n.affixT??2)-t,n.affixT<=0){n.affixT=3.5;const i=n.state==="chase"||n.state==="attack"||n.state==="special";e.affixes.includes("blazing")&&i&&a<14&&o.hazards.patch(e,1.6,4,.3,"fire"),e.affixes.includes("warded")&&e.barrier<=0&&e.calmT!==void 0&&e.calmT>6&&(e.barrier=e.maxHp*.3)}e.calmT=(e.calmT??0)+t}e.boss&&n.phase!==2&&e.hp<e.maxHp*.5&&(n.phase=2,o.bus.emit("miss",{target:e,text:"狂怒"}),o.bus.emit("log",{text:`<em>${e.name}</em>呼唤援手！`}),o.shake(.6),o.spawner.summonAround(e,3))}}const lt=(s,e,t,a)=>s.game.monsters.filter(o=>!o.dead&&Math.hypot(o.x-e,o.z-t)<a+o.radius);function Qo(s,e,t){const a=s.game,o=a.player,n=e.P,i=e.aim,r=n.reach??1.9,l=n.arc??.3,c=Math.max(1,Math.round(n.targets??1)),d=[];for(const p of a.monsters){if(p.dead)continue;const u=p.x-o.x,f=p.z-o.z,m=Math.hypot(u,f);m>r+p.radius||m>.6&&(u*i.dirX+f*i.dirZ)/m<l||d.push({m:p,d:p===i.target?-1:m})}d.sort((p,u)=>p.d-u.d);for(const p of d.slice(0,c))s.hit(e,p.m,"coef",t)}const Cs={melee:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.shock?ee.CYAN:e.def.element==="physical"?o.heavy?oe.GOLD:oe.WHITE:We[e.def.element];a.yaw=ht(e.aim.dirX,e.aim.dirZ),o.shock&&(t.fx.shock(a.x,a.y,a.z,o.reach??3,ee.CYAN,.4),t.fx.muzzle(a,ee.CYAN,!0),t.fx.bits(a.x,a.y+.6,a.z,12,ee.CYAN,6),t.bus.emit("slam",{x:a.x,y:a.y,z:a.z,r:o.reach??3,heavy:!0,color:ee.CYAN})),t.bus.emit("swing",{entity:a,radius:(o.reach??1.9)*(o.arc!==void 0&&o.arc<-.5?1.05:1),color:n,heavy:!!o.heavy}),o.heavy&&t.shake(.3);const i=Math.max(1,Math.round(o.hits??1));Qo(s,e,1);for(let r=1;r<i;r++)s.later(.09*r,()=>{t.bus.emit("swing",{entity:a,radius:(o.reach??1.9)*.9,color:n}),Qo(s,e,1)});o.echo&&s.later(.22,()=>{t.bus.emit("swing",{entity:a,radius:o.reach??1.9,color:oe.GOLD,heavy:!0}),Qo(s,e,o.echo)})}},projectile:{fire(s,e){const t=s.game.player,a=e.P,o=Math.max(1,Math.round(a.count??1)),n=a.spread??.13,i=r=>{const l=a.laser?s.game.fx.muzzle(t,ee.CYAN,o>3):null;for(let c=0;c<o;c++){const d=(c-(o-1)/2)*n,p=Math.cos(d),u=Math.sin(d),f=e.aim.dirX*p-e.aim.dirZ*u,m=e.aim.dirZ*p+e.aim.dirX*u;l?s.launch(e,l[0],l[2],f,m,{mult:r,y:l[1]}):s.launch(e,t.x+f*.6,t.z+m*.6,f,m,{mult:r})}};i(1),a.echo&&s.later(.25,()=>i(a.echo))},onShotHit(s,e,t){const a=s.game,o=e.ctx,n=o.P;if(s.hit(o,t,"coef",e.mult,e.x-e.vx*.05,e.z-e.vz*.05,e.plain),n.laser&&!e.plain&&a.fx.bits(e.x,e.y,e.z,3,ee.CYAN,3),n.explode&&!e.plain){a.bus.emit("blast",{x:e.x,y:e.y-.6,z:e.z,r:n.explode,element:o.def.element});for(const i of lt(s,e.x,e.z,n.explode))i!==t&&s.hit(o,i,"explodeCoef",e.mult,e.x,e.z)}if(n.chain&&!e.plain){let i=t;const r=new Set([t.id]);for(let l=0;l<Math.round(n.chain);l++){const c=a.monsters.filter(p=>!p.dead&&!r.has(p.id)&&Math.hypot(p.x-i.x,p.z-i.z)<6).sort((p,u)=>Math.hypot(p.x-i.x,p.z-i.z)-Math.hypot(u.x-i.x,u.z-i.z))[0];if(!c)break;r.add(c.id);const d=i;s.later(.06*(l+1),()=>{n.laser&&a.fx.laser(d.x,d.y+.9,d.z,c.x,c.y+.9,c.z,ee.CYAN,.3,.3,"arc"),a.bus.emit("chain",{from:{x:d.x,y:d.y+.9,z:d.z},to:{x:c.x,y:c.y+.9,z:c.z},element:o.def.element}),s.hit(o,c,"coef",e.mult*.7,d.x,d.z)}),i=c}}}},nova:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.radius??3,i=r=>{t.fx.nova(a.x,a.y,a.z,n,o.glitch?ee.MAGENTA:e.def.element==="physical"?oe.WHITE:We[e.def.element]),o.glitch&&t.fx.glitch(a.x,a.y,a.z,n),e.def.tags.includes("melee")&&t.bus.emit("swing",{entity:a,radius:n,color:oe.GOLD,heavy:!0}),o.heavy&&t.shake(.4);for(const l of lt(s,a.x,a.z,n))s.hit(e,l,"coef",r),o.glitch&&t.fx.bits(l.x,l.y+l.height*.6,l.z,4,ee.MAGENTA,3)};i(1),o.echo&&s.later(.35,()=>i(o.echo)),o.barrierPct&&t.combat.barrierHero(o.barrierPct,o.barrierDur??5),o.hasteSelf&&t.status.apply(a,"haste",o.hasteDur??3,o.hasteSelf)}},blast:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=e.aim,i=Math.max(1,Math.round(o.count??1)),r=o.scatter??0,l=o.radius??3,c=e.def.targeting==="self";for(let d=0;d<i;d++){let p=c?a.x:n.x,u=c?a.z:n.z;if(r&&(d>0||c)){const x=t.rng.angle(),b=r*(.35+.65*t.rng.next());p+=Math.cos(x)*b,u+=Math.sin(x)*b}const f=(o.delay??.5)+(o.stagger??0)*d,m=t.world.surface(p,u),g=e.def.element==="physical"?oe.WHITE:We[e.def.element];if(o.orbital){t.fx.spawn("sigil",p,m+.1,u,{size:l*1.1,life:f+.25,color:ee.CYAN,ground:!0}),t.fx.laser(p,m+18,u,p,m,u,ee.CYAN,o.orbital>1?.14:.05,f,"laser"),s.blasts.push({x:p,z:u,r:l,t:0,delay:f,ctx:e,mult:1,echo:!!o.echo,fall:null});continue}t.fx.spawn("zone",p,m+.08,u,{size:l,life:f,color:g,ground:!0,alpha:.9});const v=e.def.element==="fire"||e.def.icon==="meteor"?t.fx.spawn("orb",p,m+9,u,{size:.5+l*.18,color:e.def.element==="physical"?oe.DUST:g,hold:!0}):null;s.blasts.push({x:p,z:u,r:l,t:0,delay:f,ctx:e,mult:1,echo:!!o.echo,fall:v})}},land(s,e){const t=s.game,a=e.ctx.P,o=t.world.surface(e.x,e.z);a.orbital&&t.fx.pillar(e.x,o,e.z,e.r,ee.CYAN,a.orbital>1&&e.mult>=1),t.bus.emit("blast",{x:e.x,y:o,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!!a.heavy}),t.rumble(.5,120);for(const n of lt(s,e.x,e.z,e.r))s.hit(e.ctx,n,"coef",e.mult,e.x,e.z);if(a.zoneDur){const n=a.zoneFire||e.ctx.def.element==="fire";s.zones.push({x:e.x,z:e.z,r:e.r,left:a.zoneDur,tick:.5,next:.5,ctx:e.ctx,coef:a.zoneCoef?1:0,follow:!1,slow:a.zoneSlow??0,volley:!1,element:n?"fire":e.ctx.def.element,particle:t.fx.spawn("cloud",e.x,o+.12,e.z,{size:e.r,life:a.zoneDur,color:n?oe.FLAME:oe.DUST,ground:!0})})}e.echo&&s.blasts.push({x:e.x,z:e.z,r:e.r,t:0,delay:.6,ctx:e.ctx,mult:a.echo,echo:!1})}},zone:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=!!o.follow||e.def.targeting==="self",i=n?a.x:e.aim.x,r=n?a.z:e.aim.z,l=o.radius??4,c=e.def.element==="physical"?oe.WHITE:We[e.def.element],d=t.world.surface(i,r),p=o.duration??4,u=o.drones?Array.from({length:Math.round(o.drones)},(f,m)=>{const g=t.fx.dronePos(m,Math.round(o.drones),a);return t.fx.bits(g[0],g[1],g[2],4,ee.CYAN,2),t.fx.spawn("orb",g[0],g[1],g[2],{size:.26,color:ee.CYAN,hold:!0})}).filter(f=>f!==null):void 0;o.drones&&t.fx.shock(a.x,a.y,a.z,2.4,ee.CYAN,.4),o.pull&&(t.fx.shock(i,d,r,l,ee.VOID,.5),t.shake(.3)),s.zones.push({x:i,z:r,r:l,left:p,tick:o.tick??.5,next:.05,ctx:e,coef:1,follow:n,slow:0,volley:!!o.volley,element:e.def.element,drones:u,shot:0,particle:o.pull?t.fx.vortex(i,d,r,l,p):o.volley?null:t.fx.spawn("cloud",i,d+.12,r,{size:l,life:p,color:c,ground:!0,hold:!1})})},tick(s,e){const t=s.game,a=t.player;if(e.volley){const i=lt(s,e.x,e.z,e.r);if(!i.length)return;const r=i[Math.floor(t.rng.next()*i.length)];if(e.drones?.length){const p=(e.shot=(e.shot??0)+1)%e.drones.length,u=t.fx.dronePos(p,e.drones.length,a),f=r.x-u[0],m=r.z-u[2],g=Math.hypot(f,m)||1;t.fx.spawn("burst",u[0],u[1],u[2],{size:.3,life:.12,color:ee.CYAN,rot:t.rng.angle()}),s.launch(e.ctx,u[0],u[2],f/g,m/g,{y:u[1]-.45});return}const l=r.x-a.x,c=r.z-a.z,d=Math.hypot(l,c)||1;s.launch(e.ctx,a.x+l/d*.6,a.z+c/d*.6,l/d,c/d);return}const o=t.world.surface(e.x,e.z),n=e.ctx.P.pull??0;if(n){for(const i of lt(s,e.x,e.z,e.r)){const r=e.x-i.x,l=e.z-i.z,c=Math.hypot(r,l);if(c>.5){const d=Math.min(c-.45,n*e.tick);i.x+=r/c*d,i.z+=l/c*d}}t.fx.suck(e.x,o,e.z,e.r)}for(let i=0;i<3;i++){const r=t.rng.angle(),l=e.r*Math.sqrt(t.rng.next()),c=We[e.element];e.element==="frost"?t.fx.spawn("mote",e.x+Math.cos(r)*l,o+2.2,e.z+Math.sin(r)*l,{size:.08,life:.7,color:oe.WHITE,vy:-3}):e.element==="fire"?t.fx.spawn("spark",e.x+Math.cos(r)*l,o+.3,e.z+Math.sin(r)*l,{size:.2,life:.5,color:c,vy:2}):e.coef&&t.fx.spawn("spark",e.x+Math.cos(r)*l,o+1.5,e.z+Math.sin(r)*l,{size:.16,life:.25,color:c,vy:-8})}for(const i of lt(s,e.x,e.z,e.r))e.coef&&s.hit(e.ctx,i,e.ctx.P.zoneCoef&&e.ctx.def.behavior!=="zone"?"zoneCoef":"coef",1,e.x,e.z,e.ctx.def.behavior!=="zone"),e.slow&&t.status.apply(i,"slow",.6,e.slow),e.element==="fire"&&e.ctx.def.behavior!=="zone"&&t.status.apply(i,"burn",1.5,t.player.build.derived.weapon.max*.3)},end(s,e){const t=s.game,a=e.ctx.P;for(const n of e.drones??[])t.fx.bits(n.x,n.y,n.z,4,ee.CYAN,2),t.fx.release(n);if(!a.implode)return;const o=t.world.surface(e.x,e.z);t.fx.implode(e.x,o,e.z,e.r),t.bus.emit("blast",{x:e.x,y:o,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!0});for(const n of lt(s,e.x,e.z,e.r))s.hit(e.ctx,n,"implodeCoef",1,e.x,e.z)}},dash:{instant:!0,fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.distance??6,i=o.speed??26;a.dash={x:e.aim.dirX,z:e.aim.dirZ,speed:i,t:n/i,skill:e.def.id,hit:new Set,coef:o.coef??0,width:o.width??1.2},s.dashCtx=e,a.moveTo=null,t.bus.emit("dash",{x:a.x,y:a.y,z:a.z}),o.zoneDur&&s.zones.push({x:a.x,z:a.z,r:o.radius??2.2,left:o.zoneDur,tick:.4,next:.05,ctx:e,coef:0,follow:!1,slow:o.zoneSlow??.4,volley:!1,element:"physical",particle:t.fx.spawn("cloud",a.x,a.y+.12,a.z,{size:o.radius??2.2,life:o.zoneDur,color:oe.DUST,ground:!0})})}},leap:{instant:!0,fire(s,e){const t=s.game,a=t.player,o=e.P,n=e.aim.x-a.x,i=e.aim.z-a.z,r=Math.min(o.distance??8,Math.hypot(n,i)),l=o.air??.5;o.pillar&&(t.fx.shock(a.x,a.y,a.z,2,ee.CYAN,.35),t.fx.bits(a.x,a.y+.9,a.z,14,ee.CYAN,4),t.fx.laser(a.x,a.y+.9,a.z,a.x+n/(Math.hypot(n,i)||1)*r,a.y+.9,a.z+i/(Math.hypot(n,i)||1)*r,ee.CYAN,.22,l+.1,"arc"));const c=Math.hypot(n,i)||1;a.dash={x:n/c,z:i/c,speed:r/l,t:l,skill:e.def.id,leap:!0,total:l},a.invuln=Math.max(a.invuln,l+.05),s.dashCtx=e,s.onDashEnd=()=>{const d=t.world.surface(a.x,a.z);o.pillar&&t.fx.pillar(a.x,d,a.z,o.radius??2.6,ee.CYAN),t.bus.emit("blast",{x:a.x,y:d,z:a.z,r:o.radius??2.6,element:e.def.element,heavy:!0}),t.bus.emit("slam",{x:a.x,y:d,z:a.z,r:o.radius??2.6,heavy:!0});for(const p of lt(s,a.x,a.z,o.radius??2.6))s.hit(e,p,"coef",1,a.x,a.z);o.zoneDur&&s.zones.push({x:a.x,z:a.z,r:o.radius??2.6,left:o.zoneDur,tick:.5,next:.5,ctx:e,coef:1,follow:!1,slow:0,volley:!1,element:"fire",particle:t.fx.spawn("cloud",a.x,d+.12,a.z,{size:o.radius??2.6,life:o.zoneDur,color:oe.FLAME,ground:!0})})}}},buff:{fire(s,e){const t=s.game,a=t.player,o=e.P;e.def.status&&t.status.apply(a,e.def.status,o.duration??6,o.potency??0),o.sigil&&t.fx.overclock(a,o.duration??6),t.fx.nova(a.x,a.y,a.z,e.def.tags.includes("shout")?4:2,e.def.element==="physical"?oe.GOLD:We[e.def.element]),e.def.tags.includes("shout")&&t.bus.emit("slam",{x:a.x,y:a.y,z:a.z,r:4,color:oe.GOLD})}},heal:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.duration??3;t.status.apply(a,"mending",n,a.maxHp*(o.pct??.3)/n),t.bus.emit("heal",{entity:a})}},barrier:{fire(s,e){const t=s.game,a=t.player,o=e.P;if(t.combat.barrierHero(o.pct??.25,o.duration??5),t.fx.nova(a.x,a.y,a.z,o.hex?o.radius??1.8:1.8,o.hex?ee.CYAN:oe.SKY),o.hex&&t.fx.hexShield(a,o.duration??5),o.coef)for(const n of lt(s,a.x,a.z,o.radius??3))s.hit(e,n,"coef",1,a.x,a.z);t.bus.emit("heal",{entity:a,focus:!0})}},chain:{fire(s,e){const t=s.game,a=t.player,o=e.P;let n=e.aim.target&&!e.aim.target.dead?e.aim.target:null;if(n||(n=lt(s,e.aim.x,e.aim.z,4).sort((u,f)=>Math.hypot(u.x-e.aim.x,u.z-e.aim.z)-Math.hypot(f.x-e.aim.x,f.z-e.aim.z))[0]??null),!n||Math.hypot(n.x-a.x,n.z-a.z)>e.def.range+2){t.bus.emit("chain",{from:{x:a.x,y:a.y+1.2,z:a.z},to:{x:e.aim.x,y:t.world.surface(e.aim.x,e.aim.z)+.5,z:e.aim.z},element:e.def.element});return}const i=new Set;let r={x:a.x,y:a.y+1.2,z:a.z},l=1,c=n;const d=Math.round(o.jumps??4),p=o.jumpRange??6;for(let u=0;u<=d&&c;u++){const f=c,m=r,g=l;i.add(f.id),s.later(.05*u,()=>{f.dead||(o.arcs&&(t.fx.laser(m.x,m.y,m.z,f.x,f.y+.9,f.z,ee.CYAN,.42,.34,"arc"),t.fx.bits(f.x,f.y+.9,f.z,4,ee.CYAN,3)),t.bus.emit("chain",{from:m,to:{x:f.x,y:f.y+.9,z:f.z},element:e.def.element}),s.hit(e,f,"coef",g,m.x,m.z))}),r={x:f.x,y:f.y+.9,z:f.z},l*=o.falloff??.9,c=t.monsters.filter(v=>!v.dead&&!i.has(v.id)&&Math.hypot(v.x-f.x,v.z-f.z)<p).sort((v,x)=>Math.hypot(v.x-f.x,v.z-f.z)-Math.hypot(x.x-f.x,x.z-f.z))[0]??null}}},trap:{fire(s,e){const t=s.game,a=e.P,o=e.aim.x,n=e.aim.z;s.traps.push({x:o,z:n,r:a.radius??2.4,arm:a.arm??.6,left:a.duration??15,ctx:e,particle:t.fx.spawn("mark",o,t.world.surface(o,n)+.1,n,{size:(a.radius??2.4)*.7,color:oe.INK,ground:!0,hold:!0,alpha:1})})},spring(s,e){const t=s.game,a=t.world.surface(e.x,e.z);t.bus.emit("blast",{x:e.x,y:a,z:e.z,r:e.r,element:e.ctx.def.element}),t.bus.emit("slam",{x:e.x,y:a,z:e.z,r:e.r});for(const o of lt(s,e.x,e.z,e.r))s.hit(e.ctx,o,"coef",1,e.x,e.z)}},mark:{fire(s,e){const t=s.game,a=e.P,o=e.aim.target;if(!o||o.dead)return;const n=a.radius?lt(s,o.x,o.z,a.radius):[o];for(const i of n)t.status.apply(i,"marked",a.duration??8,a.potency??.3),t.fx.spawn("mark",i.x,i.y+.1,i.z,{size:i.radius*2.6,life:a.duration??8,color:oe.INK,ground:!0,follow:i,dy:.1});t.bus.emit("chain",{from:{x:t.player.x,y:t.player.y+1.2,z:t.player.z},to:{x:o.x,y:o.y+.9,z:o.z},element:"shadow"})}},beam:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.length??e.def.range,i=o.width??1,r=Math.max(1,Math.round(o.heads??1)),l=Math.max(1,Math.round(o.ticks??1)),c=o.gap??.1,d=e.aim.dirX,p=e.aim.dirZ;a.yaw=ht(d,p);const u=f=>{if(a.dead)return;const m=t.fx.muzzleOf(a);for(let g=0;g<r;g++){const v=(g-(r-1)/2)*.26,x=Math.cos(v),b=Math.sin(v),y=d*x-p*b,k=p*x+d*b,_=m[0]+y*n,z=m[2]+k*n;t.fx.laser(m[0],m[1],m[2],_,m[1]-.15,z,ee.CYAN,i*.62,c*1.8+.14),f===0&&t.fx.laser(m[0],m[1],m[2],_,m[1]-.15,z,ee.WHITE,i*.22,l*c+.12);for(let C=1;C<=3;C++)t.fx.light(m[0]+y*n*C/4,m[1],m[2]+k*n*C/4,5,c+.05);for(const C of t.monsters){if(C.dead)continue;const $=C.x-m[0],F=C.z-m[2],O=$*y+F*k;O<-C.radius||O>n+C.radius||Math.abs($*k-F*y)>i+C.radius||(s.hit(e,C,"coef",1,m[0],m[2]),f===0&&t.fx.bits(C.x,C.y+C.height*.6,C.z,4,ee.CYAN,4))}}t.fx.muzzle(a,ee.CYAN,!0),t.shake(.16)};u(0);for(let f=1;f<l;f++)s.later(f*c,()=>u(f))}}},Hd=.3,rs={distance:4.2,speed:22,invuln:.32,cooldown:4};class Dd{game;shots=[];blasts=[];zones=[];traps=[];buffered=null;timers=[];stuck=[];dashCtx=null;onDashEnd=null;icd=new Map;lastDeny="";denyTimer=0;constructor(e){this.game=e}reset(){for(const e of this.shots)this.game.fx.release(e.particle);for(const e of this.zones){this.game.fx.release(e.particle);for(const t of e.drones??[])this.game.fx.release(t)}for(const e of this.traps)this.game.fx.release(e.particle);this.shots=[],this.blasts=[],this.zones=[],this.traps=[],this.stuck=[],this.buffered=null,this.timers=[],this.dashCtx=null,this.onDashEnd=null,this.icd.clear()}later(e,t){this.timers.push({t:e,fn:t})}dashEnded(){const e=this.onDashEnd;this.onDashEnd=null,this.dashCtx=null,e?.()}skillInSlot(e){const t=this.game.player.char.bar[e];return t&&this.game.player.build.skills.get(t)||null}cooldown(e){const t=this.game.player,a=t.cooldowns[e]??0,o=t.build.skills.get(e)?.params.cooldown??0;return{left:a,frac:o>0?Math.min(1,a/o):0}}canAfford(e){return(e.params.cost??0)<=this.game.player.resource+1e-6}useSlot(e,t={}){const a=this.game,o=a.player,n=this.skillInSlot(e);return n?o.cast&&o.cast.t<o.cast.hitAt?(this.buffered={slot:e,left:Hd},!1):this.cast(n,t.target??null,t.quiet):!1}cast(e,t,a=!1){const o=this.game,n=o.player,i=e.params,r=e.def;if(n.dead||o.status.stopped(n)||n.dash||(n.cooldowns[r.id]??0)>0)return!1;if(!this.canAfford(e))return a||this.deny(`${n.build.cls.resource.name}不足。`),!1;const l=this.aim(r,t);n.resource-=i.cost??0,i.generate&&o.combat.gain(i.generate),i.cooldown&&(n.cooldowns[r.id]=i.cooldown),n.calm=Math.min(n.calm,2),n.moveTo=null;let c=0,d=0;for(const x of n.statuses){const b=xa[x.id].castBonus;!b||x.left<=0||x.stacks<=0||b.tag&&!r.tags.includes(b.tag)||!b.tag&&!r.tags.some(y=>y==="melee"||y==="ranged"||y==="area"||y==="projectile")||(c+=b.more??0,d+=b.crit??0,b.consume&&o.status.consume(x))}const p={skill:e,def:r,P:i,aim:l,more:c,critBonus:d};(r.targeting!=="self"||r.behavior==="nova")&&(n.yaw=ht(l.dirX,l.dirZ));const u=r.category==="basic",f=n.build.derived.attackSpeed*(u?n.build.derived.weapon.speed/1.2:1),m=(i.castTime??.4)/Math.max(.3,f);n.action=r.anim==="swing"?1:r.anim==="lunge"?4:r.anim==="shoot"?5:2,n.actionT=0,n.actionDur=m;const g=Cs[r.behavior],v=g.instant?0:m*(i.hitAt??(r.anim==="shoot"?.56:.45));if(n.cast={skill:r.id,t:0,dur:m,hitAt:v,fire:()=>g.fire(this,p)},i.invuln&&(n.invuln=Math.max(n.invuln,i.invuln)),v<=0){const x=n.cast.fire;n.cast.fire=null,x?.()}return o.bus.emit("skill",{id:r.id,element:r.element,behavior:r.behavior,category:r.category}),o.bus.emit("cast",{id:r.id,element:r.element,behavior:r.behavior,category:r.category,x:n.x,y:n.y,z:n.z}),this.fireTriggers("cast",r,null,0),!0}evade(e,t){const a=this.game,o=a.player;if(o.dead||o.evadeCd>0||o.dash||a.status.stopped(o))return!1;let n=e??0,i=t??0;!n&&!i&&([n,i]=Vo(o.yaw));const r=Math.hypot(n,i)||1;return n/=r,i/=r,o.cast=null,o.dash={x:n,z:i,speed:rs.speed,t:rs.distance/rs.speed},o.invuln=Math.max(o.invuln,rs.invuln),o.evadeCd=rs.cooldown,o.yaw=ht(n,i),o.action=4,o.actionT=0,o.actionDur=rs.distance/rs.speed+.05,o.moveTo=null,a.bus.emit("evade",{x:o.x,y:o.y,z:o.z}),this.fireTriggers("cast",{id:"evade",tags:["mobility","movement"]},null,0),!0}deny(e){this.lastDeny===e&&this.denyTimer>0||(this.lastDeny=e,this.denyTimer=1.5,this.game.bus.emit("log",{text:e}),this.game.bus.emit("deny"))}aim(e,t){const a=this.game,o=a.player;let n=null;const i=u=>!!u&&!u.dead&&!u.gone;i(t)?n=t:o.target&&o.target.kind==="monster"&&i(o.target)&&(n=o.target);let r,l;if(n)r=n.x,l=n.z;else if(a.controls.ground&&a.input.lastDevice==="mouse")r=a.controls.ground.x,l=a.controls.ground.z;else{const u=this.assistTarget(e.range>0?Math.max(8,e.range):11);u&&(n=u,r=u.x,l=u.z)}let c=(r??o.x)-o.x,d=(l??o.z)-o.z,p=Math.hypot(c,d);return p<.2&&([c,d]=Vo(o.yaw),p=1,r=o.x+c*3,l=o.z+d*3),e.targeting==="ground"&&e.range>0&&p>e.range&&(r=o.x+c/p*e.range,l=o.z+d/p*e.range),{x:r,z:l,dirX:c/p,dirZ:d/p,target:n}}assistTarget(e){const t=this.game,a=t.player,o=t.settings.aimAssist;if(o<=0)return t.entities.nearest("monster",a.x,a.z,e*.6);const n=a.intent;let i,r;if(n.moveX||n.moveZ){const d=Math.hypot(n.moveX,n.moveZ);i=n.moveX/d,r=n.moveZ/d}else[i,r]=Vo(a.yaw);let l=null,c=-1e9;for(const d of t.monsters){if(d.dead)continue;const p=d.x-a.x,u=d.z-a.z,f=Math.hypot(p,u);if(f>e)continue;const m=f>.01?(p*i+u*r)/f:1,g=-f/e+m*o;g>c&&(c=g,l=d)}return l}fireTriggers(e,t,a,o){const n=this.game,i=n.player;for(const r of i.build.triggers)r.on===e&&(r.skill&&r.skill!==t?.id||r.tag&&!t?.tags.includes(r.tag)||r.when&&!i.build.when[r.when]&&!this.whenNow(r)||(this.icd.get(r.id)??0)>n.time||r.chance<1&&!n.rng.chance(r.chance)||(r.icd&&this.icd.set(r.id,n.time+r.icd),this.runActions(r,t,a,o)))}whenNow(e){const t=this.game.player;switch(e.when){case"injured":return t.hp<t.maxHp*.35;case"healthy":return t.hp>t.maxHp*.8;case"barrier":return t.barrier>0;case"resourceHigh":return t.resource>=t.build.derived.maxResource*.5;case"resourceLow":return t.resource<t.build.derived.maxResource*.25;default:return!0}}runActions(e,t,a,o){const n=this.game,i=n.player;for(const r of e.actions)switch(r.do){case"status":r.to==="self"?n.status.apply(i,r.status,r.duration,r.potency??0,r.stacks??1):a&&!a.dead&&n.status.apply(a,r.status,r.duration,r.potency??0,r.stacks??1);break;case"resource":n.combat.gain(r.amount,!1);break;case"heal":n.combat.healHero(i.maxHp*r.pct,r.pct<.05);break;case"barrier":n.combat.barrierHero(r.pct,r.duration);break;case"refund":{const l=t&&i.build.skills.get(t.id);l?.params.cost&&(i.resource=Math.min(i.build.derived.maxResource,i.resource+l.params.cost),n.bus.emit("miss",{target:i,text:"溢流"}));break}case"cooldowns":for(const l in i.cooldowns)i.cooldowns[l]=Math.max(0,i.cooldowns[l]-r.seconds);break;case"explode":{const l=a??i,c=n.world.surface(l.x,l.z);n.bus.emit("blast",{x:l.x,y:c,z:l.z,r:r.radius,element:r.element});const d=n.combat.weaponRoll()*r.coef;for(const p of n.monsters)p.dead||Math.hypot(p.x-l.x,p.z-l.z)>r.radius+p.radius||n.combat.heroHit(p,{skill:null,base:d,element:r.element,tags:["area",r.element],fromX:l.x,fromZ:l.z,noTriggers:!0});break}}}launch(e,t,a,o,n,i={}){const r=this.game,l=e.P,c=e.def.tags.includes("physical")&&e.def.tags.includes("ranged"),d=i.y??r.world.surface(t,a)+(c?1.25:.95),p=e.def.element,u=l.life??.8,f={x:t,y:d,z:a,vx:o*(l.speed??18),vz:n*(l.speed??18),life:u,radius:l.radius??.45,y0:d,life0:u,arc:c?.45:0,px:t,py:d,pz:a,pierce:Math.round(l.pierce??0),hit:new Set,ctx:e,mult:i.mult??1,element:p,plain:i.plain,kind:c?"arrow":"orb",particle:c?null:l.laser?r.fx.spawn("laser",t,d,a,{size:.15,aspect:6,rot:Math.atan2(o,n),axial:!0,color:ee.CYAN,hold:!0}):r.fx.spawn("orb",t,d,a,{size:p==="storm"?.4:.55,color:We[p],hold:!0}),ent:c?r.entities.add({...ma("missile","arrow"),kind:"missile",x:t,y:d,z:a,yaw:ht(o,n),radius:.12,height:.12,colors:[oe.RED,oe.RED,oe.RED]}):null};return c&&!i.plain&&r.fx.spawn("ring",t,d,a,{size:.28,life:.14,color:oe.WHITE,alpha:.8}),this.shots.push(f),f}update(e){const t=this.game,a=t.player;this.denyTimer-=e;for(const r in a.cooldowns)a.cooldowns[r]=Math.max(0,a.cooldowns[r]-e);a.evadeCd=Math.max(0,a.evadeCd-e),a.potionCd=Math.max(0,a.potionCd-e);const o=a.cast;if(o){if(o.t+=e,o.fire&&o.t>=o.hitAt){const r=o.fire;o.fire=null,r()}o.t>=o.dur&&(a.cast=null)}if(this.buffered){if(this.buffered.left-=e,this.buffered.left<=0)this.buffered=null;else if(!a.cast||a.cast.t>=a.cast.hitAt){const r=this.buffered.slot;this.buffered=null,this.useSlot(r,{quiet:!0})}}if(this.timers.length){const r=[];this.timers=this.timers.filter(l=>(l.t-=e)>0?!0:(r.push(l.fn),!1));for(const l of r)l()}const n=a.dash,i=this.dashCtx;if(n&&i&&n.hit&&((n.coef??0)>0||i.P.knock))for(const r of t.monsters)r.dead||n.hit.has(r.id)||Math.hypot(r.x-a.x,r.z-a.z)<(n.width??1.2)+r.radius&&(n.hit.add(r.id),this.hit(i,r,"coef"));this.updateShots(e),this.updateBlasts(e),this.updateZones(e),this.updateTraps(e)}heading(e,t,a,o,n,i){const r=this.game,l=r.camera,c=l.project(e,t,a),d=l.project(o,n,i);if(!c||!d)return 0;const p=r.renderer.size.cssW,u=r.renderer.size.cssH;return Math.atan2((d.x-c.x)*p,-(d.y-c.y)*u)}updateShots(e){const t=this.game;let a=0;for(const o of this.shots){o.px=o.x,o.py=o.y,o.pz=o.z,o.x+=o.vx*e,o.z+=o.vz*e,o.life-=e,o.arc&&(o.y=o.y0+o.arc*Math.sin(Math.PI*Math.min(1,1-o.life/o.life0))-.25*(1-o.life/o.life0));let n=o.life<=0||t.world.surface(o.x,o.z)>o.y-.1;if(!n){for(const i of t.monsters)if(!(i.dead||o.hit.has(i.id))&&!(Math.hypot(i.x-o.x,i.z-o.z)>=i.radius+o.radius)&&(o.hit.add(i.id),Cs.projectile.onShotHit(this,o,i),o.pierce--<=0)){n=!0;break}}if(o.ent){const i=o.ent,r=Math.hypot(o.x-o.px,o.z-o.pz);i.x=o.x,i.y=o.y,i.z=o.z,i.walk=Math.atan2(o.y-o.py,r||1e-4),Math.random()<.5&&t.fx.spawn("streak",o.x-o.vx*.012,o.y,o.z-o.vz*.012,{size:.42,life:.12,color:oe.WHITE,alpha:.45,rot:this.heading(o.px,o.py,o.pz,o.x,o.y,o.z)})}if(o.particle&&(o.particle.x=o.x,o.particle.y=o.y,o.particle.z=o.z,Math.random()<.6&&t.fx.spawn(o.ctx.P.laser?"bit":"spark",o.x,o.y,o.z,{size:o.ctx.P.laser?.06:.15,life:.25,color:o.ctx.P.laser?ee.CYAN:We[o.element],vy:.8}),t.fx.light(o.x,o.y,o.z,5,.05)),n){t.fx.release(o.particle),o.ent&&(o.hit.size&&o.pierce<0?o.ent.gone=!0:(o.ent.walk=-.5,o.ent.y=Math.min(o.ent.y,t.world.surface(o.x,o.z)+.12),this.stuck.push({ent:o.ent,left:1.4}))),o.kind==="orb"&&t.bus.emit("bolt:hit",{x:o.x,y:o.y,z:o.z,element:o.element});continue}this.shots[a++]=o}this.shots.length=a,this.stuck=this.stuck.filter(o=>(o.left-=e)>0?!0:(o.ent.gone=!0,!1))}updateBlasts(e){let t=0;for(const a of this.blasts){if(a.t+=e,a.fall){const o=Math.min(1,a.t/a.delay);a.fall.y=this.game.world.surface(a.x,a.z)+9*(1-o*o)+.4}if(a.t<a.delay){this.blasts[t++]=a;continue}this.game.fx.release(a.fall??null),Cs.blast.land(this,a)}this.blasts.length=t}updateZones(e){const t=this.game,a=t.player;let o=0;for(const n of this.zones){for(n.left-=e,n.follow&&(n.x=a.x,n.z=a.z),n.drones&&n.drones.forEach((i,r)=>{const l=t.fx.dronePos(r,n.drones.length,a);i.x=l[0],i.y=l[1],i.z=l[2]}),n.particle&&(n.particle.x=n.x,n.particle.z=n.z,n.particle.y=t.world.surface(n.x,n.z)+.12),n.next-=e;n.next<=0&&n.left>0;)n.next+=n.tick,Cs.zone.tick(this,n);if(n.left<=0){t.fx.release(n.particle),Cs.zone.end?.(this,n);continue}this.zones[o++]=n}this.zones.length=o}updateTraps(e){const t=this.game;let a=0;for(const o of this.traps){o.left-=e,o.arm-=e;let n=!1;if(o.arm<=0){for(const i of t.monsters)if(!i.dead&&Math.hypot(i.x-o.x,i.z-o.z)<o.r*.6+i.radius){n=!0;break}}if(n){Cs.trap.spring(this,o),t.fx.release(o.particle);continue}if(o.left<=0){t.fx.release(o.particle);continue}this.traps[a++]=o}this.traps.length=a}hit(e,t,a,o=1,n,i,r=!1){const l=this.game,c=l.player,d=l.combat.weaponRoll()*(e.P[a]??0)*o;return d<=0?(r||l.combat.touch(t,e.P),null):l.combat.heroHit(t,{skill:e.skill,base:d,element:e.def.element,tags:e.def.tags,critBonus:e.critBonus,more:e.more,fromX:n??c.x,fromZ:i??c.z,params:r?void 0:e.P})}}const Jo=.5,Yi=["stun","freeze","chill","slow"];class Nd{game;fxTimer=0;constructor(e){this.game=e}has(e,t){return e.statuses.some(a=>a.id===t)}stopped(e){return e.statuses.some(t=>t.id==="stun"||t.id==="freeze")}speedMul(e){let t=1;for(const a of e.statuses)a.id==="chill"?t*=1-Math.min(.6,a.potency):a.id==="slow"&&(t*=1-Math.min(.7,a.potency));return t}apply(e,t,a,o=0,n=1,i){if(e.dead||a<=0)return;const r=xa[t],l=this.game;if(e.kind==="player"){if(Yi.includes(t)&&this.has(e,"unstoppable"))return;(t==="stun"||t==="freeze")&&(a=Math.min(1,a*e.build.derived.ccTaken)),t==="chill"&&(o=Math.min(o,.6)),t==="unstoppable"&&this.clear(e,Yi)}else{const d=e;(t==="stun"||t==="freeze")&&d.boss?a*=.35:(t==="stun"||t==="freeze")&&d.elite&&(a*=.6)}let c=e.statuses.find(d=>d.id===t);if(!c)c={id:t,left:a,dur:a,potency:o,stacks:Math.min(n,r.maxStacks??99),tick:Jo,src:i},e.statuses.push(c);else if(r.stacking==="stack"){const d=r.maxStacks??99;c.stacks<d?(c.stacks=Math.min(d,c.stacks+n),c.potency+=o):c.potency+=o*.2,c.left=Math.max(c.left,a),c.dur=Math.max(c.dur,a)}else c.potency=Math.max(c.potency,o),c.stacks=Math.max(c.stacks,n),c.left=Math.max(c.left,a),c.dur=Math.max(c.dur,c.left);t==="chill"&&e.kind==="monster"&&c.potency>=md&&(this.clear(e,["chill"]),this.apply(e,"freeze",1.5),l.bus.emit("miss",{target:e,text:"冻结"})),e.kind==="player"&&r.mods&&(e.dirty=!0)}applyDot(e,t,a,o,n){if(o<=0||n<=0)return;const i=this.game.player,r=e.kind==="monster"?1+i.build.totals.add.dmgDot:1,l=e.kind==="monster"?i.build.totals.more[t==="poison"?"dmgPoison":t==="burn"?"dmgFire":"dmgPhysical"]:1;this.apply(e,t,n,a*o/n*r*l,1,i.id)}clear(e,t){const a=e.statuses.length;e.statuses=e.statuses.filter(o=>!t.includes(o.id)),e.kind==="player"&&e.statuses.length!==a&&(e.dirty=!0)}consume(e){e.stacks--,e.stacks<=0&&(e.left=0)}update(e){const t=this.game;this.run(t.player,e);for(const a of t.monsters)a.dead||this.run(a,e);if((this.fxTimer-=e)<=0){this.fxTimer=.18;for(const a of t.monsters){if(a.dead||!a.statuses.length)continue;const o=a.y+a.height*a.scale+.1;for(const n of a.statuses)if(n.id==="burn"&&Math.random()<.6)t.fx.spawn("spark",a.x+(Math.random()-.5)*.5,a.y+.5,a.z+(Math.random()-.5)*.5,{size:.15,life:.5,color:oe.FLAME,vy:1.6,drag:1});else if(n.id==="poison"&&Math.random()<.4)t.fx.spawn("mote",a.x+(Math.random()-.5)*.6,a.y+.4,a.z+(Math.random()-.5)*.6,{size:.09,life:.8,color:oe.POISON,vy:.8});else if((n.id==="stun"||n.id==="freeze")&&Math.random()<.5){const i=t.time*6+Math.random();t.fx.spawn("spark",a.x+Math.cos(i)*.4,o,a.z+Math.sin(i)*.4,{size:.14,life:.3,color:n.id==="freeze"?oe.FROST:oe.GOLD})}}}}run(e,t){const a=this.game;let o=!1,n=null,i=0;for(const r of e.statuses){r.left-=t;const l=xa[r.id];if(l.dot&&r.potency>0)for(r.tick-=t;r.tick<=0&&!e.dead;){r.tick+=Jo;const c=e.kind==="monster"?Math.min(.7,e.def.resist?.[l.dot]??0):e.build.derived.resist[l.dot],d=this.has(e,"vulnerable")?1.2:1,p=Math.max(1,Math.round(r.potency*Jo*(1-c)*d*(e.kind==="monster"?1-e.dr:1)));a.combat.damage(e,p,e.kind==="monster"?a.player:null,!1,l.dot,!1,!0)}if(r.id==="mending"&&e.kind==="player"&&a.combat.healHero(r.potency*t,!0),r.left<=0){r.id==="warded"&&(e.barrier=0),e.kind==="player"&&l.mods&&(o=!0);continue}l.tint&&!n&&(n=l.tint),e.statuses[i++]=r}e.statuses.length=i,e.tint=n,o&&e.kind==="player"&&(e.dirty=!0)}}const Wi=26,Fd=58,Od=82,Bd=.08,Zi={alchemist:{extra:1,colors:[[150,178,120],[222,178,110],[122,62,44]],title:"炼金师"},warden:{extra:2,colors:[[84,108,156],[116,156,138],[150,142,132]],title:"守望者"},smith:{extra:1,colors:[[74,77,94],[176,128,84],[226,188,130]],title:"铁匠"},stash:{extra:1,colors:[[176,128,84],[226,188,130],[74,77,94]],title:"仓库管理员"},tinker:{extra:1,colors:[[176,128,84],[116,156,138],[150,142,132]],title:"修补匠"},sage:{extra:2,colors:[[136,90,120],[226,176,52],[232,226,212]],title:"贤者"}};class jd{game;timer=0;npcSites=new Set;constructor(e){this.game=e}reset(){this.timer=0,this.npcSites.clear()}update(e){const t=this.game,a=t.player;if(this.timer-=e,this.timer>0)return;if(this.timer=.35,t.world!==t.overworld){t.monsters=t.monsters.filter(f=>!f.gone);return}for(const f of t.monsters)!f.dead&&Math.hypot(f.x-a.x,f.z-a.z)>Od&&f.ai.state!=="chase"&&(f.gone=!0);t.monsters=t.monsters.filter(f=>!f.gone);for(const f of t.world.sites.inRange(a.x,a.z,140)){if(f.den&&!f.denStocked&&Math.hypot(f.x-a.x,f.z-a.z)<70){f.denStocked=!0;const m=t.world.biome(f.x,f.z).monsters[0][0],g=Math.max(1,ga(Math.hypot(f.x,f.z))+1);this.spawnMonster(m,f.x+2.5,f.z+2.5,g,{rank:"elite",affixes:this.rollAffixes(g,1)})}if(!this.npcSites.has(f.key)){this.npcSites.add(f.key);for(const m of f.npcs??[])this.spawnNpc(m,f)}}for(const f of t.world.sites.inRange(a.x,a.z,400))f.denStocked&&Math.hypot(f.x-a.x,f.z-a.z)>200&&(f.denStocked=!1);if(t.monsters.length>=Pt.MAX_MONSTERS||t.paused)return;const o=t.rng.angle(),n=Wi+t.rng.next()*(Fd-Wi),i=a.x+Math.cos(o)*n,r=a.z+Math.sin(o)*n;if(!this.clear(i,r))return;const l=t.world.biome(i,r).monsters,c=t.rng.weighted(l),d=1+Math.floor(t.rng.next()*(c==="cragling"?1.5:3.2)),p=Math.max(1,ga(Math.hypot(i,r))+(t.rng.chance(.3)?1:0)),u=.05+Bd*t.stakes.night()+(a.char.difficulty==="veteran"?.03:a.char.difficulty==="nightmare"?.06:0);for(let f=0;f<d&&t.monsters.length<Pt.MAX_MONSTERS;f++){const m=i+(t.rng.next()-.5)*5,g=r+(t.rng.next()-.5)*5;if(!this.clear(m,g))continue;const v=f===0&&p>=2&&t.rng.chance(u);this.spawnMonster(c,m,g,p,v?{rank:"elite",affixes:this.rollAffixes(p)}:{})}}rollAffixes(e,t=1,a=!1){const o=Math.max(t,1+(e>=15?1:0)+(a&&e>=30?1:0));return this.game.rng.shuffle([...Md]).slice(0,o)}clear(e,t){const a=this.game.world;if(!a.walkable(e,t)||a.waterDepth(e,t)>.1)return!1;const o=a.sites.near(e,t);return!(o&&o.safe&&Math.hypot(e-o.x,t-o.z)<o.safe+6)}spawnMonster(e,t,a,o,n={}){const i=this.game,r=Ds[e]??Ds.sproutling,l=n.rank??"normal",c=n.affixes??[],d=zd(r,o,l,i.player.char.difficulty),p=ti.affixNumbers(c),u=i.world.biome(t,a).variant,f=n.hide??(u?u.pencil:r.colors[0]),m=u?`${u.prefix}${r.name}`:r.name,g=Ol[l].size,v=l!=="normal",x=l==="boss"?.65:v?.45:0,b=f.map((_,z)=>_*(1-x)+[74,77,94][z]*x),y=n.name??(l==="boss"?`${m}，墨缚者`:v?`长老·${m}`:m),k={...ma("monster",r.archetype),kind:"monster",x:t,z:a,y:i.world.surface(t,a),yaw:i.rng.angle(),scale:r.scale*g*(.94+i.rng.next()*.12),grow:0,radius:r.radius*(v?1.4:1)*(l==="boss"?1.25:1),height:r.height*g,colors:Li([b,r.colors[1],r.colors[2]]),name:y,level:o,hp:d.maxHp,maxHp:d.maxHp,atk:d.atk,xp:d.xp,armor:d.armor,dr:1-p.taken+(l==="boss"?.1:0),statuses:[],barrier:c.includes("warded")?d.maxHp*.3:0,invuln:0,def:r,defId:r.id,rank:l,elite:v,affixes:c,boss:l==="boss",resident:n.resident,deathT:0,ai:{state:"idle",hx:t,hz:a,gx:t,gz:a,going:!1,timer:i.rng.next()*3,cd:0,target:null,provoked:!1,pushX:0,pushZ:0,struck:!1,stun:0}};return i.entities.add(k),i.monsters.push(k),k.boss&&i.bus.emit("boss:spawn",k),k}summonAround(e,t){const a=this.game;for(let o=0;o<t;o++){const n=a.rng.angle(),i=e.x+Math.cos(n)*3,r=e.z+Math.sin(n)*3;if(!a.world.walkable(i,r))continue;const l=this.spawnMonster(e.defId,i,r,Math.max(1,e.level-1),{resident:e.resident});l.ai.provoked=!0,l.ai.state="chase",l.ai.target=a.player}}spawnNpc(e,t){const a=this.game,o=Zi[e.role]??Zi.warden,n={...ma("npc","humanoid"),kind:"npc",x:e.x,z:e.z,y:a.world.surface(e.x,e.z),yaw:Math.atan2(e.x-t.x,-(e.z-t.z)),radius:.45,height:1.6,extra:o.extra,colors:Li(o.colors),name:e.name,role:e.role,npcId:e.id,siteKey:t.key,title:o.title};return a.entities.add(n)}}const Ht=s=>({ok:!1,reason:s}),Ao={ok:!0},jl=s=>s.reduce((e,t)=>e+(t?0:1),0),Ea=s=>s.findIndex(e=>!e);function si(s,e){const t=Ea(s.bag);return t>=0&&(s.bag[t]=e),t}function Ul(s,e){const t=To(pe[e.base]);return t.find(a=>!s.equipment[a])??t[0]}const Qi=s=>!!s&&pe[s.base]?.hands===2;function Ud(s,e,t){const a=s.bag[e];if(!a)return Ht("那里没有物品。");const o=Ne[s.classId],n=Ll(o,a,s.level);if(!n.ok)return n;const i=Ul(s,a);if(!To(pe[a.base]).includes(i))return Ht("该物品不能装备在这里。");const r=s.equipment[i];let l=null;if(i==="mainhand"&&Qi(a)&&s.equipment.offhand&&(l="offhand"),i==="offhand"&&Qi(s.equipment.mainhand)&&(l="mainhand"),l&&jl(s.bag)+(r?0:1)<1)return Ht("背包空间不足，无法卸下另一只手的装备。");if(s.bag[e]=r??null,s.equipment[i]=a,a.fresh=!1,l){const c=s.equipment[l];delete s.equipment[l],si(s,c)}return Ao}function Kd(s,e,t){const a=s.equipment[e];if(!a)return Ht("该部位没有装备。");const o=Ea(s.bag);return o<0?Ht("背包已满。"):(s.bag[o]=a,delete s.equipment[e],Ao)}const Ji=["weapon","offhand","helm","chest","gloves","legs","boots","amulet","ring"];function Vd(s){const e=s.bag.filter(t=>!!t);e.sort((t,a)=>Ji.indexOf(pe[t.base].slot)-Ji.indexOf(pe[a.base].slot)||Oi(a.rarity)-Oi(t.rarity)||Os(a)-Os(t));for(let t=0;t<s.bag.length;t++)s.bag[t]=e[t]??null}function Xd(s,e,t){const a=s.bag[t];if(!a)return Ht("那里没有物品。");const o=Ea(e);return o<0?Ht("这个仓库分页已满。"):(e[o]=a,s.bag[t]=null,Ao)}function Gd(s,e,t){const a=e[t];if(!a)return Ht("那里没有物品。");const o=Ea(s.bag);return o<0?Ht("背包已满。"):(s.bag[o]=a,e[t]=null,Ao)}const bo=(s,e)=>s.materials[e]??0;function Kl(s,e,t){s.materials[e]=(s.materials[e]??0)+t}function En(s,e,t){return bo(s,e)<t?!1:(s.materials[e]-=t,s.materials[e]<=0&&delete s.materials[e],!0)}function Yd(s,e){const t=To(pe[e.base]);if(t.length>1){const a=t.map(o=>s.equipment[o]).filter(o=>!!o);return a.length<t.length?null:a.sort((o,n)=>Os(o)-Os(n))[0]}return s.equipment[t[0]]??null}const er=[244/255,190/255,62/255],Wd=[198/255,62/255,58/255],Zd=2.6,Qd=.85;class Jd{game;drops=[];beams=new Map;constructor(e){this.game=e}reset(){for(const e of this.beams.values())this.game.fx.release(e);this.beams.clear(),this.drops=[]}dropFrom(e){const t=this.game,a=t.player,o={rank:e.rank,level:e.level,classId:a.char.classId,magicFind:a.build.derived.magicFind,goldFind:a.build.derived.goldFind,difficulty:a.char.difficulty,night:t.stakes.night(),def:e.def};this.scatter(Xi(t.rng,o),e.x,e.z)}chest(e,t,a,o="chest"){const n=this.game,i=n.player;this.scatter(Xi(n.rng,{rank:o,level:a,classId:i.char.classId,magicFind:i.build.derived.magicFind,goldFind:i.build.derived.goldFind,difficulty:i.char.difficulty,night:0}),e,t)}scatter(e,t,a){for(const o of e){const n=this.game.rng.angle(),i=.5+this.game.rng.next()*(e.length>3?1.6:1);this.spawn(o,t,a,t+Math.cos(n)*i,a+Math.sin(n)*i)}}spawn(e,t,a,o,n,i=!1){const r=this.game;let l=er,c=0,d="",p=null;if(e.type==="gold")d=`${e.n} 碎光`;else if(e.type==="potion")l=Wd,c=2,d="红色药剂";else if(e.type==="material"){const f=Mt[e.id];l=f?[f.color[0]/255,f.color[1]/255,f.color[2]/255]:er,c=1,d=`${f?.name??e.id}${e.n>1?` ×${e.n}`:""}`}else p=e.item.rarity,l=r.fx.rarityPencil(p),c=pe[e.item.base]?.shape??3,d=gt(e.item);const u={...ma("drop","drop"),kind:"drop",x:t,z:a,y:r.world.surface(t,a),tx:o,tz:n,radius:.4,height:.7,extra:c,colors:[l,l,l],name:d,loot:e,rarity:p,age:i?1:0,grow:i?1:0,keep:i};if(r.entities.add(u),this.drops.push(u),p==="legendary"||p==="unique"||p==="rare"){const f=r.fx.lootBeam(u,p);f&&this.beams.set(u.id,f)}return(p==="legendary"||p==="unique")&&r.bus.emit("item:legendary",{item:e.item}),u}discard(e){const t=this.game.player;this.spawn({type:"item",item:e},t.x,t.z,t.x+.8,t.z+.4,!0)}update(e){const t=this.game,a=t.player,o=t.settings.autoPickup;let n=0;for(const i of this.drops){if(i.gone){this.unbeam(i);continue}i.age+=e,i.grow=Math.min(1,i.grow+e*5);const r=Math.min(1,i.age/.4);i.x+=(i.tx-i.x)*Math.min(1,e*8),i.z+=(i.tz-i.z)*Math.min(1,e*8),i.lift=Math.sin(r*Math.PI)*.6,i.y=t.world.surface(i.x,i.z);const l=Math.hypot(i.x-a.x,i.z-a.z),c=i.loot.type==="item",d=!c||o||a.target===i;if(i.age>.45&&!a.dead&&d&&l<(c?2:Zd)&&(i.tx=a.x,i.tz=a.z,l<Qd+(c?.5:0)&&this.take(i))){i.gone=!0,this.unbeam(i);continue}if(!i.keep&&i.age>(c?600:120)){i.gone=!0,this.unbeam(i);continue}this.drops[n++]=i}this.drops.length=n}unbeam(e){const t=this.beams.get(e.id);t&&(this.game.fx.release(t),this.beams.delete(e.id))}take(e){const t=this.game,a=t.player.char,o=e.loot;let n=e.name,i=!1;if(o.type==="gold")a.gold+=o.n;else if(o.type==="potion"){if(a.potions>=t.player.build.derived.potionCharges)return!1;a.potions++}else if(o.type==="material")Kl(a,o.id,o.n),i=!0;else{if(si(a,o.item)<0)return e.warned||(e.warned=!0,t.bus.emit("log",{text:"背包已满。"}),t.bus.emit("deny")),!1;i=o.item.rarity!=="common",(o.item.rarity==="legendary"||o.item.rarity==="unique")&&a.tally.legendaries++,n=gt(o.item),t.bus.emit("inventory:changed")}return t.bus.emit("pickup",{x:e.x,y:e.y,z:e.z,item:o.type==="item"?o.item.base:o.type==="material"?o.id:o.type,n:"n"in o?o.n:1,rare:i,name:n,rarity:e.rarity??void 0}),!0}}const en=["sproutling","puffcap","bristlehog","wisp","shellsnap","cragling"],tn=["sprout_leaf","puff_spore","hog_bristle","snap_claw","wisp_ember","crag_shard"],Zs={cull:{offer(s,e,t){const a=e.journey,o=Math.min(en.length-3,Math.floor(e.level/3)),n=en[(o+t+a.bountiesDone)%Math.min(en.length,o+4)],i=Ds[n],r=4+t*2+Math.floor(e.level/2);return{monster:n,name:i.name,need:r,xp:Math.round(i.xp*r*.9*(1+e.level*.25)),glint:Math.round((10+i.xp)*r*.35)}},title:s=>`讨伐 ${s.name} ×${s.need}`,track:s=>`${s.name}：${s.have} / ${s.need}`},gather:{offer(s,e,t){const a=e.journey,o=Math.min(tn.length-2,Math.floor(e.level/3)),n=tn[(o+t+a.bountiesDone)%Math.min(tn.length,o+3)],i=Mt[n],r=3+Math.floor(e.level/3);return{item:n,name:i.name,need:r,xp:Math.round(i.value*r*2.2*(1+e.level*.2)),glint:Math.round(i.value*r*2.5)}},title:s=>`收集 ${s.name} ×${s.need}`,track:s=>`${s.name}：${s.have} / ${s.need}`,have:(s,e)=>Math.min(e.need,bo(s.player.char,e.item)),pay:(s,e)=>{En(s.player.char,e.item,e.need)}},elder:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,900).filter(i=>i.den).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,2+Math.floor(e.level/2)))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(70+n*.25+e.level*20),glint:Math.round(40+n*.08+e.level*8)}},title:s=>`讨伐${s.place}的长老`,track:s=>s.have?"长老已被击杀":`${s.place}的长老`},scout:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,1100).filter(i=>!t.found[i.key]).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,3))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(30+n*.2+e.level*8),glint:Math.round(20+n*.07)}},title:s=>`找到${s.place}并回报`,track:s=>s.have?`已找到${s.place}`:`找到${s.place}`,have:(s,e)=>s.player.char.journey.found[e.key]?1:0},delve:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,1400).filter(i=>i.kind==="dungeon"&&!t.dungeons[i.key]).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,2))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(120+n*.3+e.level*25),glint:Math.round(60+n*.1+e.level*10)}},title:s=>`肃清${s.place}`,track:s=>s.have?`已肃清${s.place}`:`肃清${s.place}`,have:(s,e)=>s.player.char.journey.dungeons[e.key]?1:0}};class eh{game;offers=[];timer=0;constructor(e){this.game=e}reset(){this.offers=[],this.timer=0}refresh(){const e=this.game,t=e.player.char,a=t.journey.bountiesDone,o=(i,r)=>{const l=Zs[i].offer(e,t,r);return l?{kind:i,have:0,...l}:null},n=["elder","scout","delve"][a%3];return this.offers=[o("cull",0),o(a%2?"cull":"gather",1),o(n,2)||o("scout",2)||o("cull",2)],this.offers}title(e){return Zs[e.kind??"cull"].title(e)}track(e){return e.have>=e.need?"已完成：回去找守望者":Zs[e.kind??"cull"].track(e)}accept(e){const t=this.game.player.char.journey,a=this.offers[e];t.bounty||!a||(t.bounty={...a},this.progress(),this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:`已接受悬赏：${this.title(t.bounty)}。`}))}abandon(){this.game.player.char.journey.bounty=null,this.game.bus.emit("bounty:changed")}done(e){e.have=e.need,this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:"悬赏完成。回去找守望者。",big:!0})}onKill(e){const t=this.game.player.char.journey.bounty;!t||t.have>=t.need||((t.kind??"cull")==="cull"&&t.monster===e.defId?(t.have++,t.have>=t.need?this.done(t):this.game.bus.emit("bounty:changed")):t.kind==="elder"&&e.elite&&t.x!==void 0&&Math.hypot(e.x-t.x,e.z-t.z)<40&&this.done(t))}progress(){const e=this.game,t=e.player.char.journey.bounty,a=t&&Zs[t.kind??"cull"];if(!t||!a?.have)return;const o=a.have(e,t),n=t.have;o!==n&&(t.have=o,o>=t.need&&n<t.need?this.done(t):e.bus.emit("bounty:changed"))}update(e){(this.timer-=e)>0||(this.timer=.4,this.progress())}claim(){const e=this.game,t=e.player.char,a=t.journey,o=a.bounty;return this.progress(),!o||o.have<o.need?!1:(Zs[o.kind??"cull"].pay?.(e,o),a.bounty=null,a.bountiesDone++,t.gold+=o.glint,e.combat.grantXp(o.xp),e.bus.emit("bounty:claimed",o),e.bus.emit("bounty:changed"),this.refresh(),!0)}}const sn=["walk","look","fight","skill","bounty"],ja={dodge:{seconds:9,when:s=>s.hazards.warned},tonic:{seconds:12,when:s=>!s.player.dead&&s.player.hp<s.player.maxHp*.45&&s.player.char.potions>0},points:{seconds:12,when:s=>Ca(s.player.char.level,s.player.char.bonusPoints)>Ta(s.player.char.tree)},loot:{seconds:10,when:s=>s.player.char.bag.some(e=>e&&e.rarity!=="common")}};class th{game;i=-1;goal=null;mobs=[];t=0;from=null;tip=null;pulse=0;constructor(e){this.game=e;const t=e.bus;t.on("begin",()=>this.begin()),t.on("guide:skip",a=>this.finish(!0,!!(a&&a.quiet))),t.on("guide:restart",()=>{this.clear(),this.go(0)}),t.on("skill",a=>{this.step==="skill"&&a.id===e.player.char.bar[1]&&this.next()}),t.on("bounty:changed",()=>{this.step==="bounty"&&e.player.char.journey.bounty&&this.next()}),t.on("drink",()=>{this.tip?.id==="tonic"&&this.endTip()}),t.on("ui:toggle",a=>{(this.tip?.id==="points"&&a==="skills"||this.tip?.id==="loot"&&a==="inventory")&&this.endTip()})}reset(){this.clear()}get step(){return this.i>=0?sn[this.i]:null}begin(){const e=this.game.player.char,t=e.journey;if(t.guide!=="done"){if(e.level>1||e.xp>0||t.bounty){t.guide="done";return}this.go(0)}}go(e){const t=this.game,a=t.player;this.i=e,this.t=0,this.goal=null,this.endTip();const o=this.step;if(o==="walk")this.goal=this.freeSpot(6.5,.6);else if(o==="look")this.from={...t.camera.goal};else if(o==="fight")this.goal=this.practice(4.2,.9)[0];else if(o==="skill"){this.mobs=this.mobs.filter(i=>!i.dead&&!i.gone);const n=this.practice(3.6,.8,3-Math.min(2,this.mobs.length));this.goal=n[0]||this.mobs[0]||null}else if(o==="bounty"){if(a.char.journey.bounty)return this.next();if(this.goal=t.entities.nearest("npc",a.x,a.z,80,n=>n.role==="warden"),!this.goal)return this.next()}this.announce()}next(){this.game.bus.emit("guide:step",{id:this.step}),this.i+1<sn.length?this.go(this.i+1):this.finish(!1)}finish(e,t=!1){const a=this.game.player.char.journey;this.i<0&&a.guide==="done"||(this.clear(),a.guide="done",this.game.bus.emit("guide",null),this.game.bus.emit("guide:done",{skipped:e,quiet:t}))}clear(){for(const e of this.mobs)e.dead||(e.gone=!0);this.mobs=[],this.i=-1,this.goal=null,this.endTip()}announce(){const e=this.goal,t=!!e&&"kind"in e;this.game.bus.emit("guide",{id:this.step,index:this.i,total:sn.length,at:e&&!t?e:null,entity:t?e:null})}freeSpot(e,t){const a=this.game,o=a.player,n=a.world,i=a.camera.fwd,r=Math.atan2(i[2],i[0]);for(let l=0;l<16;l++){const c=r+(l%2?1:-1)*Math.ceil(l/2)*.39,d=o.x+Math.cos(c)*e,p=o.z+Math.sin(c)*e;if(!n.walkable(d,p)||n.waterDepth(d,p)>.05)continue;let u=!0;n.forEachProp(d,p,t,f=>{f.def.collide>0&&Math.hypot(f.x-d,f.z-p)<f.def.collide*f.scale+t&&(u=!1)});for(const f of a.entities.list)f!==o&&!f.dead&&Math.hypot(f.x-d,f.z-p)<t+f.radius&&(u=!1);if(u)return{x:d,y:n.surface(d,p),z:p}}return{x:o.x+e,y:n.surface(o.x+e,o.z),z:o.z}}practice(e,t,a=1){const o=this.game,n=[],i=this.freeSpot(e,t);for(let r=0;r<a;r++){const l=o.spawner.spawnMonster("sproutling",i.x+(r%2?.9:-.9)*Math.ceil(r/2),i.z+(r?.7:0),1);l.marked=!0,l.practice=!0,this.mobs.push(l),n.push(l)}return n}endTip(){this.tip&&(this.tip=null,this.i<0&&this.game.bus.emit("guide",null))}update(e){const t=this.game,a=t.player,o=a.char.journey;if(t.paused)return;const n=this.step;if(n){this.t+=e;const i=this.goal;if(n==="walk"&&i)(this.pulse-=e)<=0&&(this.pulse=.8,t.fx.click(i.x,i.y,i.z)),Math.hypot(a.x-i.x,a.z-i.z)<1.3&&this.next();else if(n==="look"&&this.from){const r=t.camera.goal,l=this.from;(Math.abs(r.yaw-l.yaw)>.45||Math.abs(r.pitch-l.pitch)>.18||Math.abs(r.distance/l.distance-1)>.14)&&this.next()}else n==="fight"?(!i||i.dead||i.gone)&&this.next():n==="skill"?(!i||i.dead||i.gone)&&(this.goal=this.mobs.find(r=>!r.dead&&!r.gone)||null,this.goal||(this.goal=this.practice(3.6,.8,2)[0]),this.announce()):n==="bounty"&&o.bounty&&this.next();return}if(o.guide==="done"){if(this.tip){this.tip.left-=e,(this.tip.left<=0||!ja[this.tip.id].when(t))&&this.endTip();return}for(const i in ja)if(!(o.tips[i]||!ja[i].when(t))){o.tips[i]=1,this.tip={id:i,left:ja[i].seconds},t.bus.emit("guide",{id:"tip:"+i,tip:!0});break}}}}class sh{game;list=[];warned=!1;constructor(e){this.game=e,e.bus.on("telegraph",t=>{const a=e.player;Math.hypot(t.x-a.x,t.z-a.z)<(t.len??t.r??0)+6&&(this.warned=!0)})}reset(){this.clear()}cloud(e,t,a,o,n,i="poison"){const r=this.game,l=r.world.surface(e.x,e.z);r.bus.emit("hazard:cloud",{x:e.x,y:l,z:e.z,r:t,life:a,color:i==="fire"?oe.FLAME:r.fx.danger}),this.list.push({kind:"cloud",src:e,x:e.x,z:e.z,r:t,left:a,mult:o,tick:n,next:n*.5,element:i})}patch(e,t,a,o,n){this.cloud(e,t,a,o,.5,n)}shot(e,t,a,o){const n=this.game,i=e.y+.9,r=n.fx.spawn("orb",e.x+t*.5,i,e.z+a*.5,{size:.5,color:[e.colors[2][0],e.colors[2][1],e.colors[2][2]],hold:!0}),l=o.speed??8.5;this.list.push({kind:"shot",src:e,x:e.x+t*.5,y:i,z:e.z+a*.5,vx:t*l,vz:a*l,r:o.r??.4,left:o.life??1.7,mult:o.mult,orb:r,element:o.element??"physical"}),n.bus.emit("monster:shot",e)}clear(){for(const e of this.list)e.kind==="shot"&&this.game.fx.release(e.orb);this.list.length=0}update(e){const t=this.game,a=t.player;let o=0;for(const n of this.list){n.left-=e;let i=n.left<=0;n.kind==="cloud"?(n.next-=e,n.next<=0&&(n.next=n.tick,!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<n.r&&t.combat.hurtHero(n.src,n.mult,!0,n.element))):(n.x+=n.vx*e,n.z+=n.vz*e,n.orb&&(n.orb.x=n.x,n.orb.y=n.y,n.orb.z=n.z),t.fx.light(n.x,n.y,n.z,4,.05),t.world.surface(n.x,n.z)>n.y-.1&&(i=!0),i||t.world.forEachProp(n.x,n.z,1,r=>{r.def.collide>0&&Math.hypot(r.x-n.x,r.z-n.z)<r.def.collide*r.scale+.15&&n.y<r.y+r.def.height*r.scale&&(i=!0)}),!i&&!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<n.r+a.radius&&(t.combat.hurtHero(n.src,n.mult,!1,n.element),i=!0),i&&(t.bus.emit("shot:hit",{x:n.x,y:n.y,z:n.z}),t.fx.release(n.orb))),!i&&(this.list[o++]=n)}this.list.length=o}}const no=Xe.filter(s=>!s.hidden),tr=[4,8,no.length],sr=["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"];class ah{game;timer=0;trip=null;lead=null;constructor(e){this.game=e,e.bus.on("attune",t=>{const a=e.player.char.journey;a.ways.some(o=>o.x===t.x&&o.z===t.z)||a.ways.push({x:t.x,z:t.z,name:t.name})}),e.bus.on("player:respawn",()=>{this.trip=null})}reset(){const e=this.game,t=e.player.char.journey;this.trip=null,this.lead=null,this.timer=0,t.ways.length||t.ways.push({x:0,z:0,name:"炉湾"}),t.ways.some(a=>a.x===t.waystone.x&&a.z===t.waystone.z)||t.ways.push({...t.waystone});for(const a in t.found)a[0]==="f"&&e.overworld.gen.opened.add(a)}nextMark(){const e=Object.keys(this.game.player.char.journey.lands).length;return tr.find(t=>t>e)??0}get totalCountries(){return no.length}land(e){const t=this.game,a=t.player.char,o=a.journey;if(e.hidden)return;const n=Object.keys(o.lands).length===0;o.lands[e.id]=1;const i=Object.keys(o.lands).length;if(n)return;const r=tr.includes(i);r&&(a.bonusPoints++,t.bus.emit("tree:changed")),t.combat.grantXp(10+i*6),t.bus.emit("land",{name:e.name,count:i,total:no.length,mark:r,all:i===no.length})}count(){return Object.keys(this.game.player.char.journey.found).length}note(e,t,a){const o=this.game,n=o.player.char.journey;n.found[e]=1,delete n.known[e],o.combat.grantXp(6+ga(Math.hypot(t,a))*4)}travel(e){const t=this.game,a=t.player,o=a.char.journey.ways[e];return!o||a.dead||this.trip?!1:a.calm<4?(t.bus.emit("log",{text:"战斗尚未结束。"}),t.bus.emit("deny"),!1):(this.trip={way:o,t:0,moved:!1},t.look.fadeGoal=0,t.bus.emit("travel",{name:o.name}),!0)}update(e){const t=this.game,a=t.player,o=a.char,n=o.journey,i=t.world;if(this.trip){const d=this.trip;d.t+=e,!d.moved&&d.t>.55&&(d.moved=!0,t.world!==t.overworld&&t.zones.leave(!0),a.x=d.way.x+2.4,a.z=d.way.z+2.4,a.y=t.world.surface(a.x,a.z),Object.assign(a,{target:null,pursue:!1,moveTo:null,dash:null,queued:null}),t.camera.target=[a.x,a.y+1,a.z],t.hazards.clear(),t.fillWorld(),t.look.fadeGoal=1,t.bus.emit("travel:arrive",{x:a.x,y:a.y,z:a.z,name:d.way.name})),d.t>1.3&&(this.trip=null);return}if(t.paused||a.dead||(n.boon&&(n.boon.left-=e,n.boon.left<=0&&(t.bus.emit("log",{text:`${Rt[n.boon.id]?.name??"祝福"}已消散。`}),n.boon=null,a.dirty=!0)),i!==t.overworld)||(this.timer-=e)>0)return;this.timer=.25;const r=i.biome(a.x,a.z);n.lands[r.id]||this.land(r);let l=null,c=1e9;for(const d of i.sites.inRange(a.x,a.z,420)){const p=Math.hypot(d.x-a.x,d.z-a.z);n.found[d.key]||(p<Math.max(6,d.plaza||0)+3?(this.note(d.key,d.x,d.z),t.bus.emit("found",{kind:d.kind,name:d.name,count:this.count()})):p<c&&(c=p,l=d))}this.lead=l;for(const d of i.finds.inRange(a.x,a.z,8)){const p=Math.hypot(d.x-a.x,d.z-a.z);d.kind==="cache"&&p<2.3&&!n.found[d.key]?this.open(d):d.kind==="stones"&&p<3.4?this.bless(d):d.kind==="beacon"&&p<4.2&&!n.found[d.key]&&this.survey(d)}}open(e){const t=this.game,a=t.player.char,o=ga(Math.hypot(e.x,e.z)),n=t.world.surface(e.x,e.z),i=d=>{const p=Math.sin(e.i*127.1+e.j*311.7+d*74.7)*43758.5453;return p-Math.floor(p)},r=[{type:"gold",n:Math.round(14+o*7+i(1)*12)},{type:"potion",n:1},{type:"material",id:sr[Math.floor(i(3)*sr.length)],n:2+Math.floor(i(4)*2)},{type:"item",item:ba(t.rng,{ilvl:o+1,rarity:i(5)<.08?"legendary":i(5)<.4?"rare":"magic",classId:a.classId})}];t.loot.scatter(r,e.x,e.z),this.note(e.key,e.x,e.z);const[l,c]=t.world.openFind(e);t.renderer.worldTex.refresh(l,c),t.bus.emit("found",{kind:"cache",name:"一处藏匿物",count:this.count(),x:e.x,y:n,z:e.z})}bless(e){const t=this.game,a=t.player,o=a.char.journey;if(o.found[e.key]||(this.note(e.key,e.x,e.z),t.bus.emit("found",{kind:"stones",name:e.name,count:this.count()})),o.boon)return;const n=Object.keys(Rt),i=n[Math.abs(e.i*3+e.j*5+this.count())%n.length];o.boon={id:i,left:Rt[i].seconds},a.dirty=!0,t.playerSystem.recompile(!0),i==="hale"&&(a.hp=Math.min(a.maxHp,a.hp+a.maxHp*.2)),t.bus.emit("boon",{id:i,name:Rt[i].name,desc:Rt[i].desc,entity:a})}survey(e){const t=this.game,a=t.player.char.journey;this.note(e.key,e.x,e.z);const o=[...t.world.sites.inRange(e.x,e.z,520),...t.world.finds.inRange(e.x,e.z,300)].filter(n=>!a.found[n.key]).sort((n,i)=>Math.hypot(n.x-e.x,n.z-e.z)-Math.hypot(i.x-e.x,i.z-e.z)).slice(0,6);for(const n of o)a.known[n.key]=[n.x,n.z,n.name];t.bus.emit("found",{kind:"beacon",name:e.name,count:this.count(),shown:o.length})}}const oh=.2;class nh{game;dark=!1;constructor(e){this.game=e,e.bus.on("player:died",()=>this.fall())}reset(){const e=this.game.player.char.journey;this.dark=this.night()>.5,e.satchel&&this.game.world===this.game.overworld&&this.leave(e.satchel.x,e.satchel.z,e.satchel.n,!0)}night(){return this.game.world===this.game.overworld&&this.game.env.night||0}fall(){const e=this.game,t=e.player,a=t.char,o=a.journey,n=Math.floor(a.gold*oh);if(o.satchel){for(const i of e.loot.drops)i.satchel&&(i.gone=!0);o.satchel=null}if(n<1||e.world!==e.overworld){e.bus.emit("fallen",{lost:0});return}a.gold-=n,o.satchel={x:t.x,z:t.z,n},this.leave(t.x,t.z,n,!1),e.bus.emit("fallen",{lost:n})}leave(e,t,a,o){const n=this.game.loot.spawn({type:"gold",n:a},e,t,e,t,!0);n.satchel=!0,n.scale=1.5,n.name=`你的碎光 ×${a}`,o&&(n.age=1,n.grow=1)}update(){const e=this.game,t=e.player.char.journey,a=this.night()>.5;if(a!==this.dark&&(this.dark=a,!e.paused&&e.world===e.overworld&&e.bus.emit(a?"nightfall":"daybreak")),t.satchel&&e.world===e.overworld&&!e.loot.drops.some(o=>o.satchel&&!o.gone)){const o=t.satchel.n;t.satchel=null,e.player.dead||e.bus.emit("recovered",{n:o})}}}const Ve=ne.CHUNK,la=ne.CELL,Et=Ve/la,ut=la,fe=30,an=2,ih=6.2,Qs=0,Ua=1,ar=2,or={crypt:{biome:"crypt",floor:[.7,.65,.58],floor2:[.62,.59,.54],path:1,sand:0,moss:.05,wobble:0,torch:.9,decor:[["pillar",1],["cairn",.35],["stone",.35]],pools:0},cave:{biome:"cave",floor:[.62,.54,.44],floor2:[.55,.5,.43],path:.5,sand:.35,moss:.25,wobble:1.7,torch:.45,decor:[["rock",1],["crystal",.3],["mushroom",.35],["stump",.15]],pools:2}};function rh({seed:s,theme:e="crypt"}){const t=s|0,a=or[e]||or.crypt,o=al(a.biome).index,n=Uc(t),i=new Uint8Array(fe*fe),r=new Int16Array(fe*fe).fill(-1),l=(S,T)=>S<0||T<0||S>=fe||T>=fe?Qs:i[T*fe+S],c=[];for(let S=0;S<400&&c.length<9;S++){const T=3+Math.floor(n()*4),R=3+Math.floor(n()*4),P=1+Math.floor(n()*(fe-T-2)),M=1+Math.floor(n()*(fe-R-2));c.some(q=>P<q.x+q.w+1&&P+T+1>q.x&&M<q.z+q.h+1&&M+R+1>q.z)||c.push({x:P,z:M,w:T,h:R,links:0})}c.forEach((S,T)=>{for(let R=S.z;R<S.z+S.h;R++)for(let P=S.x;P<S.x+S.w;P++)i[R*fe+P]=Ua,r[R*fe+P]=T});const d=S=>[S.x+Math.floor(S.w/2),S.z+Math.floor(S.h/2)],p=(S,T)=>{const[R,P]=d(S),[M,q]=d(T),Y=n()<.5,N=(Z,B,W,H)=>{const U=Math.sign(W-Z),ae=Math.sign(H-B);let qe=Z,et=B;for(;i[et*fe+qe]===Qs&&(i[et*fe+qe]=Ua),!(qe===W&&et===H);)qe!==W?qe+=U:et+=ae};Y?(N(R,P,M,P),N(M,P,M,q)):(N(R,P,R,q),N(R,q,M,q)),S.links++,T.links++},u=(S,T)=>{const[R,P]=d(S),[M,q]=d(T);return Math.abs(R-M)+Math.abs(P-q)},f=[0],m=[];for(;f.length<c.length;){let S=null;for(const T of f)for(let R=0;R<c.length;R++){if(f.includes(R))continue;const P=u(c[T],c[R]);(!S||P<S.d)&&(S={i:T,j:R,d:P})}f.push(S.j),m.push([S.i,S.j])}for(const[S,T]of m)p(c[S],c[T]);for(let S=0;S<2&&c.length>4;S++){const T=Math.floor(n()*c.length),R=Math.floor(n()*c.length);T!==R&&u(c[T],c[R])<14&&p(c[T],c[R])}const v=c.map((S,T)=>T).sort((S,T)=>c[T].z+c[T].h-(c[S].z+c[S].h))[0],x=new Int32Array(fe*fe).fill(-1);{const[S,T]=d(c[v]),R=[T*fe+S];x[R[0]]=0;for(let P=0;P<R.length;P++){const M=R[P],q=M%fe,Y=M/fe|0;for(const[N,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){const B=q+N,W=Y+Z,H=W*fe+B;l(B,W)!==Qs&&x[H]<0&&(x[H]=x[M]+1,R.push(H))}}}const b=S=>{const[T,R]=d(c[S]);return x[R*fe+T]};let y=-1,k=-1;c.forEach((S,T)=>{if(T===v)return;const R=b(T)+S.w*S.h*.4;R>k&&(k=R,y=T)});let _=-1,z=-1;c.forEach((S,T)=>{if(T===v||T===y)return;const R=b(T)+(S.links<=1?20:0);R>z&&(z=R,_=T)});let C=a.pools;c.forEach((S,T)=>{if(C<=0||T===v||T===y||T===_||S.w<5||S.h<4)return;C--;const R=S.x+1+Math.floor(n()*(S.w-3)),P=S.z+1+Math.floor(n()*(S.h-3));for(let M=P;M<P+2;M++)for(let q=R;q<R+2;q++)i[M*fe+q]=ar});const $=c.map((S,T)=>T===v?"entrance":T===y?"boss":T===_?"hoard":"hall"),F=(S,T)=>[S*ut+ut/2,T*ut+ut/2],O=c.map((S,T)=>{const[R,P]=d(S),[M,q]=F(R,P);return{kind:$[T],x:M,z:q,x0:S.x*ut,z0:S.z*ut,x1:(S.x+S.w)*ut,z1:(S.z+S.h)*ut,tiles:S.w*S.h,index:T}});function X(S,T){let R=S,P=T;return a.wobble&&(R+=He(S*.19,T*.19,t+3)*a.wobble,P+=He(S*.19+40,T*.19-17,t+4)*a.wobble),l(Math.floor(R/ut),Math.floor(P/ut))}function me(S,T){const R=X(S,T);return R===Qs?ih+He(S*.3,T*.3,t+5)*.35:R===ar?-.55:an+He(S*.15,T*.15,t+6)*.1}const we=new Set,G=`d${t}:hoard`;function Me(S,T){if(l(S,T)!==Ua)return null;const P=r[T*fe+S],M=P>=0?c[P]:null,[q,Y]=F(S,T),N=B=>ce(S*7+B,T*13-B,t+900+B);if(M){const[B,W]=d(M);if(S===B&&T===W)return P===v?{id:"waystone",x:q,z:Y,rot:0,scale:.9,seed:.3}:P===_?{id:"chest",x:q,z:Y,rot:N(1)*6.28,pal:we.has(G)?1:0,key:G}:null;if(P===y&&e==="crypt"&&(S===M.x||S===M.x+M.w-1)&&(T===M.z||T===M.z+M.h-1))return{id:"pillar",x:q,z:Y,rot:N(2)*6.28,seed:.9}}const Z=[[1,0],[-1,0],[0,1],[0,-1]].filter(([B,W])=>l(S+B,T+W)===Qs);if(Z.length&&N(3)<a.torch*.42&&(S+T)%2===0){const[B,W]=Z[Math.floor(N(4)*Z.length)],H=q+B*1.35,U=Y+W*1.35;return{id:"torch",x:H,z:U,rot:Math.atan2(B,-W),seed:N(5)}}if(M&&Z.length&&N(6)<.28){const[B]=a.decor.find(([,U],ae)=>N(7+ae)<U*.5)||[];if(!B)return null;const W=fo(B),H=Math.max(0,la/2-W.reach*1-.1);return{id:B,x:q+(N(12)*2-1)*H,z:Y+(N(13)*2-1)*H,rot:N(14)*6.28,seed:N(15),scale:Q(W.scale[0],W.scale[1],N(16))}}return null}function Oe(S,T){const R=S*Ve,P=T*Ve,M={cx:S,cz:T,minH:1e9,maxH:-1e9,height:new Float32Array(Ve*Ve*4),color:new Uint8Array(Ve*Ve*4),mat:new Uint8Array(Ve*Ve*4),propsA:new Float32Array(Et*Et*4),propsB:new Uint8Array(Et*Et*4),biome:new Uint8Array(Ve*Ve).fill(o),props:[]};for(let N=0;N<Ve;N++)for(let Z=0;Z<Ve;Z++){const B=R+Z,W=P+N,H=(N*Ve+Z)*4,U=me(B,W),ae=U>an+1.6;let qe=0;if(!ae)for(const[Ra,$a]of[[2,0],[-2,0],[0,2],[0,-2],[3,3],[-3,-3],[3,-3],[-3,3]])me(B+Ra,W+$a)>an+1.6&&qe++;const et=.5+.5*He(B*.09,W*.09,t+7);M.height[H]=U,M.height[H+1]=ae?0:Math.min(.55,qe*.09),M.height[H+2]=0,M.height[H+3]=U<.6?1:0;const _s=ae?[.55,.52,.5]:[Q(a.floor[0],a.floor2[0],et),Q(a.floor[1],a.floor2[1],et),Q(a.floor[2],a.floor2[2],et)];M.color[H]=_s[0]*255,M.color[H+1]=_s[1]*255,M.color[H+2]=_s[2]*255,M.color[H+3]=ae||U<.6?0:a.path*255;const La=ae?0:Ie(a.moss*(.5+He(B*.2,W*.2,t+8)),0,1);M.mat[H]=La*255,M.mat[H+1]=ae?0:a.sand*255,M.mat[H+2]=0,M.mat[H+3]=ae?255:0,U<M.minH&&(M.minH=U),U>M.maxH&&(M.maxH=U)}const q=S*Et,Y=T*Et;for(let N=0;N<Et;N++)for(let Z=0;Z<Et;Z++){const B=Me(q+Z,Y+N);if(!B)continue;const W=fo(B.id),H={def:W,type:W.type,x:B.x,y:me(B.x,B.z)-.04,z:B.z,scale:B.scale||1,rot:B.rot||0,seed:B.seed??.5,pal:B.pal||0,key:B.key},U=(N*Et+Z)*4;M.propsA[U]=H.x-(R+(Z+.5)*la),M.propsA[U+1]=H.z-(P+(N+.5)*la),M.propsA[U+2]=H.y,M.propsA[U+3]=H.type,M.propsB[U]=(H.rot/6.2832%1+1)%1*255,M.propsB[U+1]=Ie(H.scale/2,0,1)*255,M.propsB[U+2]=H.seed*255,M.propsB[U+3]=H.pal,M.props.push(H),M.maxH=Math.max(M.maxH,H.y+W.height*H.scale)}return M}const ks={siteAt:()=>null,near:()=>null,inRange:()=>[]},Ot=S=>O.find(T=>T.kind===S);return{seed:t,theme:e,height:me,generateChunk:Oe,opened:we,hoardKey:G,sites:ks,finds:{findAt:()=>null,near:()=>null,inRange:()=>[]},rooms:O,entrance:Ot("entrance"),boss:Ot("boss"),hoard:Ot("hoard"),size:fe*ut,open:(S,T)=>X(S,T)===Ua&&me(S,T)>1}}const on=2.8;class lh{game;d=null;trip=null;promptTimer=0;prompt=null;heading=null;cache=new Map;outsideView=null;constructor(e){this.game=e}reset(){this.d=null,this.trip=null,this.prompt=null,this.heading=null,this.game.bus.emit("interact:prompt",null)}get dungeonName(){return this.d?.ref.name??null}get progress(){const e=this.d;return e?{killed:e.killed,total:e.total,cleared:e.cleared,bossAlive:!!e.boss&&!e.boss.dead}:null}goal(){const e=this.d;return e?e.boss&&!e.boss.dead?{x:e.boss.x,z:e.boss.z}:e.gen.entrance?{x:e.gen.entrance.x,z:e.gen.entrance.z}:null:null}interactables(){const e=this.game,t=e.player,a=[];if(!this.d){for(const i of e.world.sites.inRange(t.x,t.z,40)){if(i.kind!=="dungeon"||!i.door)continue;const r=!!t.char.journey.dungeons[i.key];a.push({x:i.door.x,z:i.door.z,r:on,label:`进入${i.name}${r?"（已肃清）":""}`,act:()=>this.enter(i)})}return a}const o=this.d,n=o.gen;return n.entrance&&a.push({x:n.entrance.x,z:n.entrance.z,r:on+.6,label:`离开${o.ref.name}`,act:()=>this.leaveWithFade()}),n.hoard&&!n.opened.has(n.hoardKey)&&a.push({x:n.hoard.x,z:n.hoard.z,r:on,label:"开启宝藏",act:()=>this.openHoard()}),o.cleared&&a.push({x:t.x,z:t.z,r:1e9,label:`离开${o.ref.name}`,act:()=>this.leaveWithFade(),priority:-1}),a}nearest(){const e=this.game.player;let t=null,a=1e9;for(const o of this.interactables()){const n=Math.hypot(o.x-e.x,o.z-e.z)-(o.priority??0)*1e6;Math.hypot(o.x-e.x,o.z-e.z)<=o.r&&n<a&&(a=n,t=o)}return t}interact(){if(this.trip||this.game.player.dead)return!1;const e=this.nearest();return e?(e.act(),!0):!1}clickInteract(e){const t=this.game,a=t.world.raycast(e.origin,e.dir);if(!a)return!1;for(const o of this.interactables())if(!(o.r>100)&&Math.hypot(a.x-o.x,a.z-o.z)<2.4){this.heading=o;const n=t.player;return n.moveTo={x:o.x,z:o.z},n.pursue=!1,n.target=null,n.queued=null,!0}return!1}update(e){const t=this.game,a=t.player;if(this.trip){const n=this.trip;n.t+=e,!n.moved&&n.t>.55&&(n.moved=!0,n.go(),t.look.fadeGoal=1),n.t>1.3&&(this.trip=null);return}if(t.paused)return;if(this.heading&&Math.hypot(this.heading.x-a.x,this.heading.z-a.z)<=this.heading.r){const n=this.heading;this.heading=null,n.act()}else this.heading&&!a.moveTo&&(this.heading=null);if((this.promptTimer-=e)<=0){this.promptTimer=.12;const n=a.dead?null:this.nearest();if(n!==this.prompt&&n?.label!==this.prompt?.label){this.prompt=n;const i=t.settings,r=t.input.lastDevice==="pad"?po(i.pad.interact):t.touch?"轻触":na(i.keys.interact[0]);t.bus.emit("interact:prompt",n?{text:n.label,key:r}:null)}}const o=this.d;o&&o.boss&&o.boss.gone&&!o.cleared&&!o.boss.dead&&(o.boss=null)}dressEnv(e){this.d&&(e.night=.62,e.gold=0,e.cloud=.6,e.keyDir=[.12,.98,.16],e.sunDir=[.12,.98,.16],e.moonDir=[.12,.98,.16])}fade(e){this.trip={t:0,moved:!1,go:e},this.game.look.fadeGoal=0}enter(e){const t=this.game;if(t.player.calm<1.5&&t.monsters.some(i=>!i.dead&&i.ai.state==="chase")){t.bus.emit("log",{text:"有敌人追赶时无法进入。"}),t.bus.emit("deny");return}const o=Math.max(1,ga(Math.hypot(e.x,e.z))+1),n={kind:"dungeon",key:e.key,name:e.name,theme:e.delve??"crypt",level:o,seed:pa.hash(e.key,t.seed),x:e.x,z:e.z};t.bus.emit("travel",{name:e.name}),this.fade(()=>this.build(n,e.biome??t.overworld.biome(e.x,e.z).id))}build(e,t){const a=this.game,o=a.player;let n=this.cache.get(e.key);if(!n){const l=rh({seed:e.seed,theme:e.theme});n=new cl(e.seed,l),this.cache.size>3&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e.key,n)}const i=n.gen;this.clearStage(),a.useWorld(n),o.char.zone=e;const r=i.entrance??i.rooms[0];o.x=r.x+2.2,o.z=r.z+2.2,o.y=n.surface(o.x,o.z),a.camera.target=[o.x,o.y+1,o.z],this.outsideView=[a.camera.goal.pitch,a.camera.goal.distance],a.camera.goal.pitch=Math.max(a.camera.goal.pitch,1.02),a.camera.goal.distance=Math.min(a.camera.goal.distance,15),a.fillWorld(),this.d={ref:e,world:n,gen:i,total:0,killed:0,boss:null,cleared:!1},this.stock(this.d,t),a.bus.emit("zone:enter",{zone:e,name:e.name}),a.bus.emit("travel:arrive",{x:o.x,y:o.y,z:o.z,name:e.name}),a.save()}stock(e,t){const a=this.game,o=new pa(e.ref.seed^1540483477),n=(al(t)?.monsters??[["sproutling",1]]).filter(([c])=>Ds[c]),i=e.ref.level,r=a.spawner;let l=1+(i>=12?1:0);for(const c of e.gen.rooms){if(c.kind==="entrance")continue;const d=()=>{for(let f=0;f<20;f++){const m=c.x0+1.5+o.next()*(c.x1-c.x0-3),g=c.z0+1.5+o.next()*(c.z1-c.z0-3);if(e.gen.open(m,g))return[m,g]}return[c.x,c.z]};if(c.kind==="boss"){const f=[...n].sort((m,g)=>Ds[g[0]].hp-Ds[m[0]].hp)[0][0];e.boss=r.spawnMonster(f,c.x,c.z,i,{rank:"boss",affixes:r.rollAffixes(i,1,!0),resident:!0});for(let m=0;m<2;m++){const[g,v]=d();this.resident(r.spawnMonster(o.weighted(n),g,v,i,{resident:!0}))}e.total+=3;continue}const p=Math.max(2,Math.min(7,Math.round(c.tiles*.32))),u=l>0&&c.kind==="hall"&&o.chance(.5);u&&l--;for(let f=0;f<p;f++){const[m,g]=d(),v=r.spawnMonster(o.weighted(n),m,g,i,f===0&&u?{rank:"elite",affixes:r.rollAffixes(i),resident:!0}:{resident:!0});this.resident(v)}e.total+=p}}resident(e){e.resident=!0}onKill(e){const t=this.d,a=this.game;if(!(!t||!e.resident)&&(t.killed++,e===t.boss&&!t.cleared)){t.cleared=!0;const o=a.player.char.journey,n=!o.dungeons[t.ref.key];o.dungeons[t.ref.key]={cleared:(o.dungeons[t.ref.key]?.cleared??0)+1},n&&(a.player.char.tally.dungeons++,a.combat.grantXp(Math.round(60+t.ref.level*30))),a.bounties.progress(),a.bus.emit("dungeon:cleared",{name:t.ref.name,first:n})}}openHoard(){const e=this.d,t=this.game;if(!e||!e.gen.hoard||e.gen.opened.has(e.gen.hoardKey))return;e.gen.opened.add(e.gen.hoardKey);const[a,o]=e.world.refreshAt(e.gen.hoard.x,e.gen.hoard.z);t.renderer.worldTex.refresh(a,o),t.loot.chest(e.gen.hoard.x,e.gen.hoard.z+1.2,e.ref.level,"chest"),t.bus.emit("found",{kind:"cache",name:"宝藏堆",count:t.discover.count(),x:e.gen.hoard.x,y:e.world.surface(e.gen.hoard.x,e.gen.hoard.z),z:e.gen.hoard.z})}leaveWithFade(){this.game.bus.emit("travel",{name:"旷野"}),this.fade(()=>this.leave(!1))}leave(e){const t=this.game,a=t.player,o=this.d;o&&(this.clearStage(),this.d=null,t.useWorld(t.overworld),a.char.zone={kind:"overworld"},a.x=o.ref.x+1.5,a.z=o.ref.z+4.2,a.y=t.world.surface(a.x,a.z),t.camera.target=[a.x,a.y+1,a.z],this.outsideView&&([t.camera.goal.pitch,t.camera.goal.distance]=this.outsideView,this.outsideView=null),t.spawner.reset(),t.fillWorld(),t.bus.emit("zone:enter",{zone:a.char.zone,name:t.world.biome(a.x,a.z).name}),t.bus.emit("interact:prompt",null))}clearStage(){const e=this.game,t=e.player;e.entities.clear(a=>a===t),e.monsters=[],e.loot.reset(),e.skills.reset(),e.hazards.clear(),e.fx.clear(),t.target=null,t.pursue=!1,t.moveTo=null,t.dash=null,t.cast=null,t.queued=null,this.prompt=null,this.heading=null}}const nt=s=>({ok:!1,reason:s}),Vl=[{name:"红色药剂",heal:"45%",needs:{},glint:0},{name:"强效药剂",heal:"56%",needs:{sprout_leaf:6,puff_spore:4},glint:120},{name:"浓缩药剂",heal:"67%",needs:{hog_bristle:6,wisp_ember:4},glint:600},{name:"炉火药剂",heal:"79%",needs:{crag_shard:8,snap_claw:6,inkstone:1},glint:2400},{name:"长老药剂",heal:"90%",needs:{crag_shard:14,wisp_ember:10,inkstone:3},glint:9e3}],ch=[{id:"weapon",name:"武器",slot:"weapon"},{id:"offhand",name:"副手",slot:"offhand"},{id:"helm",name:"头盔",slot:"helm"},{id:"chest",name:"胸甲",slot:"chest"},{id:"gloves",name:"手套",slot:"gloves"},{id:"legs",name:"腿甲",slot:"legs"},{id:"boots",name:"靴子",slot:"boots"},{id:"amulet",name:"护符",slot:"amulet"},{id:"ring",name:"戒指",slot:"ring"}];class dh{game;constructor(e){this.game=e}changed(){this.game.bus.emit("inventory:changed")}sell(e){const t=this.game.player.char,a=t.bag[e];if(!a)return nt("那里空无一物。");t.bag[e]=null;const o=ya(a);return t.gold+=o,this.game.bus.emit("trade",{sold:a.base,total:o}),this.changed(),{ok:!0}}sellJunk(){const e=this.game.player.char;let t=0;return e.bag.forEach((a,o)=>{a?.junk&&(t+=ya(a),e.bag[o]=null)}),t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}salvage(e){const t=this.game.player.char,a=t.bag[e];if(!a)return nt("那里空无一物。");t.bag[e]=null;for(const o of Pn(a))Kl(t,o.id,o.n);return this.game.bus.emit("trade",{made:"salvage"}),this.game.bus.emit("log",{text:`已分解：${Pn(a).map(o=>`${o.n} ${Mt[o.id].name}`).join("、")}。`}),this.changed(),{ok:!0}}sellMaterials(){const e=this.game.player.char;let t=0;for(const a of Object.keys(e.materials))["scrap","thread","inkstone"].includes(a)||(t+=(Mt[a]?.value??1)*e.materials[a],delete e.materials[a]);return t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}nextTonic(){return Vl[this.game.player.char.potionTier+1]??null}brewTonic(){const e=this.game,t=e.player.char,a=this.nextTonic();if(!a)return nt("药剂已无法再精炼。");if(t.gold<a.glint)return nt("碎光不足。");for(const[o,n]of Object.entries(a.needs))if(bo(t,o)<n)return nt(`你需要 ${n} 份${Mt[o].name}。`);for(const[o,n]of Object.entries(a.needs))En(t,o,n);return t.gold-=a.glint,t.potionTier++,t.potions=e.player.build.derived.potionCharges,e.bus.emit("trade",{made:"tonic"}),e.bus.emit("log",{text:`你的药剂已升级为<em>${a.name}</em>。`}),this.changed(),{ok:!0}}refill(){const e=this.game.player;return e.char.potions=e.build.derived.potionCharges,this.game.bus.emit("drink",{item:"refill"}),{ok:!0}}gamblePrice(){return Math.round(60+this.game.player.char.level*14)}gamble(e){const t=this.game,a=t.player.char,o=this.gamblePrice();if(a.gold<o)return nt("碎光不足。");if(Ea(a.bag)<0)return nt("背包已满。");const n=t.player.build.cls,i=Wn.filter(c=>c.slot===e&&Rl(n,c));if(!i.length)return nt("铁匠没有这类货品。");const r=$l(t.rng,{magicFind:1.4,rank:"chest",ilvl:a.level}),l=ba(t.rng,{ilvl:a.level,rarity:r==="common"?"magic":r,classId:a.classId,base:t.rng.pick(i).id});return a.gold-=o,si(a,l),t.bus.emit("trade",{bought:l.base}),this.changed(),{ok:!0}}enchantCost(e){return{glint:Math.round(40+e.ilvl*9),thread:e.rarity==="legendary"||e.rarity==="unique"?3:1}}enchant(e,t){const a=this.game,o=a.player.char,n=e.bag!==void 0?o.bag[e.bag]:e.slot?o.equipment[e.slot]:null;if(!n)return nt("那里空无一物。");if(n.rarity==="unique")return nt("独特物品无法重铸。");if(!n.affixes[t])return nt("没有这个词缀。");const r=this.enchantCost(n);if(o.gold<r.glint)return nt("碎光不足。");if(bo(o,"thread")<r.thread)return nt(`你需要 ${r.thread} 份${Mt.thread.name}。`);const l=ba(a.rng,{ilvl:n.ilvl,rarity:"rare",base:n.base,classId:o.classId}),c=new Set(n.affixes.map(u=>u.id)),d=new Set(n.affixes.filter((u,f)=>f!==t).map(u=>hs[u.id]?.group).filter(Boolean)),p=l.affixes.find(u=>!c.has(u.id)&&!(hs[u.id]?.group&&d.has(hs[u.id].group)))??{id:Co[0].id,roll:a.rng.next()};return o.gold-=r.glint,En(o,"thread",r.thread),n.affixes[t]=p,e.slot&&(a.player.dirty=!0),a.bus.emit("trade",{made:"enchant"}),this.changed(),{ok:!0}}deposit(e,t){const a=Xd(this.game.player.char,this.game.stash[t],e);return a.ok&&(this.changed(),this.game.persistAccount()),a}withdraw(e,t){const a=Gd(this.game.player.char,this.game.stash[t],e);return a.ok&&(this.changed(),this.game.persistAccount()),a}}const ze={content:0,focused:1,hurt:2,joy:3,worried:4,surprised:5,fallen:6},nr={0:0,1:1,4:2,3:3,5:4,2:5,6:6};class hh{game;moment=ze.content;left=0;cheer=new Map;constructor(e){this.game=e;const t=e.bus;t.on("damage",a=>{a.target===e.player&&!a.dot&&!a.blocked&&a.amount>0&&this.feel(ze.hurt,.55)}),t.on("levelup",()=>this.feel(ze.joy,2.4)),t.on("item:legendary",()=>this.feel(ze.joy,1.8)),t.on("dungeon:cleared",()=>this.feel(ze.joy,2.4)),t.on("bounty:claimed",()=>this.feel(ze.joy,1.8)),t.on("boon",()=>this.feel(ze.joy,1.4)),t.on("evade",()=>this.feel(ze.surprised,.4)),t.on("boss:spawn",()=>this.feel(ze.surprised,1.4)),t.on("npc:talk",a=>this.cheer.set(a,2.6))}feel(e,t){this.left>0&&nr[e]<nr[this.moment]||(this.moment=e,this.left=t)}reset(){this.moment=ze.content,this.left=0,this.cheer.clear()}update(e){const t=this.game.player;this.left=Math.max(0,this.left-e),t.face=t.dead?ze.fallen:this.left>0?this.moment:t.cast?ze.focused:t.hp<t.maxHp*.3?ze.worried:ze.content;for(const[a,o]of this.cheer){const n=o-e;n<=0||a.gone?(a.face=ze.content,this.cheer.delete(a)):(a.face=ze.joy,this.cheer.set(a,n))}}}const fh=.14,uh=.06,ir=.3;class ph{canvas;bus=new _0;input;rng;seed;settings;touch;reducedMotion=!1;world;overworld;renderer;camera;env;entities=new E0;monsters=[];player;hour=Pt.START_HOUR;biome;look={hurt:0,fade:0,fadeGoal:1};stop=0;low=!1;paused=!0;started=!1;menuPause=!1;time=0;saveTimer=8;warmed=!1;lastFrame=0;fps=60;persist;stash;persistAccount;fx;combat;skills;status;loot;bounties;controls;spawner;view;tutorial;hazards;discover;stakes;zones;vendors;playerSystem;faces;systems;constructor(e,t){this.canvas=e,this.settings=t.settings,this.touch=t.touch,this.persist=t.persist,this.stash=t.stash,this.persistAccount=t.persistAccount,this.seed=t.seed,this.rng=new pa(Date.now()^t.seed),this.input=new P0(e,t.settings.keys,t.settings.pad),this.overworld=new cl(t.seed),this.world=this.overworld,this.renderer=new x0(e,this.world,{lite:t.touch||t.settings.quality==="low"}),t.settings.quality==="high"&&(this.renderer.quality="high"),this.camera=new k0,this.env=A0(),this.biome=this.world.biome(0,0),this.fx=new I0(this),this.combat=new ti(this),this.status=new Nd(this),this.loot=new Jd(this),this.skills=new Dd(this),this.bounties=new eh(this),this.controls=new ud(this),this.spawner=new jd(this),this.view=new j0(this),this.tutorial=new th(this),this.hazards=new sh(this),this.discover=new ah(this),this.stakes=new nh(this),this.zones=new lh(this),this.vendors=new dh(this),this.playerSystem=new _d(this),this.faces=new hh(this),this.systems=[this.controls,this.playerSystem,new Id(this),this.hazards,this.skills,this.status,this.loot,this.spawner,this.discover,this.zones,this.bounties,this.stakes,this.tutorial,this.faces,this.fx],this.loadCharacter(t.char),this.applySettings(t.settings),this.resize(),addEventListener("resize",()=>this.resize()),addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}loadCharacter(e){this.player&&this.save(),this.entities.clear(()=>!1),this.monsters=[],this.world!==this.overworld&&this.useWorld(this.overworld),e.zone.kind==="dungeon"&&(e.pos={x:e.zone.x+1.5,z:e.zone.z+4.2},e.zone={kind:"overworld"}),this.player=this.entities.add(kd(this,e)),this.hour=e.hour;for(const t of this.systems)t.reset?.();this.playerSystem.recompile(!0),this.biome=this.world.biome(this.player.x,this.player.z),this.camera.target=[this.player.x,this.player.y+1,this.player.z],this.fillWorld(),this.bus.emit("character:loaded",this.player)}useWorld(e){this.world=e,this.renderer.setWorld(e)}fillWorld(){const e=this.player;for(;this.renderer.worldTex.update(e.x,e.z,16)>0;);}applySettings(e){this.settings=e,this.input.keyBindings=e.keys,this.input.padBindings=e.pad,this.reducedMotion=pl(e),e.quality!=="auto"&&(this.renderer.quality=e.quality),this.renderer.steady=e.steadyLines,this.view.smooth=e.smoothFigures}resize(){const e=this.canvas.getBoundingClientRect();this.renderer.resize(Math.max(1,Math.round(e.width)),Math.max(1,Math.round(e.height)),Math.min(devicePixelRatio||1,2))}start(){let e=performance.now();const t=a=>{requestAnimationFrame(t);const o=this.settings.fpsCap;if(o&&a-this.lastFrame<1e3/o-1.5)return;this.lastFrame=a;const n=a-e;e=a,this.fps+=(1e3/Math.max(1,n)-this.fps)*.05,this.frame(Math.min(n/1e3,.05),n)};requestAnimationFrame(t)}hold(e){this.reducedMotion||!this.settings.hitStop||(this.stop=Math.max(this.stop,Math.min(e,fh)))}shake(e){this.reducedMotion||(this.camera.shake=Math.min(1,this.camera.shake+e*this.settings.screenShake))}rumble(e,t){this.settings.vibration&&this.input.lastDevice==="pad"&&this.input.rumble(e,t)}get frozen(){return this.menuPause&&this.started}frame(e,t){const a=this.player,o=this.world;this.input.poll();let n=e*this.settings.gameSpeed;if(this.stop>0&&(this.stop-=e,n*=uh),this.frozen)this.controls.menuKeys();else{this.time+=n,!this.paused&&o===this.overworld&&(this.hour=(this.hour+n*24/Pt.DAY_SECONDS)%24);for(const l of this.systems)l.update(n);a.char.played+=n}this.entities.sweep(),this.bus.emit("frame",e),this.biome=o.biome(a.x,a.z),q0(this.env,this.hour,this.biome.rock),this.zones.dressEnv(this.env),o===this.overworld&&(this.env.cloud=.36+.24*Math.sin(this.time/83+a.x*.002)*Math.cos(this.time/131+a.z*.0017));const i=!a.dead&&a.hp<a.maxHp*(this.low?ir+.08:ir);i!==this.low&&(this.low=i,i&&!this.paused&&this.bus.emit("lowhealth"));const r=i?.56+(this.reducedMotion?0:.14*Math.sin(this.time*3.2)):0;this.look.hurt=Math.max(r,this.look.hurt-e*2.2),this.look.fade=Yt(this.look.fade,this.look.fadeGoal,3,e),this.renderer.worldTex.update(a.x,a.z,2),o.prune(a.x,a.z),this.camera.still=this.reducedMotion,this.camera.update(e,[a.x,a.y+1,a.z],this.renderer.size.cssW/this.renderer.size.cssH,(l,c)=>o.surface(l,c)),this.warmed||(this.warmed=this.renderer.warm()),this.settings.quality==="auto"&&this.renderer.adapt(t),this.renderer.render(this.view.build(this.time)),this.input.endFrame(),this.saveTimer-=e,this.saveTimer<=0&&(this.saveTimer=8,this.save())}save(){const e=this.player;if(!e||!this.started)return;const t=e.char;this.world===this.overworld&&(t.pos={x:e.x,z:e.z}),t.hour=this.hour,t.hp=e.hp,t.resource=e.resource,t.view=[this.camera.goal.pitch,this.camera.goal.distance],this.persist(t)}begin(){this.started=!0,this.paused=!1,this.bus.emit("begin")}}const nn={charm_might:"might",charm_grace:"grace",charm_vigor:"vigor",charm_mind:"mind"},mh=new Set(["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"]);function gh(s){const e=s.sheet??{},t=$s("warden","旅人",(s.seed??1)^47),a=new pa((s.seed??1)^81);t.level=Math.max(1,Math.min(Zt,e.level??1)),t.xp=Math.max(0,e.xp??0),t.gold=Math.max(0,e.glint??0);const o=t.journey;Object.assign(o,{found:e.found??{},known:e.known??{},lands:e.lands??{},tips:e.tips??{},ways:e.ways?.length?e.ways:o.ways,waystone:e.waystone??o.waystone,boon:e.boon&&["kindled","fleet","hale"].includes(e.boon.id)?e.boon:null,satchel:e.satchel??null,guide:e.guide,bountiesDone:e.bountiesDone??0,bounty:e.bounty&&e.bounty.need?{kind:"cull",have:0,xp:0,glint:0,need:1,...e.bounty}:null});for(const r of e.bag??[])mh.has(r.id)?t.materials[r.id]=(t.materials[r.id]??0)+r.n:(r.id==="tonic"||r.id==="draught")&&(t.potions=Math.min(6,t.potions+r.n));const i=[...e.charms??[],...(e.bag??[]).filter(r=>nn[r.id]).flatMap(r=>Array(r.n).fill(r.id))].filter(r=>nn[r]).map(r=>({uid:a.uid("i"),base:"ring",rarity:"magic",ilvl:Math.max(1,t.level-2),classId:"warden",affixes:[{id:nn[r],roll:1}]}));i[0]&&(t.equipment.ring1=i[0]),i[1]&&(t.equipment.ring2=i[1]);for(const r of i.slice(2)){const l=t.bag.findIndex(c=>!c);l>=0&&(t.bag[l]=r)}return t.pos={x:Number.isFinite(s.x)?s.x:3.5,z:Number.isFinite(s.z)?s.z:6.5},t.hour=s.hour??9.5,t.view=s.view??null,t.hp=s.hp??1e9,t}function rr(s){if(!s||typeof s!="object")return null;const e=s,t=e.classId&&Ne[e.classId]?e.classId:"warden",a=$s(t,e.name??"旅人",1),o={...a,...e,classId:t,version:2};o.journey={...Fl(),...e.journey??{}},o.tally={...a.tally,...e.tally??{}},o.materials={...e.materials??{}},o.quests={...e.quests??{}},o.bag=Array.from({length:ra},(i,r)=>e.bag?.[r]??null),o.bar=Array.from({length:ps},(i,r)=>e.bar?.[r]??null),o.equipment={};for(const i of wl)e.equipment?.[i]&&(o.equipment[i]=e.equipment[i]);const n=bs(Ne[t]);o.tree={};for(const[i,r]of Object.entries(e.tree??a.tree))n.nodes.has(i)&&r>0&&(o.tree[i]=Math.min(r,n.nodes.get(i).max));return Object.keys(o.tree).length||(o.tree=a.tree),o.bar=o.bar.map(i=>i&&o.tree[i]?i:null),o.bar.some(Boolean)||(o.bar=a.bar),(!o.pos||!Number.isFinite(o.pos.x)||!Number.isFinite(o.pos.z))&&(o.pos=a.pos),(!o.zone||o.zone.kind!=="overworld"&&o.zone.kind!=="dungeon")&&(o.zone={kind:"overworld"}),o.level=Math.max(1,Math.min(Zt,Math.round(o.level||1))),o.gold=Math.max(0,Math.round(o.gold||0)),o}const rn="brushwild.v2.account",Es=s=>`brushwild.v2.hero.${s}`,vh=Pt.SAVE_KEY,ai=3,yh=()=>Array.from({length:ai},()=>new Array(Nl).fill(null));class bh{kv;failed=!1;constructor(e=xh()){this.kv=e}read(e){try{const t=this.kv?.getItem(e);return t?JSON.parse(t):null}catch{return null}}write(e,t){try{return this.kv?.setItem(e,JSON.stringify(t)),!0}catch{return this.failed=!0,!1}}loadAccount(){const e=this.read(rn);if(e&&e.version===2)return{version:2,seed:e.seed??Pt.SEED,created:e.created??Date.now(),heroes:(e.heroes??[]).filter(o=>this.read(Es(o))),stash:Array.from({length:ai},(o,n)=>Array.from({length:Nl},(i,r)=>e.stash?.[n]?.[r]??null))};const t={version:2,seed:Pt.SEED,created:Date.now(),heroes:[],stash:yh()},a=this.read(vh);if(a&&a.sheet){t.seed=a.seed??Pt.SEED;const o=gh(a);this.saveCharacter(o,t)}return this.saveAccount(t),t}saveAccount(e){this.write(rn,e)}loadCharacter(e){return rr(this.read(Es(e)))}saveCharacter(e,t){this.write(Es(e.id),e),t&&t.heroes[0]!==e.id&&(t.heroes=[e.id,...t.heroes.filter(a=>a!==e.id)],this.saveAccount(t))}deleteCharacter(e,t){try{this.kv?.removeItem(Es(e))}catch{}t.heroes=t.heroes.filter(a=>a!==e),this.saveAccount(t)}summaries(e){return e.heroes.map(t=>this.loadCharacter(t)).filter(t=>!!t).map(t=>({id:t.id,name:t.name,classId:t.classId,level:t.level,played:t.played,difficulty:t.difficulty}))}exportAll(e){const t=e.heroes.map(a=>this.read(Es(a))).filter(Boolean);return JSON.stringify({brushwild:2,exported:new Date().toISOString(),account:e,heroes:t},null,1)}importAll(e){let t;try{t=JSON.parse(e)}catch{return!1}if(t.brushwild!==2||!t.account||!Array.isArray(t.heroes))return!1;const a=t.heroes.map(rr).filter(o=>!!o);for(const o of a)this.write(Es(o.id),o);return this.write(rn,{...t.account,heroes:a.map(o=>o.id)}),!0}}function xh(){try{return globalThis.localStorage??null}catch{return null}}var Bs,ve,ln,lr,xo=0,Xl=[],ye=K,cr=ye.__b,dr=ye.__r,hr=ye.diffed,fr=ye.__c,ur=ye.unmount,pr=ye.__;function qo(s,e){ye.__h&&ye.__h(ve,s,xo||e),xo=0;var t=ve.__H||(ve.__H={__:[],__h:[]});return s>=t.__.length&&t.__.push({}),t.__[s]}function De(s){return xo=1,wh(Yl,s)}function wh(s,e,t){var a=qo(Bs++,2);if(a.t=s,!a.__c&&(a.__=[t?t(e):Yl(void 0,e),function(r){var l=a.__N?a.__N[0]:a.__[0],c=a.t(l,r);l!==c&&(a.__N=[c,a.__[1]],a.__c.setState({}))}],a.__c=ve,!ve.__f)){var o=function(r,l,c){if(!a.__c.__H)return!0;var d=!1,p=a.__c.props!==r;if(a.__c.__H.__.some(function(f){if(f.__N){d=!0;var m=f.__[0];f.__=f.__N,f.__N=void 0,m!==f.__[0]&&(p=!0)}}),n){var u=n.call(this,r,l,c);return d?u||p:u}return!d||p};ve.__f=!0;var n=ve.shouldComponentUpdate,i=ve.componentWillUpdate;ve.componentWillUpdate=function(r,l,c){if(this.__e){var d=n;n=void 0,o(r,l,c),n=d}i&&i.call(this,r,l,c)},ve.shouldComponentUpdate=o}return a.__N||a.__}function Qe(s,e){var t=qo(Bs++,3);!ye.__s&&ni(t.__H,e)&&(t.__=s,t.u=e,ve.__H.__h.push(t))}function Gl(s,e){var t=qo(Bs++,4);!ye.__s&&ni(t.__H,e)&&(t.__=s,t.u=e,ve.__h.push(t))}function St(s){return xo=5,oi(function(){return{current:s}},[])}function oi(s,e){var t=qo(Bs++,7);return ni(t.__H,e)&&(t.__=s(),t.__H=e,t.__h=s),t.__}function kh(){for(var s;s=Xl.shift();){var e=s.__H;if(s.__P&&e)try{e.__h.some(io),e.__h.some(An),e.__h=[]}catch(t){e.__h=[],ye.__e(t,s.__v)}}}ye.__b=function(s){ve=null,cr&&cr(s)},ye.__=function(s,e){s&&e.__k&&e.__k.__m&&(s.__m=e.__k.__m),pr&&pr(s,e)},ye.__r=function(s){dr&&dr(s),Bs=0;var e=(ve=s.__c).__H;e&&(ln===ve?(e.__h=[],ve.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(io),e.__h.some(An),e.__h=[],Bs=0)),ln=ve},ye.diffed=function(s){hr&&hr(s);var e=s.__c;e&&e.__H&&(e.__H.__h.length&&(Xl.push(e)!==1&&lr===ye.requestAnimationFrame||((lr=ye.requestAnimationFrame)||_h)(kh)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),ln=ve=null},ye.__c=function(s,e){e.some(function(t){try{t.__h.some(io),t.__h=t.__h.filter(function(a){return!a.__||An(a)})}catch(a){e.some(function(o){o.__h&&(o.__h=[])}),e=[],ye.__e(a,t.__v)}}),fr&&fr(s,e)},ye.unmount=function(s){ur&&ur(s);var e,t=s.__c;t&&t.__H&&(t.__H.__.some(function(a){try{io(a)}catch(o){e=o}}),t.__H=void 0,e&&ye.__e(e,t.__v))};var mr=typeof requestAnimationFrame=="function";function _h(s){var e,t=function(){clearTimeout(a),mr&&cancelAnimationFrame(e),setTimeout(s)},a=setTimeout(t,35);mr&&(e=requestAnimationFrame(t))}function io(s){var e=ve,t=s.__c;typeof t=="function"&&(s.__c=void 0,t()),ve=e}function An(s){var e=ve;s.__c=s.__(),ve=e}function ni(s,e){return!s||s.length!==e.length||e.some(function(t,a){return t!==s[a]})}function Yl(s,e){return typeof e=="function"?e(s):e}var Mh=Symbol.for("preact-signals");function Lo(){if(Dt>1)Dt--;else{var s,e=!1;for((function(){var o=ko;for(ko=void 0;o!==void 0;){var n=o.S;if(n.v===o.v)for(var i=n.t;i!==void 0;i=i.x)i.i===o.i&&(i.i=n.i);o=o.o}})();da!==void 0;){var t=da;for(da=void 0,wo++;t!==void 0;){var a=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&Zl(t))try{t.c()}catch(o){e||(s=o,e=!0)}t=a}}if(wo=0,Dt--,e)throw s}}function zh(s){if(Dt>0)return s();qn=++Ph,Dt++;try{return s()}finally{Lo()}}var ca,de=void 0;function Ro(s){var e=de,t=ca;de=void 0,ca=void 0;try{return s()}finally{de=e,ca=t}}var da=void 0,Dt=0,wo=0,Ph=0,qn=0,ko=void 0,_o=0;function Wl(s){if(de!==void 0){var e=s.n;if(e===void 0||e.t!==de)return e={i:0,S:s,p:de.s,n:void 0,t:de,e:void 0,x:void 0,r:e},de.s!==void 0&&(de.s.n=e),de.s=e,s.n=e,32&de.f&&s.S(e),e;if(e.i===-1)return e.i=0,e.n!==void 0&&(e.n.p=e.p,e.p!==void 0&&(e.p.n=e.n),e.p=de.s,e.n=void 0,de.s.n=e,de.s=e),e}}function Ae(s,e){this.v=s,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e?.watched,this.Z=e?.unwatched,this.name=e?.name}Ae.prototype.brand=Mh;Ae.prototype.h=function(){return!0};Ae.prototype.S=function(s){var e=this,t=this.t;t!==s&&s.e===void 0&&(s.x=t,this.t=s,t!==void 0?t.e=s:Ro(function(){var a;(a=e.W)==null||a.call(e)}))};Ae.prototype.U=function(s){var e=this;if(this.t!==void 0){var t=s.e,a=s.x;t!==void 0&&(t.x=a,s.e=void 0),a!==void 0&&(a.e=t,s.x=void 0),s===this.t&&(this.t=a,a===void 0&&Ro(function(){var o;(o=e.Z)==null||o.call(e)}))}};Ae.prototype.subscribe=function(s){var e=this;return Aa(function(){var t=e.value;Ro(function(){return s(t)})},{name:"sub"})};Ae.prototype.valueOf=function(){return this.value};Ae.prototype.toString=function(){return this.value+""};Ae.prototype.toJSON=function(){return this.value};Ae.prototype.peek=function(){var s=this;return Ro(function(){return s.value})};Object.defineProperty(Ae.prototype,"value",{get:function(){var s=Wl(this);return s!==void 0&&(s.i=this.i),this.v},set:function(s){if(s!==this.v){if(wo>100)throw new Error("Cycle detected");(function(t){Dt!==0&&wo===0&&t.l!==qn&&(t.l=qn,ko={S:t,v:t.v,i:t.i,o:ko})})(this),this.v=s,this.i++,_o++,Dt++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{Lo()}}}});function Re(s,e){return new Ae(s,e)}function Zl(s){for(var e=s.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Ql(s){for(var e=s.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0&&(e.r=t),e.S.n=e,e.i=-1,e.n===void 0){s.s=e;break}}}function Jl(s){for(var e=s.s,t=void 0;e!==void 0;){var a=e.p;e.i===-1?(e.S.U(e),a!==void 0&&(a.n=e.n),e.n!==void 0&&(e.n.p=a)):t=e,e.S.n=e.r,e.r!==void 0&&(e.r=void 0),e=a}s.s=t}function xs(s,e){Ae.call(this,void 0,e),this.x=s,this.s=void 0,this.g=_o-1,this.f=4}xs.prototype=new Ae;xs.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===_o))return!0;if(this.g=_o,this.f|=1,this.i>0&&!Zl(this))return this.f&=-2,!0;var s=de;try{Ql(this),de=this;var e=this.x();(16&this.f||this.v!==e||this.i===0)&&(this.v=e,this.f&=-17,this.i++)}catch(t){this.v=t,this.f|=16,this.i++}return de=s,Jl(this),this.f&=-2,!0};xs.prototype.S=function(s){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}Ae.prototype.S.call(this,s)};xs.prototype.U=function(s){if(this.t!==void 0&&(Ae.prototype.U.call(this,s),this.t===void 0)){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}};xs.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var s=this.t;s!==void 0;s=s.x)s.t.N()}};Object.defineProperty(xs.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var s=Wl(this);if(this.h(),s!==void 0&&(s.i=this.i),16&this.f)throw this.v;return this.v}});function gr(s,e){return new xs(s,e)}function ec(s){var e=s.j;if(s.j=void 0,typeof e=="function"){Dt++;var t=de;de=void 0;try{e()}catch(a){throw s.f&=-2,s.f|=8,ii(s),a}finally{de=t,Lo()}}}function ii(s){for(var e=s.s;e!==void 0;e=e.n)e.S.U(e);s.x=void 0,s.s=void 0,ec(s)}function Sh(s){if(de!==this)throw new Error("Out-of-order effect");Jl(this),de=s,this.f&=-2;try{8&this.f&&ii(this)}finally{Lo()}}function Ks(s,e){this.x=s,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e?.name,ca&&ca.push(this)}Ks.prototype.c=function(){var s=this.S();try{if(8&this.f||this.x===void 0)return;var e=this.x();typeof e=="function"&&(this.j=e)}finally{s()}};Ks.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,ec(this),Ql(this),Dt++;var s=de;return de=this,Sh.bind(this,s)};Ks.prototype.N=function(){2&this.f||(this.f|=2,this.u=da,da=this)};Ks.prototype.d=function(){this.f|=8,1&this.f||ii(this)};Ks.prototype.dispose=function(){this.d()};function Aa(s,e){var t=new Ks(s,e);try{t.c()}catch(o){throw t.d(),o}var a=t.d.bind(t);return a[Symbol.dispose]=a,a}var tc,Ka,Th=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__,sc=[];Aa(function(){tc=this.N})();function Vs(s,e){K[s]=e.bind(null,K[s]||function(){})}function wa(s){if(Ka){var e=Ka;Ka=void 0,e()}Ka=s&&s.S()}function ac(s){var e=this,t=s.data,a=Eh(t);a.name="ReactiveDom",a.value=t;var o=oi(function(){for(var r=e,l=e.__v;l=l.__;)if(l.__c){l.__c.__$f|=4;break}var c=gr(function(){var f=a.value.value;return f===0?0:f===!0?"":f||""}),d=gr(function(){return!Array.isArray(c.value)&&!Kr(c.value)}),p=Aa(function(){if(this.N=oc,d.value){var f=c.value;r.__v&&r.__v.__e&&r.__v.__e.nodeType===3&&(r.__v.__e.data=f)}}),u=e.__$u.d;return e.__$u.d=function(){p(),u.call(this)},[d,c]},[]),n=o[0],i=o[1];return n.value?i.peek():i.value}ac.displayName="ReactiveTextNode";Object.defineProperties(Ae.prototype,{constructor:{configurable:!0,value:Ns(le,null).constructor},type:{configurable:!0,value:ac},props:{configurable:!0,get:function(){var s=this;return{data:{get value(){return s.value}}}}},__b:{configurable:!0,value:1}});Vs("__b",function(s,e){if(wa(),typeof e.type=="string"){var t,a=e.props;for(var o in a)if(o!=="children"){var n=a[o];n instanceof Ae&&(t||(e.__np=t={}),t[o]=n,a[o]=n.peek())}}s(e)});Vs("__r",function(s,e){if(s(e),e.type!==le){wa();var t,a=e.__c;a&&(a.__$f&=-2,(t=a.__$u)===void 0&&(a.__$u=t=(function(o,n){var i;return Aa(function(){i=this},{name:n}),i.c=o,i})((function(o){return function(){var n;Th&&((n=this.y)==null||n.call(this)),o.__$f|=1,o.setState({})}})(a),typeof e.type=="function"?e.type.displayName||e.type.name:""))),wa(t)}});Vs("__e",function(s,e,t,a){wa(),s(e,t,a)});Vs("diffed",function(s,e){wa();var t;if(typeof e.type=="string"&&(t=e.__e)){var a=e.__np,o=e.props,n=t.U;if(n)for(var i in n){var r=n[i];r===void 0||a&&i in a||(r.d(),n[i]=void 0)}if(a){n||(n={},t.U=n);for(var l in a){var c=n[l],d=a[l];c===void 0?(c=Ch(t,l,d,o),n[l]=c):c.o(d,o)}}}s(e)});function Ch(s,e,t,a){var o=e in s&&s.ownerSVGElement===void 0,n=Re(t);return{o:function(i,r){n.value=i,a=r},d:Aa(function(){this.N=oc;var i=n.value.value;a[e]!==i&&(a[e]=i,o?s[e]=i:i!=null&&(i!==!1||e[4]==="-")?s.setAttribute(e,i):s.removeAttribute(e))})}}Vs("unmount",function(s,e){if(typeof e.type=="string"){var t=e.__e;if(t){var a=t.U;if(a){t.U=void 0;for(var o in a){var n=a[o];n&&n.d()}}}var i=e.__np;if(i){var r=e.props;for(var l in i)r[l]=i[l]}e.__np=void 0}else{var c=e.__c;if(c){c.__$f|=8;var d=c.__$u;d&&(c.__$u=void 0,d.d())}}s(e)});Vs("__h",function(s,e,t,a){a<3&&(e.__$f|=2),s(e,t,a)});zt.prototype.shouldComponentUpdate=function(s,e){if(this.__R)return!0;var t=this.__$u,a=t&&t.s!==void 0;for(var o in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var n=2&this.__$f;if(!(a||n||4&this.__$f)||1&this.__$f)return!0}else if(!(a||4&this.__$f)||3&this.__$f)return!0;for(var i in s)if(i!=="__source"&&s[i]!==this.props[i])return!0;for(var r in this.props)if(!(r in s))return!0;return!1};function Eh(s,e){return oi(function(){return Re(s,e)},[])}var Ah=function(s){queueMicrotask(function(){queueMicrotask(s)})};function qh(){zh(function(){for(var s;s=sc.shift();)tc.call(s)})}function oc(){sc.push(this)===1&&(K.requestAnimationFrame||Ah)(qh)}const ms=Re(null);let Mo=null;function nc(s){const e=document.documentElement,t=document.body;e.style.setProperty("--ui-scale",String(s.uiScale)),e.style.setProperty("--ts",String(s.textScale)),e.style.setProperty("--hud-opacity",String(s.hudOpacity));for(const[a,o]of Object.entries(ys[s.colorVision]))e.style.setProperty(`--r-${a}`,o);e.style.setProperty("--danger-pencil",`rgb(${ml[s.dangerColor].map(a=>Math.round(a*255)).join(",")})`),t.classList.toggle("font-legible",s.font==="legible"),t.classList.toggle("contrast",s.highContrast),t.classList.toggle("calm",pl(s)),t.dataset.vision=s.colorVision}function Lh(s,e){ms.value=s,Mo=e,nc(s),e&&ri(s,e)}function Rh(s){Mo=s,ms.value&&ri(ms.value,s)}function ri(s,e){e.applySettings(s),e.bus.emit("audio:mix",{master:s.volMaster,music:s.volMusic,sfx:s.volSfx,ambience:s.volAmbience,ui:s.volUi,mono:s.monoAudio,muteHidden:s.muteUnfocused}),e.bus.emit("settings:changed")}function ls(s){const e={...ms.value,...s};ms.value=e,T0(e),nc(e),Mo&&ri(e,Mo)}const $h={town:"温暖的炉火",market:"温暖的炉火，有铁匠、炼金师和你的仓库",shrine:"一座路石静立于此",camp:"一名修补匠在火边交易",ruin:"这里住着古老的东西",farm:"田野与宁静",dungeon:"一条通往黑暗的道路"};function Ih(s){const e=s.bus;e.on("log",t=>t.big?Se("悬赏完成","去任意一位守望者处领取报酬。"):se(t.text)),e.on("pickup",t=>{if(t.item==="gold"||t.item==="potion")return;const a=t.rarity?ys[s.settings.colorVision][t.rarity]:"";se(`拾取了 <em${a?` style="color:${a}"`:""}>${t.name??t.item}</em>`)}),e.on("levelup",t=>Se(`等级 ${t.level}`,"可在技能树中花费一点技能点。",3.6)),e.on("site:enter",t=>Se(t.name,$h[t.kind]??"")),e.on("attune",t=>se(`已与 <em>${t.name}</em> 共鸣。你会回到这里，它的路石也会补满你的药剂。`)),e.on("fallen",t=>Se("你倒下了",t.lost?`你倒下的地方遗落了 ${t.lost} 碎光。再次倒下前回去取回。`:`正在返回 ${s.player.char.journey.waystone.name}……`,4)),e.on("recovered",t=>se(`你取回了 <em>${t.n} 碎光</em>。`)),e.on("nightfall",()=>Se("夜幕降临","入夜后荒野会更凶险，也更丰饶。",4)),e.on("daybreak",()=>se("天亮了。荒野重归平静。")),e.on("trade",t=>{t.total&&se(`售出物品，得到 <em>${t.total} 碎光</em>。`)}),e.on("bounty:claimed",t=>Se("悬赏已结算",`+${t.xp} 经验 · +${t.glint} 碎光`)),e.on("monster:died",t=>{t.elite&&se(`你击败了 <em>${t.name}</em>。`)}),e.on("boon",t=>Se(t.name,`${t.desc}立石会借你几分钟力量。`,3.6)),e.on("travel:arrive",t=>se(`已抵达 <em>${t.name}</em>。`)),e.on("zone:enter",t=>{t.zone.kind==="dungeon"&&Se(t.name,"墨缚者正在最深处的大厅等候。",3.6)}),e.on("dungeon:cleared",t=>Se("地牢已通关",t.first?"宝藏归你了，从这里任何地方都可以离开。":"再次通关。从这里任何地方都可以离开。",4)),e.on("found",t=>{t.kind==="cache"?Se(t.name,"某位再也没回来的人把它留在了石堆下。",3.2):t.kind==="beacon"?Se(t.name,t.shown?`${t.shown} 处周边地点已标在你的地图上。`:"从这里看不到新的地方。",3.6):t.kind==="stones"?se(`发现了 <em>${t.name}</em>。`):se(`发现了 <em>${t.name}</em>。目前 ${t.count} 处地点。`)}),e.on("land",t=>{t.all?Se("长路已走完","你已踏足每一个国度。长路会赐予最后一点技能点。",5):t.mark?Se(`已走过 ${t.count} 个国度`,"长路会赐予一点技能点。",4):se(`新国度：<em>${t.name}</em>。已走过 ${t.count} / ${t.total}。`)})}const Ln=["skills","settings","menu","help"],E={screen:Re("title"),open:Re([]),npc:Re(null),tip:Re(null),toast:Re(null),log:Re([]),prompt:Re(null),confirm:Re(null),rev:Re(0),frame:Re(0),heroes:Re(0),guide:Re(null)};let gs=null;const V=()=>gs,Hh=()=>{E.rev.value++};let Dh=0,Nh=0;function Se(s,e="",t=2.8){const a=gs,o=a?a.settings.toastSeconds:1;E.toast.value={id:++Dh,title:s,sub:e,seconds:t*o}}function se(s){const e={id:++Nh,html:s,old:!1};E.log.value=[...E.log.value.slice(-4),e];const t=gs?gs.settings.toastSeconds:1;setTimeout(()=>{E.log.value=E.log.value.map(a=>a.id===e.id?{...a,old:!0}:a)},5200*t),setTimeout(()=>{E.log.value=E.log.value.filter(a=>a.id!==e.id)},6200*t)}function ic(s){return E.open.value.includes(s)}function dt(s){const e=gs;if(Ln.includes(s))E.open.value=[s];else{const t=E.open.value.filter(a=>!Ln.includes(a)&&vr(a)!==vr(s)&&innerWidth>=760);E.open.value=[...t,s]}e.bus.emit("ui:click"),ci()}function ws(s){E.open.value=E.open.value.filter(e=>e!==s),(s==="vendor"||s==="stash"||s==="bounty")&&(E.npc.value=null),E.tip.value=null,ci()}function li(s){ic(s)?ws(s):dt(s)}function js(){E.open.value=[],E.npc.value=null,E.tip.value=null,ci()}function vr(s){return s==="inventory"||s==="map"||s==="view"?"right":Ln.includes(s)?"center":"left"}function ci(){const s=gs;if(!s)return;const t=E.open.value.length>0&&E.screen.value==="game"&&(s.settings.pauseOnMenu||E.open.value.some(a=>a==="menu"||a==="settings"));t!==s.menuPause&&(s.menuPause=t,t&&s.input.release())}function Fh(s){gs=s;const e=s.bus;Ih(s);for(const t of["inventory:changed","equipment:changed","tree:changed","build:changed","levelup","trade","bounty:changed","xp","attune","found","boon","pickup","drink","land","dungeon:cleared","zone:enter","character:loaded","settings:changed","travel:arrive"])e.on(t,Hh);e.on("frame",()=>{E.frame.value++}),e.on("guide",t=>{E.guide.value=t}),e.on("interact:prompt",t=>{E.prompt.value=t}),e.on("npc:talk",t=>{E.npc.value=t,t.role==="warden"?(s.bounties.offers.length||s.bounties.refresh(),dt("bounty")):t.role==="stash"?(dt("stash"),dt("inventory")):(dt("vendor"),dt("inventory"))}),e.on("ui:toggle",t=>{if(E.screen.value==="game"){if(t==="menu"){if(E.confirm.value){E.confirm.value=null;return}E.open.value.length?js():dt("menu");return}li(t)}})}var Oh=0;function h(s,e,t,a,o,n){e||(e={});var i,r,l=e;if("ref"in l)for(r in l={},e)r=="ref"?i=e[r]:l[r]=e[r];var c={type:s,props:l,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Oh,__i:-1,__u:0,__source:o,__self:n};if(typeof s=="function"&&(i=s.defaultProps))for(r in i)l[r]===void 0&&(l[r]=i[r]);return K.vnode&&K.vnode(c),c}function Bh(s,e){for(var t in e)s[t]=e[t];return s}function Rn(s,e){for(var t in s)if(t!=="__source"&&!(t in e))return!0;for(var a in e)if(a!=="__source"&&s[a]!==e[a])return!0;return!1}function yr(s,e){this.props=s,this.context=e}function rc(s,e){function t(o){var n=this.props.ref;return n!=o.ref&&n&&(typeof n=="function"?n(null):n.current=null),e?!e(this.props,o)||n!=o.ref:Rn(this.props,o)}function a(o){return this.shouldComponentUpdate=t,Ns(s,o)}return a.displayName="Memo("+(s.displayName||s.name)+")",a.__f=a.prototype.isReactComponent=!0,a.type=s,a}(yr.prototype=new zt).isPureReactComponent=!0,yr.prototype.shouldComponentUpdate=function(s,e){return Rn(this.props,s)||Rn(this.state,e)};var br=K.__b;K.__b=function(s){s.type&&s.type.__f&&s.ref&&(s.props.ref=s.ref,s.ref=null),br&&br(s)};var jh=K.__e;K.__e=function(s,e,t,a){if(s.then){for(var o,n=e;n=n.__;)if((o=n.__c)&&o.__c)return e.__e==null&&(e.__e=t.__e,e.__k=t.__k||[]),o.__c(s,e)}jh(s,e,t,a)};var xr=K.unmount;function lc(s,e,t){return s&&(s.__c&&s.__c.__H&&(s.__c.__H.__.forEach(function(a){typeof a.__c=="function"&&a.__c()}),s.__c.__H=null),(s=Bh({},s)).__c!=null&&(s.__c.__P===t&&(s.__c.__P=e),s.__c.__e=!0,s.__c=null),s.__k=s.__k&&s.__k.map(function(a){return lc(a,e,t)})),s}function cc(s,e,t){return s&&t&&(s.__v=null,s.__k=s.__k&&s.__k.map(function(a){return cc(a,e,t)}),s.__c&&s.__c.__P===e&&(s.__e&&t.appendChild(s.__e),s.__c.__e=!0,s.__c.__P=t)),s}function cn(){this.__u=0,this.o=null,this.__b=null}function dc(s){var e=s.__&&s.__.__c;return e&&e.__a&&e.__a(s)}function Va(){this.i=null,this.l=null}K.unmount=function(s){var e=s.__c;e&&(e.__z=!0),e&&e.__R&&e.__R(),e&&32&s.__u&&(s.type=null),xr&&xr(s)},(cn.prototype=new zt).__c=function(s,e){var t=e.__c,a=this;a.o==null&&(a.o=[]),a.o.push(t);var o=dc(a.__v),n=!1,i=function(){n||a.__z||(n=!0,t.__R=null,o?o(l):l())};t.__R=i;var r=t.__P;t.__P=null;var l=function(){if(!--a.__u){if(a.state.__a){var c=a.state.__a;a.__v.__k[0]=cc(c,c.__c.__P,c.__c.__O)}var d;for(a.setState({__a:a.__b=null});d=a.o.pop();)d.__P=r,d.forceUpdate()}};a.__u++||32&e.__u||a.setState({__a:a.__b=a.__v.__k[0]}),s.then(i,i)},cn.prototype.componentWillUnmount=function(){this.o=[]},cn.prototype.render=function(s,e){if(this.__b){if(this.__v.__k){var t=document.createElement("div"),a=this.__v.__k[0].__c;this.__v.__k[0]=lc(this.__b,t,a.__O=a.__P)}this.__b=null}var o=e.__a&&Ns(le,null,s.fallback);return o&&(o.__u&=-33),[Ns(le,null,e.__a?null:s.children),o]};var wr=function(s,e,t){if(++t[1]===t[0]&&s.l.delete(e),s.props.revealOrder&&(s.props.revealOrder[0]!=="t"||!s.l.size))for(t=s.i;t;){for(;t.length>3;)t.pop()();if(t[1]<t[0])break;s.i=t=t[2]}};(Va.prototype=new zt).__a=function(s){var e=this,t=dc(e.__v),a=e.l.get(s);return a[0]++,function(o){var n=function(){e.props.revealOrder?(a.push(o),wr(e,s,a)):o()};t?t(n):n()}},Va.prototype.render=function(s){this.i=null,this.l=new Map;var e=ho(s.children);s.revealOrder&&s.revealOrder[0]==="b"&&e.reverse();for(var t=e.length;t--;)this.l.set(e[t],this.i=[1,0,this.i]);return s.children},Va.prototype.componentDidUpdate=Va.prototype.componentDidMount=function(){var s=this;this.l.forEach(function(e,t){wr(s,t,e)})};var Uh=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Kh=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Vh=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Xh=/[A-Z0-9]/g,Gh=typeof document<"u",Yh=function(s){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(s)};zt.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(s){Object.defineProperty(zt.prototype,s,{configurable:!0,get:function(){return this["UNSAFE_"+s]},set:function(e){Object.defineProperty(this,s,{configurable:!0,writable:!0,value:e})}})});var kr=K.event;K.event=function(s){return kr&&(s=kr(s)),s.persist=function(){},s.isPropagationStopped=function(){return this.cancelBubble},s.isDefaultPrevented=function(){return this.defaultPrevented},s.nativeEvent=s};var Wh={configurable:!0,get:function(){return this.class}},_r=K.vnode;K.vnode=function(s){typeof s.type=="string"&&(function(e){var t=e.props,a=e.type,o={},n=a.indexOf("-")==-1;for(var i in t){var r=t[i];if(!(i==="value"&&"defaultValue"in t&&r==null||Gh&&i==="children"&&a==="noscript"||i==="class"||i==="className")){var l=i.toLowerCase();i==="defaultValue"&&"value"in t&&t.value==null?i="value":i==="download"&&r===!0?r="":l==="translate"&&r==="no"?r=!1:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?i="ondblclick":l!=="onchange"||a!=="input"&&a!=="textarea"||Yh(t.type)?l==="onfocus"?i="onfocusin":l==="onblur"?i="onfocusout":Vh.test(i)&&(i=l):l=i="oninput":n&&Kh.test(i)?i=i.replace(Xh,"-$&").toLowerCase():r===null&&(r=void 0),l==="oninput"&&o[i=l]&&(i="oninputCapture"),o[i]=r}}a=="select"&&(o.multiple&&Array.isArray(o.value)&&(o.value=ho(t.children).forEach(function(c){c.props.selected=o.value.indexOf(c.props.value)!=-1})),o.defaultValue!=null&&(o.value=ho(t.children).forEach(function(c){c.props.selected=o.multiple?o.defaultValue.indexOf(c.props.value)!=-1:o.defaultValue==c.props.value}))),t.class&&!t.className?(o.class=t.class,Object.defineProperty(o,"className",Wh)):t.className&&(o.class=o.className=t.className),e.props=o})(s),s.$$typeof=Uh,_r&&_r(s)};var Mr=K.__r;K.__r=function(s){Mr&&Mr(s),s.__c};var zr=K.diffed;K.diffed=function(s){zr&&zr(s);var e=s.props,t=s.__e;t!=null&&s.type==="textarea"&&"value"in e&&e.value!==t.value&&(t.value=e.value==null?"":e.value)};function $n(s){const e=s.derived,t=s.totals;return(e.weapon.min+e.weapon.max)/2*e.mainMult*(1+t.add.damage)*t.more.damage*(1+e.critChance*(e.critMult-1))*e.attackSpeed}function In(s){const e=s.derived,t=(e.resist.fire+e.resist.frost+e.resist.storm+e.resist.poison+e.resist.shadow)/5,a=e.armor/(e.armor+40+180);return e.maxLife/((1-a*.6)*(1-t*.4)*e.taken*(1-e.dodge)*(1-e.block*.4))}function Zh(s,e,t){const a=Ul(s,e),o=yo({char:s}),n={...s.equipment,[a]:e};a==="mainhand"&&pe[e.base]?.hands===2&&delete n.offhand;const i=yo({char:{...s,equipment:n}}),r=o.derived,l=i.derived;return[{label:"伤害",before:$n(o),after:$n(i),fmt:"int",better:!0},{label:"坚韧",before:In(o),after:In(i),fmt:"int",better:!0},{label:"生命",before:r.maxLife,after:l.maxLife,fmt:"int",better:!0},{label:"护甲",before:r.armor,after:l.armor,fmt:"int",better:!0},{label:"暴击几率",before:r.critChance,after:l.critChance,fmt:"pct",better:!0},{label:"暴击伤害",before:r.critMult,after:l.critMult,fmt:"pct",better:!0},{label:"攻击速度",before:r.attackSpeed,after:l.attackSpeed,fmt:"pct",better:!0},{label:"移动速度",before:r.moveSpeed,after:l.moveSpeed,fmt:"pct",better:!0},{label:"冷却缩短",before:r.cdr,after:l.cdr,fmt:"pct",better:!0},{label:"资源",before:r.maxResource,after:l.maxResource,fmt:"int",better:!0}].filter(d=>Math.abs(d.after-d.before)>(d.fmt==="pct"?5e-4:.5))}function Qh(s){const e=s.after-s.before,t=e>0?"+":"−";return s.fmt==="pct"?`${t}${Math.abs(e*100).toFixed(1)}%`:s.label==="伤害"||s.label==="坚韧"?`${t}${Math.abs(s.before?e/s.before*100:0).toFixed(1)}%`:`${t}${Math.round(Math.abs(e))}`}const ta="#623c1e",wt="#f1ebdc",Kt="#d64634",kt=(s,e="")=>`<svg viewBox="0 0 40 40" aria-hidden="true" ${e?`class="${e}"`:""} fill="none" stroke="${ta}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,Jh={physical:"#e2bc82",fire:"#f09e4a",frost:"#88b4d8",storm:"#f4be3e",poison:"#86c06a",shadow:"#8a7aa8"},Pr={slash:s=>`<path d="M7 33L31 9" stroke-width="5" stroke="${s}"/><path d="M7 33L31 9"/><path d="M26 7l7 0 0 7"/><path d="M10 24l-4 6 6-4"/>`,cleave:s=>`<path d="M6 31C9 15 21 6 35 7 25 12 17 21 15 34z" fill="${s}"/><path d="M9 25c4-8 10-13 18-15" stroke-width="1.4"/><path d="M27 30l6 4M30 26l5 2" stroke="${Kt}"/>`,shield:s=>`<path d="M20 5l12 4v9c0 9-6 14-12 17C14 32 8 27 8 18V9z" fill="${s}"/><path d="M20 9v22M12 17h16" stroke-width="1.4"/>`,spiral:s=>`<circle cx="20" cy="20" r="13" fill="${s}"/><path d="M20 20c3 0 4 3 2 5s-7 1-7-4 5-9 10-7 8 9 4 13" stroke-width="1.6"/>`,horn:s=>`<path d="M6 26c8-1 16-8 22-18l5 3c-3 10-11 20-24 21z" fill="${s}"/><path d="M31 9c2 2 3 4 2 6"/><path d="M8 33l-2 3M12 34l0 3" stroke="${Kt}"/>`,armor:s=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${s}"/><path d="M20 10v23M14 18h12" stroke-width="1.4"/>`,leap:s=>`<path d="M6 32c6-18 18-24 28-22" stroke-dasharray="3 3"/><circle cx="31" cy="11" r="5" fill="${s}"/><path d="M4 34h12" stroke-width="2.6"/>`,charge:s=>`<path d="M6 20h18l-5-7M24 20l-5 7" stroke-width="3" stroke="${s}"/><path d="M6 20h18l-5-7M24 20l-5 7"/><path d="M28 12v16M33 14v12" stroke="${Kt}"/>`,quake:s=>`<path d="M4 28h32" stroke-width="2.4"/><path d="M20 28l-4-8 5-4-3-8" stroke="${Kt}" stroke-width="2.4"/><path d="M8 28c2-6 6-8 8-8M32 28c-2-6-6-8-9-8" fill="${s}"/>`,flame:s=>`<path d="M20 35c-8 0-12-6-10-12 2-5 6-7 6-13 5 3 6 7 6 10 2-2 3-4 3-6 4 4 6 8 5 12-1 5-5 9-10 9z" fill="${s}"/><path d="M20 33c-3 0-5-3-4-6 1-2 3-3 3-6 3 2 5 5 4 8-1 2-1 4-3 4z" fill="${wt}"/>`,banner:s=>`<path d="M11 5v32"/><path d="M11 7h20l-5 6 5 6H11" fill="${s}"/>`,meteor:s=>`<circle cx="25" cy="25" r="8" fill="${s}"/><path d="M5 5l14 14M10 4l10 10M4 10l10 10" stroke="${Kt}"/>`,spark:s=>`<path d="M22 4L10 22h9l-3 14 14-19h-9z" fill="${s}"/>`,shard:s=>`<path d="M8 32L28 6l5 5L12 34z" fill="${s}"/><path d="M14 26l10-12" stroke-width="1.3"/><path d="M30 26l4 2M32 21l4-1" stroke="#88b4d8"/>`,bolt:s=>`<circle cx="24" cy="16" r="9.5" fill="${s}"/><path d="M24 11c3 1 4 4 3 6s-4 3-6 1 0-5 3-3" stroke-width="1.5"/><path d="M5 35l9-9M9 27l5-2M13 35l3-6" stroke="${Kt}"/>`,lance:s=>`<path d="M5 35L33 7" stroke-width="5" stroke="${s}"/><path d="M5 35L33 7"/><path d="M27 6l7 0 0 7z" fill="${s}"/>`,chain:s=>`<path d="M6 8l9 9-4 2 10 9-3 2 12 6-8-11 3-1-9-9 3-2z" fill="${s}"/>`,heart:s=>`<path d="M20 34C8 25 6 18 9 13c3-5 9-4 11 0 2-4 8-5 11 0 3 5 1 12-11 21z" fill="${s}"/><path d="M20 15v10M15 20h10" stroke="${wt}" stroke-width="3.2"/>`,snow:s=>`<circle cx="20" cy="20" r="14" fill="${s}"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke="${wt}" stroke-width="2.4"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke-width="1"/>`,step:s=>`<path d="M8 10l11 10L8 30M20 10l11 10-11 10" stroke="${s==="#e2bc82"?"#546c9c":s}" stroke-width="4.2"/><path d="M4 16h6M3 24h6" stroke-width="1.5"/>`,cloud:s=>`<path d="M10 26a6 6 0 0 1 1-12 9 9 0 0 1 17 2 5 5 0 0 1 2 10z" fill="${s}"/><path d="M13 31l-2 4M20 31l-2 4M27 31l-2 4" stroke="#88b4d8"/>`,arrow:s=>`<path d="M6 34L30 10" stroke-width="2.2"/><path d="M24 8l9-1-1 9z" fill="${s}"/><path d="M6 34l1-6M6 34l6-1M10 30l1-6M10 30l6-1" stroke="${Kt}"/>`,daggers:s=>`<path d="M9 31L24 12l3 3L12 34z" fill="${s}"/><path d="M31 31L16 12l-3 3 15 19z" fill="${s}"/><path d="M7 33l3-3M33 33l-3-3" stroke-width="3"/>`,fan:s=>`<path d="M20 34L8 8M20 34L20 6M20 34L32 8" stroke-width="1.8"/><path d="M6 6l4 1-1 4zM18 4h4l-2 4zM34 6l-4 1 1 4z" fill="${s}"/>`,smoke:s=>`<path d="M8 28a6 6 0 0 1 3-11 8 8 0 0 1 15-2 6 6 0 0 1 6 9 5 5 0 0 1-4 6H12a5 5 0 0 1-4-2z" fill="${s}"/><path d="M14 22c2-2 5-2 7 0" stroke-width="1.4"/>`,trap:s=>`<path d="M6 26h28" stroke-width="2.4"/><path d="M9 26l3-12 3 12M17 26l3-14 3 14M25 26l3-12 3 12" fill="${s}"/>`,rain:s=>`<path d="M8 6l-3 9M16 4l-3 9M24 6l-3 9M32 4l-3 9M12 20l-3 9M20 18l-3 9M28 20l-3 9" stroke="${s==="#e2bc82"?ta:s}" stroke-width="2.2"/><path d="M4 34h32" stroke-width="2"/>`,eye:s=>`<path d="M4 20c5-8 11-11 16-11s11 3 16 11c-5 8-11 11-16 11S9 28 4 20z" fill="${wt}"/><circle cx="20" cy="20" r="6" fill="${s}"/><circle cx="20" cy="20" r="2" fill="${ta}"/>`,hands:s=>`<path d="M10 30V14l3-2 3 2v-4l3-2 3 2v4l3-1 3 2v15z" fill="${s}"/>`,fist:s=>`<path d="M10 14h18l4 6v8l-6 6H14l-4-6z" fill="${s}"/><path d="M15 14v8M21 14v8M27 15v7" stroke-width="1.4"/>`,drop:s=>`<path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="${s==="#e2bc82"?"#d8584a":s}"/><path d="M15 26a5 5 0 0 0 4 5" stroke="${wt}" stroke-width="2.4"/>`,boot:s=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${s}"/><path d="M8 29h24" stroke-width="1.4"/>`,skull:s=>`<path d="M8 18a12 12 0 0 1 24 0v6l-4 2v6H12v-6l-4-2z" fill="${s}"/><circle cx="15" cy="19" r="3" fill="${ta}"/><circle cx="25" cy="19" r="3" fill="${ta}"/>`,burst:s=>`<path d="M20 3l4 10 11-4-7 9 9 6-11 1 1 11-7-8-7 8 1-11-11-1 9-6-7-9 11 4z" fill="${s}"/>`,orb:s=>`<circle cx="20" cy="20" r="13" fill="${s}"/><path d="M14 16a7 7 0 0 1 7-5" stroke="${wt}" stroke-width="3"/>`,hourglass:s=>`<path d="M10 5h20M10 35h20M12 5c0 9 8 10 8 15s-8 6-8 15M28 5c0 9-8 10-8 15s8 6 8 15"/><path d="M13 33c2-5 5-7 7-8 2 1 5 3 7 8z" fill="${s}"/>`,star:s=>`<path d="M20 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="${s}"/>`,sword:s=>`<path d="M24 6l10 0 0 10L14 26l-4-4z" fill="${s}"/><path d="M8 20l12 12M6 34l7-7" stroke-width="3"/>`,helm:s=>`<path d="M8 26a12 12 0 0 1 24 0v6H8z" fill="${s}"/><path d="M20 14v18M8 26h24" stroke-width="1.4"/>`,chest:s=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${s}"/><path d="M20 10v23" stroke-width="1.4"/>`,gloves:s=>`<path d="M12 34V16l2-6 3 1 1-4 3 1 1 4 3-1 2 6v18z" fill="${s}"/><path d="M12 28h16" stroke-width="1.4"/>`,legs:s=>`<path d="M11 6h18l-1 28h-6l-2-16-2 16h-6z" fill="${s}"/><path d="M11 10h18" stroke-width="1.4"/>`,boots:s=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${s}"/><path d="M8 29h24" stroke-width="1.4"/>`,amulet:s=>`<path d="M10 6c0 10 4 14 10 14s10-4 10-14" stroke-width="1.6"/><path d="M20 18l7 8-7 10-7-10z" fill="${s}"/>`,ring:s=>`<circle cx="20" cy="24" r="10" stroke-width="3.4" stroke="${s}"/><circle cx="20" cy="24" r="10"/><path d="M20 6l5 6-5 5-5-5z" fill="${s}"/>`,flask:s=>`<path d="M12.5 24h15l3.5 6a3 3 0 0 1-3 5H12a3 3 0 0 1-3-5z" fill="${s}" stroke="none"/><path d="M16 8v7L9 27a5 5 0 0 0 4 8h14a5 5 0 0 0 4-8l-7-12V8"/><rect x="15" y="4" width="10" height="4" rx="1.5" fill="#b08054"/>`,pouch:s=>`<path d="M12 14c-6 6-8 20 8 20s14-14 8-20z" fill="${s}"/><path d="M13 14c2-3 1-6-1-8h16c-2 2-3 5-1 8z" fill="${wt}"/><path d="M12 14h16" stroke="${Kt}" stroke-width="2.4"/>`,gem:s=>`<path d="M20 4l12 10-12 22L8 14z" fill="${s}"/><path d="M8 14h24M20 36V14M20 4l-5 10M20 4l5 10" stroke-width="1.4"/>`};function Jt(s,e,t=""){return kt((Pr[s]??Pr.star)(e),t)}const $o=(s,e)=>Jt(s,Jh[e]),ef={character:kt(`<circle cx="20" cy="13" r="7" fill="${wt}"/><path d="M7 35c0-9 6-13 13-13s13 4 13 13z" fill="#d64634"/>`),inventory:kt('<path d="M9 16h22l2 17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#e2bc82"/><path d="M14 16v-3a6 6 0 0 1 12 0v3"/>'),skills:kt('<path d="M20 35V20M20 20l-9-9M20 20l9-9M20 27l-7-4M20 27l7-4" stroke-width="2.2"/><circle cx="11" cy="10" r="4" fill="#f4be3e"/><circle cx="29" cy="10" r="4" fill="#f4be3e"/><circle cx="20" cy="20" r="4" fill="#d64634"/>'),journal:kt('<path d="M9 6h20a2 2 0 0 1 2 2v26H11a2 2 0 0 1-2-2z" fill="#e2bc82"/><path d="M14 13h12M14 19h12M14 25h8" stroke-width="1.6"/>'),menu:kt('<path d="M8 12h24M8 20h24M8 28h24" stroke-width="3"/>')},zo={attack:kt(`<path d="M14 23L29 6h5v5L17 26z" fill="${wt}"/><path d="M17.5 22.5L30 10" stroke-width="1.4"/><path d="M10 19l11 11" stroke-width="3"/><path d="M13.5 26.5L8 32" stroke="#d64634" stroke-width="4"/><circle cx="6.5" cy="33.5" r="2" fill="#e2b034"/>`,"i-attack"),talk:kt(`<path d="M6 8h28v18H20l-8 7v-7H6z" fill="${wt}"/><path d="M12 14.5h16M12 20h10" stroke-width="1.6"/>`,"i-talk"),next:kt('<circle cx="20" cy="20" r="4.5" fill="#d64634"/><path d="M8 17a12.5 12.5 0 0 1 22-6M32 23a12.5 12.5 0 0 1-22 6"/><path d="M31 4v8h-8M9 36v-8h8"/>'),evade:kt('<path d="M6 28c8 2 16-2 22-12" stroke-dasharray="3 3"/><path d="M24 10l8 4-4 8" stroke-width="2.6"/><circle cx="10" cy="26" r="4" fill="#88b4d8"/>')},ue="#3b2414",hc="#f6f0e1",Ze="#fffaf0",Hn=-1.08,Xa={x:.62,y:.78};function Po(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ka(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function fc(s,e){const t=parseInt(s.slice(1),16),a=o=>Math.max(0,Math.min(255,Math.round(e<0?o*(1+e):o+(255-o)*e))).toString(16).padStart(2,"0");return`#${a(t>>16)}${a(t>>8&255)}${a(t&255)}`}const tf=(s,e)=>e[Math.floor(s()*e.length)],Us=s=>({base:s,deep:fc(s,-.45)}),Io=s=>fc(s.base,.45),dn=s=>"#"+s.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),qa=s=>s==="legendary"||s==="unique",Sr=(s,e)=>{const t=parseInt(s.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},uc=(s,e,t)=>{const a=Math.max(0,Math.min(1,(t-s)/(e-s)));return a*a*(3-2*a)},rt={base:"#b7c0cc",deep:"#5d6879"},_a={base:"#8f97a3",deep:"#474e5a"},yt={base:"#c58e57",deep:"#70462a"},Je={base:"#a46d47",deep:"#523321"},pc={base:"#e9bd48",deep:"#946618"},sf={base:"#ccab55",deep:"#7a5d1c"},di={base:"#f2a04a",deep:"#c9501e"},mc={base:"#ffe28c",deep:"#f2a04a"},af={base:"#abcde8",deep:"#5a83ad"},of={base:"#88b268",deep:"#4b7838"},gc={base:"#d64634",deep:"#8c261b"},Gt={base:"#5ce2ff",deep:"#1f8fb0"},nf={base:"#e8ecf2",deep:"#8a94a6"},Tr={base:"#4c5263",deep:"#23262f"},Cr={base:"#24232e",deep:"#0d0c12"},vc={base:"#f4fbff",deep:"#9fdcf0"},rf=["#b84a3a","#4f6c9e","#5e8c4e","#c49434","#885478","#469696","#4a4d5e","#c8b48a"],hi=s=>s.stack[s.stack.length-1];function _e(s,e,t){s.stack.push(hi(s).multiply(e)),t(),s.stack.pop()}const $e=(s,e=50,t=50)=>new DOMMatrix().translate(e,t).rotate(s).translate(-e,-t),Dn=(s,e=50,t=50)=>new DOMMatrix().translate(e,t).scale(s).translate(-e,-t),_t=(s,e)=>new DOMMatrix().translate(s,e);function A(s,e,t,a=.3,o=2){s.prims.push({t:"shape",d:e,m:hi(s),mat:t,shade:a,pen:o})}function L(s,e,t=1.4,a=ue,o=1){s.prims.push({t:"line",d:e,m:hi(s),w:t,color:a,alpha:o})}const fi=(s,e,t,a=t)=>`M${s-t} ${e}a${t} ${a} 0 1 0 ${t*2} 0a${t} ${a} 0 1 0 ${-t*2} 0z`;function re(s,e,t,a,o,n=.25,i=2){A(s,fi(e,t,a),o,n,i)}function es(s,e,t,a){A(s,`M${e} ${t-a}L${e+a} ${t}L${e} ${t+a}L${e-a} ${t}Z`,s.gem,.1,1.4),L(s,`M${e-a*.45} ${t-a*.15}l${a*.35} ${-a*.35}`,1.1,Ze,.9)}function Nn(s,e){const t=s.r,a=(e?7.5:5.5)+t()*2,o=e?6:14,n=e?64:62;A(s,`M${50-a} ${n}L${50-a*.85} ${o+12}L50 ${o}L${50+a*.85} ${o+12}L${50+a} ${n}Z`,rt,.16),L(s,`M50 ${n-4}L50 ${o+14}`,1.1,ue,.45),L(s,`M${50-a*.5} ${n-6}L${50-a*.42} ${o+16}`,1.4,Ze,.85);const i=Math.floor(t()*3);i===0?A(s,`M33 ${n}h34v6h-34z`,s.trim,.25):i===1?A(s,`M30 ${n-3}q20 14 40 0l-2 7q-18 8 -36 0z`,s.trim,.25):A(s,`M30 ${n-6}l8 6h24l8 -6l-3 11h-34z`,s.trim,.25);const r=e?22:16;A(s,`M46.5 ${n+6}h7v${r}h-7z`,Je,.2);for(let c=n+9;c<n+6+r;c+=4)L(s,`M46.5 ${c}l7 2`,1);const l=n+6+r+4;t()<.5?re(s,50,l,4.5,s.trim):A(s,`M50 ${l-6}l5 6l-5 6l-5 -6z`,s.trim,.2),s.rarity!=="common"&&s.rarity!=="magic"&&es(s,50,n+3,3.5)}function lf(s){const e=s.r,t=5+e()*2;A(s,`M${50-t} 60L${50-t*.6} 30Q50 14 ${50+t*.6} 30L${50+t} 60Z`,rt,.16),L(s,"M50 58L50 30",1.1,ue,.45),L(s,`M${50-t*.4} 56L${50-t*.3} 32`,1.3,Ze,.85),e()<.5?A(s,"M37 60h26v5h-26z",s.trim,.2):A(s,"M36 57q14 10 28 0l-2 7q-12 6 -24 0z",s.trim,.2),A(s,"M47 65h6v16h-6z",Je,.2),L(s,"M47 69l6 2M47 74l6 2M47 79l6 2",1),re(s,50,85,4,s.trim),s.rarity!=="common"&&es(s,50,62.5,3)}function Er(s,e){const t=s.r,a=e?10:22;A(s,`M47 ${a}h6v${90-a}h-6z`,yt,.25);for(let n=74;n<88;n+=4)L(s,`M47 ${n}l6 2`,1);const o=e?2:Math.floor(t()*2);o===0?(A(s,"M52 24q20 -8 26 6q-1 14 -7 24q-9 -7 -19 -9z",rt,.18),L(s,"M72 28q4 11 -1 21",1.3,Ze,.85)):o===1?(A(s,"M52 22q18 -10 28 6q3 12 -4 24q-7 -9 -24 -11z",rt,.18),L(s,"M76 30q2 9 -2 17",1.3,Ze,.85)):(A(s,"M53 14q22 -8 28 8q2 14 -6 26q-8 -8 -22 -10zM47 14q-22 -8 -28 8q-2 14 6 26q8 -8 22 -10z",rt,.18),L(s,"M76 20q4 10 -1 20M24 20q-4 10 1 20",1.3,Ze,.85)),A(s,`M45.5 ${a-2}h9v9h-9z`,s.trim,.2),qa(s.rarity)&&es(s,50,a+3,3)}function cf(s){const e=s.r;A(s,"M47 34h6v56h-6z",yt,.25),L(s,"M47 76l6 2M47 80l6 2M47 84l6 2",1);const t=Math.floor(e()*3);if(t===0){let a="";for(let o=0;o<8;o++){const n=o/8*Math.PI*2,i=n+Math.PI/8;a+=`${o?"L":"M"}${50+Math.cos(n)*18} ${24+Math.sin(n)*18}L${50+Math.cos(i)*9} ${24+Math.sin(i)*9}`}A(s,a+"Z",rt,.18)}else if(t===1){for(let a=0;a<8;a++){const o=a/8*Math.PI*2;A(s,`M${50+Math.cos(o-.28)*11} ${24+Math.sin(o-.28)*11}L${50+Math.cos(o)*20} ${24+Math.sin(o)*20}L${50+Math.cos(o+.28)*11} ${24+Math.sin(o+.28)*11}Z`,rt,.1,1.4)}re(s,50,24,12,_a)}else{re(s,50,24,14,_a);for(let a=0;a<6;a++){const o=a/6*Math.PI*2;re(s,50+Math.cos(o)*8.5,24+Math.sin(o)*8.5,2.2,s.trim,0,1.2)}L(s,"M42 16q4 -4 9 -4",1.3,Ze,.8)}A(s,"M44.5 34h11v5h-11z",s.trim,.2)}function yc(s){const e=s.r;A(s,"M48 26h5l-1 68h-3z",yt,.25),L(s,"M50.5 40q1 20 0 50",1,ue,.3),A(s,"M46.5 36h8v7h-8z",s.cloth,.2),L(s,"M48 43q-4 8 -2 14M53 43q3 6 2 12",1.4,s.cloth.base);const t=Math.floor(e()*3);if(t===0)L(s,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",4.4),L(s,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",2.4,yt.base),re(s,50.5,16,7.5,s.gem,.1),L(s,"M47 13q3 -2 6 0",1.3,Ze,.9);else if(t===1)A(s,"M50.5 2l8 14l-8 12l-8 -12z",s.gem,.1),L(s,"M50.5 4v22M43.5 16h14",.9,ue,.35),A(s,"M44.5 26h12l-2 5h-8z",s.trim,.2);else{const a="M51 28q14 -4 10 -16q-4 -10 -14 -6q-8 4 -2 10q4 3 6 -1";L(s,a,5),L(s,a,2.8,yt.base),re(s,52,13,3.6,s.gem,0,1.4)}}function df(s){const e=s.r;if(A(s,"M48 36h4l-0.5 54h-3z",yt,.25),A(s,"M47 74h6v14h-6z",Je,.2),L(s,"M47 78l6 2M47 83l6 2",1),e()<.5){let t="";for(let a=0;a<10;a++){const o=-Math.PI/2+a/10*Math.PI*2,n=a%2?6:14;t+=`${a?"L":"M"}${50+Math.cos(o)*n} ${24+Math.sin(o)*n}`}A(s,t+"Z",s.gem,.1)}else A(s,"M50 9l7 14l-7 13l-7 -13z",s.gem,.1),A(s,"M45 34h10l-2 4h-6z",s.trim,.2);for(let t=0;t<3;t++){const a=e()*Math.PI*2;re(s,50+Math.cos(a)*20,24+Math.sin(a)*18,1.6,s.gem,0,.8)}}function bc(s){const e=s.r,t=70+e()*10,a=20+t/2,o=`M40 8Q${t} 50 40 92`;L(s,"M40 8L40 92",1.3,ue,.9),L(s,o,9.6),L(s,o,6.4,yt.base),L(s,o,2,Io(yt),.9),L(s,"M40 8q6 -5 12 -4M40 92q6 5 12 4",4.4),L(s,"M40 8q6 -5 12 -4M40 92q6 5 12 4",2,yt.deep),A(s,`M${a-5} 42h10v16h-10z`,Je,.25),L(s,`M${a-5} 46l10 2M${a-5} 51l10 2M${a-5} 56l10 2`,1),s.rarity!=="common"&&L(s,"M47 22q4 6 6 12M47 78q4 -6 6 -12",1.8,s.trim.base),qa(s.rarity)&&es(s,a,50,3.5)}function xc(s,e=Math.floor(s.r()*3),t=Math.floor(s.r()*5)){const a=e===0?"M22 16h56v28q0 30 -28 44q-28 -14 -28 -44z":e===1?"M50 12a38 38 0 1 0 0.01 0z":"M50 8l28 18q0 40 -28 66q-28 -26 -28 -66z";A(s,a,s.cloth,.22,2.4),_e(s,Dn(.88),()=>L(s,a,4.5,s.trim.base)),_e(s,Dn(.8),()=>L(s,a,1,ue,.5));const o=Us(Io(s.trim));if(t===0)A(s,"M32 54l18 -14l18 14l-4 6l-14 -10l-14 10z",o,.15,1.4);else if(t===1)A(s,"M46 26h8v18h16v8h-16v22h-8v-22h-16v-8h16z",o,.15,1.4);else if(t===2){re(s,50,48,9,o,.1,1.6);for(let n=0;n<8;n++){const i=n/8*Math.PI*2;L(s,`M${50+Math.cos(i)*12} ${48+Math.sin(i)*12}L${50+Math.cos(i)*18} ${48+Math.sin(i)*18}`,2.2)}}else t===3?A(s,"M50 30l5 12l13 1l-10 8l3 13l-11 -7l-11 7l3 -13l-10 -8l13 -1z",o,.15,1.4):(A(s,"M50 26q16 14 9 30q-3 8 -9 10q-6 -2 -9 -10q-7 -16 9 -30z",di,.12,1.4),A(s,"M50 42q7 7 3 14q-1 4 -3 5q-2 -1 -3 -5q-4 -7 3 -14z",mc,0,1.1));e===1&&re(s,50,50,5,rt,0,1.6)}function hf(s){const e="M40 74q-18 -16 -10 -42q2 -6 6 -8M60 74q18 -16 10 -42q-2 -6 -6 -8";L(s,e,5.4),L(s,e,3,s.trim.base),A(s,"M36 74q14 -10 28 0l-4 14h-20z",s.trim,.25),re(s,50,47,16,s.gem,.1),L(s,"M42 41q7 -9 16 -2",1.7,Ze,.85),L(s,"M39 54q11 8 22 0",1,ue,.35);for(let t=0;t<4;t++){const a=-Math.PI/2+(t-1.5)*.6;L(s,`M${50+Math.cos(a)*20} ${47+Math.sin(a)*20}l${Math.cos(a)*5} ${Math.sin(a)*5}`,1.6,s.gem.base,.8)}}function ff(s){const e=s.r;for(let t=0;t<4;t++){const a=42+t*6+e()*2;L(s,`M${a} 30L${a-3} 10`,1.8,yt.deep),A(s,`M${a-3} 10l-4 -3l1 9zM${a-3} 10l4 -3l-1 9z`,t%2?s.cloth:gc,.1,1)}A(s,"M36 28h30l-4 62h-22z",Je,.25,2.2),A(s,"M35 25h32v7h-32z",s.trim,.2),L(s,"M40 46h22M41 72h19",1.4,ue,.55),L(s,"M66 32q16 22 -2 56",2.6,Je.deep),s.rarity!=="common"&&re(s,51,59,4,s.trim,0,1.4)}function uf(s){const e=s.r,t=s.rarity==="common"?0:s.rarity==="magic"?e()<.5?0:1:e()<.3?1:2;if(t===0){A(s,"M24 78q-4 -46 26 -60q30 14 26 60l-11 4q-2 -28 -15 -32q-13 4 -15 32z",s.cloth,.25,2.2),L(s,"M50 18q-6 20 0 32",1.2,ue,.4),A(s,"M28 76q22 12 44 0l-2 9q-20 9 -40 0z",s.cloth,.35),L(s,"M36 30q-6 14 -6 30",1.2,Ze,.5);return}if(t===1){A(s,"M24 62q0 -40 26 -42q26 2 26 42z",Je,.25,2.2),A(s,"M20 60h60v8h-60z",Je,.35),L(s,"M50 20v40M36 26q-4 14 -4 34M64 26q4 14 4 34",1.2,ue,.5),re(s,50,40,4,s.trim,0,1.4);return}A(s,"M24 68q-2 -46 26 -50q28 4 26 50l-8 12h-36z",rt,.16,2.2),A(s,"M47 40h6v36h-6z",_a,.2),A(s,"M27 46h46v6h-46z",s.trim,.2),L(s,"M34 59h10M56 59h10",3.4),L(s,"M34 26q-6 10 -6 22",1.3,Ze,.8),qa(s.rarity)&&(A(s,"M30 24l6 -14l6 10l8 -14l8 14l6 -10l6 14q-20 -6 -40 0z",s.trim,.2),es(s,50,32,4))}function Ar(s,e){const t=s.r;if(e){A(s,"M36 12q14 8 28 0l14 14l-6 10l-4 -4v60h-36v-60l-4 4l-6 -10z",s.cloth,.25,2.2),A(s,"M42 12q8 14 16 0l-4 22h-8z",Us(s.cloth.deep),.3),A(s,"M32 52h36v7h-36z",s.trim,.2),L(s,"M50 59v33",1.4,ue,.5),L(s,"M34 90h32",2.6,s.trim.base),L(s,"M40 66q-2 12 0 22M60 66q2 12 0 22",1,ue,.35);return}const a=Math.floor(t()*3);if(A(s,"M34 14l8 -4q8 6 16 0l8 4l14 12l-6 14l-6 -4v52h-40v-52l-6 4l-6 -14z",a===2?rt:Je,.25,2.2),A(s,"M42 10q8 10 16 0l-2 8q-6 6 -12 0z",s.cloth,.2,1.4),a===0)for(let o=26;o<66;o+=8)L(s,`M46 ${o}l8 4M54 ${o}l-8 4`,1.4);else if(a===1)for(let o=30;o<68;o+=10)for(let n=36;n<66;n+=8)re(s,n,o,1.6,s.trim,0,1);else for(let o=30;o<68;o+=9)L(s,`M30 ${o}q20 4 40 0`,1.2,ue,.6);A(s,"M28 70h44v7h-44z",Je,.3),A(s,"M46.5 69h7v9h-7z",s.trim,.1,1.2),L(s,"M32 20q-4 4 -8 10",1.2,Ze,.6)}function pf(s){const e=s.rarity!=="common"&&s.r()<.5;A(s,"M32 88v-30l-4 -16q0 -6 5 -4l5 14v-30q1 -6 6 -5l2 26v-30q2 -5 6 -4l1 30l2 -26q3 -5 6 -3l-1 28l4 -18q4 -4 6 1l-4 28l-4 14v25z",e?rt:Je,.25,2.2),A(s,"M29 72h36v18h-36z",s.cloth,.25),L(s,"M29 81h36",1,ue,.5),e&&L(s,"M38 50l18 2M37 58l20 1",1.4,ue,.6),s.rarity!=="common"&&re(s,47,81,3,s.trim,0,1.2)}function mf(s){A(s,"M30 16h40l4 76h-16l-8 -52l-8 52h-16z",s.cloth,.25,2.2),A(s,"M29 13h42v9h-42z",Je,.3),A(s,"M46 13h8v9h-8z",s.trim,.1,1.2),L(s,"M40 26l-4 60M60 26l4 60",1,ue,.3),s.rarity!=="common"&&A(s,"M30 52h14v11h-14zM56 52h14v11h-14z",rt,.16,1.4)}function gf(s){const e=s.r;A(s,"M34 10h22v52l20 12q4 4 0 10h-46l-2 -10z",Je,.25,2.2),A(s,"M28 84h50v6h-50z",_a,.2),A(s,"M32 9h26v12h-26z",e()<.5?s.cloth:Je,.3),L(s,"M36 40h18M36 50h18",2.2,s.trim.deep),re(s,52,40,2,s.trim,0,1),re(s,52,50,2,s.trim,0,1),L(s,"M38 24q-2 16 0 34",1.2,Ze,.55)}function vf(s){const e=s.r;L(s,"M20 8Q50 70 80 8",2.8),L(s,"M20 8Q50 70 80 8",1.4,Io(s.trim));const t=Math.floor(e()*3);t===0?(A(s,"M50 38q15 18 0 46q-15 -28 0 -46z",s.trim,.2),es(s,50,62,7)):t===1?(re(s,50,62,16,s.trim),re(s,50,62,9,s.gem,.1,1.6),L(s,"M45 57q3 -3 7 -2",1.2,Ze,.9)):(A(s,"M50 40l15 22l-15 22l-15 -22z",s.trim,.2),es(s,50,62,7)),re(s,50,39,2.6,s.trim,0,1.2)}function yf(s){const e=fi(50,62,24,16);L(s,e,11),L(s,e,7,s.trim.base),L(s,e,2,Io(s.trim),.9),A(s,"M39 48h22l-3 -9h-16z",s.trim,.2),es(s,50,35,9)}function wc(s){A(s,"M16 40h44q6 0 8 4v12q-2 4 -8 4h-44q-4 0 -4 -4v-12q0 -4 4 -4z",Tr,.35),A(s,"M20 37h24q3 0 3 3v20q0 3 -3 3h-24q-3 0 -3 -3v-20q0 -3 3 -3z",nf,.25),L(s,"M22 50h20",2.2,Gt.base,.95);for(const e of[51,56,61])L(s,`M${e} 41v18`,1.2,ue,.7);A(s,"M67 43h11v14h-11z",Tr,.3),re(s,80,50,6,Gt,.1,1.6),re(s,80,50,2.6,vc,0,.8)}function bf(s,e,t,a){re(s,e,t,a,Cr,.1,1.8),A(s,fi(e,t,a*.86),Gt,0,.9),re(s,e,t,a*.8,Cr,0,.6);const o=Array.from({length:6},(n,i)=>{const r=Math.PI/6+i*Math.PI/3;return`${(e+Math.cos(r)*a*.52).toFixed(2)} ${(t+Math.sin(r)*a*.52).toFixed(2)}`});L(s,`M${o.join("L")}Z`,1.8,Gt.base,.95),re(s,e,t,a*.24,vc,0,.9)}const Ga=Dn(1.1),qr={sword:s=>_e(s,$e(38).multiply(_t(0,-2)).multiply(Ga),()=>Nn(s,!1)),greatsword:s=>_e(s,$e(38).multiply(_t(0,-3)).multiply(new DOMMatrix().scale(1,.95)),()=>Nn(s,!0)),dagger:s=>_e(s,$e(38).multiply(Ga),()=>lf(s)),axe:s=>_e(s,$e(32),()=>Er(s,!1)),greataxe:s=>_e(s,$e(32),()=>Er(s,!0)),mace:s=>_e(s,$e(32).multiply(Ga),()=>cf(s)),staff:s=>_e(s,$e(30),()=>yc(s)),wand:s=>_e(s,$e(34).multiply(Ga),()=>df(s)),bow:s=>_e(s,$e(30).multiply(_t(2,0)),()=>bc(s)),cannon:s=>_e(s,$e(-28).multiply(_t(4,0)),()=>wc(s)),quiver:s=>_e(s,$e(14),()=>ff(s)),shield:s=>xc(s),chest:s=>Ar(s,!1),robe:s=>Ar(s,!0),ring:yf,focus:hf,helm:uf,gloves:pf,legs:mf,boots:gf,amulet:vf};function xf(s){const e=pe[s];return e?e.slot==="chest"?e.id==="robe"?"robe":"chest":e.slot==="weapon"||e.slot==="offhand"?e.type??"sword":e.slot:"ring"}let As=null;const Ya=new Map;function wf(s){const e=Ya.get(s);if(e)return e;if(!As){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none",As=document.createElementNS("http://www.w3.org/2000/svg","path"),a.appendChild(As),document.body.appendChild(a)}const t=[];for(const a of s.split(/(?=M)/)){const o=a.trim();if(!o)continue;As.setAttribute("d",o);const n=As.getTotalLength(),i=Math.max(6,Math.min(260,Math.ceil(n/1.1))),r=[];for(let l=0;l<=i;l++){const c=As.getPointAtLength(n*l/i);r.push({x:c.x,y:c.y})}t.push({pts:r,closed:/z\s*$/i.test(o)})}return Ya.size>4e3&&Ya.clear(),Ya.set(s,t),t}function Lr(s){const e=Array.from({length:64},()=>s()*2-1);return t=>{const a=Math.floor(t),o=t-a,n=o*o*(3-2*o),i=e[(a%64+64)%64],r=e[((a+1)%64+64)%64];return i+(r-i)*n}}function ha(s,e,t,a,o,n,i,r){const l=e.length;if(l<2)return;const c=Lr(r),d=Lr(r),p=[];for(let f=0;f<l;f++){const m=e[Math.max(0,f-1)],g=e[Math.min(l-1,f+1)],v=g.x-m.x,x=g.y-m.y,b=Math.hypot(v,x)||1,y=i*c(f*.09);p.push({x:e[f].x-x/b*y,y:e[f].y+v/b*y})}if(t){const f=Math.min(l-1,2+Math.floor(r()*4));for(let m=1;m<=f;m++)p.push({x:p[m].x+(r()-.5)*i,y:p[m].y+(r()-.5)*i})}s.strokeStyle=o,s.lineCap="round",s.lineJoin="round";const u=6;for(let f=0;f<p.length-1;f+=u){s.globalAlpha=n*(.84+.16*d(f*.05+7)),s.lineWidth=a*(.74+.4*(d(f*.04)*.5+.5)),s.beginPath(),s.moveTo(p[f].x,p[f].y);for(let m=f+1;m<=Math.min(p.length-1,f+u);m++)s.lineTo(p[m].x,p[m].y);s.stroke()}}function Fn(s,e,t,a,o,n,i,r,l,c){const d=Math.cos(a),p=Math.sin(a),u=-p,f=d,m=(e.x0+e.x1)/2,g=(e.y0+e.y1)/2,v=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2+t,x=[new Path2D,new Path2D,new Path2D],b=t*2.4;for(let y=-v;y<=v;y+=t){if(c()>o)continue;const k=y+(c()-.5)*t*.6,_=m+u*k,z=g+f*k,C=x[Math.floor(c()*3)];let $=-v-c()*t*2,F=!1;for(;$<v;){const O=$+b*(.7+c()*.6),X=($+O)/2;n(_+d*X,z+p*X)>c()?(F||C.moveTo(_+d*$,z+p*$),C.lineTo(_+d*O+(c()-.5)*t*.18,z+p*O+(c()-.5)*t*.18),F=!0):F=!1,$=O}}s.strokeStyle=i,s.lineCap="round",x.forEach((y,k)=>{s.globalAlpha=r*(.6+k*.2),s.lineWidth=l*(.8+k*.22),s.stroke(y)})}function kf(s){const e={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const t of s)for(const a of t.pts)e.x0=Math.min(e.x0,a.x),e.y0=Math.min(e.y0,a.y),e.x1=Math.max(e.x1,a.x),e.y1=Math.max(e.y1,a.y);return e}function _f(s,e,t,a,o){const n=new Path2D;n.addPath(new Path2D(e.d),e.m),s.save(),s.translate(a.mis,a.mis*.8),s.clip(n),s.globalAlpha=.2,s.fillStyle=e.mat.base,s.fill(n),Fn(s,t,a.gap,Hn,.96,()=>.93,e.mat.base,.92,a.lw,o);const i=(t.x0+t.x1)/2,r=(t.y0+t.y1)/2,l=((t.x1-t.x0)*Xa.x+(t.y1-t.y0)*Xa.y)/2||1,c=.45+e.shade;Fn(s,t,a.gap*1.12,Hn+.16,.92,(d,p)=>uc(-.2,.5,((d-i)*Xa.x+(p-r)*Xa.y)/l)*c,e.mat.deep,.8,a.lw,o),s.restore()}function Rr(s,e,t=10){return Array.from({length:t+1},(a,o)=>({x:s.x+(e.x-s.x)*o/t,y:s.y+(e.y-s.y)*o/t}))}function Mf(s,e,t,a,o,n){s.globalAlpha=1,s.fillStyle=hc,s.fillRect(0,0,e,t);const i={common:0,magic:.55,rare:.7,legendary:.9,unique:.9}[a.rarity],r=e/2,l=t*.47,c=Math.min(e,t)*.48;if(i){for(let d=0;d<5;d++){const p=r+(n()-.5)*c*.25,u=l+(n()-.5)*c*.25,f=c*(.7+n()*.35),m=s.createRadialGradient(p,u,0,p,u,f);m.addColorStop(0,Sr(a.rc,.13*i)),m.addColorStop(1,Sr(a.rc,0)),s.globalAlpha=1,s.fillStyle=m,s.fillRect(0,0,e,t)}Fn(s,{x0:0,y0:0,x1:e,y1:t},o.gap*1.1,Hn,1,(d,p)=>i*uc(c*.95,c*.2,Math.hypot(d-r,p-l)),a.rc,.34,o.lw*1.15,n)}if(qa(a.rarity))for(let d=0;d<10;d++){const p=d/10*Math.PI*2+.3+n()*.12,u=c*.72,f=c*(d%2?.86:.96);ha(s,Rr({x:r+Math.cos(p)*u,y:l+Math.sin(p)*u},{x:r+Math.cos(p)*f,y:l+Math.sin(p)*f}),!1,o.pen*.6,a.rc,.45,o.wob,n)}for(let d=0;d<4;d++){const p=t-12+d*1.3,u=e*(.22-d*.04)*(.85+n()*.3);ha(s,Rr({x:r-u,y:p},{x:r+u,y:p+(n()-.5)}),!1,o.lw*1.2,ue,.16,o.wob,n)}}function zf(s,e,t,a){const o=Math.floor(e*t/28);s.fillStyle=ue;for(let n=0;n<o;n++){s.globalAlpha=.02+a()*.05;const i=.3+a()*.5;s.fillRect(a()*e,a()*t,i,i*(.5+a()))}s.fillStyle=hc;for(let n=0;n<o*.6;n++){s.globalAlpha=.2+a()*.35;const i=.25+a()*.45;s.fillRect(a()*e,a()*t,i,i)}s.globalAlpha=1}function Pf(s){const e=Math.min(2.8,Math.max(1.25,s*1.6));return{gap:e/s,lw:e*.62/s,pen:Math.min(2.6,Math.max(.95,s*1.4))/s,wob:.55,mis:.45,minW:.75/s}}function kc(s,e,t,a,o,n){const i=document.createElement("canvas");i.width=e,i.height=t;const r=i.getContext("2d");if(!r)return i;const l=e/a;r.setTransform(l,0,0,l,0,0);const c=Pf(l),d=Po(n^2654435769);Mf(r,a,o,s,c,d);for(const p of s.prims){const u=wf(p.d).map(f=>({closed:f.closed,pts:f.pts.map(m=>{const g=p.m.transformPoint(new DOMPoint(m.x,m.y));return{x:g.x,y:g.y}})}));if(p.t==="shape"){_f(r,p,kf(u),c,d);for(const f of u)ha(r,f.pts,f.closed,c.pen*p.pen/2,ue,1,c.wob,d);if(d()<.4)for(const f of u)ha(r,f.pts,f.closed,c.pen*p.pen*.22,ue,.32,c.wob*1.8,d)}else{const f=Po(ka(p.d)^n);for(const m of u)ha(r,m.pts,!1,Math.max(p.w,c.minW),p.color,p.alpha,c.wob*.8,f)}}return zf(r,a,o,d),i}function _c(s,e,t,a,o,n){return{r:s,rarity:e,rc:t,cloth:a,trim:o,gem:n,prims:[],stack:[new DOMMatrix]}}const Wa=new Map;function Mc(s,e){const t=Wa.get(s);if(t)return t;const a=e();return Wa.size>300&&Wa.clear(),Wa.set(s,a),a}function zc(s,e,t){return Mc(`${s.uid}|${s.base}|${s.rarity}|${e}|${t}`,()=>{const a=Po(ka(s.uid+s.base)),o=ys[e][s.rarity],n=Us(s.rarity==="unique"?"#7a3e6e":tf(a,rf)),i=qa(s.rarity)?pc:s.rarity==="rare"?sf:_a,r=_c(a,s.rarity,o,n,i,Us(s.rarity==="common"?"#b9c1cc":o));return(qr[xf(s.base)]??qr.ring)(r),kc(r,t,t,100,100,ka(s.uid))})}function $r(s,e,t,a){_e(s,_t(e,t).multiply(new DOMMatrix().scale(a)),()=>{A(s,"M0 -26q16 12 11 26q-3 8 -11 10q-8 -2 -11 -10q-5 -14 11 -26z",di,.12,1.6),A(s,"M0 -10q7 7 4 13q-1 4 -4 5q-3 -1 -4 -5q-3 -6 4 -13z",mc,0,1.2)})}const Sf={warden:s=>{_e(s,_t(20,-2).multiply($e(-32)),()=>Nn(s,!1)),_e(s,_t(10,18).multiply(new DOMMatrix().scale(.72)),()=>xc(s,0,4)),$r(s,100,76,.7)},emberwright:s=>{_e(s,_t(6,2).multiply($e(-14)),()=>yc(s));for(let e=0;e<7;e++){const t=e/7*Math.PI*2+.4,a=78+Math.cos(t)*22,o=44+Math.sin(t)*26;e%2?A(s,`M${a} ${o-5}l3.4 5l-3.4 5l-3.4 -5z`,af,.1,1.2):re(s,a,o,3.4,di,0,1.4)}$r(s,78,54,.62)},cyborg:s=>{L(s,"M86 46L119 38",7,Gt.base,.45),L(s,"M86 46L119 38",2.2,"#ffffff",.95),_e(s,_t(-2,0).multiply($e(-14)),()=>wc(s)),bf(s,84,74,18);for(const[e,t]of[[30,22],[44,14],[104,22],[18,80]])A(s,`M${e} ${t-5}l3 5l-3 5l-3 -5z`,Gt,.05,1.1);L(s,"M10 30h10l6 -6h12",1.3,Gt.deep,.8),L(s,"M58 92h12l5 -5",1.3,Gt.deep,.8)},strider:s=>{_e(s,_t(18,0).multiply($e(-6)),()=>bc(s)),L(s,"M28 50L104 50",2.2,yt.deep),A(s,"M104 50l-9 -5v10z",rt,.1,1.4),A(s,"M28 50l-7 -5l3 5l-3 5z",gc,.1,1.2),A(s,"M90 84q4 -14 18 -14q-2 14 -18 14z",of,.2,1.4),L(s,"M90 84l12 -9",1,ue,.6)}};function Tf(s,e){return Mc(`class|${s}|${e}`,()=>{const t=Ne[s].pencils,a=_c(Po(ka(s)),"legendary",dn(t[0]),Us(dn(t[0])),pc,Us(dn(t[1])));return Sf[s](a),kc(a,e,Math.round(e*100/120),120,100,ka(s))})}const ts=({svg:s,class:e})=>h("span",{class:`ico ${e??""}`,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:s}}),Ho=s=>ys[V().settings.colorVision][s];function ui({paint:s,deps:e,class:t}){const a=St(null);return Gl(()=>{const o=a.current;if(!o)return;const n=Math.max(24,Math.round((o.clientWidth||64)*Math.min(3,window.devicePixelRatio||1))),i=s(n);o.width!==i.width&&(o.width=i.width),o.height!==i.height&&(o.height=i.height);const r=o.getContext("2d");r&&(r.clearRect(0,0,o.width,o.height),r.drawImage(i,0,0))},[e]),h("canvas",{ref:a,class:t,"aria-hidden":"true"})}function Nt(s){const e=St(null);return Qe(()=>{const t=e.current?.querySelector("[data-autofocus], .body button:not(:disabled), .body input, .body select");t&&V().input.lastDevice!=="mouse"&&t.focus({preventScroll:!0})},[]),h("section",{ref:e,class:`panel plate ${s.side??""} ${s.wide?"wide":""} p-${s.id}`,role:"dialog","aria-label":s.title,children:[h("header",{children:[h("h2",{children:s.title}),h("div",{class:"head-actions",children:[s.actions,h("button",{type:"button",class:"x","aria-label":`关闭${s.title}`,onClick:()=>ws(s.id),children:"×"})]})]}),h("div",{class:"body",children:s.children})]})}function Pc(s,e=!1){return{onPointerEnter:t=>{E.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:s,wide:e}},onPointerLeave:()=>{E.tip.value=null},onFocus:t=>{E.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:s,wide:e}},onBlur:()=>{E.tip.value=null}}}function Cf(){const s=E.tip.value,e=St(null),[t,a]=De({x:-9999,y:-9999});return Gl(()=>{if(!s||!e.current)return;const o=s.rect,n=e.current.getBoundingClientRect();let i=o.right+10,r=o.top;i+n.width>innerWidth-8&&(i=o.left-n.width-10),i<8&&(i=Math.max(8,Math.min(innerWidth-n.width-8,o.left))),(i===o.left||i<o.left&&i+n.width>o.left)&&(r=o.bottom+8),r+n.height>innerHeight-8&&(r=Math.max(8,innerHeight-n.height-8)),a({x:i,y:r})},[s]),s?h("div",{ref:e,class:`tooltip plate ${s.wide?"wide":""}`,role:"tooltip",style:{left:`${t.x}px`,top:`${t.y}px`},children:s.render()}):null}function Sc({item:s,compare:e=!0,worn:t=!1}){const a=V(),o=a.player.char,n=pe[s.base],i=El(s),r=Al(s),l=id(s),c=rd(s),d=Ll(Ne[o.classId],s,o.level),p=a.controls.showLabels||a.input.held("AltLeft"),u=e&&!t?Yd(o,s):null,f=e&&!t&&d.ok?Zh(o,s):[],m=s.unique?xl[s.unique]:null;return h("div",{class:"itip",style:{"--rc":Ho(s.rarity)},children:[h("div",{class:"itip-head",children:[h(ui,{class:"itip-art",deps:`${s.uid}|${s.rarity}|${a.settings.colorVision}`,paint:g=>zc(s,a.settings.colorVision,g)}),h("div",{children:[h("div",{class:"itip-name",children:gt(s)}),h("div",{class:"itip-type",children:[Pa[s.rarity].name," ",zn(s),n?.hands===2?" · 双手":""]}),h("div",{class:"itip-power",children:["物品强度 ",Os(s)]})]})]}),i&&h("div",{class:"itip-main",children:[h("b",{children:[i.min,"–",i.max]})," 每次命中伤害 · 每秒 ",i.speed.toFixed(2)," 次攻击"]}),r>0&&h("div",{class:"itip-main",children:[h("b",{children:r})," 护甲"]}),l.length>0&&h("ul",{class:"itip-affixes",children:l.map(g=>h("li",{class:g.implicit?"implicit":g.greater?"greater":"",children:[g.text,p&&g.range?h("span",{class:"dim",children:[" [",g.range,"]"]}):null,g.greater?h("span",{class:"sr",children:"（近乎完美的数值）"}):null]}))}),c&&h("p",{class:"itip-legend",children:c}),m&&h("p",{class:"itip-flavor",children:["“",m.flavor,"”"]}),h("div",{class:"itip-foot",children:[h("span",{class:d.ok?"dim":"bad",children:d.ok?`需要等级 ${Tl(s)}`:d.reason}),h("span",{class:"coin",children:ya(s)})]}),s.junk&&h("div",{class:"bad",children:"已标记为废弃"}),f.length>0&&h("div",{class:"itip-compare",children:[h("div",{class:"label",children:u?`与 ${gt(u)} 比较`:"若穿戴"}),h("ul",{children:f.map(g=>h("li",{class:g.after>g.before===g.better?"good":"bad",children:[Qh(g)," ",g.label]}))})]}),!p&&l.some(g=>g.range)&&h("div",{class:"dim small",children:"按住 Alt 查看每条词缀可能的数值范围。"})]})}function On(s){const{item:e}=s,t=Pc(()=>e?h(Sc,{item:e,worn:s.worn}):h("span",{children:s.empty??"空"}),!0);return e?h("button",{type:"button",class:`cell r-${e.rarity} ${s.selected?"sel":""} ${s.worn?"worn":""} ${e.junk?"junk":""} ${s.dim?"dim":""}`,style:{"--rc":Ho(e.rarity)},"aria-label":`${s.label?s.label+"：":""}${gt(e)}，${Pa[e.rarity].name}，物品强度 ${Os(e)}`,"aria-pressed":s.selected,"data-index":s.index,onClick:s.onClick,onDblClick:s.onUse,onContextMenu:a=>{a.preventDefault(),s.onUse?.()},...t,children:[h(ui,{class:"art",deps:`${e.uid}|${e.rarity}|${V().settings.colorVision}`,paint:a=>zc(e,V().settings.colorVision,a)}),e.fresh&&h("span",{class:"new","aria-hidden":"true",children:"✦"})]}):h("button",{type:"button",class:`cell empty ${s.selected?"sel":""}`,"aria-label":s.label?`${s.label}：空`:"空",onClick:s.onClick,"data-index":s.index,children:s.empty&&h(ts,{svg:Jt(s.empty,"#e8e2d4"),class:"ghost"})})}function Ce({label:s,hint:e,value:t,onChange:a}){return h("label",{class:"setting toggle",children:[h("span",{children:[h("strong",{children:s}),e&&h("small",{children:e})]}),h("input",{type:"checkbox",role:"switch",checked:t,onChange:o=>a(o.currentTarget.checked)}),h("i",{"aria-hidden":"true"})]})}function Le({label:s,hint:e,value:t,min:a,max:o,step:n,onChange:i,fmt:r}){const l=r?r(t):`${Math.round(t*100)}%`;return h("label",{class:"setting slider",children:[h("span",{children:[h("strong",{children:s}),e&&h("small",{children:e})]}),h("input",{type:"range",min:a,max:o,step:n,value:t,"aria-valuetext":l,onInput:c=>i(+c.currentTarget.value)}),h("output",{children:l})]})}function pt({label:s,hint:e,value:t,options:a,onChange:o}){return h("div",{class:"setting choice",role:"radiogroup","aria-label":s,children:[h("span",{children:[h("strong",{children:s}),e&&h("small",{children:e})]}),h("div",{class:"chips",children:a.map(([n,i])=>h("button",{type:"button",role:"radio","aria-checked":n===t,class:`chip ${n===t?"on":""}`,onClick:()=>o(n),children:i}))})]})}function Ef({tabs:s,value:e,onChange:t,label:a}){return h("div",{class:"tabs",role:"tablist","aria-label":a,children:s.map(([o,n])=>h("button",{type:"button",role:"tab","aria-selected":o===e,class:`tab ${o===e?"on":""}`,onClick:()=>t(o),onKeyDown:i=>{const r=s.findIndex(([l])=>l===e);(i.key==="ArrowDown"||i.key==="ArrowRight")&&(i.preventDefault(),t(s[(r+1)%s.length][0])),(i.key==="ArrowUp"||i.key==="ArrowLeft")&&(i.preventDefault(),t(s[(r-1+s.length)%s.length][0]))},children:n}))})}function Af(){const s=E.confirm.value,e=St(null);return Qe(()=>{e.current?.focus()},[s]),s?h("div",{class:"scrim",onClick:t=>{t.target===t.currentTarget&&(E.confirm.value=null)},children:h("section",{class:"confirm plate",role:"alertdialog","aria-modal":"true","aria-label":s.title,children:[h("h2",{children:s.title}),h("p",{children:s.body}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>E.confirm.value=null,children:s.no??"取消"}),h("button",{ref:e,type:"button",class:`btn ${s.danger?"danger":"primary"}`,onClick:()=>{E.confirm.value=null,s.onYes()},children:s.yes})]})]})}):null}const fs=(s,e,t,a,o=!1)=>{E.confirm.value={title:s,body:e,yes:t,onYes:a,danger:o}};function qf(s){const e=V(),t=e.player.char,a=e.touch,o=e.input.lastDevice==="pad",n=Qt(t.bar[0]??"")?.name??"你的第一个技能",i=Qt(t.bar[1]??"")?.name??"你的第二个技能",r=ft;switch(s){case"walk":return a?"推动摇杆，走到圆环处，或轻触那里的地面。":o?"推动左摇杆，走到圆环处。":"点击地面，走到圆环处。也可以用 W A S D 行走。";case"look":return a?"拖动画面转动视角。双指缩放。":o?"推动右摇杆转动视角。":"按住鼠标右键拖动以转动视角。滚轮可缩放。";case"fight":return a?`轻触大按钮，用${n}攻击面前的幼芽妖。`:o?`按 ${r("interact")}，用${n}攻击面前的幼芽妖。`:`点击面前的幼芽妖，用${n}攻击它。`;case"skill":return a?`轻触带圆环的按钮：${i}。`:`按 ${r("slot2")} 施放${i}。`;case"bounty":return a?"轻触守望者，从他们的悬赏板上接取悬赏。":"点击守望者，从他们的悬赏板上接取悬赏。";case"tip:dodge":return`地面上的网状标记表示那里即将受到攻击。走出去，或按 ${a?"闪避按钮":r("evade")} 翻滚穿过。`;case"tip:tonic":return a?"生命值低时：轻触红色药瓶。":`生命值低时：按 ${r("potion")} 喝下药剂。`;case"tip:points":return a?"有技能点可花：打开技能树。":`有技能点可花：按 ${r("skills")} 打开技能树。`;case"tip:loot":return a?"你找到了装备：打开背包穿上它。":`你找到了装备：按 ${r("inventory")} 比较并穿上。`;default:return""}}const Ir={fight:[null,".slot.act"],skill:[".slot.s1",".slot.s0"],"tip:tonic":[".slot.d0",".slot.d0"],"tip:dodge":[".slot.d1",".slot.d1"],"tip:points":["#menu button:nth-child(3)","#menu button:nth-child(3)"],"tip:loot":["#menu button:nth-child(2)","#menu button:nth-child(2)"]};function Hr(){const s=V(),e=E.guide.value;return Qe(()=>{document.body.classList.toggle("guiding",!!e);const t=e&&Ir[e.id]&&Ir[e.id][s.touch?1:0],a=t?document.querySelector(t):null;return a?.setAttribute("data-hint","1"),()=>a?.removeAttribute("data-hint")},[e]),Qe(()=>s.bus.on("guide:done",t=>{t.quiet||(t.skipped?se("已跳过新手步骤。菜单中可以重新查看。"):Se("你现在认得路了","按 Esc 打开菜单与玩法说明。",4))}),[]),e?h("section",{id:"guide",class:`plate ${e.tip?"tip":""}`,"aria-label":"下一步试试",children:[h("div",{class:"words",children:[!e.tip&&h("div",{class:"label",children:["新手步骤 · ",(e.index??0)+1," / ",e.total]}),h("p",{role:"status","aria-live":"polite",children:qf(e.id)})]}),!e.tip&&h("button",{type:"button",class:"btn","aria-label":"跳过新手步骤",onClick:()=>s.bus.emit("guide:skip"),children:"跳过"})]}):null}function Lf(){const s=V(),[e,t]=De(null);return Qe(()=>s.bus.on("frame",()=>{const a=E.guide.value,o=a&&(a.entity||a.at);if(!o){qs.current&&t(qs.current=null);return}const n=s.camera,i=s.renderer.size.cssW,r=s.renderer.size.cssH,l=n.project(o.x,o.y+(o.height||0)*.6,o.z);if(l&&l.x>.07&&l.x<.93&&l.y>.12&&l.y<.9){qs.current&&t(qs.current=null);return}let c,d;if(l)c=(l.x-.5)*i,d=(l.y-.5)*r;else{const m=s.player,g=o.x-m.x,v=o.z-m.z,x=n.fwd,b=Math.hypot(x[0],x[2])||1;c=g*n.right[0]+v*n.right[2],d=-(g*x[0]+v*x[2])/b}const p=Math.hypot(c,d)||1,u=Math.min((i/2-46)/Math.abs(c/p||1e-6),(r/2-46)/Math.abs(d/p||1e-6)),f=`translate(${(i/2+c/p*u).toFixed(1)}px, ${(r/2+d/p*u).toFixed(1)}px) translate(-50%, -50%) rotate(${Math.atan2(d,c).toFixed(3)}rad)`;f!==qs.current&&t(qs.current=f)}),[]),e?h("div",{id:"guide-arrow","aria-hidden":"true",style:{transform:e},children:h("svg",{viewBox:"0 0 44 44",children:[h("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#f1ebdc","stroke-width":"9","stroke-linecap":"round","stroke-linejoin":"round"}),h("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#d64634","stroke-width":"4.5","stroke-linecap":"round","stroke-linejoin":"round"})]})}):null}const qs={current:null},Rf=[[5,"黎明"],[8,"清晨"],[12,"正午"],[17,"午后"],[20,"黄昏"],[24,"夜晚"]],$f=["slot1","slot2","slot3","slot4","slot5","slot6"],cs=s=>`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`;function ft(s){const e=V();if(e.input.lastDevice==="pad")return po(e.settings.pad[s]);const t=e.settings.keys[s][0];return t==="Mouse0"?"左键":t==="Mouse2"?"右键":t==="Mouse1"?"中键":na(t)}function If(){const s=V(),e=s.player,t=e.char,a=e.build.cls.resource,o=t.level>=Zt?1:t.xp/go(t.level),n=t.journey.boon,i=e.statuses.filter(r=>r.id!=="warded"||e.barrier>0);return h("section",{id:"status",class:"plate","aria-label":"你的英雄",children:[h("div",{class:"badge",title:"等级",children:t.level}),h("div",{class:"bars",children:[h("div",{class:"who",children:[h("span",{id:"pname",children:t.name}),n&&h("span",{class:"boon",children:[Rt[n.id]?.name," ",Math.floor(n.left/60),":",String(Math.max(0,Math.ceil(n.left)%60)).padStart(2,"0")]}),h("span",{class:"coin",title:"碎光",children:t.gold})]}),h("div",{class:"meter",children:[h(ts,{svg:Jt("heart","#d8584a")}),h("div",{class:`bar hp ${s.low?"low":""}`,role:"meter","aria-label":"生命","aria-valuemin":0,"aria-valuemax":e.maxHp,"aria-valuenow":Math.ceil(e.hp),children:[h("i",{style:{transform:cs(e.hp/e.maxHp)}}),e.barrier>0&&h("i",{class:"ward",style:{transform:cs(e.barrier/e.maxHp)}})]}),h("b",{children:[Math.ceil(e.hp)," / ",e.maxHp]})]}),h("div",{class:"meter",children:[h(ts,{svg:Jt("orb",a.color)}),h("div",{class:"bar res",style:{"--res":a.color},role:"meter","aria-label":a.name,"aria-valuemin":0,"aria-valuemax":e.build.derived.maxResource,"aria-valuenow":Math.floor(e.resource),children:h("i",{style:{transform:cs(e.resource/e.build.derived.maxResource)}})}),h("b",{children:[Math.floor(e.resource)," ",a.name]})]}),h("div",{class:"bar xp",role:"meter","aria-label":"距离下一等级的经验","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o*100),children:h("i",{style:{transform:cs(o)}})}),i.length>0&&h("ul",{class:"buffs","aria-label":"你身上的效果",children:i.map(r=>{const l=xa[r.id];return h("li",{class:l.kind,title:`${l.name}：${l.desc}`,children:[h("span",{class:"nm",children:[l.name,r.stacks>1?` ×${r.stacks}`:""]}),h("span",{class:"t",style:{transform:cs(r.left/r.dur)}})]})})})]})]})}function Hf(){const s=V(),e=s.player,t=e.target&&e.target.kind==="monster"&&!e.target.dead?e.target:null,o=s.monsters.find(i=>i.boss&&!i.dead&&i.ai.provoked)??t;if(!o)return null;const n=o.affixes.map(i=>Eo[i]?.name).filter(Boolean).join(" · ");return h("section",{id:"target",class:`plate ${o.boss?"boss":""}`,"aria-label":"你的目标",children:[h("div",{class:"who",children:[h("span",{children:o.name}),h("span",{class:"dim",children:["等级 ",o.level]})]}),n&&h("div",{class:"affixes",children:n}),h("div",{class:"bar hp",role:"meter","aria-label":`${o.name} 的生命`,"aria-valuemin":0,"aria-valuemax":o.maxHp,"aria-valuenow":Math.ceil(o.hp),children:[h("i",{style:{transform:cs(o.hp/o.maxHp)}}),o.barrier>0&&h("i",{class:"ward",style:{transform:cs(o.barrier/o.maxHp)}})]})]})}function Df(){const s=V(),e=s.player,t=s.zones.progress;let a=s.biome.name;if(t)a=s.zones.dungeonName??a;else{const n=s.world.sites.near(e.x,e.z);n&&Math.hypot(n.x-e.x,n.z-e.z)<n.clear+6&&(a=n.name)}const o=t?t.cleared?"已通关":`还剩 ${Math.max(0,t.total-t.killed)} 个敌人`:Rf.find(n=>s.hour<n[0])?.[1]??"夜晚";return h("section",{id:"compass","aria-label":"地图与地点",children:[h("button",{type:"button",id:"map-ring",title:"地图与路石","aria-label":`地图：路石与已发现地点，按键 ${ft("map")}`,onClick:n=>{li("map"),n.detail&&n.currentTarget.blur()}}),h("div",{id:"place",class:"plate small",children:[h("span",{id:"zone",children:a}),h("span",{id:"clock",class:"dim",children:o})]})]})}function Dr(){const s=V(),e=s.player.char.journey,t=s.zones.progress,a=[];return t&&a.push(t.cleared?"首领已倒下。准备好就离开。":t.bossAlive?"找到并击败墨缚者":"清空厅堂"),e.bounty&&a.push(s.bounties.track(e.bounty)),a.length?h("section",{id:"tracker",class:"plate small","aria-label":"目标",children:[h("div",{class:"label",children:t?"地牢":"悬赏"}),a.map(o=>h("div",{class:"tracker-text",children:o}))]}):null}function Nr(){return h("section",{id:"log",role:"log","aria-live":"polite","aria-label":"消息",children:E.log.value.map(s=>h("p",{class:s.old?"old":"",dangerouslySetInnerHTML:{__html:s.html}},s.id))})}function Nf(){const s=E.toast.value,[e,t]=De(0);return Qe(()=>{if(!s)return;t(s.id);const a=setTimeout(()=>t(0),s.seconds*1e3);return()=>clearTimeout(a)},[s?.id]),h("div",{id:"toast",class:`plate ${s&&e===s.id?"show":""}`,role:"status","aria-live":"polite",children:s&&h(le,{children:[h("strong",{children:s.title}),s.sub&&h("span",{children:s.sub})]})})}function Fr(){const s=E.prompt.value;return s?h("section",{id:"prompt",class:"plate","aria-live":"polite",children:[h("button",{type:"button",class:"key",onClick:()=>V().zones.interact(),children:s.key})," ",s.text]}):null}function Za(s){const e=St(-1e9);return s.hidden?null:h("button",{type:"button",class:`slot ${s.cls} ${s.state??""}`,title:s.title,"aria-label":`${s.title}，${s.keyLabel}`,onPointerDown:t=>{t.pointerType==="touch"&&(e.current=performance.now(),V().input.any=!0,s.onUse())},onClick:t=>{performance.now()-e.current<800||(s.onUse(),t.detail&&t.currentTarget.blur())},onContextMenu:t=>t.preventDefault(),children:[h(ts,{svg:s.icon}),h("span",{class:"cool",style:{"--left":`${Math.round((s.cooldown??0)*100)}%`}}),h("span",{class:"key",children:s.keyLabel}),s.count!==void 0&&h("span",{class:"count",children:s.count})]})}function Ff(){const s=V(),e=s.player,t=e.char,a=s.touch?s.controls.actTarget():null,o=!!a&&a.kind==="npc",n=i=>s.controls.useSlot(i);return h("section",{id:"hotbar","aria-label":"技能与药剂",children:[Array.from({length:ps},(i,r)=>{const l=s.skills.skillInSlot(r);if(s.touch&&r===0)return null;const c=l?s.skills.cooldown(l.def.id):{frac:0},d=l?s.skills.canAfford(l)?"":"dry":"locked";return h(Za,{cls:`s${s.touch?r-1:r}`,icon:l?$o(l.def.icon,l.def.element):Jt("star","#e8e2d4"),keyLabel:ft($f[r]),title:l?`${l.def.name}${l.params.cost?`（${l.params.cost} ${e.build.cls.resource.name}）`:""}`:`空槽位 ${r+1}：从技能树放入技能`,onUse:()=>l?n(r):li("skills"),cooldown:c.frac,state:d})}),h("div",{class:"sep"}),h(Za,{cls:"d0",icon:Jt("flask","#c63e3a"),keyLabel:ft("potion"),title:"喝下药剂",onUse:()=>s.playerSystem.drink(),count:t.potions,cooldown:e.potionCd/1.2,state:t.potions?"":"empty"}),h(Za,{cls:"d1",icon:zo.evade,keyLabel:ft("evade"),title:"闪避",onUse:()=>s.skills.evade(e.intent.moveX,e.intent.moveZ),cooldown:e.evadeCd/4}),s.touch&&h(Of,{talk:o,idle:!a}),s.touch&&h(Za,{cls:"next",icon:zo.next,keyLabel:"Tab",title:"下一个目标",onUse:()=>s.controls.cycleTarget()})]})}function Of({talk:s,idle:e}){const t=V(),a=t.skills.skillInSlot(0);return h("button",{type:"button",class:`slot act ${s?"talk":e?"idle":""}`,title:s?"交谈":"攻击","aria-label":s?"交谈":"攻击最近的生物",onPointerDown:o=>{t.input.acting=!0,t.controls.act();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerUp:()=>t.input.acting=!1,onPointerCancel:()=>t.input.acting=!1,onLostPointerCapture:()=>t.input.acting=!1,onClick:o=>{o.detail===0&&t.controls.act()},children:h("span",{class:"ico","aria-hidden":"true",dangerouslySetInnerHTML:{__html:(a?$o(a.def.icon,a.def.element).replace("<svg ",'<svg class="i-attack" '):zo.attack)+zo.talk}})})}function Bf(){const s=V(),e=s.player.char,t=Ca(e.level,e.bonusPoints)-Ta(e.tree),a=[["character","角色",ft("character"),!1],["inventory","背包",ft("inventory"),e.bag.some(o=>o?.fresh)],["skills","技能树",ft("skills"),t>0],["journal","日志",ft("journal"),!1],["menu","菜单","Esc",!1]];return h("nav",{id:"menu","aria-label":"菜单",children:a.map(([o,n,i,r])=>h("button",{type:"button",class:`${r?"alert":""} ${ic(o)?"on":""}`,title:`${n}（${i}）`,"aria-label":`${n}，按键 ${i}${r?"，有新内容":""}`,onClick:l=>{s.bus.emit("ui:toggle",o),l.detail&&l.currentTarget.blur()},children:h(ts,{svg:ef[o]})}))})}function jf(){const s=V(),[e]=De([]);Qe(()=>s.bus.on("telegraph",r=>{s.settings.threatIndicators&&(e.push({x:r.x,z:r.z,until:s.time+r.t+.2}),e.length>12&&e.shift())}),[]);const t=s.renderer.size.cssW,a=s.renderer.size.cssH,o=s.camera,n=s.player,i=[];for(let r=e.length-1;r>=0;r--){const l=e[r];if(l.until<s.time){e.splice(r,1);continue}if(Math.hypot(l.x-n.x,l.z-n.z)>22)continue;const c=o.project(l.x,s.world.surface(l.x,l.z),l.z);if(c&&c.x>.04&&c.x<.96&&c.y>.06&&c.y<.94)continue;let d,p;if(c)d=(c.x-.5)*t,p=(c.y-.5)*a;else{const z=l.x-n.x,C=l.z-n.z,$=o.fwd,F=Math.hypot($[0],$[2])||1;d=z*o.right[0]+C*o.right[2],p=-(z*$[0]+C*$[2])/F}const u=s.touch?40:370,f=t-(s.touch?40:230),m=110,g=a-(s.touch?200:250),v=(u+f)/2,x=(m+g)/2,b=Math.max(20,(f-u)/2),y=Math.max(20,(g-m)/2),k=Math.hypot(d,p)||1,_=Math.min(b/Math.abs(d/k||1e-6),y/Math.abs(p/k||1e-6));i.push(h("div",{class:"threat",style:{transform:`translate(${(v+d/k*_).toFixed(0)}px, ${(x+p/k*_).toFixed(0)}px) translate(-50%, -50%) rotate(${Math.atan2(p,d).toFixed(2)}rad)`}}))}return h("div",{id:"threats","aria-hidden":"true",children:i})}function Uf(){Qe(()=>{const s=V(),e=(o,n)=>{const i=s.player,r=s.camera,l=o-i.x,c=n-i.z,d=l*r.right[0]+c*r.right[2],p=-(l*r.fwd[0]+c*r.fwd[2]);return Math.abs(d)>Math.abs(p)?d>0?"右侧":"左侧":p>0?"前方":"后方"},t=o=>{s.settings.captions&&se(`<span class="caption">[${o}]</span>`)},a=[s.bus.on("monster:special",o=>t(`${e(o.x,o.z)}的${o.name}正在蓄力`)),s.bus.on("lowhealth",()=>t("心脏狂跳：生命值过低")),s.bus.on("boss:spawn",o=>t(`${o.name}苏醒过来`)),s.bus.on("nightfall",()=>t("夜声四起")),s.bus.on("item:legendary",()=>t("铃声响了：有稀罕之物掉落")),s.bus.on("monster:alert",o=>{o.elite&&t(`${e(o.x,o.z)}的${o.name}发现了你`)})];return()=>a.forEach(o=>o())},[])}function Kf(){const s=V();return s.settings.showFps?h("div",{id:"fps","aria-hidden":"true",children:[Math.round(s.fps)," 帧 · ",Math.round(s.renderer.scale*100),"%"]}):null}function Vf(){E.frame.value,Uf();const s=V().touch&&innerHeight>=innerWidth;return h(le,{children:[h("div",{class:"hud-col hud-left",children:[h(If,{}),!s&&h(Nr,{})]}),h("div",{class:"hud-col hud-center",children:[h(Hf,{}),h(Nf,{})]}),h("div",{class:"hud-col hud-right",children:[h(Df,{}),!s&&h(Dr,{}),h(Kf,{})]}),s&&h("div",{class:"hud-notes",children:[h(Dr,{}),h(Hr,{}),h(Nr,{}),h(Fr,{})]}),h("div",{class:"hud-dock",children:[!s&&h(Hr,{}),!s&&h(Fr,{}),h("div",{class:"hud-row",children:[h(Ff,{}),h(Bf,{})]})]}),h(jf,{}),h(Lf,{})]})}const At=4,Xf=44,Qa={"":[27,22],hurt:[27,22],crit:[38,30],heal:[22,18],xp:[20,18],miss:[20,18],dot:[19,16]},hn={common:0,magic:1,rare:2,legendary:3,unique:4},Ja=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);class Gf{game;root;floatRoot;nodes=new Map;floaters=[];pool=[];hud=[];hudAge=99;constructor(e,t,a){this.game=e,this.root=t,this.floatRoot=a;const o=e.bus;o.on("damage",n=>{const i=e.settings.damageNumbers;i==="off"||i==="crits"&&!n.crit&&n.target.kind!=="player"||n.dot&&n.target.kind==="monster"&&i!=="all"||this.float(n.target,String(n.amount),n.target.kind==="player"?"hurt":n.dot?"dot":n.crit?"crit":"")}),o.on("miss",n=>{e.settings.damageNumbers!=="off"&&this.float(n.target,n.text,"miss")}),o.on("xp",n=>{const i=e.player;e.settings.damageNumbers==="all"&&this.floatAt(i.x,i.y+2.5,i.z,`+${n.amount} 经验`,"xp")}),o.on("heal",n=>{n.entity.kind==="player"&&!n.focus&&n.amount&&n.amount>2&&this.floatAt(n.entity.x,n.entity.y+2.1,n.entity.z,`+${Math.round(n.amount)}`,"heal")}),o.on("zone:enter",()=>this.clear()),o.on("character:loaded",()=>this.clear())}clear(){for(const e of this.nodes.values())e.el.remove();this.nodes.clear();for(const e of this.floaters)e.el&&(e.el.style.display="none",this.pool.push(e.el));this.floaters=[]}float(e,t,a){let o=0;for(const i of this.floaters)i.e===e&&i.t<.5&&o++;const n=o?(o%2?1:-1)*Math.ceil(o/2)*36:0;this.push({e,text:t,cls:a,dx:n,ph:0,t:0,life:0,w:0,h:0,up:0})}floatAt(e,t,a,o,n){this.push({e:null,x:e,y:t,z:a,text:o,cls:n,dx:0,ph:0,t:0,life:0,w:0,h:0,up:0})}push(e){const t=this.pool.pop()||this.floatRoot.appendChild(document.createElement("div"));t.className="fl "+e.cls,t.textContent=e.text,t.style.display="";const a=this.game.settings.damageNumberScale;t.style.fontSize="",a!==1&&(t.style.fontSize=`${Math.round((Qa[e.cls]||Qa[""])[this.game.touch?1:0]*a)}px`);const o=(Qa[e.cls]||Qa[""])[this.game.touch?1:0]*a;e.el=t,e.t=0,e.life=e.cls==="crit"?1.1:.9,e.w=e.text.length*o*.58+8,e.h=o+2,e.up=0,this.floaters.push(e)}readHud(){const e=this.hud;e.length=0;const t=a=>{if(a.hidden)return;const o=a.getBoundingClientRect();o.width>2&&o.height>2&&e.push({l:o.left,t:o.top,r:o.right,b:o.bottom,hud:!0})};for(const a of document.querySelectorAll("#ui section:not(#log), #ui nav, #log p, #toast.show, #place, body.touch #hotbar .slot, #panels .panel"))t(a)}wantsSlip(e,t,a){if(t>40)return!1;if(e.marked||e.hover||e===a.target||e.boss)return!0;const o=this.game.settings.enemyBars;return o==="off"?e.elite:o==="always"?!0:e.hp<e.maxHp||e.elite||e.ai.state==="chase"||e.ai.state==="attack"}update(e){const t=this.game,a=t.camera,o=t.player,n=t.renderer.size.cssW,i=t.renderer.size.cssH;(this.hudAge+=e)>.25&&(this.hudAge=0,this.readHud());const r=[],l=(m,g,v,x,b)=>{const y=x-v,k=y-b;for(const _ of this.hud)if(m<_.r+At&&g>_.l-At&&k<_.b+At&&y>_.t-At)return _;for(const _ of r)if(m<_.r+At&&g>_.l-At&&k<_.b+At&&y>_.t-At)return _;return null},c=hn[t.settings.lootLabels==="all"?"common":t.settings.lootLabels],d=t.controls.showLabels,p=[];for(const m of t.entities.list){if(m.kind==="player"||m.dead||m.grow<.6)continue;const g=Math.hypot(m.x-o.x,m.z-o.z);let v=!1;if(m.kind==="npc")v=g<30;else if(m.kind==="monster")v=this.wantsSlip(m,g,o);else if(m.kind==="drop"){const k=m.rarity?hn[m.rarity]:-1;v=m.age>.4&&(g<9||k>=3&&g<30)&&(d||m.loot.type!=="item"||k>=c||m===o.target)}if(!v)continue;const x=a.project(m.x,m.y+m.height+.25+m.lift,m.z);if(!x||x.x<-.1||x.x>1.1||x.y<-.1||x.y>1.1)continue;const b=m,y=m===o.target?0:m.marked?.5:m.hover?1:m.kind==="monster"&&b.boss?1.5:m.kind==="npc"?2+g*.01:m.kind==="drop"?200+g-(m.rarity?hn[m.rarity]*20:0):(b.elite?5:10)+g;p.push({e:m,x:x.x*n,y:x.y*i,rank:y})}p.sort((m,g)=>m.rank-g.rank);const u=new Set;for(const m of p){const g=m.e;u.add(g.id);let v=this.nodes.get(g.id);if(!v){const z=this.root.appendChild(document.createElement("div"));if(g.kind==="monster"){const C=g;z.className="np"+(C.boss?" boss":C.elite?" elite":"");const $=C.affixes.map(F=>Eo[F]?.name).filter(Boolean).join(" · ");z.innerHTML=`${Ja(C.name)}<small>等级 ${C.level}</small>${$?`<em>${Ja($)}</em>`:""}<span class="mini"><i></i><b></b></span>`}else if(g.kind==="npc")z.className="np npc",z.innerHTML=`${Ja(g.name)}<small>${Ja(g.title)}</small>`;else{const C=g;z.className="np loot"+(C.rarity?` r-${C.rarity}`:"")+(C.loot.type==="gold"?" gold":""),C.rarity&&z.style.setProperty("--rc",ys[t.settings.colorVision][C.rarity]),z.textContent=g.name}v={el:z,fill:z.querySelector("i"),hp:-1,w:z.offsetWidth,h:z.offsetHeight,lift:0,shown:!0},this.nodes.set(g.id,v)}v.goal!==!!g.marked&&(v.goal=!!g.marked,v.el.classList.toggle("goal",v.goal));const x=m.x-v.w/2,b=m.x+v.w/2;let y=0,k=!1;for(let z=0;z<6&&!k;z++){const C=l(x,b,y,m.y,v.h);if(!C)k=!0;else{if(C.hud||y>90)break;y=m.y-C.t+At}}if(k!==v.shown&&(v.shown=k,v.el.style.visibility=k?"":"hidden",k||(v.lift=0)),!k)continue;let _=y;if(v.lift>y&&(_=Math.max(y,v.lift-120*e),l(x,b,_,m.y,v.h)&&(_=y)),v.lift=_,r.push({l:x,r:b,t:m.y-_-v.h,b:m.y-_}),v.el.style.transform=`translate(${m.x.toFixed(1)}px, ${(m.y-v.lift).toFixed(1)}px) translate(-50%, -100%)`,v.fill&&g.kind==="monster"){const z=g,C=z.hp+z.barrier*1e3;if(v.hp!==C){v.hp=C,v.fill.style.transform=`scaleX(${Math.max(0,z.hp/z.maxHp).toFixed(3)})`;const $=v.el.querySelector("b");$&&($.style.transform=`scaleX(${Math.min(1,z.barrier/z.maxHp).toFixed(3)})`)}}}for(const[m,g]of this.nodes)u.has(m)||(g.el.remove(),this.nodes.delete(m));let f=0;for(const m of this.floaters){m.t+=e;const g=m.t/m.life;if(g>=1){m.el.style.display="none",this.pool.push(m.el);continue}let v=0,x=0,b;if(m.e){const y=m.e,k=this.nodes.get(y.id);k&&(m.ph=k.shown?k.h+k.lift:0),b=a.project(y.x,y.y+y.height+.25+(y.lift||0),y.z),b&&(v=b.x*n+m.dx,x=b.y*i-m.ph-3-g*Xf)}else b=a.project(m.x,m.y+g*1.1,m.z),b&&(v=b.x*n,x=b.y*i+m.h/2);if(b){const y=v-m.w/2,k=v+m.w/2;for(let _=0;_<6;_++){const z=x-m.up,C=z-m.h;let $=null;for(const F of r)if(y<F.r+2&&k>F.l-2&&C<F.b+2&&z>F.t-2){$=F;break}if(!$)break;m.up=x-$.t+3}r.push({l:y,r:k,t:x-m.up-m.h,b:x-m.up}),m.el.style.transform=`translate(${v.toFixed(1)}px, ${(x-m.up).toFixed(1)}px) translate(-50%, -100%)`,m.el.style.opacity=g<.6?"1":(1-(g-.6)/.4).toFixed(2)}else m.el.style.opacity="0";this.floaters[f++]=m}this.floaters.length=f}}const fn=.16;function Yf(s,e){const t=()=>{s.touch=!0,document.body.classList.add("touch"),e()};s.touch?t():addEventListener("pointerdown",function a(o){o.pointerType==="touch"&&(removeEventListener("pointerdown",a,!0),t())},!0),addEventListener("touchstart",()=>{},{passive:!0})}function Wf(s,e){const t=e.firstElementChild,a=t.firstElementChild,o=s.input.stick;let n=null,i=0,r=0,l=40;const c=f=>{if(f.pointerId!==n)return;const m=f.clientX-i,g=f.clientY-r,v=Math.hypot(m,g),x=v>l?l/v:1;a.style.transform=`translate(${(m*x).toFixed(1)}px, ${(g*x).toFixed(1)}px)`;const b=Math.min(1,v/l),y=b<fn?0:.42+.58*(b-fn)/(1-fn);o.x=v?m/v*y:0,o.y=v?-g/v*y:0},d=f=>{f&&f.pointerId!==n||(n=null,o.x=o.y=0,t.style.left=t.style.top=t.style.right=t.style.bottom="",a.style.transform="",e.classList.remove("held"))},p=f=>{if(n!==null)return;n=f.pointerId;try{e.setPointerCapture(n)}catch{}const m=e.getBoundingClientRect(),g=t.offsetWidth/2;l=g*.62,i=Ie(f.clientX,m.left+g,Math.max(m.left+g,m.right-g)),r=Ie(f.clientY,m.top+g,Math.max(m.top+g,m.bottom-g)),Object.assign(t.style,{left:`${i-m.left-g}px`,top:`${r-m.top-g}px`,right:"auto",bottom:"auto"}),e.classList.add("held"),s.input.any=!0,c(f),f.preventDefault()},u=()=>d();e.addEventListener("pointerdown",p),e.addEventListener("pointermove",c);for(const f of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(f,d);return addEventListener("blur",u),()=>{e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",c),removeEventListener("blur",u)}}const ke=(s,e=0)=>`${(s*100).toFixed(e)}%`;function Lt(s,e){const t=V();return s.ok?(e&&se(e),t.player.dirty=!0,t.playerSystem.recompile(!0),t.bus.emit("equipment:changed"),t.bus.emit("inventory:changed"),t.bus.emit("ui:click"),!0):(s.reason&&se(s.reason),t.bus.emit("deny"),!1)}const Zf=[["helm","头盔","helm"],["amulet","护符","amulet"],["mainhand","武器","sword"],["chest","胸甲","chest"],["offhand","副手","shield"],["gloves","手套","gloves"],["legs","腿甲","legs"],["ring1","戒指","ring"],["boots","靴子","boots"],["ring2","戒指","ring"]];function Qf(){E.rev.value;const s=V(),e=s.player.char,[t,a]=De(null),o=E.npc.value,n=o&&(o.role==="smith"||o.role==="alchemist"||o.role==="tinker")?o:null,i=o?.role==="stash",[r]=De(0),l=t?t.where==="bag"?e.bag[t.i]:e.equipment[t.slot]??null:null,c=g=>{const v=e.bag[g];if(v){if(i){Lt(s.vendors.deposit(g,r));return}Lt(Ud(e,g),`你穿上了${gt(v)}。`)&&a(null)}},d=g=>{Lt(Kd(e,g))&&a(null)},p=g=>{const v=e.bag[g];if(!v)return;const x=()=>{Lt(s.vendors.sell(g))&&a(null)};s.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?fs("出售这件物品？",`${gt(v)}（${Pa[v.rarity].name}），可卖出 ${ya(v)} 碎光，且无法买回。`,"出售",x,!0):x()},u=g=>{const v=e.bag[g];if(!v)return;const x=()=>{Lt(s.vendors.salvage(g))&&a(null)};s.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?fs("拆解这件物品？",`${gt(v)} 将化为 ${Pn(v).map(b=>`${b.n} ${Mt[b.id].name}`).join("与")}。此操作无法撤销。`,"拆解",x,!0):x()},f=g=>{const v=e.bag[g];if(!v)return;const x=()=>{e.bag[g]=null,s.loot.discard(v),Lt({ok:!0}),a(null)};v.rarity!=="common"&&s.settings.confirmValuable?fs("丢下这件物品？",`${gt(v)} 会留在此处的地上。`,"丢下",x):x()},m=g=>{const v=g.target,x=Number(v.dataset.index);if(!Number.isFinite(x))return;const b={ArrowRight:1,ArrowLeft:-1,ArrowDown:11,ArrowUp:-11};if(b[g.key]!==void 0){g.preventDefault();const y=Math.max(0,Math.min(ra-1,x+b[g.key]));v.parentElement.children[y]?.focus()}else if(g.key==="Delete"||g.key==="Backspace")g.preventDefault(),f(x);else if(g.key.toLowerCase()==="j"){const y=e.bag[x];y&&(y.junk=!y.junk,s.bus.emit("inventory:changed"))}};return h(Nt,{id:"inventory",title:"背包",side:"right",wide:!0,actions:h("button",{type:"button",class:"btn small",onClick:()=>{Vd(e),a(null),s.bus.emit("inventory:changed")},children:"整理"}),children:[h("div",{class:"doll-row",children:[h("div",{class:"doll","aria-label":"已穿戴",children:Zf.map(([g,v,x])=>h("div",{class:`doll-slot d-${g}`,children:h(On,{item:e.equipment[g],label:v,empty:x,worn:!0,selected:t?.where==="worn"&&t.slot===g,onClick:()=>a(e.equipment[g]?{where:"worn",slot:g}:null),onUse:()=>d(g)})}))}),h("div",{class:"doll-side",children:[h("div",{class:"sheet small",children:[h("div",{children:[h("span",{children:"伤害"}),Math.round($n(s.player.build))]}),h("div",{children:[h("span",{children:"坚韧"}),Math.round(In(s.player.build))]}),h("div",{children:[h("span",{children:"生命"}),s.player.maxHp]}),h("div",{children:[h("span",{children:"护甲"}),Math.round(s.player.build.derived.armor)]})]}),h("div",{class:"row",children:[h("span",{class:"coin",children:[e.gold," 碎光"]}),h("span",{children:[e.potions," 瓶",Vl[e.potionTier].name]})]})]})]}),h("div",{class:"row",children:[h("div",{class:"label",children:["背包 · ",ra-jl(e.bag)," / ",ra]}),n&&h("button",{type:"button",class:"btn small",disabled:!e.bag.some(g=>g?.junk),onClick:()=>{const g=s.vendors.sellJunk();g&&se(`废弃物品已售出，得到 <em>${g} 碎光</em>。`)},children:"出售废弃"})]}),h("div",{class:"bag",role:"grid","aria-label":"背包",onKeyDown:m,children:e.bag.map((g,v)=>h(On,{item:g,index:v,selected:t?.where==="bag"&&t.i===v,onClick:()=>{g?(g.fresh=!1,a({where:"bag",i:v})):a(null)},onUse:()=>n&&n.role!=="alchemist"?p(v):c(v)}))}),l&&t&&h("div",{class:"sel-actions","aria-label":"物品操作",children:[h("div",{class:"sel-name",style:{color:Ho(l.rarity)},children:gt(l)}),h("div",{class:"btns",children:[t.where==="bag"&&!i&&h("button",{type:"button",class:"btn primary",onClick:()=>c(t.i),children:"穿上"}),t.where==="worn"&&h("button",{type:"button",class:"btn",onClick:()=>d(t.slot),children:"卸下"}),t.where==="bag"&&i&&h("button",{type:"button",class:"btn primary",onClick:()=>{Lt(s.vendors.deposit(t.i,r)),a(null)},children:"放入仓库"}),t.where==="bag"&&n&&h("button",{type:"button",class:"btn",onClick:()=>p(t.i),children:["出售 · ",ya(l)]}),t.where==="bag"&&n&&n.role!=="alchemist"&&h("button",{type:"button",class:"btn",onClick:()=>u(t.i),children:"拆解"}),t.where==="bag"&&h("button",{type:"button",class:"btn","aria-pressed":!!l.junk,onClick:()=>{l.junk=!l.junk,s.bus.emit("inventory:changed")},children:l.junk?"取消废弃":"标记废弃"}),t.where==="bag"&&h("button",{type:"button",class:"btn",onClick:()=>f(t.i),children:"丢弃"})]})]}),h(Jf,{}),h("p",{class:"hint dim",children:s.touch?"轻触选择；双击穿上。":"单击选择，右键穿上或卸下。方向键移动，J 标记废弃，Delete 丢弃。"})]})}function Jf(){const s=V().player.char,e=Object.keys(s.materials).filter(t=>s.materials[t]>0);return e.length?h("div",{class:"mats","aria-label":"材料",children:e.map(t=>{const a=Mt[t];return h("span",{class:"mat",title:a?.desc,children:[h(ts,{svg:Jt(t==="scrap"||t==="thread"||t==="inkstone"?"gem":"pouch",`rgb(${(a?.color??[200,200,200]).join(",")})`)}),a?.name??t," ×",s.materials[t]]})})}):null}function eu(){E.rev.value;const s=V(),e=s.player,t=e.char,a=e.build.derived,o=e.build.cls,n=e.build.derived.attrs,i=a.resist,r=(i.fire+i.frost+i.storm+i.poison+i.shadow)/5;return h(Nt,{id:"character",title:"角色",side:"left",children:[h("div",{class:"row",children:[h("p",{children:[h("strong",{children:t.name})," · 等级 ",t.level," ",o.name]}),h("p",{class:"dim",children:t.level>=Zt?"已达最高等级":`${t.xp} / ${go(t.level)} 经验`})]}),h("div",{class:"attrs",children:Zn.map(l=>h("div",{class:`attr ${l===o.primary?"primary":""}`,children:[h("div",{children:[h("strong",{children:oo[l].name}),h("small",{children:oo[l].hint})]}),h("div",{class:"val",children:n[l]})]}))}),h("div",{class:"label",children:"进攻"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"武器伤害"}),a.weapon.min,"–",a.weapon.max]}),h("div",{children:[h("span",{children:[oo[o.primary].name,"加成"]}),"×",a.mainMult.toFixed(2)]}),h("div",{children:[h("span",{children:"暴击几率"}),ke(a.critChance,1)]}),h("div",{children:[h("span",{children:"暴击伤害"}),"+",ke(a.critMult-1)]}),h("div",{children:[h("span",{children:"攻击速度"}),ke(a.attackSpeed-1,1)]}),h("div",{children:[h("span",{children:"伤害加成"}),"+",ke(e.build.totals.add.damage)]}),h("div",{children:[h("span",{children:"冷却缩短"}),ke(a.cdr)]}),h("div",{children:[h("span",{children:o.resource.name}),a.maxResource]})]}),h("div",{class:"label",children:"防御"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"生命"}),e.maxHp]}),h("div",{children:[h("span",{children:"每秒回复生命"}),a.lifeRegen.toFixed(1)]}),h("div",{children:[h("span",{children:"护甲"}),Math.round(a.armor)]}),h("div",{children:[h("span",{children:"闪避"}),ke(a.dodge,1)]}),h("div",{children:[h("span",{children:"格挡"}),ke(a.block)]}),h("div",{children:[h("span",{children:"受到伤害"}),ke(a.taken)]}),h("div",{title:`火焰 ${ke(i.fire)}，冰霜 ${ke(i.frost)}，风暴 ${ke(i.storm)}，毒素 ${ke(i.poison)}，暗影 ${ke(i.shadow)}。单项抗性上限为 ${ke(Sl)}。`,children:[h("span",{children:"抗性"}),ke(r)]}),h("div",{children:[h("span",{children:"荆棘"}),Math.round(a.thorns)]})]}),h("div",{class:"label",children:"运势"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"移动速度"}),ke(a.moveSpeed-1)]}),h("div",{children:[h("span",{children:"碎光获取"}),"+",ke(a.goldFind-1)]}),h("div",{children:[h("span",{children:"寻获精品概率"}),"+",ke(a.magicFind-1)]}),h("div",{children:[h("span",{children:"经验获取"}),"+",ke(a.xpMul-1)]})]}),h(pt,{label:"难度",hint:e.safe?vt[t.difficulty].desc:"可在城镇或其他安全地点更改。",value:t.difficulty,options:Object.entries(vt).map(([l,c])=>[l,c.name]),onChange:l=>{if(!e.safe){se("请在城镇或其他安全地点选择难度。"),s.bus.emit("deny");return}t.difficulty=l,Se(`${vt[l].name}`,vt[l].desc,3.4),s.bus.emit("build:changed")}}),h("div",{class:"label",children:"旅程"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"击败生物"}),t.tally.kills]}),h("div",{children:[h("span",{children:"精英"}),t.tally.elites]}),h("div",{children:[h("span",{children:"首领"}),t.tally.bosses]}),h("div",{children:[h("span",{children:"通关地牢"}),t.tally.dungeons]}),h("div",{children:[h("span",{children:"倒下"}),t.tally.deaths]}),h("div",{children:[h("span",{children:"游玩时长"}),Math.floor(t.played/3600)," 小时 ",Math.floor(t.played/60)%60," 分"]})]})]})}function tu(){E.rev.value;const s=V(),e=s.player.char,t=E.npc.value;if(!t)return null;const a=t.role==="smith"||t.role==="tinker",o=t.role==="alchemist"||t.role==="tinker",n=s.vendors.nextTonic(),i=(l,c)=>{l.ok?c&&se(c):(se(l.reason??"不行。"),s.bus.emit("deny"))},r=Object.keys(e.materials).filter(l=>!["scrap","thread","inkstone"].includes(l)).reduce((l,c)=>l+(Mt[c]?.value??0)*e.materials[c],0);return h(Nt,{id:"vendor",title:`${t.name}，${t.title}`,side:"left",children:[h("p",{children:["“",t.role==="smith"?"把你不要的东西拿来吧。我能让它们派上用场。":t.role==="alchemist"?"新鲜药剂，公道价格。":"小玩意和瓶瓶罐罐，全都童叟无欺。","”"]}),h("div",{class:"row",children:[h("span",{class:"coin",children:[e.gold," 碎光"]}),h("span",{class:"dim",children:"在背包中选择物品，即可出售或拆解。"})]}),o&&h(le,{children:[h("div",{class:"label",children:"药剂"}),h("div",{class:"offer",children:[h("strong",{children:"补满药剂"}),h("small",{children:["已携带 ",e.potions," / ",s.player.build.derived.potionCharges," 瓶。在任意城镇免费补满。"]}),h("button",{type:"button",class:"btn",disabled:e.potions>=s.player.build.derived.potionCharges,onClick:()=>i(s.vendors.refill(),"药剂已满。"),children:"补充"})]}),n?h("div",{class:"offer",children:[h("strong",{children:["酿造",n.name]}),h("small",{children:["回复 ",n.heal," 生命 · ",Object.entries(n.needs).map(([l,c])=>`${Mt[l].name} ${Math.min(e.materials[l]??0,c)}/${c}`).join("，")]}),h("button",{type:"button",class:"btn primary",disabled:e.gold<n.glint,onClick:()=>i(s.vendors.brewTonic()),children:["酿造 · ",n.glint]})]}):h("p",{class:"dim",children:"药剂已达到最高品阶。"}),h("div",{class:"offer",children:[h("strong",{children:"出售材料"}),h("small",{children:"生物携带的一切。铁匠的废料、鎏金丝线与墨石会留下。"}),h("button",{type:"button",class:"btn",disabled:!r,onClick:()=>{const l=s.vendors.sellMaterials();l&&se(`材料已售出，得到 <em>${l} 碎光</em>。`)},children:["出售 · ",r]})]})]}),a&&h(le,{children:[h("div",{class:"label",children:["一件包裹的装备 · ",s.vendors.gamblePrice()," 碎光"]}),h("p",{class:"dim small",children:"你能用得上的东西，种类由你挑选。成色如何，全凭运气。"}),h("div",{class:"gamble",children:ch.map(l=>h("button",{type:"button",class:"btn small",disabled:e.gold<s.vendors.gamblePrice(),onClick:()=>i(s.vendors.gamble(l.slot)),children:l.name}))}),h(su,{})]})]})}function su(){const s=V(),e=s.player.char,[t,a]=De(null),o=Object.keys(e.equipment).filter(i=>e.equipment[i]&&e.equipment[i].rarity!=="unique"&&e.equipment[i].affixes.length),n=t?e.equipment[t]:null;return h("div",{class:"enchant",children:[h("div",{class:"label",children:"附魔 · 更换穿戴装备上的一条词缀"}),h("div",{class:"gamble",children:o.map(i=>h("button",{type:"button",class:`btn small ${i===t?"on":""}`,style:{color:Ho(e.equipment[i].rarity)},"aria-pressed":i===t,onClick:()=>a(i),children:gt(e.equipment[i])}))}),n&&t&&h(le,{children:[h("p",{class:"dim small",children:["需要 ",s.vendors.enchantCost(n).glint," 碎光与 ",s.vendors.enchantCost(n).thread," 鎏金丝线（你有 ",e.materials.thread??0,"）。选择要更换的词缀："]}),n.affixes.map((i,r)=>h(au,{item:n,index:r,onDo:()=>{const l=s.vendors.enchant({slot:t},r);l.ok||(se(l.reason),s.bus.emit("deny"))}}))]}),!o.length&&h("p",{class:"dim small",children:"穿戴带有词缀的装备才能附魔。"})]})}function au({item:s,index:e,onDo:t}){const a=Pc(()=>h(Sc,{item:s,compare:!1,worn:!0}),!0),o=s.affixes[e],n=hs[o.id],i=n?Mn(n,ia(n,o.roll,s.ilvl),o.skill):o.id;return h("button",{type:"button",class:"btn line",...a,onClick:t,children:["更换“",i,"”"]})}function ou(){E.rev.value;const s=V(),[e,t]=De(0),a=s.stash[e];return h(Nt,{id:"stash",title:"仓库",side:"left",children:[h("p",{class:"dim",children:"由你的所有英雄共用。点击物品即可取出；在背包中选择物品可存入仓库。"}),h("div",{class:"tabs row",role:"tablist","aria-label":"仓库存页",children:Array.from({length:ai},(o,n)=>h("button",{type:"button",role:"tab","aria-selected":n===e,class:`tab ${n===e?"on":""}`,onClick:()=>t(n),children:["分页 ",n+1]}))}),h("div",{class:"bag stash","aria-label":`仓库分页 ${e+1}`,children:a.map((o,n)=>h(On,{item:o,index:n,onClick:()=>{o&&Lt(s.vendors.withdraw(n,e))},onUse:()=>{o&&Lt(s.vendors.withdraw(n,e))}}))})]})}function nu(){E.rev.value;const s=V(),e=s.player.char.journey,t=e.bounty,a=E.npc.value;if(t){const o=t.have>=t.need;return h(Nt,{id:"bounty",title:a?`${a.name}的悬赏板`:"悬赏",side:"left",children:[h("p",{children:["“",o?"干得不错。这是你的报酬。":"还在忙？完成后再来吧。","”"]}),h("div",{class:"offer",children:[h("strong",{children:s.bounties.title(t)}),h("small",{children:[t.need>1?`${t.have} / ${t.need} · `:"","奖励 ",t.xp," 经验、",t.glint," 碎光"]}),o?h("button",{type:"button",class:"btn primary","data-autofocus":!0,onClick:()=>{s.bounties.claim()},children:"领取"}):h("button",{type:"button",class:"btn",onClick:()=>fs("放弃这项悬赏？","为此收集的东西仍会留在你身上。","放弃",()=>s.bounties.abandon()),children:"放弃"})]})]})}return h(Nt,{id:"bounty",title:a?`${a.name}的悬赏板`:"悬赏",side:"left",children:[h("p",{children:"“英雄总有活干。接一单吧。”"}),s.bounties.offers.filter(Boolean).map((o,n)=>h("div",{class:"offer",children:[h("strong",{children:s.bounties.title(o)}),h("small",{children:["奖励 ",o.xp," 经验、",o.glint," 碎光",o.x!==void 0?" · 已在地图上以红色标记":""]}),h("button",{type:"button",class:"btn",onClick:()=>{s.bounties.accept(n),ws("bounty")},children:"接受"})]}))]})}function iu(){E.rev.value;const s=V(),e=s.player,t=e.char.journey,a=t.ways.map((r,l)=>({w:r,i:l,d:Math.hypot(r.x-e.x,r.z-e.z)})).sort((r,l)=>r.d-l.d),o=Object.keys(t.known).length,n=s.overworld.sites.inRange(e.x,e.z,700).filter(r=>r.kind==="dungeon"&&t.found[r.key]),i=Object.keys(t.lands).length;return h(Nt,{id:"map",title:"地图与路石",side:"right",children:[h("div",{class:"row",children:[h("p",{children:["已发现 ",s.discover.count()," 处地点"]}),h("p",{class:"dim",children:o?`另有 ${o} 处已标在地图上`:""})]}),h("div",{class:"label",children:["长路：",i," / ",s.discover.totalCountries," 个国度"]}),h("p",{class:"dim",children:s.discover.nextMark()?`走满 ${s.discover.nextMark()} 个国度，长路会赐予一点技能点。`:"你已走遍所有国度。"}),t.boon&&h("p",{children:[Rt[t.boon.id]?.name,"：",Rt[t.boon.id]?.desc]}),h("div",{class:"label",children:"已共鸣的路石"}),a.map(({w:r,i:l,d:c})=>h("div",{class:"way",children:[h("strong",{children:r.name}),h("small",{children:c<12?"你在这里":`${Math.round(c)} 步之外`}),h("button",{type:"button",class:"btn",disabled:c<12,onClick:()=>{s.discover.travel(l)&&ws("map")},children:"前往"})]})),h("p",{class:"dim",children:a.length<2?"靠近路石即可与之共鸣。每个城镇与神龛都有一座。":"传送需要一点时间，且无法在战斗中启用。"}),n.length>0&&h(le,{children:[h("div",{class:"label",children:"已发现的地牢"}),n.map(r=>h("div",{class:"way",children:[h("strong",{children:r.name}),h("small",{children:[t.dungeons[r.key]?`已通关 ${t.dungeons[r.key].cleared} 次`:"尚未通关"," · ",Math.round(Math.hypot(r.x-e.x,r.z-e.z))," 步"]})]}))]})]})}function ru(){E.rev.value;const s=V(),e=s.player.char,t=e.journey;return h(Nt,{id:"journal",title:"日志",side:"left",children:[h("div",{class:"label",children:"悬赏"}),h("p",{children:t.bounty?`${s.bounties.title(t.bounty)}——${s.bounties.track(t.bounty)}`:"尚未领取。每个城镇的守望者都有一块悬赏板。"}),h("div",{class:"label",children:"待办"}),h("ul",{class:"todo",children:[h("li",{children:["变得更强：在",h("button",{type:"button",class:"link",onClick:()=>dt("skills"),children:"技能树"}),"中花费技能点，并穿上找到的装备。"]}),h("li",{children:"寻找其他城镇：每座城镇都有路石、铁匠、炼金师、守望者和你的仓库。"}),h("li",{children:"深入墓穴与洞窟。每个尽头都有一位墨缚者，还有一堆宝藏。"}),h("li",{children:["走遍每个国度，完成长路（",Object.keys(t.lands).length," / ",s.discover.totalCountries,"）。"]}),h("li",{children:"在角色面板中提高难度，获得更多经验与更好的战利品。"})]}),h("div",{class:"label",children:"已完成悬赏"}),h("p",{children:t.bountiesDone})]})}function lu(){const s=V(),e=s.camera,t=(o,n)=>h("button",{type:"button",class:"btn",onClick:()=>{n(),s.bus.emit("ui:click")},children:o}),a=document;return h(Nt,{id:"view",title:"外观",side:"right",children:[h("div",{class:"pair",children:[t("英雄背后",()=>Object.assign(e.goal,{pitch:Ls.behind[0],distance:Ls.behind[1]})),t("俯瞰",()=>Object.assign(e.goal,{pitch:Ls.above[0],distance:Ls.above[1]}))]}),h("div",{class:"pair",children:[t("向左转",()=>e.rotate(.5,0)),t("向右转",()=>e.rotate(-.5,0))]}),h("div",{class:"pair",children:[t("抬高视角",()=>e.rotate(0,.16)),t("降低视角",()=>e.rotate(0,-.16))]}),h("div",{class:"pair",children:[t("靠近",()=>e.zoom(.84)),t("拉远",()=>e.zoom(1.19))]}),document.fullscreenEnabled&&h("div",{class:"pair",children:t("开启或关闭全屏",()=>{(a.fullscreenElement?a.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})})}),h("p",{class:"dim",children:s.touch?"你也可以拖动画面转动视角，并用双指缩放。":"你也可以按住右键拖动，用 Q 和 E 转向，并用滚轮缩放。"})]})}const Or=["slot1","slot2","slot3","slot4","slot5","slot6"],cu=new Set(["stunChance","potency","pct","barrierPct","chill","slow","burn","bleed","poison","explodeCoef","zoneCoef","echo","crit","vulnChance","hasteSelf","falloff","implodeCoef"]),du=new Set(["duration","cooldown","stun","freeze","delay","vuln","burnDur","bleedDur","poisonDur","zoneDur","arm","barrierDur","slowDur"]),hu={basic:"基础",core:"核心",defensive:"防御",mobility:"机动",mastery:"精通",ultimate:"终极"},fu={physical:"物理",fire:"火焰",frost:"冰霜",storm:"风暴",poison:"毒素",shadow:"暗影"};function uu(s,e){const t=e??s.params;return s.desc.replace(/\{(\w+)\}/g,(a,o)=>{const n=t[o];return n===void 0?"?":o.startsWith("coef")?`${Math.round(n*100)}%`:cu.has(o)?`${Math.round(n*100)}%`:du.has(o)?`${+n.toFixed(1)}`:`${+n.toFixed(1)}`})}function pu(){E.rev.value;const s=V(),e=s.player,t=e.char,a=e.build.cls,o=bs(a),n=t.tree,i=Ta(n),r=Ca(t.level,t.bonusPoints),l=r-i,[c,d]=De(t.bar[0]??a.start[0]),p=o.nodes.get(c),u=Dl(o,n),f=()=>{e.dirty=!0,s.playerSystem.recompile(!0),s.bus.emit("tree:changed")},m=y=>{const k=ei(o,n,y,l);if(!k.ok){se(k.reason),s.bus.emit("deny");return}if(n[y]=it(n,y)+1,o.nodes.get(y).kind==="skill"&&n[y]===1&&!t.bar.includes(y)){const z=t.bar.indexOf(null);z>=0&&(t.bar[z]=y)}s.bus.emit("ui:click"),f()},g=y=>{const k=Hl(o,n,y,u);if(!k.ok){se(k.reason),s.bus.emit("deny");return}const _=Sn(t.level);if(t.gold<_){se(`退还一点技能点需要 ${_} 碎光。`),s.bus.emit("deny");return}t.gold-=_,n[y]=it(n,y)-1,n[y]<=0&&(delete n[y],t.bar=t.bar.map(z=>z===y?null:z)),f()},v=()=>{const y=Sn(t.level)*Math.max(0,i-a.start.length);fs("退还所有技能点？",`所有技能点都会退还给你${y?`，需要 ${y} 碎光`:""}，起始技能除外。你的技能栏只会保留这些起始技能。`,"全部退还",()=>{if(t.gold<y){se(`需要 ${y} 碎光。`);return}t.gold-=y;for(const k of Object.keys(n))delete n[k];for(const k of a.start)n[k]=1;t.bar=t.bar.map(k=>k&&n[k]?k:null),f()})},x=(y,k)=>{if(!it(n,k)){se("请先学会这个技能。"),s.bus.emit("deny");return}const _=t.bar.indexOf(k);_>=0&&(t.bar[_]=t.bar[y]),t.bar[y]=k,f()},b=y=>{y.key==="Enter"||y.key===" "||(y.key==="Backspace"||y.key==="-"?(y.preventDefault(),g(c)):y.key==="+"||y.key==="="?(y.preventDefault(),m(c)):/^[1-6]$/.test(y.key)&&p.kind==="skill"&&(y.preventDefault(),x(+y.key-1,c)))};return h("section",{class:"overlay plate skilltree",role:"dialog","aria-label":`${a.name}技能树`,onKeyDown:b,children:[h("header",{children:[h("h2",{children:[a.name,"技能"]}),h("div",{class:"head-actions",children:[h("span",{class:l>0?"points":"dim","aria-live":"polite",children:l>0?`${l} 点可分配`:`已分配 ${i} 点`}),h("button",{type:"button",class:"btn small",onClick:v,children:"全部退还"}),h("button",{type:"button",class:"x","aria-label":"关闭技能树",onClick:()=>ws("skills"),children:"×"})]})]}),h("div",{class:"tree-layout",children:[h("div",{class:"branches",children:Sa.map(y=>{const k=Jn(o,n,y.id),_=o.byCluster.get(y.id)??[],z=_.filter($=>o.nodes.get($).kind==="skill"),C=_.filter($=>["passive","key"].includes(o.nodes.get($).kind));return h("section",{class:`branch ${k?"open":"shut"}`,"aria-label":`${y.name}${k?"":`，上方需投入 ${y.req} 点方可解锁`}`,children:[h("h3",{children:[y.name,!k&&h("small",{children:[" · 上方还需 ",y.req-Qn(o,n,y.id)," 点解锁"]})]}),h("div",{class:"nodes",children:[z.map($=>h("div",{class:"skill-group",children:[h(Js,{node:o.nodes.get($),sel:c,onSel:d,onLearn:m,big:!0}),h("div",{class:"subs",children:[h(Js,{node:o.nodes.get(`${$}+`),sel:c,onSel:d,onLearn:m}),h(Js,{node:o.nodes.get(`${$}:a`),sel:c,onSel:d,onLearn:m}),h(Js,{node:o.nodes.get(`${$}:b`),sel:c,onSel:d,onLearn:m})]})]})),C.map($=>h(Js,{node:o.nodes.get($),sel:c,onSel:d,onLearn:m}))]})]})})}),h("aside",{class:"detail","aria-live":"polite",children:h(mu,{node:p,onLearn:m,onRefund:g,onAssign:x,left:l})})]})]})}function Js({node:s,sel:e,onSel:t,onLearn:a,big:o=!1}){const n=V(),i=n.player.char,r=bs(n.player.build.cls),l=it(i.tree,s.id),c=ei(r,i.tree,s.id,Ca(i.level,i.bonusPoints)-Ta(i.tree)).ok,d=s.skill?Qt(s.skill):null,p=d?$o(d.icon,d.element):Jt(s.icon,s.kind==="key"?"#d64634":"#e2bc82"),u=s.kind==="enhance"?"+":s.kind==="upgrade"?s.id.endsWith(":a")?"A":"B":"";return h("button",{type:"button",class:`node k-${s.kind} ${o?"big":""} ${l>0?"has":""} ${c?"can":""} ${e===s.id?"sel":""}`,"aria-label":`${s.name}，${s.kind==="skill"?"技能":s.kind==="key"?"关键被动":s.kind==="enhance"?"强化":s.kind==="upgrade"?"升级":"被动"}，等级 ${l} / ${s.max}${c?"，可学习":""}`,"aria-pressed":e===s.id,onClick:()=>{e===s.id&&c?a(s.id):t(s.id)},onDblClick:()=>a(s.id),onFocus:()=>t(s.id),children:[h(ts,{svg:p}),u&&h("span",{class:"tag",children:u}),s.max>1&&h("span",{class:"rank",children:[l,"/",s.max]})]})}function mu({node:s,onLearn:e,onRefund:t,onAssign:a,left:o}){const n=V(),i=n.player,r=i.char,l=bs(i.build.cls),c=it(r.tree,s.id),d=s.skill?Qt(s.skill):null,p=s.skill?i.build.skills.get(s.skill):null,u=ei(l,r.tree,s.id,o),f=Hl(l,r.tree,s.id,Dl(l,r.tree)),m=Sn(r.level);return h("div",{class:"node-detail",children:[h("h3",{children:s.name}),h("div",{class:"dim",children:[s.kind==="skill"&&d?`${hu[d.category]??d.category}技能 · ${fu[d.element]??d.element}`:s.kind==="enhance"?"强化":s.kind==="upgrade"?"升级（二选一）":s.kind==="key"?"关键被动（二选一）":"被动",s.max>1?` · 等级 ${c} / ${s.max}`:c?" · 已学会":""]}),d&&s.kind==="skill"?h(le,{children:[h("p",{children:uu(d,p?.params??null)}),h("div",{class:"sheet small",children:[p?.params.cost?h("div",{children:[h("span",{children:"消耗"}),p.params.cost," ",i.build.cls.resource.name]}):null,p?.params.generate||d.params.generate?h("div",{children:[h("span",{children:"获得"}),p?.params.generate??d.params.generate," ",i.build.cls.resource.name]}):null,p?.params.cooldown??d.params.cooldown?h("div",{children:[h("span",{children:"冷却"}),(p?.params.cooldown??d.params.cooldown).toFixed(1)," 秒"]}):null,p&&p.rank>c?h("div",{children:[h("span",{children:"等级"}),p.rank,"（装备提供 ",p.rank-c," 级）"]}):null]}),c<Il&&h("p",{class:"dim small",children:"每级：伤害提高 10%。"})]}):h("p",{children:s.desc}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn primary",disabled:!u.ok,onClick:()=>e(s.id),children:c?"再投一点":"学习"}),h("button",{type:"button",class:"btn",disabled:!f.ok,onClick:()=>t(s.id),children:["退还",m?` · ${m}`:""]})]}),!u.ok&&h("p",{class:"dim small",children:u.reason}),s.kind==="skill"&&c>0&&h(le,{children:[h("div",{class:"label",children:"放入技能栏"}),h("div",{class:"bar-slots",children:Array.from({length:ps},(g,v)=>{const x=r.bar[v],b=x?Qt(x):null;return h("button",{type:"button",class:`btn slotpick ${x===s.id?"on":""}`,"aria-label":`槽位 ${v+1}（${ft(Or[v])}）：${b?b.name:"空"}`,onClick:()=>a(v,s.id),children:[h("b",{children:ft(Or[v])}),h("span",{children:b?b.name:"—"})]})})})]})]})}const gu=[["gameplay","玩法"],["access","无障碍"],["audio","音频"],["controls","操作"],["graphics","画面"],["data","存档"]],vu={Movement:"移动",Combat:"战斗",Camera:"镜头",Interface:"界面"},yu={common:"普通",magic:"魔法",rare:"稀有",legendary:"传奇",unique:"独特"};function bu(s){const e=ms.value,[t,a]=De("gameplay"),o=i=>ls(i);return h("section",{class:"overlay plate settings",role:"dialog","aria-label":"设置",children:[h("header",{children:[h("h2",{children:"设置"}),h("div",{class:"head-actions",children:h("button",{type:"button",class:"x","aria-label":"关闭设置",onClick:()=>s.onClose?s.onClose():ws("settings"),children:"×"})})]}),h("div",{class:"settings-layout",children:[h(Ef,{tabs:gu,value:t,onChange:a,label:"设置分类"}),h("div",{class:"settings-body",role:"tabpanel",children:[t==="gameplay"&&h(le,{children:[h(Ce,{label:"走过装备即可拾取",hint:"关闭时，点击装备拾取。碎光、药剂与材料始终自动拾取。",value:e.autoPickup,onChange:i=>o({autoPickup:i})}),h(Ce,{label:"持续攻击已点选的生物",hint:"关闭时，每次点击只攻击一次。",value:e.autoAttack,onChange:i=>o({autoAttack:i})}),h(Ce,{label:"打开菜单时暂停游戏",hint:"暂停菜单与设置始终会暂停游戏。",value:e.pauseOnMenu,onChange:i=>o({pauseOnMenu:i})}),h(Ce,{label:"出售或丢弃贵重物品前询问",value:e.confirmValuable,onChange:i=>o({confirmValuable:i})}),h(pt,{label:"伤害数字",value:e.damageNumbers,options:[["all","全部"],["crits","仅暴击"],["off","关闭"]],onChange:i=>o({damageNumbers:i})}),h(Le,{label:"伤害数字大小",value:e.damageNumberScale,min:.75,max:1.6,step:.05,onChange:i=>o({damageNumberScale:i})}),h(pt,{label:"生物生命条",hint:"生物头顶何时显示名称与生命值。",value:e.enemyBars,options:[["always","始终"],["combat","战斗中"],["off","仅精英"]],onChange:i=>o({enemyBars:i})}),h(pt,{label:"为地面战利品加标签",hint:"按住 Alt（或右摇杆）可为所有物品加标签。",value:e.lootLabels,options:[["all","全部"],["magic","魔法及以上"],["rare","稀有及以上"],["legendary","仅传奇"]],onChange:i=>o({lootLabels:i})}),h(Le,{label:"瞄准辅助",hint:"无光标施放技能时，技能朝向你面对生物的转向强度。",value:e.aimAssist,min:0,max:1,step:.05,onChange:i=>o({aimAssist:i})})]}),t==="access"&&h(le,{children:[h("h3",{children:"视觉"}),h(Le,{label:"界面大小",value:e.uiScale,min:.8,max:1.5,step:.05,onChange:i=>o({uiScale:i})}),h(Le,{label:"文字大小",hint:"面板、提示框与消息中的文字。",value:e.textScale,min:.9,max:1.6,step:.05,onChange:i=>o({textScale:i})}),h(pt,{label:"字体",hint:"Atkinson Hyperlegible 专为一眼易辨而设计。",value:e.font,options:[["hand","手写体"],["legible","Atkinson Hyperlegible"]],onChange:i=>o({font:i})}),h(Ce,{label:"高对比度界面",hint:"纯白底板与黑色文字。",value:e.highContrast,onChange:i=>o({highContrast:i})}),h(pt,{label:"色觉",hint:"改变稀有度与警告的颜色。稀有度也会始终以文字写明。",value:e.colorVision,options:[["none","常规"],["protanopia","红色盲"],["deuteranopia","绿色盲"],["tritanopia","蓝黄色盲"]],onChange:i=>o({colorVision:i})}),h("div",{class:"rarity-key",children:Object.entries(ys[e.colorVision]).map(([i,r])=>h("span",{style:{color:r},children:yu[i]??i}))}),h(pt,{label:"地面警告颜色",value:e.dangerColor,options:[["mustard","芥末黄"],["magenta","洋红"],["white","白色"]],onChange:i=>o({dangerColor:i})}),h(Le,{label:"界面不透明度",value:e.hudOpacity,min:.5,max:1,step:.05,onChange:i=>o({hudOpacity:i})}),h("h3",{children:"动态与闪烁"}),h(pt,{label:"减少动态效果",hint:"默认跟随设备设置，也可自行选择。",value:e.reducedMotion,options:[["system","跟随设备"],["on","开启"],["off","关闭"]],onChange:i=>o({reducedMotion:i})}),h(Le,{label:"屏幕震动",value:e.screenShake,min:0,max:1,step:.05,onChange:i=>o({screenShake:i})}),h(Ce,{label:"命中时令世界短暂凝滞",hint:"几百分之一秒的打击停顿。",value:e.hitStop,onChange:i=>o({hitStop:i})}),h(Ce,{label:"生物受击时闪烁",value:e.flashes,onChange:i=>o({flashes:i})}),h(Ce,{label:"稳定铅笔线条",hint:"排线通常每秒重绘六次，如手绘电影。开启后保持静止。",value:e.steadyLines,onChange:i=>o({steadyLines:i})}),h(Ce,{label:"平滑人物",hint:"人物通常每秒绘制十二次，如手绘动画。开启后逐帧绘制。",value:e.smoothFigures,onChange:i=>o({smoothFigures:i})}),h("h3",{children:"听觉"}),h(Ce,{label:"声音字幕",hint:"重要声音会连同来源方向写入消息日志。",value:e.captions,onChange:i=>o({captions:i})}),h(Ce,{label:"屏幕外攻击箭头",value:e.threatIndicators,onChange:i=>o({threatIndicators:i})}),h(Ce,{label:"单声道",value:e.monoAudio,onChange:i=>o({monoAudio:i})}),h("h3",{children:"节奏"}),h(Le,{label:"游戏速度",hint:"放慢一切，包括战斗。",value:e.gameSpeed,min:.5,max:1,step:.05,onChange:i=>o({gameSpeed:i})}),h(Le,{label:"延长预警",hint:"生物出手前的蓄力时间。",value:e.telegraphScale,min:1,max:1.8,step:.05,onChange:i=>o({telegraphScale:i}),fmt:i=>`×${i.toFixed(2)}`}),h(Le,{label:"消息停留时间",value:e.toastSeconds,min:1,max:3,step:.25,onChange:i=>o({toastSeconds:i}),fmt:i=>`×${i.toFixed(2)}`})]}),t==="audio"&&h(le,{children:[h(Le,{label:"总音量",value:e.volMaster,min:0,max:1,step:.05,onChange:i=>o({volMaster:i})}),h(Le,{label:"音乐",value:e.volMusic,min:0,max:1,step:.05,onChange:i=>o({volMusic:i})}),h(Le,{label:"音效",value:e.volSfx,min:0,max:1,step:.05,onChange:i=>o({volSfx:i})}),h(Le,{label:"环境音",hint:"风声、水声、鸟鸣与虫鸣。",value:e.volAmbience,min:0,max:1,step:.05,onChange:i=>o({volAmbience:i})}),h(Le,{label:"界面音效",value:e.volUi,min:0,max:1,step:.05,onChange:i=>o({volUi:i})}),h(Ce,{label:"游戏隐藏时静音",value:e.muteUnfocused,onChange:i=>o({muteUnfocused:i})})]}),t==="controls"&&h(xu,{}),t==="graphics"&&h(le,{children:[h(pt,{label:"绘制质量",hint:"自动：以你的设备能保持流畅的精度绘制。",value:e.quality,options:[["auto","自动"],["high","精细"],["low","轻量"]],onChange:i=>o({quality:i})}),h(pt,{label:"帧率上限",value:e.fpsCap,options:[[0,"不限"],[60,"60"],[30,"30"]],onChange:i=>o({fpsCap:i})}),h(Ce,{label:"显示帧率",value:e.showFps,onChange:i=>o({showFps:i})})]}),t==="data"&&h(wu,{store:s.store,account:s.account})]})]})]})}function xu(){const s=ms.value,e=V(),[t,a]=De(null),o=(i,r)=>{a(`${i}:${r}`),e.input.captureNext((l,c)=>{if(a(null),l==="Escape")return;const d={...s.keys},p={...s.pad};if(r==="pad"){if(c!=="pad"){se("请按下手柄上的按钮。");return}for(const u of jo)p[u]===l&&u!==i&&Vt[u].group!=="Interface"&&(p[u]=null);p[i]=l}else{if(c!=="key"){se("请按下键盘按键或鼠标键。");return}if(l.startsWith("Mouse")&&!("mouse"in Vt[i])){se("该操作需要键盘按键。");return}for(const f of jo){const m=d[f];f!==i&&(m[0]===l||m[1]===l)&&(d[f]=[m[0]===l?null:m[0],m[1]===l?null:m[1]],Se("已调整",`${na(l)} 不再用于“${Vt[f].label}”。`))}const u=d[i];d[i]=r===0?[l,u[1]]:[u[0],l]}ls({keys:d,pad:p})})};return h(le,{children:[h("p",{class:"dim",children:"选择一个按键栏，然后按下要绑定的键盘按键、鼠标键或手柄按钮。按 Esc 保持原样。"}),["Movement","Combat","Camera","Interface"].map(i=>h("div",{class:"bindings",children:[h("h3",{children:vu[i]??i}),jo.filter(r=>Vt[r].group===i).map(r=>h("div",{class:"binding",children:[h("span",{children:Vt[r].label}),[0,1].map(l=>h("button",{type:"button",class:`key ${t===`${r}:${l}`?"wait":""}`,onClick:()=>o(r,l),"aria-label":`${Vt[r].label}，${l?"第二个":"第一个"}按键：${na(s.keys[r][l])||"无"}`,children:t===`${r}:${l}`?"请按……":na(s.keys[r][l])||"—"})),h("button",{type:"button",class:`key pad ${t===`${r}:pad`?"wait":""}`,onClick:()=>o(r,"pad"),"aria-label":`${Vt[r].label}，手柄：${po(s.pad[r])||"无"}`,children:t===`${r}:pad`?"请按……":po(s.pad[r])||"—"})]}))]})),h("div",{class:"row",children:h("button",{type:"button",class:"btn",onClick:()=>ls({keys:Gn,pad:Yn}),children:"恢复全部默认操作"})}),h("h3",{children:"镜头"}),h(Le,{label:"转向速度",value:s.camSensitivity,min:.3,max:2.5,step:.05,onChange:i=>ls({camSensitivity:i}),fmt:i=>`×${i.toFixed(2)}`}),h(Ce,{label:"反向水平转向",value:s.invertCamX,onChange:i=>ls({invertCamX:i})}),h(Ce,{label:"反向垂直转向",value:s.invertCamY,onChange:i=>ls({invertCamY:i})}),h(Ce,{label:"手柄震动",value:s.vibration,onChange:i=>ls({vibration:i})})]})}function wu({store:s,account:e}){return!s||!e?h("p",{class:"dim",children:"存档可在标题画面管理。"}):h(le,{children:[h("p",{children:"你的英雄与仓库保存在此浏览器中。留一份副本，或将它们移到其他浏览器或设备。"}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>{const o=new Blob([s.exportAll(e)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(o),n.download=`brushwild-save-${new Date().toISOString().slice(0,10)}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)},children:"将副本保存到文件"}),h("label",{class:"btn file",children:["从文件载入",h("input",{type:"file",accept:"application/json,.json",onChange:o=>{const n=o.currentTarget.files?.[0];n&&n.text().then(i=>{fs("替换你的存档？","这里的所有英雄与仓库都会被文件中的内容替换。","替换",()=>{s.importAll(i)?(Se("存档已载入","正在重新载入……"),setTimeout(()=>location.reload(),900)):se("该文件不是 Brushwild 存档。")},!0)})}})]})]}),s.failed&&h("p",{class:"bad",children:"此浏览器拒绝保存（可能是隐私窗口，或存储空间已满）。请将副本保存在文件中。"})]})}const Br={warden:{tunic:0,hair:0},emberwright:{tunic:1,hair:1},strider:{tunic:2,hair:2},cyborg:{tunic:5,hair:2}},ku=Object.fromEntries(Object.values(pe).filter(s=>s.kind==="weapon"&&s.type).map(s=>[s.type,s.name]));function _u({session:s}){E.heroes.value;const e=s.heroes(),t=St(null);Qe(()=>{t.current?.focus({preventScroll:!0})},[]);const a=e[0];return h("div",{id:"title",children:h("div",{class:"title-card",children:[h("h1",{children:"Brushwild"}),h("p",{class:"tag",children:"以钢笔与彩铅绘成的开放世界"}),h("div",{class:"title-actions",children:[a?h("button",{ref:t,type:"button",class:"primary",onClick:()=>s.play(a.id),children:["继续 · ",a.name,"，",a.level," 级 ",Ne[a.classId].name]}):h("button",{ref:t,type:"button",class:"primary",onClick:()=>E.screen.value="create",children:"踏上旅途"}),e.length>0&&h("button",{type:"button",onClick:()=>E.screen.value="heroes",children:"选择英雄"}),e.length>0&&h("button",{type:"button",onClick:()=>E.screen.value="create",children:"新建英雄"}),h("button",{type:"button",onClick:()=>dt("settings"),children:"设置"})]}),h("p",{class:"keys",children:V().touch?"轻触移动与战斗 · 摇杆行走 · 拖动画面转动视角":"点击移动与战斗 · WASD 行走 · 空格闪避 · 1–4 与右键施放技能"})]})})}function Mu({session:s}){E.heroes.value;const e=s.heroes();return h("div",{id:"title",children:h("section",{class:"title-card heroes",role:"dialog","aria-label":"选择英雄",children:[h("h2",{children:"你的英雄"}),h("ul",{class:"hero-list",children:e.map(t=>h("li",{class:"hero",children:[h("button",{type:"button",class:"hero-play",onClick:()=>s.play(t.id),children:[h("strong",{children:t.name}),h("span",{children:["等级 ",t.level," ",Ne[t.classId].name," · ",vt[t.difficulty]?.name??"普通"," · ",Math.floor(t.played/3600)," 小时 ",Math.floor(t.played/60)%60," 分"]})]}),h("button",{type:"button",class:"btn danger small","aria-label":`与 ${t.name} 告别`,onClick:()=>fs(`让 ${t.name} 离开？`,`${t.name}（等级 ${t.level}）与所携一切将永久消失。仓库会保留。`,"确认告别",()=>s.remove(t.id),!0),children:"告别"})]}))}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>E.screen.value="title",children:"返回"}),h("button",{type:"button",class:"btn primary",onClick:()=>E.screen.value="create",children:"新建英雄"})]})]})})}function zu({session:s}){const[e,t]=De("warden"),[a,o]=De(Br.warden),[n,i]=De(""),[r,l]=De("normal"),c=Ne[e];Qe(()=>{s.preview(e,a)},[e,a.tunic,a.hair]),Qe(()=>()=>s.endPreview(),[]);const d=u=>{t(u),o(Br[u])},p=()=>{E.screen.value=s.heroes().length?"heroes":"title"};return h("div",{id:"title",class:"side",children:h("section",{class:"title-card create",role:"dialog","aria-label":"新建英雄",children:[h("h2",{children:"新建英雄"}),h("div",{class:"classes",role:"radiogroup","aria-label":"职业",children:Pl.map(u=>h("button",{type:"button",role:"radio","aria-checked":u.id===e,class:`class-card ${u.id===e?"on":""}`,onClick:()=>d(u.id),children:[h(ui,{class:"class-art",deps:u.id,paint:f=>Tf(u.id,f)}),h("strong",{children:[u.name,u.startLevel?h("em",{class:"class-level",children:[u.startLevel," 级"]}):null]}),h("small",{children:u.tagline}),h("span",{class:"class-skills",children:u.start.map(f=>{const m=Qt(f);return h(ts,{svg:$o(m.icon,m.element)})})})]}))}),h("p",{class:"about",children:c.about}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"倚重"}),oo[c.primary].name]}),h("div",{children:[h("span",{children:"战斗资源"}),c.resource.name]}),h("div",{children:[h("span",{children:"武器"}),c.weapons.map(u=>ku[u]??u).join("、")]}),c.startLevel?h("div",{children:[h("span",{children:"起始等级"}),c.startLevel," 级，所有技能已满级"]}):h("div",{children:[h("span",{children:"起始技能"}),c.start.map(u=>Qt(u).name).join("与")]})]}),h(jr,{label:e==="emberwright"?"长袍":e==="cyborg"?"装甲":"外衣",list:Tn,value:a.tunic,onPick:u=>o({...a,tunic:u})}),e!=="cyborg"&&h(jr,{label:"发型",list:Cn,value:a.hair,onPick:u=>o({...a,hair:u})}),h("label",{class:"name-field",children:[h("span",{children:"名字"}),h("input",{type:"text",maxLength:20,value:n,placeholder:c.heroName??c.name,onInput:u=>i(u.currentTarget.value)})]}),h(pt,{label:"难度",hint:vt[r].desc+"之后可在城镇中更改。",value:r,options:Object.entries(vt).filter(([u])=>u!=="nightmare").map(([u,f])=>[u,f.name]),onChange:l}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:p,children:"返回"}),h("button",{type:"button",class:"btn primary",onClick:()=>s.create(e,n,r,a),children:"开始冒险"})]})]})})}function jr({label:s,list:e,value:t,onPick:a}){return h("div",{class:"swatches",role:"radiogroup","aria-label":s,children:[h("span",{children:s}),e.map((o,n)=>h("button",{type:"button",role:"radio","aria-checked":n===t,"aria-label":o.name,title:o.name,class:`swatch ${n===t?"on":""}`,style:{background:`rgb(${o.rgb.join(",")})`},onClick:()=>a(n)}))]})}function Pu({session:s}){const e=St(null);return Qe(()=>{e.current?.focus()},[]),h("section",{class:"overlay plate menu",role:"dialog","aria-label":"菜单",children:[h("h2",{children:"已暂停"}),h("button",{ref:e,type:"button",class:"btn primary",onClick:()=>js(),children:"继续游戏"}),h("button",{type:"button",class:"btn",onClick:()=>dt("skills"),children:"技能树"}),h("button",{type:"button",class:"btn",onClick:()=>dt("settings"),children:"设置"}),h("button",{type:"button",class:"btn",onClick:()=>dt("help"),children:"玩法说明"}),h("button",{type:"button",class:"btn",onClick:()=>{js(),V().bus.emit("guide:restart")},children:"重看新手步骤"}),h("button",{type:"button",class:"btn",onClick:()=>s.quitToTitle(),children:"保存并返回标题"})]})}function Su(){const s=V(),e=ft,t=s.touch?[["摇杆","左手拇指控制行走。轻推半程即可缓步走。"],["轻触","轻触画面走到某处，攻击生物或与镇民交谈。"],["大按钮","对最近的生物使用第一个技能、交谈或开门。按住可持续战斗。"],["圆形按钮","你的其他技能、一瓶药剂与闪避。"],["拖动 / 双指缩放","转动、俯仰并缩放视角。"]]:[["左键单击",`行走；点击生物，用第一个技能（${e("slot1")}）攻击它。`],[`${e("slot2")}，${e("slot3")}–${e("slot6")}`,"你的其他技能。会朝目标或光标方向施放。"],[e("evade"),"闪避：快速翻滚，期间不会受到伤害。每位英雄都会。"],[e("potion"),"喝下药剂。路石会补满药剂。"],[e("interact"),"攻击最近的生物、交谈或开门。"],["W A S D","用键盘行走。"],[`${e("standStill")} + 单击`,"不移动，向指定位置攻击。"],["右键拖动、Q / E、滚轮","转动、俯仰与缩放视角。"],[`${e("inventory")} · ${e("character")} · ${e("skills")}`,"背包、角色面板、技能树。"],[`${e("map")} · ${e("journal")} · Esc`,"地图与路石、日志、菜单。"],[e("showLabels"),"按住以标记地面上所有物品，并在提示框中查看每条词缀的可能范围。"]];return h("section",{class:"overlay plate help",role:"dialog","aria-label":"玩法说明",children:[h("header",{children:[h("h2",{children:"玩法说明"}),h("div",{class:"head-actions",children:h("button",{type:"button",class:"x","aria-label":"关闭",onClick:()=>ws("help"),children:"×"})})]}),h("div",{class:"body",children:[h("div",{class:"keys-list",children:t.map(([a,o])=>h(le,{children:[h("kbd",{children:a}),h("span",{children:o})]}))}),h("p",{class:"dim",children:"每升一级都会获得一点技能点，用于技能树。基础技能积攒资源，核心技能消耗资源。每个技能都可强化，再以两种方式之一升级。"}),h("p",{class:"dim",children:"装备分为五种稀有度：普通、魔法、稀有、传奇（自带独特之力）与独特。可在提示框中比较；铁匠会拆解你不要的装备，并为保留的装备附魔。"}),h("p",{class:"dim",children:"地面上的芥末色网状标记表示那里即将受到攻击：走出去，或闪避穿过。离炉湾越远，荒野越强；墓穴与洞窟中藏着墨缚者与宝藏。"})]})]})}const Tu=rc(()=>{const s=St(null),e=St(null);return Qe(()=>{const t=V(),a=new Gf(t,s.current,e.current);return t.bus.on("frame",o=>{E.screen.value==="game"&&a.update(o)})},[]),h(le,{children:[h("div",{id:"plates",ref:s,"aria-hidden":"true"}),h("div",{id:"floaters",ref:e,"aria-hidden":"true"})]})},()=>!0),Cu=rc(()=>{const s=St(null);return Qe(()=>Wf(V(),s.current),[]),h("div",{id:"stick",ref:s,"aria-hidden":"true",children:h("div",{class:"base",children:h("div",{class:"nub"})})})},()=>!0);function Eu({session:s,store:e,account:t}){const a=E.screen.value,o=E.open.value,n=r=>o.includes(r),i=a==="game";return h(le,{children:[h("div",{id:"ui",children:[h(Tu,{}),h(Cu,{}),i&&h(Vf,{})]}),h("div",{id:"panels",children:[i&&n("character")&&h(eu,{}),i&&n("journal")&&h(ru,{}),i&&n("vendor")&&h(tu,{}),i&&n("stash")&&h(ou,{}),i&&n("bounty")&&h(nu,{}),i&&n("inventory")&&h(Qf,{}),i&&n("map")&&h(iu,{}),i&&n("view")&&h(lu,{}),i&&n("skills")&&h(pu,{}),i&&n("menu")&&h(Pu,{session:s}),i&&n("help")&&h(Su,{}),n("settings")&&h(bu,{store:e,account:t})]}),a==="title"&&!n("settings")&&h(_u,{session:s}),a==="heroes"&&h(Mu,{session:s}),a==="create"&&h(zu,{session:s}),h(Cf,{}),h(Af,{})]})}const Au='button:not(:disabled), input, select, [tabindex="0"]',qu=.18;function Lu(s){let e=0,t="";s.bus.on("frame",a=>{if(!(E.screen.value!=="game"||E.open.value.length>0||!!E.confirm.value)||s.input.lastDevice!=="pad")return;const n=s.input.padPressed,i=s.input.padHeld,r=s.input.padLeft;let l="";i.has("Up")||r.y>.6?l="up":i.has("Down")||r.y<-.6?l="down":i.has("Left")||r.x<-.6?l="left":(i.has("Right")||r.x>.6)&&(l="right"),l&&(l!==t||(e+=a)>qu)&&(e=0,Ru(l)),l||(e=0),t=l;const c=document.activeElement;if(n.has("A")&&c&&c!==document.body&&c.click(),n.has("B")&&(E.confirm.value?E.confirm.value=null:E.open.value.length&&js()),n.has("RB")||n.has("LB")){const d=[...document.querySelectorAll('[role="tab"]')],p=d.findIndex(f=>f.getAttribute("aria-selected")==="true"),u=d[(p+(n.has("RB")?1:-1)+d.length)%d.length];u?.click(),u?.focus()}})}function Ru(s){const t=[...(document.querySelector(".scrim")??document.querySelector(".overlay")??document.querySelector("#panels .panel, #title")??document.body).querySelectorAll(Au)].filter(c=>c.offsetParent!==null);if(!t.length)return;const a=document.activeElement;if(!a||!t.includes(a)){t[0].focus();return}const o=a.getBoundingClientRect(),n=o.left+o.width/2,i=o.top+o.height/2;let r=null,l=1e9;for(const c of t){if(c===a)continue;const d=c.getBoundingClientRect(),p=d.left+d.width/2,u=d.top+d.height/2,f=p-n,m=u-i,g=s==="up"?-m:s==="down"?m:s==="left"?-f:f,v=Math.abs(s==="up"||s==="down"?f:m);if(g<=2)continue;const x=g+v*2.2;x<l&&(l=x,r=c)}r?.focus(),r?.scrollIntoView({block:"nearest"})}const un=document.getElementById("view");function $u(s){console.error(s);const e=document.getElementById("fatal");e.hidden=!1,e.querySelector("p").textContent=String(s?.message||s)}try{let s=function(){r.resize();const f=document.getElementById("map-ring"),m=un.getBoundingClientRect();if(!f){r.renderer.minimap.rect=[0,0,0,0];return}const g=f.getBoundingClientRect(),v=E.screen.value==="game";r.renderer.minimap.rect=[g.left-m.left+g.width/2,g.top-m.top+g.height/2,v?g.width/2-3:0,.62*Math.max(1,150/Math.max(g.width,1))]};const e=S0(),t=new bh,a=t.loadAccount(),o=new URLSearchParams(location.search).has("new");o&&history.replaceState(null,"",location.pathname+location.hash);const n=a.heroes[0],i=n&&t.loadCharacter(n)||$s("warden","旅人",a.seed),r=new ph(un,{seed:a.seed,touch:Nc.touch,settings:e,char:i,persist:f=>t.saveCharacter(f,a),stash:a.stash,persistAccount:()=>t.saveAccount(a)});window.__game=r,Lh(e,r),Fh(r);const l=()=>{Object.assign(r.camera.goal,{pitch:.3,distance:32}),Object.assign(r.camera,{pitch:.3,distance:32}),r.look.fadeGoal=1};let c=!1,d=0;const p=f=>{c=!1,r.camera.shift=0,r.camera.portrait=!1,r.loadCharacter(f),js(),document.body.classList.remove("titled"),E.screen.value="game",r.begin();const[m,g]=f.view??[Ls.behind[0],Ls.behind[1]*(r.touch?.9:1)];Object.assign(r.camera.goal,{pitch:m,distance:g}),r.player.yaw=Math.PI-r.camera.goal.yaw,setTimeout(s,30),t.failed&&Se("此浏览器无法保存你的旅程","可能是隐私窗口，或存储已满。可在“设置 › 存档”中导出备份文件。",6)};Dc(Ns(Eu,{session:{heroes:()=>t.summaries(a),play(f){const m=t.loadCharacter(f);m&&p(m)},create(f,m,g,v){const x=$s(f,m,Date.now()^a.seed);x.difficulty=g,x.look=v,t.saveCharacter(x,a),E.heroes.value++,p(x)},remove(f){t.deleteCharacter(f,a),E.heroes.value++},preview(f,m){const g=$s(f,Ne[f].name,a.seed);g.look=m,g.pos={x:0,z:4.2},r.loadCharacter(g);const v=5.2;Object.assign(r.camera.goal,{pitch:.16,distance:v,yaw:0}),c||Object.assign(r.camera,{yaw:0,pitch:.3,distance:9}),r.camera.portrait=!0;const x=innerWidth,b=innerHeight,y=Math.min(64,Math.max(16,x*.04))+Math.min(540,x-32),k=x>=760?((y+x)/2-x/2)/(x/2):0;r.camera.shift=k*v*Math.tan(17*Math.PI/180)*(x/b),c=!0,d=1.4},endPreview(){if(!c||r.started)return;c=!1,r.camera.shift=0,r.camera.portrait=!1;const f=a.heroes[0],m=f&&t.loadCharacter(f);r.loadCharacter(m||$s("warden","旅人",a.seed)),l()},quitToTitle(){r.save(),js(),r.started=!1,r.paused=!0,document.body.classList.add("titled"),E.screen.value="title",E.heroes.value++,l()}},store:t,account:a}),document.getElementById("app")),(o||!a.heroes.length)&&(E.screen.value=o?"create":"title"),l(),r.bus.on("frame",f=>{r.started||!r.paused||(c?(r.player.yaw=-r.camera.yaw+.5*Math.sin(r.time*.5),d=Math.max(0,d-f),r.player.face=d>0?ze.joy:ze.content):r.reducedMotion||(r.camera.goal.yaw+=f*.06))}),r.bus.on("begin",()=>document.body.classList.remove("titled")),Yf(r,()=>{r.resize(),E.rev.value++}),Lu(r),addEventListener("resize",s),new ResizeObserver(s).observe(un),r.bus.on("frame",()=>{E.frame.value%30===0&&s()}),Ac(()=>import("./audio-rbqRBAmM.js"),[],import.meta.url).then(f=>{f.createAudio(r),Rh(r)}).catch(f=>console.warn("Audio unavailable:",f)),r.start()}catch(s){$u(s)}
//# sourceMappingURL=index-8qtq5PLi.js.map
