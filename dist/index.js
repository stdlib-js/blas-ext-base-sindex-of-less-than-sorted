"use strict";var f=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(a){throw (r=0, a)}};};var y=f(function(G,T){
var x=require('@stdlib/math-base-assert-is-nanf/dist'),_=require('@stdlib/math-base-special-floor/dist'),L=require('@stdlib/blas-ext-base-sindex-of-less-than/dist').ndarray;function m(e,r,a,n,u){var v,s,p,i,t,d,o,q;if(e<=0)return-1;if(d=a[u],o=a[u+(e-1)*n],x(d)||x(o))return L(e,r,a,n,u);if(d<=o)return d<r?0:-1;for(i=0,t=e;i<t;){if(s=i+_((t-i)/2),q=a[u+s*n],x(q))return p=u+i*n,v=L(e-i,r,a,n,p),v<0?v:v+i;q<r?t=s:i=s+1}return i===e?-1:i}T.exports=m
});var S=f(function(H,h){
var w=require('@stdlib/strided-base-stride2offset/dist'),b=y();function g(e,r,a,n){return b(e,r,a,n,w(e,n))}h.exports=g
});var l=f(function(I,j){
var k=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),c=S(),z=y();k(c,"ndarray",z);j.exports=c
});var A=require("path").join,B=require('@stdlib/utils-try-require/dist'),C=require('@stdlib/assert-is-error/dist'),D=l(),O,R=B(A(__dirname,"./native.js"));C(R)?O=D:O=R;module.exports=O;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
