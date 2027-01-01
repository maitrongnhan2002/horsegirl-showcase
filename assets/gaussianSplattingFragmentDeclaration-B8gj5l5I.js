import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{t as r}from"./logDepthFragment-B7voZUCm.js";import{n as i}from"./fogFragment-2BhWHlJQ.js";var a,o,s,c=e((()=>{t(),r(),i(),a=`gaussianSplattingFragmentDeclaration`,o=`vec4 gaussianColor(vec4 inColor)
{float A=-dot(vPosition,vPosition);if (A<-4.0) discard;float B=exp(A)*inColor.a;
#include<logDepthFragment>
vec3 color=inColor.rgb;
#ifdef FOG
#include<fogFragment>
#endif
return vec4(color,B);}
`,n.IncludesShadersStore[a]||(n.IncludesShadersStore[a]=o),s={name:a,shader:o}}));export{c as n,s as t};