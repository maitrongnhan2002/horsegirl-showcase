import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./instancesDeclaration-C9YLeJDE.js";import{n as d,t as f}from"./morphTargetsVertexGlobalDeclaration-lll260JC.js";import{n as p,t as m}from"./morphTargetsVertexDeclaration-Bn9H2d3H.js";import{n as h,t as g}from"./morphTargetsVertexGlobal-ClRDtDHT.js";import{n as _,t as v}from"./morphTargetsVertex-CoxDs-sP.js";import{n as y,t as b}from"./instancesVertex-B0ooqidg.js";import{n as x,t as S}from"./bonesVertex-CWu8ehsN.js";var C,w,T,E,D=e((()=>{t(),r(),a(),u(),f(),m(),g(),v(),b(),x(),o(),C=`iblVoxelGridVertexShader`,w=`attribute vec3 position;varying vec3 vNormalizedPosition;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
uniform mat4 invWorldScale;uniform mat4 viewMatrix;void main(void) {vec3 positionUpdated=position;
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);gl_Position=viewMatrix*invWorldScale*worldPos;vNormalizedPosition.xyz=gl_Position.xyz*0.5+0.5;
#ifdef IS_NDC_HALF_ZRANGE
gl_Position.z=gl_Position.z*0.5+0.5;
#endif
}`,n.ShadersStore[C]||(n.ShadersStore[C]=w),T=[i,s,l,d,p,h,_,y,S,c];for(let e of T)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);E={name:C,shader:w}}));export{D as n,E as t};