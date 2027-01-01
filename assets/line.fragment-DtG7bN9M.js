import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./clipPlaneFragmentDeclaration-DfBdgUvH.js";import{n as a,t as o}from"./logDepthDeclaration-iYxuUQb1.js";import{n as s,t as c}from"./logDepthFragment-C-esB51I.js";import{n as l,t as u}from"./clipPlaneFragment-CSidR7mc.js";var d,f,p,m,h=e((()=>{t(),r(),o(),c(),l(),d=`linePixelShader`,f=`#include<clipPlaneFragmentDeclaration>
uniform color: vec4f;
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<logDepthFragment>
#include<clipPlaneFragment>
fragmentOutputs.color=uniforms.color;
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStoreWGSL[d]||(n.ShadersStoreWGSL[d]=f),p=[i,a,s,u];for(let e of p)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);m={name:d,shader:f}}));export{m as n,h as t};