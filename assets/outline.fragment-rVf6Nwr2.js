import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as a,t as o}from"./logDepthDeclaration-BMboUSJQ.js";import{n as s,t as c}from"./clipPlaneFragment-s7NwJ8BZ.js";import{n as l,t as u}from"./logDepthFragment-B7voZUCm.js";var d,f,p,m,h=e((()=>{t(),r(),o(),s(),u(),d=`outlinePixelShader`,f=`#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
uniform vec4 color;
#ifdef ALPHATEST
varying vec2 vUV;uniform sampler2D diffuseSampler;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#ifdef ALPHATEST
if (texture2D(diffuseSampler,vUV).a<0.4)
discard;
#endif
#include<logDepthFragment>
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[d]||(n.ShadersStore[d]=f),p=[i,a,c,l];for(let e of p)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);m={name:d,shader:f}}));export{m as n,h as t};