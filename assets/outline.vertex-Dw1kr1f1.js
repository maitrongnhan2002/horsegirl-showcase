import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-BVr1PCfv.js";import{n as a,t as o}from"./bakedVertexAnimationDeclaration-BTYJFghU.js";import{n as s,t as c}from"./morphTargetsVertexGlobalDeclaration-D31D2l1z.js";import{n as l,t as u}from"./morphTargetsVertexDeclaration-B8zHTdQ_.js";import{n as d,t as f}from"./clipPlaneVertexDeclaration-leTg9sO5.js";import{n as p,t as m}from"./instancesDeclaration-A5lc06wB.js";import{n as h,t as g}from"./logDepthDeclaration-iYxuUQb1.js";import{n as _,t as v}from"./morphTargetsVertexGlobal-DwGfXX4c.js";import{n as y,t as b}from"./morphTargetsVertex-ZkRMERs6.js";import{n as x,t as S}from"./instancesVertex-BojykWf9.js";import{n as C,t as w}from"./bonesVertex-Da09VEZF.js";import{n as T,t as E}from"./bakedVertexAnimation-6HJ9Tl3R.js";import{n as D,t as O}from"./clipPlaneVertex-CbVTvXu6.js";import{n as k,t as A}from"./logDepthVertex-DmLlkWz4.js";var j,M,N,P,F=e((()=>{t(),r(),a(),c(),u(),d(),m(),g(),v(),b(),S(),C(),T(),D(),A(),j=`outlineVertexShader`,M=`attribute position: vec3f;attribute normal: vec3f;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<clipPlaneVertexDeclaration>
uniform offset: f32;
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#ifdef ALPHATEST
varying vUV: vec2f;uniform diffuseMatrix: mat4x4f; 
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input: VertexInputs)->FragmentInputs {var positionUpdated: vec3f=vertexInputs.position;var normalUpdated: vec3f=vertexInputs.normal;
#ifdef UV1
var uvUpdated: vec2f=vertexInputs.uv;
#endif
#ifdef UV2
var uv2Updated: vec2f=vertexInputs.uv2;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
var offsetPosition: vec3f=positionUpdated+(normalUpdated*uniforms.offset);
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld*vec4f(offsetPosition,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#ifdef ALPHATEST
#ifdef UV1
vertexOutputs.vUV=(uniforms.diffuseMatrix*vec4f(uvUpdated,1.0,0.0)).xy;
#endif
#ifdef UV2
vertexOutputs.vUV=(uniforms.diffuseMatrix*vec4f(uv2Updated,1.0,0.0)).xy;
#endif
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
}
`,n.ShadersStoreWGSL[j]||(n.ShadersStoreWGSL[j]=M),N=[i,o,s,l,f,p,h,_,y,x,w,E,O,k];for(let e of N)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);P={name:j,shader:M}}));export{P as n,F as t};