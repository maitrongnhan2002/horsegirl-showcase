import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./imageProcessingDeclaration-B6UUhbxI.js";import{n as a,t as o}from"./helperFunctions-D0T0Tjl_.js";import{n as s,t as c}from"./imageProcessingFunctions-Bd5RiwVa.js";var l,u,d,f,p=e((()=>{t(),r(),a(),s(),l=`imageProcessingPixelShader`,u=`varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#include<imageProcessingDeclaration>
#include<helperFunctions>
#include<imageProcessingFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=textureSample(textureSampler,textureSamplerSampler,input.vUV);result=vec4f(max(result.rgb,vec3f(0.)),result.a);
#ifdef IMAGEPROCESSING
#ifndef FROMLINEARSPACE
result=vec4f(toLinearSpaceVec3(result.rgb),result.a);
#endif
result=applyImageProcessing(result);
#else
#ifdef FROMLINEARSPACE
result=applyImageProcessing(result);
#endif
#endif
fragmentOutputs.color=result;}`,n.ShadersStoreWGSL[l]||(n.ShadersStoreWGSL[l]=u),d=[i,o,c];for(let e of d)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);f={name:l,shader:u}}));export{p as n,f as t};