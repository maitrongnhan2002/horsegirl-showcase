import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as d,t as f}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as p,t as m}from"./instancesDeclaration-C9YLeJDE.js";import{n as h,t as g}from"./instancesVertex-B0ooqidg.js";import{n as _,t as v}from"./bonesVertex-CWu8ehsN.js";import{n as y,t as b}from"./clipPlaneVertex-DRxjElOm.js";import{n as x,t as S}from"./fogVertex-Bep8LQg7.js";import{n as C,t as w}from"./vertexColorMixing-ChD94ZIj.js";var T,E,D,O,k=e((()=>{t(),r(),a(),l(),d(),m(),g(),_(),o(),y(),x(),w(),T=`colorVertexShader`,E=`attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform mat4 view;
#endif
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`,n.ShadersStore[T]||(n.ShadersStore[T]=E),D=[i,s,u,f,p,h,v,c,b,S,C];for(let e of D)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);O={name:T,shader:E}}));export{k as n,O as t};