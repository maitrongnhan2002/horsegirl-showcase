import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./sceneUboDeclaration-DNwyjCpX.js";import{n as a,t as o}from"./helperFunctions-D0T0Tjl_.js";import{n as s,t as c}from"./lightUboDeclaration-BtUb2yJH.js";import{n as l,t as u}from"./lightsFragmentFunctions-B3l7XINp.js";import{n as d,t as f}from"./shadowsFragmentFunctions-CcU4tYj3.js";import{n as p,t as m}from"./clipPlaneFragmentDeclaration-DfBdgUvH.js";import{n as h,t as g}from"./logDepthDeclaration-iYxuUQb1.js";import{n as _,t as v}from"./fogFragmentDeclaration-CNat7Rvy.js";import{n as y,t as b}from"./clipPlaneFragment-CSidR7mc.js";import{n as x,t as S}from"./lightFragment-BSsf4uJp.js";import{n as C,t as w}from"./logDepthFragment-C-esB51I.js";import{n as T,t as E}from"./fogFragment-CuX-Lta4.js";var D,O,k,A;e((()=>{t(),i(),a(),c(),u(),f(),p(),g(),_(),y(),S(),w(),T(),D=`shadowOnlyPixelShader`,O=`#include<sceneUboDeclaration>
uniform alpha: f32;uniform shadowColor: vec3f;
#define ADDITIONAL_UBO_DECLARATION
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
var color: vec4f= vec4f(uniforms.shadowColor,(1.0-clamp(shadow,0.,1.))*uniforms.alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`,n.ShadersStoreWGSL[D]||(n.ShadersStoreWGSL[D]=O),k=[r,o,s,l,d,m,h,v,b,x,C,E];for(let e of k)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);A={name:D,shader:O}}))();export{A as shadowOnlyPixelShaderWGSL};