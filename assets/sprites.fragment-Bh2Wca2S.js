import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./objectIdFunctions-Be5TQic0.js";import{n as a,t as o}from"./prePassDeclaration-Cb5GX5Bz.js";import{n as s,t as c}from"./fogFragmentDeclaration-CxAYWhbC.js";import{n as l,t as u}from"./logDepthDeclaration-BMboUSJQ.js";import{n as d,t as f}from"./helperFunctions-HwwDM2C1.js";import{n as p,t as m}from"./logDepthFragment-B7voZUCm.js";import{n as h,t as g}from"./fogFragment-2BhWHlJQ.js";import{n as _,t as v}from"./imageProcessingCompatibility-DUGkz-xt.js";import{n as y,t as b}from"./geometryRenderingFragment-Db7M0Cml.js";var x,S,C,w,T=e((()=>{t(),i(),o(),s(),u(),d(),m(),h(),_(),y(),x=`spritesPixelShader`,S=`#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<prePassDeclaration>[SCENE_MRT_COUNT]
uniform bool alphaTest;varying vec4 vColor;
#ifdef PREPASS
uniform float geometryZeroAlphaDiscard;
#ifdef PREPASS_POSITION
varying vec3 vPositionW;
#endif
#ifdef PREPASS_NORMAL
varying vec3 vNormalV;
#endif
#ifdef PREPASS_WORLD_NORMAL
varying vec3 vNormalW;
#endif
#endif
varying vec2 vUV;uniform sampler2D diffuseSampler;
#include<fogFragmentDeclaration>
#include<logDepthDeclaration>
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
#ifdef PIXEL_PERFECT
vec2 uvPixelPerfect(vec2 uv) {vec2 res=vec2(textureSize(diffuseSampler,0));uv=uv*res;vec2 seam=floor(uv+0.5);uv=seam+clamp((uv-seam)/fwidth(uv),-0.5,0.5);return uv/res;}
#endif
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#ifdef PIXEL_PERFECT
vec2 uv=uvPixelPerfect(vUV);
#else
vec2 uv=vUV;
#endif
vec4 color=texture2D(diffuseSampler,uv);float fAlphaTest=float(alphaTest);if (fAlphaTest != 0.)
{if (color.a<0.95)
discard;}
color*=vColor;
#ifdef PREPASS
#if defined(PREPASS_ALBEDO) || defined(PREPASS_ALBEDO_SQRT)
vec3 geometryAlbedo=toLinearSpace(color.rgb);
#endif
if (fAlphaTest==0.0 && color.a==0.0 && geometryZeroAlphaDiscard>0.0) {discard;}
#endif
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#ifdef PREPASS
vec4 geometryColor=gl_FragColor;
#ifdef PREPASS_POSITION
vec3 geometryPositionW=vPositionW;
#endif
#ifdef PREPASS_LOCAL_POSITION
vec3 geometryPositionL=vPosition;
#endif
#ifdef PREPASS_DEPTH
float geometryViewDepth=vViewPos.z;
#endif
#ifdef PREPASS_NORMALIZED_VIEW_DEPTH
float geometryNormalizedViewDepth=vNormViewDepth;
#endif
#ifdef PREPASS_NORMAL
vec3 geometryNormalV=vNormalV;
#endif
#ifdef PREPASS_WORLD_NORMAL
vec3 geometryNormalW=vNormalW;
#endif
#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR)
vec4 geometryCurrentPosition=vCurrentPosition;vec4 geometryPreviousPosition=vPreviousPosition;
#endif
#include<geometryRenderingFragment>
#endif
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[x]||(n.ShadersStore[x]=S),C=[r,a,c,l,f,p,g,v,b];for(let e of C)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);w={name:x,shader:S}}));export{w as n,T as t};