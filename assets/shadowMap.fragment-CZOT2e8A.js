import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./packingFunctions-_zLbrWGP.js";import{n as a,t as o}from"./bayerDitherFunctions-Bac8Ixki.js";import{n as s,t as c}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as l,t as u}from"./clipPlaneFragment-s7NwJ8BZ.js";import{n as d,t as f}from"./shadowMapFragment-DfKrqwFQ.js";var p,m,h,g=e((()=>{t(),i(),a(),p=`shadowMapFragmentExtraDeclaration`,m=`#if SM_FLOAT==0
#include<packingFunctions>
#endif
#if SM_SOFTTRANSPARENTSHADOW==1
#include<bayerDitherFunctions>
uniform vec2 softTransparentShadowSM;
#endif
varying float vDepthMetricSM;
#if SM_USEDISTANCE==1
uniform vec3 lightDataSM;varying vec3 vPositionWSM;
#endif
uniform vec3 biasAndScaleSM;uniform vec2 depthValuesSM;
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
varying float zSM;
#endif
`,n.IncludesShadersStore[p]||(n.IncludesShadersStore[p]=m),h={name:p,shader:m}})),_,v,y,b,x=e((()=>{t(),i(),a(),g(),s(),l(),f(),_=`shadowMapPixelShader`,v=`#include<shadowMapFragmentExtraDeclaration>
#ifdef ALPHATEXTURE
varying vec2 vUV;uniform sampler2D diffuseSampler;
#endif
#include<clipPlaneFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void)
{
#include<clipPlaneFragment>
#ifdef ALPHATEXTURE
vec4 opacityMap=texture2D(diffuseSampler,vUV);float alphaFromAlphaTexture=opacityMap.a;
#if SM_SOFTTRANSPARENTSHADOW==1
if (softTransparentShadowSM.y==1.0) {opacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alphaFromAlphaTexture=opacityMap.x+opacityMap.y+opacityMap.z;}
#endif
#ifdef ALPHATESTVALUE
if (alphaFromAlphaTexture<ALPHATESTVALUE)
discard;
#endif
#endif
#if SM_SOFTTRANSPARENTSHADOW==1
#ifdef ALPHATEXTURE
if ((bayerDither8(floor(mod(gl_FragCoord.xy,8.0))))/64.0>=softTransparentShadowSM.x*alphaFromAlphaTexture) discard;
#else
if ((bayerDither8(floor(mod(gl_FragCoord.xy,8.0))))/64.0>=softTransparentShadowSM.x) discard;
#endif
#endif
#include<shadowMapFragment>
}`,n.ShadersStore[_]||(n.ShadersStore[_]=v),y=[r,o,h,c,u,d];for(let e of y)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);b={name:_,shader:v}}));export{b as n,x as t};