import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./morphTargetsVertexGlobalDeclaration-lll260JC.js";import{n as d,t as f}from"./morphTargetsVertexDeclaration-Bn9H2d3H.js";import{n as p,t as m}from"./morphTargetsVertexGlobal-ClRDtDHT.js";import{n as h,t as g}from"./morphTargetsVertex-CoxDs-sP.js";import{n as _,t as v}from"./bonesVertex-CWu8ehsN.js";var y,b,x,S,C=e((()=>{t(),r(),a(),u(),f(),m(),g(),_(),o(),y=`gpuTransformVertexShader`,b=`attribute vec3 position;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
out vec3 outPosition;const mat4 identity=mat4(
vec4(1.0,0.0,0.0,0.0),
vec4(0.0,1.0,0.0,0.0),
vec4(0.0,0.0,1.0,0.0),
vec4(0.0,0.0,0.0,1.0)
);void main(void) {vec3 positionUpdated=position;
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
mat4 finalWorld=identity;
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);outPosition=worldPos.xyz;}`,n.ShadersStore[y]||(n.ShadersStore[y]=b),x=[i,s,l,d,p,h,v,c];for(let e of x)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);S={name:y,shader:b}}));export{C as n,S as t};