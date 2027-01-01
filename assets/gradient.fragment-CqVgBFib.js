import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./helperFunctions-HwwDM2C1.js";import{n as a,t as o}from"./lightFragmentDeclaration-BFfbeUkV.js";import{n as s,t as c}from"./lightUboDeclaration-Bdaqh-aQ.js";import{n as l,t as u}from"./lightsFragmentFunctions-D-8ior0P.js";import{n as d,t as f}from"./shadowsFragmentFunctions-BaPWCYEb.js";import{n as p,t as m}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as h,t as g}from"./logDepthDeclaration-BMboUSJQ.js";import{n as _,t as v}from"./fogFragmentDeclaration-CxAYWhbC.js";import{n as y,t as b}from"./clipPlaneFragment-s7NwJ8BZ.js";import{n as x,t as S}from"./depthPrePass-DnStGKaX.js";import{n as C,t as w}from"./lightFragment-SqDAIGaP.js";import{n as T,t as E}from"./logDepthFragment-B7voZUCm.js";import{n as D,t as O}from"./fogFragment-2BhWHlJQ.js";import{n as k,t as A}from"./imageProcessingCompatibility-DUGkz-xt.js";var j,M,N,P;e((()=>{t(),r(),o(),c(),u(),f(),p(),g(),_(),y(),x(),w(),E(),D(),k(),j=`gradientPixelShader`,M=`precision highp float;uniform vec4 vEyePosition;uniform vec4 topColor;uniform vec4 bottomColor;uniform float offset;uniform float scale;uniform float smoothness;varying vec3 vPositionW;varying vec3 vPosition;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0]
#include<__decl__lightFragment>[1]
#include<__decl__lightFragment>[2]
#include<__decl__lightFragment>[3]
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
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);float h=vPosition.y*scale+offset;float mysmoothness=clamp(smoothness,0.01,max(smoothness,10.));vec4 baseColor=mix(bottomColor,topColor,max(pow(max(h,0.0),mysmoothness),0.0));vec3 diffuseColor=baseColor.rgb;float alpha=baseColor.a;
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef EMISSIVE
vec3 diffuseBase=baseColor.rgb;
#else
vec3 diffuseBase=vec3(0.,0.,0.);
#endif
lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`,n.ShadersStore[j]||(n.ShadersStore[j]=M),N=[i,a,s,l,d,m,h,v,b,S,C,T,O,A];for(let e of N)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);P={name:j,shader:M}}))();export{P as gradientPixelShader};