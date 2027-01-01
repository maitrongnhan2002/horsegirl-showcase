import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./instancesDeclaration-C9YLeJDE.js";import{n as d,t as f}from"./logDepthDeclaration-BMboUSJQ.js";import{n as p,t as m}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as h,t as g}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as _,t as v}from"./lightFragmentDeclaration-BFfbeUkV.js";import{n as y,t as b}from"./lightUboDeclaration-Bdaqh-aQ.js";import{n as x,t as S}from"./instancesVertex-B0ooqidg.js";import{n as C,t as w}from"./bonesVertex-CWu8ehsN.js";import{n as T,t as E}from"./clipPlaneVertex-DRxjElOm.js";import{n as D,t as O}from"./logDepthVertex-DVhqComV.js";import{n as k,t as A}from"./fogVertex-Bep8LQg7.js";import{n as j,t as M}from"./shadowsVertex-CLNZr7y3.js";import{n as N,t as P}from"./vertexColorMixing-ChD94ZIj.js";var F,I,L,R;e((()=>{t(),r(),a(),u(),f(),p(),h(),v(),b(),S(),C(),o(),T(),O(),k(),M(),P(),F=`terrainVertexShader`,I=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vTextureUV;uniform mat4 textureMatrix;uniform vec2 vTextureInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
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
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vTextureInfos.x==0.)
{vTextureUV=vec2(textureMatrix*vec4(uv,1.0,0.0));}
else
{vTextureUV=vec2(textureMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStore[F]||(n.ShadersStore[F]=I),L=[i,s,l,d,m,g,_,y,x,w,c,E,D,A,j,N];for(let e of L)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);R={name:F,shader:I}}))();export{R as terrainVertexShader};