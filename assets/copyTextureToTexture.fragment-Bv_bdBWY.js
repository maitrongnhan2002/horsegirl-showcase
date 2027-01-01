import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./helperFunctions-HwwDM2C1.js";var a,o,s,c,l=e((()=>{t(),r(),a=`copyTextureToTexturePixelShader`,o=`uniform float conversion;uniform sampler2D textureSampler;uniform float lodLevel;varying vec2 vUV;
#include<helperFunctions>
void main(void) 
{
#ifdef NO_SAMPLER
vec4 color=texelFetch(textureSampler,ivec2(gl_FragCoord.xy),0);
#else
vec4 color=textureLod(textureSampler,vUV,lodLevel);
#endif
#ifdef DEPTH_TEXTURE
gl_FragDepth=color.r;
#else
if (conversion==1.) {color=toLinearSpace(color);} else if (conversion==2.) {color=toGammaSpace(color);}
gl_FragColor=color;
#endif
}
`,n.ShadersStore[a]||(n.ShadersStore[a]=o),s=[i];for(let e of s)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);c={name:a,shader:o}}));export{l as n,c as t};