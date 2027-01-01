import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{t as r}from"./logDepthFragment-C-esB51I.js";import{n as i}from"./fogFragment-CuX-Lta4.js";var a,o,s,c=e((()=>{t(),r(),i(),a=`gaussianSplattingFragmentDeclaration`,o=`fn gaussianColor(inColor: vec4f,inPosition: vec2f)->vec4f
{var A : f32=-dot(inPosition,inPosition);if (A>-4.0)
{var B: f32=exp(A)*inColor.a;
#include<logDepthFragment>
var color: vec4f=vec4f(inColor.rgb,B);
#ifdef FOG
#include<fogFragment>
#endif
return color;} else {return vec4f(0.0);}}
`,n.IncludesShadersStoreWGSL[a]||(n.IncludesShadersStoreWGSL[a]=o),s={name:a,shader:o}}));export{c as n,s as t};