import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./instancesDeclaration-C9YLeJDE.js";import{n as d,t as f}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as p,t as m}from"./logDepthDeclaration-BMboUSJQ.js";import{n as h,t as g}from"./fogVertexDeclaration-C-_C-nzp.js";import{n as _,t as v}from"./instancesVertex-B0ooqidg.js";import{n as y,t as b}from"./bonesVertex-CWu8ehsN.js";import{n as x,t as S}from"./clipPlaneVertex-DRxjElOm.js";import{n as C,t as w}from"./logDepthVertex-DVhqComV.js";import{n as T,t as E}from"./fogVertex-Bep8LQg7.js";import{n as D,t as O}from"./vertexColorMixing-ChD94ZIj.js";var k,A,j,M;e((()=>{t(),r(),a(),u(),d(),m(),h(),v(),y(),o(),x(),w(),T(),O(),k=`fireVertexShader`,A=`precision highp float;attribute vec3 position;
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
varying vec2 vDiffuseUV;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
uniform float time;uniform float speed;
#ifdef DIFFUSE
varying vec2 vDistortionCoords1;varying vec2 vDistortionCoords2;varying vec2 vDistortionCoords3;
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
#ifdef DIFFUSE
vDiffuseUV=uv;vDiffuseUV.y-=0.2;
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#ifdef DIFFUSE
vec3 layerSpeed=vec3(-0.2,-0.52,-0.1)*speed;vDistortionCoords1.x=uv.x;vDistortionCoords1.y=uv.y+layerSpeed.x*time/1000.0;vDistortionCoords2.x=uv.x;vDistortionCoords2.y=uv.y+layerSpeed.y*time/1000.0;vDistortionCoords3.x=uv.x;vDistortionCoords3.y=uv.y+layerSpeed.z*time/1000.0;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStore[k]||(n.ShadersStore[k]=A),j=[i,s,l,f,p,g,_,b,c,S,C,E,D];for(let e of j)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);M={name:k,shader:A}}))();export{M as fireVertexShader};