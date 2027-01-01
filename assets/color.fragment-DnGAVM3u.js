import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./clipPlaneFragmentDeclaration-BJm-6REs.js";import{n as a,t as o}from"./fogFragmentDeclaration-CxAYWhbC.js";import{n as s,t as c}from"./clipPlaneFragment-s7NwJ8BZ.js";import{n as l,t as u}from"./fogFragment-2BhWHlJQ.js";var d,f,p,m,h=e((()=>{t(),r(),a(),s(),l(),d=`colorPixelShader`,f=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
#define VERTEXCOLOR
varying vec4 vColor;
#else
uniform vec4 color;
#endif
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
gl_FragColor=vColor;
#else
gl_FragColor=color;
#endif
#include<fogFragment>(color,gl_FragColor)
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[d]||(n.ShadersStore[d]=f),p=[i,o,c,u];for(let e of p)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);m={name:d,shader:f}}));export{h as n,m as t};