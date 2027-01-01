import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./imageProcessingDeclaration-C-V_-qyX.js";import{n as a,t as o}from"./helperFunctions-HwwDM2C1.js";import{n as s,t as c}from"./imageProcessingFunctions-CcMwnfbA.js";var l,u,d,f,p=e((()=>{t(),r(),a(),s(),l=`imageProcessingPixelShader`,u=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<imageProcessingDeclaration>
#include<helperFunctions>
#include<imageProcessingFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void)
{vec4 result=texture2D(textureSampler,vUV);result.rgb=max(result.rgb,vec3(0.));
#ifdef IMAGEPROCESSING
#ifndef FROMLINEARSPACE
result.rgb=toLinearSpace(result.rgb);
#endif
result=applyImageProcessing(result);
#else
#ifdef FROMLINEARSPACE
result=applyImageProcessing(result);
#endif
#endif
gl_FragColor=result;}`,n.ShadersStore[l]||(n.ShadersStore[l]=u),d=[i,o,c];for(let e of d)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);f={name:l,shader:u}}));export{p as n,f as t};