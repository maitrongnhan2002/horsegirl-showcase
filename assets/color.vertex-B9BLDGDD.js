import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-BVr1PCfv.js";import{n as a,t as o}from"./bakedVertexAnimationDeclaration-BTYJFghU.js";import{n as s,t as c}from"./clipPlaneVertexDeclaration-leTg9sO5.js";import{n as l,t as u}from"./fogVertexDeclaration-CvTlgy5_.js";import{n as d,t as f}from"./instancesDeclaration-A5lc06wB.js";import{n as p,t as m}from"./instancesVertex-BojykWf9.js";import{n as h,t as g}from"./bonesVertex-Da09VEZF.js";import{n as _,t as v}from"./bakedVertexAnimation-6HJ9Tl3R.js";import{n as y,t as b}from"./clipPlaneVertex-CbVTvXu6.js";import{n as x,t as S}from"./fogVertex-jzIxk4CV.js";import{n as C,t as w}from"./vertexColorMixing-QXDky1R9.js";var T,E,D,O,k=e((()=>{t(),r(),a(),s(),l(),f(),m(),h(),_(),y(),x(),w(),T=`colorVertexShader`,E=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform view: mat4x4f;
#endif
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`,n.ShadersStoreWGSL[T]||(n.ShadersStoreWGSL[T]=E),D=[i,o,c,u,d,p,g,v,b,S,C];for(let e of D)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);O={name:T,shader:E}}));export{k as n,O as t};