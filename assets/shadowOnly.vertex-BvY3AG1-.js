import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-BVr1PCfv.js";import{n as a,t as o}from"./bakedVertexAnimationDeclaration-BTYJFghU.js";import{n as s,t as c}from"./instancesDeclaration-A5lc06wB.js";import{n as l,t as u}from"./sceneUboDeclaration-DNwyjCpX.js";import{n as d,t as f}from"./clipPlaneVertexDeclaration-leTg9sO5.js";import{n as p,t as m}from"./logDepthDeclaration-iYxuUQb1.js";import{n as h,t as g}from"./fogVertexDeclaration-CvTlgy5_.js";import{n as _,t as v}from"./lightVxFragmentDeclaration-DA8BoUzh.js";import{n as y,t as b}from"./lightVxUboDeclaration-BgHvLbZl.js";import{n as x,t as S}from"./instancesVertex-BojykWf9.js";import{n as C,t as w}from"./bonesVertex-Da09VEZF.js";import{n as T,t as E}from"./bakedVertexAnimation-6HJ9Tl3R.js";import{n as D,t as O}from"./clipPlaneVertex-CbVTvXu6.js";import{n as k,t as A}from"./logDepthVertex-DmLlkWz4.js";import{n as j,t as M}from"./fogVertex-jzIxk4CV.js";import{n as N,t as P}from"./shadowsVertex-WERR_cbw.js";var F,I,L,R;e((()=>{t(),r(),a(),c(),u(),d(),m(),h(),v(),b(),S(),C(),T(),D(),A(),j(),P(),F=`shadowOnlyVertexShader`,I=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<sceneUboDeclaration>
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=scene.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStoreWGSL[F]||(n.ShadersStoreWGSL[F]=I),L=[i,o,s,l,f,p,g,_,y,x,w,E,O,k,M,N];for(let e of L)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);R={name:F,shader:I}}))();export{R as shadowOnlyVertexShaderWGSL};