import{S as Ce,i as Be,s as Te,_ as Le,O as I,h as u,d as ae,t as J,a as O,I as G,Q as we,R as Re,C as Se,a1 as De,D as Qe,l as d,n as a,m as ne,u as c,A as y,v as k,c as ie,w as h,p as oe,J as Ue,k as N,o as je,$ as qe}from"./index-AwDO6gcB.js";import{F as Ee}from"./FieldsQueryParam-esuBi-9Z.js";function ye(n,s,l){const o=n.slice();return o[8]=s[l],o}function Me(n,s,l){const o=n.slice();return o[8]=s[l],o}function Ae(n,s){let l,o=s[8].code+"",p,b,i,f;function m(){return s[6](s[8])}return{key:n,first:null,c(){l=c("button"),p=y(o),b=k(),h(l,"class","tab-item"),N(l,"active",s[1]===s[8].code),this.first=l},m(v,$){d(v,l,$),a(l,p),a(l,b),i||(f=je(l,"click",m),i=!0)},p(v,$){s=v,$&4&&o!==(o=s[8].code+"")&&G(p,o),$&6&&N(l,"active",s[1]===s[8].code)},d(v){v&&u(l),i=!1,f()}}}function Pe(n,s){let l,o,p,b;return o=new qe({props:{content:s[8].body}}),{key:n,first:null,c(){l=c("div"),ie(o.$$.fragment),p=k(),h(l,"class","tab-item"),N(l,"active",s[1]===s[8].code),this.first=l},m(i,f){d(i,l,f),ne(o,l,null),a(l,p),b=!0},p(i,f){s=i;const m={};f&4&&(m.content=s[8].body),o.$set(m),(!b||f&6)&&N(l,"active",s[1]===s[8].code)},i(i){b||(O(o.$$.fragment,i),b=!0)},o(i){J(o.$$.fragment,i),b=!1},d(i){i&&u(l),ae(o)}}}function Fe(n){var ke,ge;let s,l,o=n[0].name+"",p,b,i,f,m,v,$,g=n[0].name+"",z,ce,K,M,V,L,W,A,q,re,E,R,ue,X,F=n[0].name+"",Y,de,Z,S,x,P,ee,fe,te,T,le,D,se,C,Q,w=[],me=new Map,pe,U,_=[],be=new Map,B;M=new Le({props:{js:`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${n[3]}');

        ...

        const result = await pb.collection('${(ke=n[0])==null?void 0:ke.name}').listAuthMethods();
    `,dart:`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${n[3]}');

        ...

        final result = await pb.collection('${(ge=n[0])==null?void 0:ge.name}').listAuthMethods();
    `}}),T=new Ee({});let H=I(n[2]);const he=e=>e[8].code;for(let e=0;e<H.length;e+=1){let t=Me(n,H,e),r=he(t);me.set(r,w[e]=Ae(r,t))}let j=I(n[2]);const _e=e=>e[8].code;for(let e=0;e<j.length;e+=1){let t=ye(n,j,e),r=_e(t);be.set(r,_[e]=Pe(r,t))}return{c(){s=c("h3"),l=y("List auth methods ("),p=y(o),b=y(")"),i=k(),f=c("div"),m=c("p"),v=y("Returns a public list with all allowed "),$=c("strong"),z=y(g),ce=y(" authentication methods."),K=k(),ie(M.$$.fragment),V=k(),L=c("h6"),L.textContent="API details",W=k(),A=c("div"),q=c("strong"),q.textContent="GET",re=k(),E=c("div"),R=c("p"),ue=y("/api/collections/"),X=c("strong"),Y=y(F),de=y("/auth-methods"),Z=k(),S=c("div"),S.textContent="Query parameters",x=k(),P=c("table"),ee=c("thead"),ee.innerHTML='<tr><th>Param</th> <th>Type</th> <th width="50%">Description</th></tr>',fe=k(),te=c("tbody"),ie(T.$$.fragment),le=k(),D=c("div"),D.textContent="Responses",se=k(),C=c("div"),Q=c("div");for(let e=0;e<w.length;e+=1)w[e].c();pe=k(),U=c("div");for(let e=0;e<_.length;e+=1)_[e].c();h(s,"class","m-b-sm"),h(f,"class","content txt-lg m-b-sm"),h(L,"class","m-b-xs"),h(q,"class","label label-primary"),h(E,"class","content"),h(A,"class","alert alert-info"),h(S,"class","section-title"),h(P,"class","table-compact table-border m-b-base"),h(D,"class","section-title"),h(Q,"class","tabs-header compact combined left"),h(U,"class","tabs-content"),h(C,"class","tabs")},m(e,t){d(e,s,t),a(s,l),a(s,p),a(s,b),d(e,i,t),d(e,f,t),a(f,m),a(m,v),a(m,$),a($,z),a(m,ce),d(e,K,t),ne(M,e,t),d(e,V,t),d(e,L,t),d(e,W,t),d(e,A,t),a(A,q),a(A,re),a(A,E),a(E,R),a(R,ue),a(R,X),a(X,Y),a(R,de),d(e,Z,t),d(e,S,t),d(e,x,t),d(e,P,t),a(P,ee),a(P,fe),a(P,te),ne(T,te,null),d(e,le,t),d(e,D,t),d(e,se,t),d(e,C,t),a(C,Q);for(let r=0;r<w.length;r+=1)w[r]&&w[r].m(Q,null);a(C,pe),a(C,U);for(let r=0;r<_.length;r+=1)_[r]&&_[r].m(U,null);B=!0},p(e,[t]){var ve,$e;(!B||t&1)&&o!==(o=e[0].name+"")&&G(p,o),(!B||t&1)&&g!==(g=e[0].name+"")&&G(z,g);const r={};t&9&&(r.js=`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${e[3]}');

        ...

        const result = await pb.collection('${(ve=e[0])==null?void 0:ve.name}').listAuthMethods();
    `),t&9&&(r.dart=`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${e[3]}');

        ...

        final result = await pb.collection('${($e=e[0])==null?void 0:$e.name}').listAuthMethods();
    `),M.$set(r),(!B||t&1)&&F!==(F=e[0].name+"")&&G(Y,F),t&6&&(H=I(e[2]),w=we(w,t,he,1,e,H,me,Q,Re,Ae,null,Me)),t&6&&(j=I(e[2]),Se(),_=we(_,t,_e,1,e,j,be,U,De,Pe,null,ye),Qe())},i(e){if(!B){O(M.$$.fragment,e),O(T.$$.fragment,e);for(let t=0;t<j.length;t+=1)O(_[t]);B=!0}},o(e){J(M.$$.fragment,e),J(T.$$.fragment,e);for(let t=0;t<_.length;t+=1)J(_[t]);B=!1},d(e){e&&(u(s),u(i),u(f),u(K),u(V),u(L),u(W),u(A),u(Z),u(S),u(x),u(P),u(le),u(D),u(se),u(C)),ae(M,e),ae(T);for(let t=0;t<w.length;t+=1)w[t].d();for(let t=0;t<_.length;t+=1)_[t].d()}}}function He(n,s,l){let o,{collection:p}=s,b=200,i=[],f={},m=!1;v();async function v(){l(5,m=!0);try{l(4,f=await oe.collection(p.name).listAuthMethods())}catch(g){oe.error(g)}l(5,m=!1)}const $=g=>l(1,b=g.code);return n.$$set=g=>{"collection"in g&&l(0,p=g.collection)},n.$$.update=()=>{n.$$.dirty&48&&l(2,i=[{code:200,body:m?"...":JSON.stringify(f,null,2)},{code:404,body:`
                {
                  "status": 404,
                  "message": "Missing collection context.",
                  "data": {}
                }
            `}])},l(3,o=Ue.getApiExampleUrl(oe.baseURL)),[p,b,i,o,f,m,$]}class Oe extends Ce{constructor(s){super(),Be(this,s,He,Fe,Te,{collection:0})}}export{Oe as default};
