import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as a,t as o}from"./meshUboDeclaration-Dp1sL4nG.js";import{n as s,t as c}from"./instancesDeclaration-C9YLeJDE.js";import{n as l,t as u}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as d,t as f}from"./logDepthDeclaration-BMboUSJQ.js";import{n as p,t as m}from"./instancesVertex-B0ooqidg.js";import{n as h,t as g}from"./clipPlaneVertex-DRxjElOm.js";import{n as _,t as v}from"./logDepthVertex-DVhqComV.js";var y,b,x,S=e((()=>{t(),y=`lineVertexDeclaration`,b=`uniform mat4 viewProjection;
#define ADDITIONAL_VERTEX_DECLARATION
`,n.IncludesShadersStore[y]||(n.IncludesShadersStore[y]=b),x={name:y,shader:b}})),C,w,T,E=e((()=>{t(),i(),o(),C=`lineUboDeclaration`,w=`layout(std140,column_major) uniform;
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`,n.IncludesShadersStore[C]||(n.IncludesShadersStore[C]=w),T={name:C,shader:w}})),D,O,k,A,j=e((()=>{t(),S(),i(),o(),E(),c(),l(),f(),m(),h(),v(),D=`lineVertexShader`,O=`#include<__decl__lineVertex>
#include<instancesDeclaration>
#include<clipPlaneVertexDeclaration>
attribute vec3 position;attribute vec4 normal;uniform float width;uniform float aspectRatio;
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
mat4 worldViewProjection=viewProjection*finalWorld;vec4 viewPosition=worldViewProjection*vec4(position,1.0);vec4 viewPositionNext=worldViewProjection*vec4(normal.xyz,1.0);vec2 currentScreen=viewPosition.xy/viewPosition.w;vec2 nextScreen=viewPositionNext.xy/viewPositionNext.w;currentScreen.x*=aspectRatio;nextScreen.x*=aspectRatio;vec2 dir=normalize(nextScreen-currentScreen);vec2 normalDir=vec2(-dir.y,dir.x);normalDir*=width/2.0;normalDir.x/=aspectRatio;vec4 offset=vec4(normalDir*normal.w,0.0,0.0);gl_Position=viewPosition+offset;
#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)
vec4 worldPos=finalWorld*vec4(position,1.0);
#include<clipPlaneVertex>
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}`,n.ShadersStore[D]||(n.ShadersStore[D]=O),k=[x,r,a,T,s,u,d,p,g,_];for(let e of k)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);A={name:D,shader:O}}));export{A as n,j as t};