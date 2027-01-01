import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,t as n}from"./shaderStore--Pm9x_6V.js";import{n as r,t as i}from"./logDepthDeclaration-iYxuUQb1.js";import{n as a,t as o}from"./clipPlaneVertexDeclaration-leTg9sO5.js";import{n as s,t as c}from"./fogVertexDeclaration-CvTlgy5_.js";import{n as l,t as u}from"./clipPlaneVertex-CbVTvXu6.js";import{n as d,t as f}from"./logDepthVertex-DmLlkWz4.js";import{n as p,t as m}from"./fogVertex-jzIxk4CV.js";var h,g,_,v;e((()=>{t(),i(),a(),s(),l(),f(),p(),h=`skyVertexShader`,g=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
uniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vertexOutputs.vColor=vertexInputs.color;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,n.ShadersStoreWGSL[h]||(n.ShadersStoreWGSL[h]=g),_=[r,o,c,u,d,m];for(let e of _)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};