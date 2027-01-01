import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as a,t as o}from"./logDepthDeclaration-BMboUSJQ.js";import{n as s,t as c}from"./logDepthFragment-B7voZUCm.js";import{n as l,t as u}from"./clipPlaneFragment-s7NwJ8BZ.js";var d,f,p,m,h=e((()=>{t(),r(),o(),c(),l(),d=`linePixelShader`,f=`#include<clipPlaneFragmentDeclaration>
uniform vec4 color;
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<logDepthFragment>
#include<clipPlaneFragment>
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[d]||(n.ShadersStore[d]=f),p=[i,a,s,u];for(let e of p)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);m={name:d,shader:f}}));export{m as n,h as t};