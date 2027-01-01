import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-BVr1PCfv.js";import{n as a,t as o}from"./bakedVertexAnimationDeclaration-BTYJFghU.js";import{n as s,t as c}from"./morphTargetsVertexGlobalDeclaration-D31D2l1z.js";import{n as l,t as u}from"./morphTargetsVertexDeclaration-B8zHTdQ_.js";import{n as d,t as f}from"./instancesDeclaration-A5lc06wB.js";import{n as p,t as m}from"./morphTargetsVertexGlobal-DwGfXX4c.js";import{n as h,t as g}from"./morphTargetsVertex-ZkRMERs6.js";import{n as _,t as v}from"./instancesVertex-BojykWf9.js";import{n as y,t as b}from"./bonesVertex-Da09VEZF.js";import{n as x,t as S}from"./bakedVertexAnimation-6HJ9Tl3R.js";var C,w,T,E,D=e((()=>{t(),r(),a(),c(),u(),f(),m(),g(),v(),y(),x(),C=`volumetricLightScatteringPassVertexShader`,w=`attribute position: vec3f;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;uniform depthValues: vec2f;
#if defined(ALPHATEST) || defined(NEED_UV)
varying vUV: vec2f;uniform diffuseMatrix: mat4x4f;
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input: VertexInputs)->FragmentInputs {var positionUpdated: vec3f=vertexInputs.position;
#if (defined(ALPHATEST) || defined(NEED_UV)) && defined(UV1)
var uvUpdated: vec2f=vertexInputs.uv;
#endif
#if (defined(ALPHATEST) || defined(NEED_UV)) && defined(UV2)
var uv2Updated: vec2f=vertexInputs.uv2;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vertexOutputs.position=uniforms.viewProjection*finalWorld*vec4f(positionUpdated,1.0);
#if defined(ALPHATEST) || defined(NEED_UV)
#ifdef UV1
vertexOutputs.vUV=(uniforms.diffuseMatrix*vec4f(uvUpdated,1.0,0.0)).xy;
#endif
#ifdef UV2
vertexOutputs.vUV=(uniforms.diffuseMatrix*vec4f(uv2Updated,1.0,0.0)).xy;
#endif
#endif
}
`,n.ShadersStoreWGSL[C]||(n.ShadersStoreWGSL[C]=w),T=[i,o,s,l,d,p,h,_,b,S];for(let e of T)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);E={name:C,shader:w}}));export{E as n,D as t};