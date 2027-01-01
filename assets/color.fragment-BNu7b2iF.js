import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./clipPlaneFragmentDeclaration-DfBdgUvH.js";import{n as a,t as o}from"./fogFragmentDeclaration-CNat7Rvy.js";import{n as s,t as c}from"./clipPlaneFragment-CSidR7mc.js";import{n as l,t as u}from"./fogFragment-CuX-Lta4.js";var d,f,p,m,h=e((()=>{t(),r(),a(),s(),l(),d=`colorPixelShader`,f=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
#define VERTEXCOLOR
varying vColor: vec4f;
#else
uniform color: vec4f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
fragmentOutputs.color=input.vColor;
#else
fragmentOutputs.color=uniforms.color;
#endif
#include<fogFragment>(color,fragmentOutputs.color)
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStoreWGSL[d]||(n.ShadersStoreWGSL[d]=f),p=[i,o,c,u];for(let e of p)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);m={name:d,shader:f}}));export{h as n,m as t};