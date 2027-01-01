import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./bonesDeclaration-CtsQ_hS6.js";import{i as a,n as o,r as s,t as c}from"./bakedVertexAnimation-CejvjYNR.js";import{n as l,t as u}from"./morphTargetsVertexGlobalDeclaration-lll260JC.js";import{n as d,t as f}from"./morphTargetsVertexDeclaration-Bn9H2d3H.js";import{n as p,t as m}from"./helperFunctions-HwwDM2C1.js";import{n as h,t as g}from"./sceneVertexDeclaration-D3CysvwM.js";import{n as _,t as v}from"./meshVertexDeclaration-Bsehj-mx.js";import{n as y,t as b}from"./sceneUboDeclaration-CJBFmYx_.js";import{n as x,t as S}from"./meshUboDeclaration-Dp1sL4nG.js";import{n as ee,t as te}from"./clipPlaneVertexDeclaration-BUgOtBFd.js";import{n as C,t as w}from"./morphTargetsVertexGlobal-ClRDtDHT.js";import{n as T,t as E}from"./morphTargetsVertex-CoxDs-sP.js";import{n as D,t as O}from"./instancesVertex-B0ooqidg.js";import{n as k,t as A}from"./bonesVertex-CWu8ehsN.js";import{n as j,t as M}from"./shadowMapVertexMetric-DxYUGzOP.js";import{n as N,t as P}from"./clipPlaneVertex-DRxjElOm.js";var F,I,L,ne=e((()=>{t(),g(),v(),F=`shadowMapVertexDeclaration`,I=`#include<sceneVertexDeclaration>
#include<meshVertexDeclaration>
`,n.IncludesShadersStore[F]||(n.IncludesShadersStore[F]=I),L={name:F,shader:I}})),R,z,B,V=e((()=>{t(),b(),S(),R=`shadowMapUboDeclaration`,z=`layout(std140,column_major) uniform;
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`,n.IncludesShadersStore[R]||(n.IncludesShadersStore[R]=z),B={name:R,shader:z}})),H,U,W,G=e((()=>{t(),H=`shadowMapVertexExtraDeclaration`,U=`#if SM_NORMALBIAS==1
uniform vec3 lightDataSM;
#endif
uniform vec3 biasAndScaleSM;uniform vec2 depthValuesSM;varying float vDepthMetricSM;
#if SM_USEDISTANCE==1
varying vec3 vPositionWSM;
#endif
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
varying float zSM;
#endif
`,n.IncludesShadersStore[H]||(n.IncludesShadersStore[H]=U),W={name:H,shader:U}})),K,q,J,Y=e((()=>{t(),K=`shadowMapVertexNormalBias`,q=`#if SM_NORMALBIAS==1
#if SM_DIRECTIONINLIGHTDATA==1
vec3 worldLightDirSM=normalize(-lightDataSM.xyz);
#else
vec3 directionToLightSM=lightDataSM.xyz-worldPos.xyz;vec3 worldLightDirSM=normalize(directionToLightSM);
#endif
float ndlSM=dot(vNormalW,worldLightDirSM);float sinNLSM=sqrt(1.0-ndlSM*ndlSM);float normalBiasSM=biasAndScaleSM.y*sinNLSM;worldPos.xyz-=vNormalW*normalBiasSM;
#endif
`,n.IncludesShadersStore[K]||(n.IncludesShadersStore[K]=q),J={name:K,shader:q}})),X,Z,Q,$,re=e((()=>{t(),r(),a(),u(),f(),p(),g(),v(),ne(),b(),S(),V(),G(),ee(),w(),E(),O(),k(),o(),Y(),M(),N(),X=`shadowMapVertexShader`,Z=`attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#ifdef INSTANCES
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#endif
#include<helperFunctions>
#include<__decl__shadowMapVertex>
#ifdef ALPHATEXTURE
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#include<shadowMapVertexExtraDeclaration>
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#ifdef NORMAL
vec3 normalUpdated=normal;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);
#ifdef NORMAL
mat3 normWorldSM=mat3(finalWorld);
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vec3 vNormalW=normalUpdated/vec3(dot(normWorldSM[0],normWorldSM[0]),dot(normWorldSM[1],normWorldSM[1]),dot(normWorldSM[2],normWorldSM[2]));vNormalW=normalize(normWorldSM*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normWorldSM=transposeMat3(inverseMat3(normWorldSM));
#endif
vec3 vNormalW=normalize(normWorldSM*normalUpdated);
#endif
#endif
#include<shadowMapVertexNormalBias>
gl_Position=viewProjection*worldPos;
#include<shadowMapVertexMetric>
#ifdef ALPHATEXTURE
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<clipPlaneVertex>
}`,n.ShadersStore[X]||(n.ShadersStore[X]=Z),Q=[i,s,l,d,m,h,_,L,y,x,B,W,te,C,T,D,A,c,J,j,P];for(let e of Q)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);$={name:X,shader:Z}}));export{$ as n,re as t};