import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./instancesDeclaration-C9YLeJDE.js";import{n as a,t as o}from"./sceneVertexDeclaration-D3CysvwM.js";import{n as s,t as c}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as l,t as u}from"./logDepthDeclaration-BMboUSJQ.js";import{n as d,t as f}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as p,t as m}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as h,t as g}from"./instancesVertex-B0ooqidg.js";import{n as _,t as v}from"./fogVertex-Bep8LQg7.js";import{n as y,t as b}from"./clipPlaneVertex-DRxjElOm.js";import{n as x,t as S}from"./logDepthVertex-DVhqComV.js";var C,w,T,E;e((()=>{t(),i(),o(),c(),u(),d(),p(),g(),_(),y(),S(),C=`gridVertexShader`,w=`precision highp float;attribute vec3 position;attribute vec3 normal;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#include<instancesDeclaration>
#include<__decl__sceneVertex>
varying vec3 vPosition;varying vec3 vNormal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vec3 vWorldPos;
#endif
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#ifdef OPACITY
varying vec2 vOpacityUV;uniform mat4 opacityMatrix;uniform vec2 vOpacityInfos;
#endif
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
vec4 worldPos=finalWorld*vec4(position,1.0);
#include<fogVertex>
vec4 cameraSpacePosition=view*worldPos;gl_Position=projection*cameraSpacePosition;
#ifdef OPACITY
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
if (vOpacityInfos.x==0.)
{vOpacityUV=vec2(opacityMatrix*vec4(uv,1.0,0.0));}
else
{vOpacityUV=vec2(opacityMatrix*vec4(uv2,1.0,0.0));}
#endif 
#include<clipPlaneVertex>
#include<logDepthVertex>
vPosition=position;vNormal=normal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
vWorldPos=worldPos.xyz;
#endif
#define CUSTOM_VERTEX_MAIN_END
}`,n.ShadersStore[C]||(n.ShadersStore[C]=w),T=[r,a,s,l,f,m,h,v,b,x];for(let e of T)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);E={name:C,shader:w}}))();export{E as gridVertexShader};