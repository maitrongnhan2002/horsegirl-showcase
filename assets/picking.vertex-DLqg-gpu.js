import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-BVr1PCfv.js";import{n as a,t as o}from"./bakedVertexAnimationDeclaration-BTYJFghU.js";import{n as s,t as c}from"./morphTargetsVertexGlobalDeclaration-D31D2l1z.js";import{n as l,t as u}from"./morphTargetsVertexDeclaration-B8zHTdQ_.js";import{n as d,t as f}from"./instancesDeclaration-A5lc06wB.js";import{n as p,t as m}from"./morphTargetsVertexGlobal-DwGfXX4c.js";import{n as h,t as g}from"./morphTargetsVertex-ZkRMERs6.js";import{n as _,t as v}from"./instancesVertex-BojykWf9.js";import{n as y,t as b}from"./bonesVertex-Da09VEZF.js";import{n as x,t as S}from"./bakedVertexAnimation-6HJ9Tl3R.js";var C,w,T,E,D=e((()=>{t(),r(),a(),c(),u(),f(),m(),g(),v(),y(),x(),C=`pickingVertexShader`,w=`attribute position: vec3f;
#if defined(INSTANCES)
attribute instanceMeshID: f32;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(INSTANCES)
flat varying vMeshID: f32;
#endif
@vertex
fn main(input : VertexInputs)->FragmentInputs {var positionUpdated: vec3f=vertexInputs.position;
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#if defined(INSTANCES)
vertexOutputs.vMeshID=vertexInputs.instanceMeshID;
#endif
}
`,n.ShadersStoreWGSL[C]||(n.ShadersStoreWGSL[C]=w),T=[i,o,s,l,d,p,h,_,b,S];for(let e of T)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);E={name:C,shader:w}}));export{E as n,D as t};