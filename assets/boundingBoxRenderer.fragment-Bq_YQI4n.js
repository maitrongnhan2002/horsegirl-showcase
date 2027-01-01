import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./boundingBoxRendererUboDeclaration-CDvqq0Nk.js";var a,o,s,c=e((()=>{t(),a=`boundingBoxRendererFragmentDeclaration`,o=`uniform vec4 color;
`,n.IncludesShadersStore[a]||(n.IncludesShadersStore[a]=o),s={name:a,shader:o}})),l,u,d,f,p=e((()=>{t(),c(),r(),l=`boundingBoxRendererPixelShader`,u=`#include<__decl__boundingBoxRendererFragment>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}`,n.ShadersStore[l]||(n.ShadersStore[l]=u),d=[s,i];for(let e of d)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);f={name:l,shader:u}}));export{p as n,f as t};