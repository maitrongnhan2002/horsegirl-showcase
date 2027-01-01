import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./instancesDeclaration-C9YLeJDE.js";import{n as d,t as f}from"./sceneVertexDeclaration-D3CysvwM.js";import{n as p,t as m}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as h,t as g}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as _,t as v}from"./logDepthDeclaration-BMboUSJQ.js";import{n as y,t as b}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as x,t as S}from"./lightFragmentDeclaration-BFfbeUkV.js";import{n as C,t as w}from"./lightUboDeclaration-Bdaqh-aQ.js";import{n as T,t as E}from"./instancesVertex-B0ooqidg.js";import{n as D,t as O}from"./bonesVertex-CWu8ehsN.js";import{n as k,t as A}from"./clipPlaneVertex-DRxjElOm.js";import{n as j,t as M}from"./logDepthVertex-DVhqComV.js";import{n as N,t as P}from"./fogVertex-Bep8LQg7.js";import{n as F,t as I}from"./shadowsVertex-CLNZr7y3.js";var L,R,z,B;e((()=>{t(),r(),a(),u(),f(),m(),h(),v(),y(),S(),w(),E(),D(),o(),k(),M(),N(),I(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<__decl__sceneVertex>
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStore[L]||(n.ShadersStore[L]=R),z=[i,s,l,d,p,g,_,b,x,C,T,O,c,A,j,P,F];for(let e of z)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};