import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./sceneFragmentDeclaration-DXk7Jt_I.js";import{n as a,t as o}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as s,t as c}from"./helperFunctions-HwwDM2C1.js";import{n as l,t as u}from"./lightFragmentDeclaration-BFfbeUkV.js";import{n as d,t as f}from"./lightUboDeclaration-Bdaqh-aQ.js";import{n as p,t as m}from"./lightsFragmentFunctions-D-8ior0P.js";import{n as h,t as g}from"./shadowsFragmentFunctions-BaPWCYEb.js";import{n as _,t as v}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as y,t as b}from"./logDepthDeclaration-BMboUSJQ.js";import{n as x,t as S}from"./fogFragmentDeclaration-CxAYWhbC.js";import{n as C,t as w}from"./clipPlaneFragment-s7NwJ8BZ.js";import{n as T,t as E}from"./lightFragment-SqDAIGaP.js";import{n as D,t as O}from"./logDepthFragment-B7voZUCm.js";import{n as k,t as A}from"./fogFragment-2BhWHlJQ.js";import{n as j,t as M}from"./imageProcessingCompatibility-DUGkz-xt.js";var N,P,F,I;e((()=>{t(),i(),o(),s(),u(),f(),m(),g(),_(),b(),x(),C(),E(),O(),k(),j(),N=`shadowOnlyPixelShader`,P=`precision highp float;
#include<__decl__sceneFragment>
uniform float alpha;uniform vec3 shadowColor;
#define ADDITIONAL_FRAGMENT_DECLARATION
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
vec4 color=vec4(shadowColor,(1.0-clamp(shadow,0.,1.))*alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[N]||(n.ShadersStore[N]=P),F=[r,a,c,l,d,p,h,v,y,S,w,T,D,A,M];for(let e of F)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};