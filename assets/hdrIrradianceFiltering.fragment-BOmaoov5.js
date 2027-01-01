import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./helperFunctions-HwwDM2C1.js";import{i as a,n as o,r as s,t as c}from"./hdrFilteringFunctions-CDAdXuyz.js";import{n as l,t as u}from"./pbrBRDFFunctions-DaamUxSL.js";var d,f,p,m,h=e((()=>{t(),r(),a(),u(),o(),d=`hdrIrradianceFilteringPixelShader`,f=`#include<helperFunctions>
#include<importanceSampling>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
uniform samplerCube inputTexture;
#ifdef IBL_CDF_FILTERING
uniform sampler2D icdfTexture;
#endif
uniform vec2 vFilteringInfo;uniform float hdrScale;varying vec3 direction;void main() {vec3 color=irradiance(inputTexture,direction,vFilteringInfo,0.0,vec3(1.0),direction
#ifdef IBL_CDF_FILTERING
,icdfTexture
#endif
);gl_FragColor=vec4(color*hdrScale,1.0);}`,n.ShadersStore[d]||(n.ShadersStore[d]=f),p=[i,s,l,c];for(let e of p)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);m={name:d,shader:f}}));export{h as n,m as t};