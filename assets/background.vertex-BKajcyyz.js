import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as a,t as o}from"./backgroundUboDeclaration-B_BY-vHu.js";import{n as s,t as c}from"./helperFunctions-HwwDM2C1.js";import{n as l,t as u}from"./bonesDeclaration-CtsQ_hS6.js";import{i as d,n as f,r as p,t as m}from"./bakedVertexAnimation-CejvjYNR.js";import{n as h,t as g}from"./instancesDeclaration-C9YLeJDE.js";import{n as _,t as v}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as y,t as b}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as x,t as S}from"./lightVxFragmentDeclaration-Cnih8nTs.js";import{n as C,t as w}from"./lightVxUboDeclaration-B6gR1WHm.js";import{n as T,t as E}from"./logDepthDeclaration-BMboUSJQ.js";import{n as D,t as O}from"./instancesVertex-B0ooqidg.js";import{n as k,t as A}from"./bonesVertex-CWu8ehsN.js";import{n as j,t as M}from"./clipPlaneVertex-DRxjElOm.js";import{n as N,t as P}from"./fogVertex-Bep8LQg7.js";import{n as F,t as I}from"./shadowsVertex-CLNZr7y3.js";import{n as L,t as R}from"./logDepthVertex-DVhqComV.js";var z,B,V,H=e((()=>{t(),z=`backgroundVertexDeclaration`,B=`uniform mat4 view;uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
uniform float shadowLevel;
#ifdef DIFFUSE
uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef REFLECTION
uniform vec2 vReflectionInfos;uniform mat4 reflectionMatrix;uniform vec3 vReflectionMicrosurfaceInfos;uniform float fFovMultiplier;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
`,n.IncludesShadersStore[z]||(n.IncludesShadersStore[z]=B),V={name:z,shader:B}})),U,W,G,K,q=e((()=>{t(),H(),i(),a(),s(),l(),d(),g(),_(),y(),S(),w(),E(),O(),k(),f(),j(),N(),I(),R(),U=`backgroundVertexShader`,W=`precision highp float;
#include<__decl__backgroundVertex>
#include<helperFunctions>
attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef MAINUV1
varying vec2 vMainUV1;
#endif
#ifdef MAINUV2
varying vec2 vMainUV2;
#endif
#if defined(DIFFUSE) && DIFFUSEDIRECTUV==0
varying vec2 vDiffuseUV;
#endif
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef REFLECTIONMAP_SKYBOX
vPositionUVW=position;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*finalWorld*vec4(position,1.0);} else {gl_Position=viewProjectionR*finalWorld*vec4(position,1.0);}
#else
gl_Position=viewProjection*finalWorld*vec4(position,1.0);
#endif
vec4 worldPos=finalWorld*vec4(position,1.0);vPositionW=vec3(worldPos);
#ifdef NORMAL
mat3 normalWorld=mat3(finalWorld);
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
vNormalW=normalize(normalWorld*normal);
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
vDirectionW=normalize(vec3(finalWorld*vec4(position,0.0)));
#ifdef EQUIRECTANGULAR_RELFECTION_FOV
mat3 screenToWorld=inverseMat3(mat3(finalWorld*viewProjection));vec3 segment=mix(vDirectionW,screenToWorld*vec3(0.0,0.0,1.0),abs(fFovMultiplier-1.0));if (fFovMultiplier<=1.0) {vDirectionW=normalize(segment);} else {vDirectionW=normalize(vDirectionW+(vDirectionW-segment));}
#endif
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef MAINUV1
vMainUV1=uv;
#endif
#ifdef MAINUV2
vMainUV2=uv2;
#endif
#if defined(DIFFUSE) && DIFFUSEDIRECTUV==0
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#ifdef VERTEXCOLOR
vColor=colorUpdated;
#endif
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStore[U]||(n.ShadersStore[U]=W),G=[V,r,o,c,u,p,h,v,b,x,C,T,D,A,m,M,P,F,L];for(let e of G)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);K={name:U,shader:W}}));export{q as n,K as t};