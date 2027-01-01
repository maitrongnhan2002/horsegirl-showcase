import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./morphTargetsVertexGlobalDeclaration-lll260JC.js";import{n as d,t as f}from"./morphTargetsVertexDeclaration-Bn9H2d3H.js";import{n as p,t as m}from"./instancesDeclaration-C9YLeJDE.js";import{n as h,t as g}from"./morphTargetsVertexGlobal-ClRDtDHT.js";import{n as _,t as v}from"./morphTargetsVertex-CoxDs-sP.js";import{n as y,t as b}from"./instancesVertex-B0ooqidg.js";import{n as x,t as S}from"./bonesVertex-CWu8ehsN.js";var C,w,T,E,D=e((()=>{t(),r(),a(),u(),f(),m(),g(),v(),b(),x(),o(),C=`meshUVSpaceRendererVertexShader`,w=`precision highp float;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;uniform mat4 projMatrix;varying vec2 vDecalTC;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<instancesDeclaration>
void main(void) {vec3 positionUpdated=position;vec3 normalUpdated=normal;
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);mat3 normWorldSM=mat3(finalWorld);vec3 vNormalW;
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vNormalW=normalUpdated/vec3(dot(normWorldSM[0],normWorldSM[0]),dot(normWorldSM[1],normWorldSM[1]),dot(normWorldSM[2],normWorldSM[2]));vNormalW=normalize(normWorldSM*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normWorldSM=transposeMat3(inverseMat3(normWorldSM));
#endif
vNormalW=normalize(normWorldSM*normalUpdated);
#endif
vec3 normalView=normalize((projMatrix*vec4(vNormalW,0.0)).xyz);vec3 decalTC=(projMatrix*worldPos).xyz;vDecalTC=decalTC.xy;gl_Position=vec4(uv*2.0-1.0,normalView.z>0.0 ? 2. : decalTC.z,1.0);}`,n.ShadersStore[C]||(n.ShadersStore[C]=w),T=[i,s,l,d,p,h,_,y,S,c];for(let e of T)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);E={name:C,shader:w}}));export{E as n,D as t};