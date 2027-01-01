import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./morphTargetsVertexGlobalDeclaration-lll260JC.js";import{n as d,t as f}from"./morphTargetsVertexDeclaration-Bn9H2d3H.js";import{n as p,t as m}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as h,t as g}from"./instancesDeclaration-C9YLeJDE.js";import{n as _,t as v}from"./morphTargetsVertexGlobal-ClRDtDHT.js";import{n as y,t as b}from"./morphTargetsVertex-CoxDs-sP.js";import{n as x,t as S}from"./instancesVertex-B0ooqidg.js";import{n as C,t as w}from"./bonesVertex-CWu8ehsN.js";import{n as T,t as E}from"./clipPlaneVertex-DRxjElOm.js";import{n as D,t as O}from"./pointCloudVertex-CAfzA5tP.js";var k,A,j,M=e((()=>{t(),k=`pointCloudVertexDeclaration`,A=`#ifdef POINTSIZE
uniform float pointSize;
#endif
`,n.IncludesShadersStore[k]||(n.IncludesShadersStore[k]=A),j={name:k,shader:A}})),N,P,F,I,L=e((()=>{t(),r(),a(),u(),f(),p(),g(),M(),v(),b(),S(),C(),o(),T(),O(),N=`depthVertexShader`,P=`attribute vec3 position;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<clipPlaneVertexDeclaration>
#include<instancesDeclaration>
uniform mat4 viewProjection;uniform vec2 depthValues;
#if defined(ALPHATEST) || defined(NEED_UV)
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#ifdef STORE_CAMERASPACE_Z
uniform mat4 view;varying vec4 vViewPos;
#endif
#include<pointCloudVertexDeclaration>
varying float vDepthMetric;
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);
#include<clipPlaneVertex>
gl_Position=viewProjection*worldPos;
#ifdef STORE_CAMERASPACE_Z
vViewPos=view*worldPos;
#else
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric=((-gl_Position.z+depthValues.x)/(depthValues.y));
#else
vDepthMetric=((gl_Position.z+depthValues.x)/(depthValues.y));
#endif
#endif
#if defined(ALPHATEST) || defined(BASIC_RENDER)
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<pointCloudVertex>
}
`,n.ShadersStore[N]||(n.ShadersStore[N]=P),F=[i,s,l,d,m,h,j,_,y,x,w,c,E,D];for(let e of F)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}));export{L as n,I as t};