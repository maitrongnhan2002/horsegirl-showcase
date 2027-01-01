const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/textureMerger.fragment-CUPe3D60.js","assets/rolldown-runtime-DoHqwKmD.js","assets/shaderStore--Pm9x_6V.js","assets/textureMerger.fragment-DO-Qb3xQ.js","assets/greasedLine.vertex-C1-Ko7YN.js","assets/greasedLine.vertex-Czn4ss1X.js","assets/instancesDeclaration-A5lc06wB.js","assets/sceneUboDeclaration-DNwyjCpX.js","assets/meshUboDeclaration--dXYHKze.js","assets/instancesVertex-BojykWf9.js","assets/greasedLine.fragment-kNpS3r4T.js","assets/greasedLine.fragment-d8u1Z3Tk.js","assets/greasedLine.vertex-Wn-vmw8H.js","assets/greasedLine.vertex-QctwZLK8.js","assets/instancesDeclaration-C9YLeJDE.js","assets/instancesVertex-B0ooqidg.js","assets/greasedLine.fragment-B0D8AjqE.js","assets/greasedLine.fragment-CUuyVPd-.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{a as t,i as n,r,t as i}from"./internalTexture-BmjTDCeS.js";import{n as a,t as o}from"./logger-CRJ4T8gV.js";import{n as s,t as c}from"./performanceConfigurator-BxmmDT-I.js";import{m as l,p as u,y as d}from"./thinEngine.pure-BdCL1m3N.js";import{n as f,t as p}from"./engine.pure-CmziVvgt.js";import{a as m,l as ee,n as te,t as ne}from"./engine-CgMgkU_9.js";import{a as re,o as h}from"./engine.renderTargetTexture.pure-DDms2PyU.js";import{a as g,c as _,i as v,o as y}from"./math.vector.pure-wE22GOJy.js";import{i as ie,r as ae}from"./typeStore-1z4ihf8x.js";import{a as b,t as x}from"./math.color.pure-Cs_qmsZy.js";import{c as oe,i as se}from"./math.path-0ur2skfX.js";import{n as S,t as C}from"./preload-helper-8Hyl3bck.js";import{o as ce,s as le}from"./tools.pure-r7xtFEgs.js";import{l as w,r as ue,t as de}from"./buffer.pure-D7r9kGDk.js";import{D as fe,T,a as pe,t as me}from"./mesh.pure-CkDR0sof.js";import{n as he,t as ge}from"./materialDefines-CDBcMiuu.js";import{i as _e,o as ve}from"./material.detailMapConfiguration-EkYkEHva.js";import{n as E,t as D}from"./rawTexture-Drm1wXAM.js";import{n as ye,r as be}from"./textBuilder-MpvrgKaD.js";import{r as xe,t as Se}from"./proceduralTexture.pure-wENsxSJn.js";import{a as O,i as k,n as A,r as j,t as Ce}from"./textureSampling.functions-aSYGvN5J.js";import{c as we,s as Te}from"./dumpTools.pure-BF6RvcU9.js";import{n as Ee,s as De}from"./shaderMaterial.pure-B22Ge9w8.js";import{i as Oe,r as ke}from"./linesMesh.pure-Bw-W7B9Z.js";var M,N,P=e((()=>{a(),f(),r(),l(),s(),h(),M=class{constructor(){this.renderWidth=512,this.renderHeight=256,this.textureSize=512,this.deterministicLockstep=!1,this.lockstepMaxSteps=4}},N=class extends p{isDeterministicLockStep(){return this._options.deterministicLockstep}getLockstepMaxSteps(){return this._options.lockstepMaxSteps}getHardwareScalingLevel(){return 1}get supportsUniformBuffers(){return!!this._options?.enableMultiview||this.webGLVersion>1&&!this.disableUniformBuffers}constructor(e=new M){super(null),e.deterministicLockstep===void 0&&(e.deterministicLockstep=!1),e.timeStep!==void 0&&(this._timeStep=e.timeStep),e.lockstepMaxSteps===void 0&&(e.lockstepMaxSteps=4),this._options=e,c.SetMatrixPrecision(!!e.useHighPrecisionMatrix),this._caps={maxTexturesImageUnits:16,maxVertexTextureImageUnits:16,maxCombinedTexturesImageUnits:32,maxTextureSize:512,maxCubemapTextureSize:512,maxDrawBuffers:0,maxRenderTextureSize:512,maxVertexAttribs:16,maxVaryingVectors:16,maxFragmentUniformVectors:16,maxVertexUniformVectors:16,shaderFloatPrecision:10,standardDerivatives:!1,astc:null,pvrtc:null,etc1:null,etc2:null,bptc:null,maxAnisotropy:0,uintIndices:!1,fragmentDepthSupported:!1,highPrecisionShaderSupported:!0,colorBufferFloat:!1,blendFloat:!1,supportFloatTexturesResolve:!1,rg11b10ufColorRenderable:!1,textureFloat:!1,textureFloatLinearFiltering:!1,textureFloatRender:!1,textureHalfFloat:!1,textureHalfFloatLinearFiltering:!1,textureHalfFloatRender:!1,textureLOD:!1,texelFetch:!1,drawBuffersExtension:!1,depthTextureExtension:!1,vertexArrayObject:!1,instancedArrays:!1,supportOcclusionQuery:!1,canUseTimestampForTimerQuery:!1,maxMSAASamples:1,blendMinMax:!1,canUseGLInstanceID:!1,canUseGLVertexID:!1,supportComputeShaders:!1,supportSRGBBuffers:!1,supportTransformFeedbacks:!1,textureMaxLevel:!1,texture2DArrayMaxLayerCount:128,disableMorphTargetTexture:!1,textureNorm16:!1,blendParametersPerTarget:!1,dualSourceBlending:!1,supportReadWriteStorageTextures:!1},e.enableMultiview&&(this._caps.multiview={framebufferTextureMultiviewOVR:()=>{}}),this._features={forceBitmapOverHTMLImageElement:!1,supportRenderAndCopyToLodForFloatTextures:!1,supportDepthStencilTexture:!1,supportShadowSamplers:!1,uniformBufferHardCheckMatrix:!1,allowTexturePrefiltering:!1,trackUbosInFrame:!1,checkUbosContentBeforeUpload:!1,supportCSM:!1,basisNeedsPOT:!1,support3DTextures:!1,needTypeSuffixInShaderConstants:!1,supportMSAA:!1,supportSSAO2:!1,supportIBLShadows:!1,supportMeshBlending:!1,supportExtendedTextureFormats:!1,supportSwitchCaseInShader:!1,supportSyncTextureRead:!1,needsInvertingBitmap:!1,useUBOBindingCache:!1,needShaderCodeInlining:!1,needToAlwaysBindUniformBuffers:!1,supportRenderPasses:!0,supportSpriteInstancing:!1,forceVertexBufferStrideAndOffsetMultiple4Bytes:!1,_checkNonFloatVertexBuffersDontRecreatePipelineContext:!1},e.renderingCanvas&&(this._renderingCanvas=e.renderingCanvas),o.Log(`Babylon.js v${p.Version} - Null engine`);let t=typeof self<`u`?self:typeof global<`u`?global:window;typeof URL>`u`&&(t.URL={createObjectURL:function(){},revokeObjectURL:function(){}}),typeof Blob>`u`&&(t.Blob=function(){})}createVertexBuffer(e){let t=new u;return t.references=1,t}createIndexBuffer(e){let t=new u;return t.references=1,t}clear(e,t,n,r=!1){}getRenderWidth(e=!1){return!e&&this._currentRenderTarget?this._currentRenderTarget.width:this._options.renderWidth}getRenderHeight(e=!1){return!e&&this._currentRenderTarget?this._currentRenderTarget.height:this._options.renderHeight}setViewport(e,t,n){this._cachedViewport=e}createUniformBuffer(e){let t=new u;return t.references=1,t.capacity=e instanceof Array?e.length*Float32Array.BYTES_PER_ELEMENT:e.byteLength,t}createDynamicUniformBuffer(e){return this.createUniformBuffer(e)}updateUniformBuffer(e,t,n,r){}bindUniformBufferBase(e,t,n){}bindUniformBlock(e,t,n){}createShaderProgram(e,t,n,r,i){return{__SPECTOR_rebuildProgram:null}}getUniforms(e,t){return[]}getAttributes(e,t){return[]}bindSamplers(e){this._currentEffect=null}enableEffect(e){e=e!==null&&d(e)?e.effect:e,this._currentEffect=e,e&&(e.onBind&&e.onBind(e),e._onBindObservable&&e._onBindObservable.notifyObservers(e))}setStateCullFaceType(e,t){}setState(e,t=0,n,r=!1,i,a,o=0){}setIntArray(e,t){return!0}setIntArray2(e,t){return!0}setIntArray3(e,t){return!0}setIntArray4(e,t){return!0}setFloatArray(e,t){return!0}setFloatArray2(e,t){return!0}setFloatArray3(e,t){return!0}setFloatArray4(e,t){return!0}setArray(e,t){return!0}setArray2(e,t){return!0}setArray3(e,t){return!0}setArray4(e,t){return!0}setMatrices(e,t){return!0}setMatrix3x3(e,t){return!0}setMatrix2x2(e,t){return!0}setFloat(e,t){return!0}setFloat2(e,t,n){return!0}setFloat3(e,t,n,r){return!0}setBool(e,t){return!0}setFloat4(e,t,n,r,i){return!0}setAlphaMode(e,t=!1,n=0){this._alphaMode[n]!==e&&(this.alphaState.setAlphaBlend(e!==0,0),t||this.setDepthWrite(e===0),this._alphaMode[n]=e)}bindBuffers(e,t,n){}wipeCaches(e){this.preventCacheWipeBetweenFrames||(this.resetTextureCache(),this._currentEffect=null,e&&(this._currentProgram=null,this._stencilStateComposer.reset(),this.depthCullingState.reset(),this.alphaState.reset()),this._cachedVertexBuffers=null,this._cachedIndexBuffer=null,this._cachedEffectForVertexBuffers=null)}draw(e,t,n,r){}drawElementsType(e,t,n,r){}drawArraysType(e,t,n,r){}_createTexture(){return{}}_releaseTexture(e){}createTexture(e,t,n,r,a=3,o=null,s=null,c=null,l=null,u=null,d=null,f){let p=new i(this,1);return p.url=String(e),p.generateMipMaps=!t,p.samplingMode=a,p.invertY=n,p.baseWidth=this._options.textureSize,p.baseHeight=this._options.textureSize,p.width=this._options.textureSize,p.height=this._options.textureSize,u&&(p.format=u),c&&(p._buffer=c),p.isReady=!0,o&&setTimeout(()=>{o(p)}),this._internalTexturesCache.push(p),p}_createHardwareRenderTargetWrapper(e,t,n){let r=new re(e,t,n,this);return this._renderTargetWrapperCache.push(r),r}createRenderTargetTexture(e,t){let n=this._createHardwareRenderTargetWrapper(!1,!1,e),r={};t!==void 0&&typeof t==`object`?(r.generateMipMaps=t.generateMipMaps,r.generateDepthBuffer=t.generateDepthBuffer===void 0||t.generateDepthBuffer,r.generateStencilBuffer=r.generateDepthBuffer&&t.generateStencilBuffer,r.type=t.type===void 0?0:t.type,r.samplingMode=t.samplingMode===void 0?3:t.samplingMode):(r.generateMipMaps=t,r.generateDepthBuffer=!0,r.generateStencilBuffer=!1,r.type=0,r.samplingMode=3);let a=new i(this,5);n.setTexture(a);let o=e.width||e,s=e.height||e;return n._generateDepthBuffer=r.generateDepthBuffer,n._generateStencilBuffer=!!r.generateStencilBuffer,a.baseWidth=o,a.baseHeight=s,a.width=o,a.height=s,a.isReady=!0,a.samples=1,a.generateMipMaps=!!r.generateMipMaps,a.samplingMode=r.samplingMode,a.type=r.type,this._internalTexturesCache.push(a),n}createMultiviewRenderTargetTexture(e,t){if(!this.getCaps().multiview)throw Error(`Multiview is not supported`);let n=this._createHardwareRenderTargetWrapper(!1,!1,{width:e,height:t}),r=new i(this,5,!0);return r.baseWidth=e,r.baseHeight=t,r.width=e,r.height=t,r.isMultiview=!0,r.isReady=!0,r.format=5,r.samples=1,n.setTextures(r),n}bindMultiviewFramebuffer(e){this.bindFramebuffer(e,void 0,void 0,void 0,!0)}createRenderTargetCubeTexture(e,t){let n=this._createHardwareRenderTargetWrapper(!1,!0,e),r={generateMipMaps:!0,generateDepthBuffer:!0,generateStencilBuffer:!1,type:0,samplingMode:3,format:5,...t};r.generateStencilBuffer=r.generateDepthBuffer&&r.generateStencilBuffer,(r.type===1&&!this._caps.textureFloatLinearFiltering||r.type===2&&!this._caps.textureHalfFloatLinearFiltering)&&(r.samplingMode=1),n._generateDepthBuffer=r.generateDepthBuffer,n._generateStencilBuffer=!!r.generateStencilBuffer;let a=new i(this,5);return a.baseWidth=e,a.baseHeight=e,a.width=e,a.height=e,a.isReady=!0,a.isCube=!0,a.samples=1,a.generateMipMaps=!!r.generateMipMaps,a.samplingMode=r.samplingMode,a.type=r.type,this._internalTexturesCache.push(a),n}updateTextureSamplingMode(e,t){t.samplingMode=e}createRawTexture(e,t,n,r,a,o,s,c=null,l=0,u=0,d=!1){let f=new i(this,3);return f.baseWidth=t,f.baseHeight=n,f.width=t,f.height=n,f.format=r,f.generateMipMaps=a,f.samplingMode=s,f.invertY=o,f._compression=c,f.type=l,f._useSRGBBuffer=d,this._doNotHandleContextLost||(f._bufferView=e),f}updateRawTexture(e,t,n,r,i=null,a=0,o=!1){e&&(e._bufferView=t,e.format=n,e.invertY=r,e._compression=i,e.type=a,e._useSRGBBuffer=o)}updateTextureData(e,t,n,r,i,a,o=0,s=0,c=!1){o===0&&s===0&&n===0&&r===0&&i===e.width&&a===e.height&&(e._bufferView=t)}bindFramebuffer(e,t,n,r,i){this._currentRenderTarget&&this.unBindFramebuffer(this._currentRenderTarget),this._currentRenderTarget=e,this._currentFramebuffer=null,this._cachedViewport&&!i&&this.setViewport(this._cachedViewport,n,r)}unBindFramebuffer(e,t=!1,n){this._currentRenderTarget=null,n&&n(),this._currentFramebuffer=null}createDynamicVertexBuffer(e){let t=new u;return t.references=1,t.capacity=1,t}updateDynamicTexture(e,t,n,r=!1,i){}areAllEffectsReady(){return!0}getError(){return 0}_getUnpackAlignement(){return 1}_unpackFlipY(e){}updateDynamicIndexBuffer(e,t,n=0){}updateDynamicVertexBuffer(e,t,n,r){}_bindTextureDirectly(e,t){return this._boundTexturesCache[this._activeChannel]!==t&&(this._boundTexturesCache[this._activeChannel]=t,!0)}_bindTexture(e,t){e<0||this._bindTextureDirectly(0,t)}_deleteBuffer(e){}releaseEffects(){}displayLoadingUI(){}hideLoadingUI(){}set loadingUIText(e){}flushFramebuffer(){}_uploadCompressedDataToTextureDirectly(e,t,n,r,i,a=0,o=0){}_uploadDataToTextureDirectly(e,t,n=0,r=0){}_uploadArrayBufferViewToTexture(e,t,n=0,r=0){}_uploadImageToTexture(e,t,n=0,r=0){}}})),F=e((()=>{P(),ne(),m(),te(),ee()}));function Ae(e,t,n,r,i){return(1-e)*(1-e)*(1-e)*t+3*(1-e)*(1-e)*e*n+3*(1-e)*e*e*r+e*e*e*i}function je(e,t=new g(0,1),n=new g(0,.1),r=new g(0,.1),i=new g(1300,.1)){return Ae((e/i.x)**.333333,t.y,n.y,r.y,i.y)}var Me=e((()=>{_()}));function I(e){return`texture`in e}function L(e){return`value`in e}async function Ne(e,t,n){let r=[t.red,t.green,t.blue,t.alpha];t.sharedSampling&&(r=k(`Texture merger '${e}'`,r,e=>e&&I(e)?e.texture:null,()=>({value:1})));let i=[],a=[];for(let e=0;e<4;e++){let t=r[e];if(t){if(I(t)){if(t.sourceChannel<0||t.sourceChannel>3)throw Error(`Source channel must be between 0 and 3 (R, G, B, A)`);let n=i.indexOf(t.texture);n===-1&&(n=i.length,i.push(t.texture)),a[e]=n}else if(L(t)){if(t.value<0||t.value>1)throw Error(`Constant value must be between 0.0 and 1.0`);a[e]=-1}else throw Error(`Invalid channel input configuration`)}else a[e]=-1}let s=t.outputSize;if(!s&&i.length>0){let e=0;for(let t of i){let n=t.getSize(),r=Math.max(n.width,n.height);r>e&&(e=r,s=n.width===n.height?e:n)}}s||=512;let c=[],l=new Set;for(let e=0;e<4;e++){let t=r[e],n=[`RED`,`GREEN`,`BLUE`,`ALPHA`][e];if(t&&I(t)){c.push(`${n}_FROM_TEXTURE`);let t=a[e];l.add(t)}}l.forEach(e=>{c.push(`USE_TEXTURE${e}`)});let u=Ce(i),d=!t.sharedSampling||u,f=new Set;if(!d)for(let e=0;e<i.length;e++)j(i[e])&&(f.add(e),c.push(`TEXTURE${e}_MATRIX`));let p={type:2,format:5,samplingMode:1,generateDepthBuffer:!1,generateMipMaps:!1,shaderLanguage:+!!n.getEngine().isWebGPU,extraInitializationsAsync:async()=>{n.getEngine().isWebGPU?await Promise.all([C(()=>import(`./textureMerger.fragment-CUPe3D60.js`),__vite__mapDeps([0,1,2]))]):await Promise.all([C(()=>import(`./textureMerger.fragment-DO-Qb3xQ.js`),__vite__mapDeps([3,1,2]))])},skipSceneRegistration:!0},m=new Se(e,s,R,n,p);m.refreshRate=-1,m.defines=c.length>0?`#define `+c.join(`
#define `)+`
`:``;for(let e=0;e<i.length;e++)m.setTexture(`inputTexture${e}`,i[e]),f.has(e)&&m.setMatrix(`inputTexture${e}Matrix`,i[e].getTextureMatrix());if(i.length>0){let n=i[0],r=i.every(e=>e.wrapU===n.wrapU&&e.wrapV===n.wrapV);t.sharedSampling?(r||o.Warn(`Texture merger '${e}': input textures use different wrap modes; using the wrap modes of the first input texture.`),A(n,m,u)):r&&u&&i.every(e=>e.coordinatesIndex===n.coordinatesIndex)&&A(n,m,!0)}for(let e=0;e<4;e++){let t=r[e],n=[`red`,`green`,`blue`,`alpha`][e];if(t&&I(t)){let r=a[e];m.setInt(`${n}TextureIndex`,r),m.setInt(`${n}SourceChannel`,t.sourceChannel)}else{let r;r=t&&L(t)?t.value:+(e===3),m.setFloat(`${n}ConstantValue`,r)}}return await new Promise((e,t)=>{m.executeWhenReady(()=>{try{m.render(),e(m)}catch(e){t(e instanceof Error?e:Error(String(e)))}})})}function Pe(e,t){return{texture:e,sourceChannel:t}}function Fe(e){return{value:e}}function Ie(e,t,n,r){return{red:e,green:t,blue:n,alpha:r}}var R,Le=e((()=>{xe(),a(),O(),S(),R=`textureMerger`})),z,B=e((()=>{b(),z=class{},z.DEFAULT_COLOR=x.White(),z.DEFAULT_WIDTH_ATTENUATED=1,z.DEFAULT_WIDTH=.1})),V,H=e((()=>{oe(),w(),_(),be(),E(),f(),B(),V=class e{static ConvertPoints(e,t){if(e.length&&Array.isArray(e)&&typeof e[0]==`number`)return[e];if(e.length&&Array.isArray(e[0])&&typeof e[0][0]==`number`)return e;if(e.length&&!Array.isArray(e[0])&&e[0]instanceof y){let t=[];for(let n=0;n<e.length;n++){let r=e[n];t.push(r.x,r.y,r.z)}return[t]}if(e.length>0&&Array.isArray(e[0])&&e[0].length>0&&e[0][0]instanceof y){let t=[],n=e;for(let e of n)t.push(e.flatMap(e=>[e.x,e.y,e.z]));return t}if(e instanceof Float32Array){if(t?.floatArrayStride){let n=[],r=t.floatArrayStride*3;for(let t=0;t<e.length;t+=r){let i=Array(r);for(let n=0;n<r;n++)i[n]=e[t+n];n.push(i)}return n}return[Array.from(e)]}if(e.length&&e[0]instanceof Float32Array){let t=[];for(let n of e)t.push(Array.from(n));return t}return[]}static OmitZeroLengthPredicate(e,t,n){let r=[];return t.subtract(e).lengthSquared()>0&&r.push([e,t]),n.subtract(t).lengthSquared()>0&&r.push([t,n]),e.subtract(n).lengthSquared()>0&&r.push([n,e]),r.length===0?null:r}static OmitDuplicatesPredicate(t,n,r,i){let a=[];return e._SearchInPoints(t,n,i)||a.push([t,n]),e._SearchInPoints(n,r,i)||a.push([n,r]),e._SearchInPoints(r,t,i)||a.push([r,t]),a.length===0?null:a}static _SearchInPoints(e,t,n){for(let r of n)for(let n=0;n<r.length;n++)if(r[n]?.equals(e)&&(r[n+1]?.equals(t)||r[n-1]?.equals(t)))return!0;return!1}static MeshesToLines(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=i.getVerticesData(ue.PositionKind),o=i.getIndices();if(a&&o)for(let e=0,s=0;e<o.length;e++){let c=o[s++]*3,l=o[s++]*3,u=o[s++]*3,d=new y(a[c],a[c+1],a[c+2]),f=new y(a[l],a[l+1],a[l+2]),p=new y(a[u],a[u+1],a[u+2]);if(t){let s=t(d,f,p,n,e,c,i,r,a,o);if(s)for(let e of s)n.push(e)}else n.push([d,f],[f,p],[p,d])}}return n}static ToVector3Array(e){if(Array.isArray(e[0])){let t=[],n=e;for(let e of n){let n=[];for(let t=0;t<e.length;t+=3)n.push(new y(e[t],e[t+1],e[t+2]));t.push(n)}return t}let t=e,n=[];for(let e=0;e<t.length;e+=3)n.push(new y(t[e],t[e+1],t[e+2]));return n}static ToNumberArray(e){return e.flatMap(e=>[e.x,e.y,e.z])}static GetPointsCountInfo(e){let t=Array(e.length),n=0;for(let r=e.length;r--;)t[r]=e[r].length/3,n+=t[r];return{total:n,counts:t}}static GetLineLength(t){if(t.length===0)return 0;let n;n=typeof t[0]==`number`?e.ToVector3Array(t):t;let r=v.Vector3[0],i=0;for(let e=0;e<n.length-1;e++){let t=n[e],a=n[e+1];i+=a.subtractToRef(t,r).length()}return i}static GetLineLengthArray(e,t){let n=t?new Float32Array(t,0,e.length/3):new Float32Array(e.length/3),r=0;for(let t=0,i=e.length/3-1;t<i;t++){let i=e[t*3+0],a=e[t*3+1],o=e[t*3+2];i-=e[t*3+3],a-=e[t*3+4],o-=e[t*3+5];let s=Math.sqrt(i*i+a*a+o*o);r+=s,n[t+1]=r}return n}static SegmentizeSegmentByCount(e,t,n){let r=[],i=t.subtract(e),a=v.Vector3[0];a.setAll(n);let o=v.Vector3[1];i.divideToRef(a,o);let s=e.clone();r.push(s);for(let e=0;e<n;e++)s=s.clone(),r.push(s.addInPlace(o));return r}static SegmentizeLineBySegmentLength(t,n){let r=t[0]instanceof y?e.GetLineSegments(t):typeof t[0]==`number`?e.GetLineSegments(e.ToVector3Array(t)):t,i=[];for(let t of r)if(t.length>n){let r=e.SegmentizeSegmentByCount(t.point1,t.point2,Math.ceil(t.length/n));for(let e of r)i.push(e)}else i.push(t.point1),i.push(t.point2);return i}static SegmentizeLineBySegmentCount(t,n){let r=typeof t[0]==`number`?e.ToVector3Array(t):t,i=e.GetLineLength(r)/n;return e.SegmentizeLineBySegmentLength(r,i)}static GetLineSegments(e){let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=i.subtract(r).length();t.push({point1:r,point2:i,length:a})}return t}static GetMinMaxSegmentLength(t){let n=e.GetLineSegments(t).sort(e=>e.length);return{min:n[0].length,max:n[n.length-1].length}}static GetPositionOnLineByVisibility(e,t,n,r=!1){let i=t*n,a=0,o=0,s=e.length;for(let t=0;t<s;t++){if(i<=a+e[t].length){o=t;break}a+=e[t].length}let c=(i-a)/e[o].length;return e[o].point2.subtractToRef(e[o].point1,v.Vector3[0]),v.Vector3[0].scaleToRef(c,v.Vector3[1]),r||v.Vector3[1].addInPlace(e[o].point1),v.Vector3[1].clone()}static GetCircleLinePoints(e,t,n=0,r=e,i=Math.PI*2/t){let a=[];for(let o=0;o<=t;o++)a.push(new y(Math.cos(o*i)*e,Math.sin(o*i)*r,n));return a}static GetBezierLinePoints(e,t,n,r){return se.CreateQuadraticBezier(e,t,n,r).getPoints().flatMap(e=>[e.x,e.y,e.z])}static GetArrowCap(e,t,n,r,i,a=0,o=0){return{points:[e.clone(),e.add(t.multiplyByFloats(n,n,n))],widths:[r,i,a,o]}}static GetPointsFromText(e,t,n,r,i=0,a=!0){let o=[],s=ye(e,t,n,r);for(let e of s){for(let t of e.paths){let e=[],n=t.getPoints();for(let t of n)e.push(t.x,t.y,i);o.push(e)}if(a)for(let t of e.holes){let e=[],n=t.getPoints();for(let t of n)e.push(t.x,t.y,i);o.push(e)}}return o}static Color3toRGBAUint8(e){let t=new Uint8Array(e.length*4);for(let n=0,r=0;n<e.length;n++)t[r++]=e[n].r*255,t[r++]=e[n].g*255,t[r++]=e[n].b*255,t[r++]=255;return t}static CreateColorsTexture(t,n,r,i){let a=i.getEngine().getCaps().maxTextureSize??1,o=n.length>a?a:n.length,s=Math.ceil(n.length/a);s>1&&(n=[...n,...Array(o*s-n.length).fill(n[0])]);let c=e.Color3toRGBAUint8(n),l=new D(c,o,s,p.TEXTUREFORMAT_RGBA,i,!1,!0,r);return l.name=t,l}static PrepareEmptyColorsTexture(e){return z.EmptyColorsTexture||(z.EmptyColorsTexture=new D(new Uint8Array(4),1,1,p.TEXTUREFORMAT_RGBA,e,!1,!1,D.NEAREST_NEAREST),z.EmptyColorsTexture.name=`grlEmptyColorsTexture`,z.EmptyColorsTexture.onDisposeObservable.addOnce(()=>{z.EmptyColorsTexture=null})),z.EmptyColorsTexture}static DisposeEmptyColorsTexture(){z.EmptyColorsTexture?.dispose(),z.EmptyColorsTexture=null}static BooleanToNumber(e){return+!!e}}}));function Re(e,t){if(e===`vertex`){let e={CUSTOM_VERTEX_DEFINITIONS:`
                attribute float grl_widths;
                #ifdef GREASED_LINE_USE_OFFSETS
                    attribute vec3 grl_offsets;
                #endif
                attribute float grl_colorPointers;
                varying float grlCounters;
                varying float grlColorPointer;

                #ifdef GREASED_LINE_CAMERA_FACING
                    attribute vec4 grl_previousAndSide;
                    attribute vec4 grl_nextAndCounters;

                    vec2 grlFix( vec4 i, float aspect ) {
                        vec2 res = i.xy / i.w;
                        res.x *= aspect;
                        return res;
                    }
                #else
                    attribute vec3 grl_slopes;
                    attribute float grl_counters;
                #endif
                `,CUSTOM_VERTEX_UPDATE_POSITION:`
                #ifdef GREASED_LINE_USE_OFFSETS
                    vec3 grlPositionOffset = grl_offsets;
                #else
                    vec3 grlPositionOffset = vec3(0.);
                #endif

                #ifdef GREASED_LINE_CAMERA_FACING
                    positionUpdated += grlPositionOffset;
                #else
                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);
                #endif
                `,CUSTOM_VERTEX_MAIN_END:`
                grlColorPointer = grl_colorPointers;

                #ifdef GREASED_LINE_CAMERA_FACING

                    float grlAspect = grl_aspect_resolution_lineWidth.x;
                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;

                    vec3 grlPrevious = grl_previousAndSide.xyz;
                    float grlSide = grl_previousAndSide.w;

                    vec3 grlNext = grl_nextAndCounters.xyz;
                    grlCounters = grl_nextAndCounters.w;
                    float grlWidth = grlBaseWidth * grl_widths;
                    
                    vec3 worldDir = normalize(grlNext - grlPrevious);
                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);
                    mat4 grlMatrix = viewProjection * finalWorld;
                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);
                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);
                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);
                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);
                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);

                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);

                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM
                        grlNormal.xy *= -.5 * grlWidth;
                    #else
                        grlNormal.xy *= .5 * grlWidth;
                    #endif

                    grlNormal *= grl_projection;

                    #ifdef GREASED_LINE_SIZE_ATTENUATION
                        grlNormal.xy *= grlFinalPosition.w;
                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;
                    #endif

                    grlFinalPosition.xy += grlNormal.xy * grlSide;
                    gl_Position = grlFinalPosition;

                    vPositionW = vec3(grlFinalPosition);
                #else
                    grlCounters = grl_counters;
                #endif
                `};return t&&(e[`!gl_Position\\=viewProjection\\*worldPos;`]=`//`),e}return e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
                    #ifdef PBR
                         #define grlFinalColor finalColor
                    #else
                         #define grlFinalColor color
                    #endif

                    varying float grlCounters;
                    varying float grlColorPointer;
                    uniform sampler2D grl_colors;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;
                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;
                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;
                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;

                    float grlUseDash = grl_dashOptions.x;
                    float grlDashArray = grl_dashOptions.y;
                    float grlDashOffset = grl_dashOptions.z;
                    float grlDashRatio = grl_dashOptions.w;

                    grlFinalColor.a *= step(grlCounters, grlVisibility);
                    if(grlFinalColor.a == 0.) discard;

                    if(grlUseDash == 1.){
                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));
                        if (grlFinalColor.a == 0.) discard;
                    }

                    #ifdef GREASED_LINE_HAS_COLOR
                        if (grlColorMode == 0.) {
                            grlFinalColor.rgb = grl_singleColor;
                        } else if (grlColorMode == 1.) {
                            grlFinalColor.rgb += grl_singleColor;
                        } else if (grlColorMode == 2.) {
                            grlFinalColor.rgb *= grl_singleColor;
                        }
                    #else
                        if (grlUseColors == 1.) {
                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE
                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);
                            #else
                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));
                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);
                            #endif
                            if (grlColorMode == 0.) {
                                grlFinalColor = grlColor;
                            } else if (grlColorMode == 1.) {
                                grlFinalColor += grlColor;
                            } else if (grlColorMode == 2.) {
                                grlFinalColor *= grlColor;
                            }
                        }
                    #endif
                `}:null}e((()=>{}));function ze(e,t){if(e===`vertex`){let e={CUSTOM_VERTEX_DEFINITIONS:`
                attribute grl_widths: f32;
                attribute grl_colorPointers: f32;
                varying grlCounters: f32;
                varying grlColorPointer: f32;

                #ifdef GREASED_LINE_USE_OFFSETS
                    attribute grl_offsets: vec3f;   
                #endif

                #ifdef GREASED_LINE_CAMERA_FACING
                    attribute grl_previousAndSide : vec4f;
                    attribute grl_nextAndCounters : vec4f;

                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {
                        var res = i.xy / i.w;
                        res.x *= aspect;
                        return res;
                    }
                #else
                    attribute grl_slopes: f32;
                    attribute grl_counters: f32;
                #endif


                `,CUSTOM_VERTEX_UPDATE_POSITION:`
                #ifdef GREASED_LINE_USE_OFFSETS
                    var grlPositionOffset: vec3f = input.grl_offsets;
                #else
                    var grlPositionOffset = vec3f(0.);
                #endif

                #ifdef GREASED_LINE_CAMERA_FACING
                    positionUpdated += grlPositionOffset;
                #else
                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);
                #endif
                `,CUSTOM_VERTEX_MAIN_END:`
                vertexOutputs.grlColorPointer = input.grl_colorPointers;

                #ifdef GREASED_LINE_CAMERA_FACING

                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;
                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;

                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;
                    let grlSide: f32 = input.grl_previousAndSide.w;

                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;
                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;

                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;

                    let worldDir: vec3f = normalize(grlNext - grlPrevious);
                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);
                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;
                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); 
                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);
                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);
                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);
                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);

                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);

                    let grlHalfWidth: f32 = 0.5 * grlWidth;
                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)
                        grlNormal.x *= -grlHalfWidth;
                        grlNormal.y *= -grlHalfWidth;
                    #else
                        grlNormal.x *= grlHalfWidth;
                        grlNormal.y *= grlHalfWidth;
                    #endif

                    grlNormal *= uniforms.grl_projection;

                    #if defined(GREASED_LINE_SIZE_ATTENUATION)
                        grlNormal.x *= grlFinalPosition.w;
                        grlNormal.y *= grlFinalPosition.w;

                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;
                        grlNormal.x /= pr.x;
                        grlNormal.y /= pr.y;
                    #endif

                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);
                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;
                
                #else
                    vertexOutputs.grlCounters = input.grl_counters;
                #endif
                `};return t&&(e[`!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;`]=`//`),e}return e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
                    #ifdef PBR
                         #define grlFinalColor finalColor
                    #else
                         #define grlFinalColor color
                    #endif

                    varying grlCounters: f32;
                    varying grlColorPointer: 32;

                    var grl_colors: texture_2d<f32>;
                    var grl_colorsSampler: sampler;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;
                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;
                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;
                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;

                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;
                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;
                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;
                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;

                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);
                    if (grlFinalColor.a == 0.0) {
                        discard;
                    }

                    if (grlUseDash == 1.0) {
                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;
                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));

                        if (grlFinalColor.a == 0.0) {
                            discard;
                        }
                    }

                    #ifdef GREASED_LINE_HAS_COLOR
                        if (grlColorMode == 0.) {
                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);
                        } else if (grlColorMode == 1.) {
                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);
                        } else if (grlColorMode == 2.) {
                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);
                        }
                    #else
                        if (grlUseColors == 1.) {
                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE
                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));
                            #else
                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));
                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);
                            #endif
                            if (grlColorMode == 0.) {
                                grlFinalColor = grlColor;
                            } else if (grlColorMode == 1.) {
                                grlFinalColor += grlColor;
                            } else if (grlColorMode == 2.) {
                                grlFinalColor *= grlColor;
                            }
                        }
                    #endif


                `}:null}e((()=>{}));function Be(){G||(G=!0,ae(`BABYLON.${W.GREASED_LINE_MATERIAL_NAME}`,W))}var U,W,G,K=e((()=>{E(),ve(),_(),he(),B(),H(),ie(),U=class extends ge{constructor(){super(...arguments),this.GREASED_LINE_HAS_COLOR=!1,this.GREASED_LINE_SIZE_ATTENUATION=!1,this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE=!1,this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM=!1,this.GREASED_LINE_CAMERA_FACING=!0,this.GREASED_LINE_USE_OFFSETS=!1}},W=class e extends _e{isCompatible(e){return!0}constructor(t,n,r){r||={color:z.DEFAULT_COLOR};let i=new U;i.GREASED_LINE_HAS_COLOR=!!r.color&&!r.useColors,i.GREASED_LINE_SIZE_ATTENUATION=r.sizeAttenuation??!1,i.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE=r.colorDistributionType===1,i.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM=(n??t.getScene()).useRightHandedSystem,i.GREASED_LINE_CAMERA_FACING=r.cameraFacing??!0,super(t,e.GREASED_LINE_MATERIAL_NAME,200,i,!0,!0),this.colorsTexture=null,this._forceGLSL=!1,this._forceGLSL=r?.forceGLSL||e.ForceGLSL,this._scene=n??t.getScene(),this._engine=this._scene.getEngine(),this._cameraFacing=r.cameraFacing??!0,this.visibility=r.visibility??1,this.useDash=r.useDash??!1,this.dashRatio=r.dashRatio??.5,this.dashOffset=r.dashOffset??0,this.width=r.width?r.width:r.sizeAttenuation?z.DEFAULT_WIDTH_ATTENUATED:z.DEFAULT_WIDTH,this._sizeAttenuation=r.sizeAttenuation??!1,this.colorMode=r.colorMode??0,this._color=r.color??null,this.useColors=r.useColors??!1,this._colorsDistributionType=r.colorDistributionType??0,this.colorsSampling=r.colorsSampling??D.NEAREST_NEAREST,this._colors=r.colors??null,this.dashCount=r.dashCount??1,this.resolution=r.resolution??new g(this._engine.getRenderWidth(),this._engine.getRenderHeight()),r.colorsTexture?this.colorsTexture=r.colorsTexture:this._colors?this.colorsTexture=V.CreateColorsTexture(`${t.name}-colors-texture`,this._colors,this.colorsSampling,this._scene):(this._color=this._color??z.DEFAULT_COLOR,V.PrepareEmptyColorsTexture(this._scene)),this._engine.onDisposeObservable.add(()=>{V.DisposeEmptyColorsTexture()})}getAttributes(e){e.push(`grl_offsets`),e.push(`grl_widths`),e.push(`grl_colorPointers`),e.push(`grl_counters`),this._cameraFacing?(e.push(`grl_previousAndSide`),e.push(`grl_nextAndCounters`)):e.push(`grl_slopes`)}getSamplers(e){e.push(`grl_colors`)}getActiveTextures(e){this.colorsTexture&&e.push(this.colorsTexture)}getUniforms(e=0){let t=[{name:`grl_singleColor`,size:3,type:`vec3`},{name:`grl_textureSize`,size:2,type:`vec2`},{name:`grl_dashOptions`,size:4,type:`vec4`},{name:`grl_colorMode_visibility_colorsWidth_useColors`,size:4,type:`vec4`}];return this._cameraFacing&&t.push({name:`grl_projection`,size:16,type:`mat4`},{name:`grl_aspect_resolution_lineWidth`,size:4,type:`vec4`}),e===1&&t.push({name:`viewProjection`,size:16,type:`mat4`}),{ubo:t,vertex:this._cameraFacing&&this._isGLSL(e)?`
                    uniform vec4 grl_aspect_resolution_lineWidth;
                    uniform mat4 grl_projection;
    `:``,fragment:this._isGLSL(e)?`
                    uniform vec4 grl_dashOptions;
                    uniform vec2 grl_textureSize;
                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;
                    uniform vec3 grl_singleColor;
    `:``}}get isEnabled(){return!0}bindForSubMesh(e){if(this._cameraFacing){e.updateMatrix(`grl_projection`,this._scene.getProjectionMatrix()),this._isGLSL(this._material.shaderLanguage)||e.updateMatrix(`viewProjection`,this._scene.getTransformMatrix());let t=v.Vector4[0];t.x=this._aspect,t.y=this._resolution.x,t.z=this._resolution.y,t.w=this.width,e.updateVector4(`grl_aspect_resolution_lineWidth`,t)}let t=v.Vector4[0];t.x=V.BooleanToNumber(this.useDash),t.y=this._dashArray,t.z=this.dashOffset,t.w=this.dashRatio,e.updateVector4(`grl_dashOptions`,t);let n=v.Vector4[1];n.x=this.colorMode,n.y=this.visibility,n.z=this.colorsTexture?this.colorsTexture.getSize().width:0,n.w=V.BooleanToNumber(this.useColors),e.updateVector4(`grl_colorMode_visibility_colorsWidth_useColors`,n),this._color&&e.updateColor3(`grl_singleColor`,this._color);let r=this.colorsTexture??z.EmptyColorsTexture;e.setTexture(`grl_colors`,r),e.updateFloat2(`grl_textureSize`,r?.getSize().width??1,r?.getSize().height??1)}prepareDefines(e,t,n){e.GREASED_LINE_HAS_COLOR=!!this.color&&!this.useColors,e.GREASED_LINE_SIZE_ATTENUATION=this._sizeAttenuation,e.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE=this._colorsDistributionType===1,e.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM=t.useRightHandedSystem,e.GREASED_LINE_CAMERA_FACING=this._cameraFacing,e.GREASED_LINE_USE_OFFSETS=!!n.offsets}getClassName(){return e.GREASED_LINE_MATERIAL_NAME}getCustomCode(e,t=0){return this._isGLSL(t)?Re(e,this._cameraFacing):ze(e,this._cameraFacing)}dispose(){this.colorsTexture?.dispose(),super.dispose()}get colors(){return this._colors}set colors(e){this.setColors(e)}setColors(e,t=!1,n=!1){let r=this._colors?.length??0;if(this._colors=e,e===null||e.length===0)this.colorsTexture?.dispose();else if(!t||n){if(this.colorsTexture&&r===e.length&&!n){let t=V.Color3toRGBAUint8(e);this.colorsTexture.update(t)}else this.colorsTexture?.dispose(),this.colorsTexture=V.CreateColorsTexture(`${this._material.name}-colors-texture`,e,this.colorsSampling,this._scene)}}updateLazy(){this._colors&&this.setColors(this._colors,!1,!0)}get dashCount(){return this._dashCount}set dashCount(e){this._dashCount=e,this._dashArray=1/e}get sizeAttenuation(){return this._sizeAttenuation}set sizeAttenuation(e){this._sizeAttenuation=e,this.markAllDefinesAsDirty()}get color(){return this._color}set color(e){this.setColor(e)}setColor(e,t=!1){this._color===null&&e!==null||this._color!==null&&e===null?(this._color=e,t||this.markAllDefinesAsDirty()):this._color=e}get colorsDistributionType(){return this._colorsDistributionType}set colorsDistributionType(e){this._colorsDistributionType=e,this.markAllDefinesAsDirty()}get resolution(){return this._resolution}set resolution(e){this._aspect=e.x/e.y,this._resolution=e}serialize(){let e=super.serialize(),t={colorDistributionType:this._colorsDistributionType,colorsSampling:this.colorsSampling,colorMode:this.colorMode,dashCount:this._dashCount,dashOffset:this.dashOffset,dashRatio:this.dashRatio,resolution:this._resolution,sizeAttenuation:this._sizeAttenuation,useColors:this.useColors,useDash:this.useDash,visibility:this.visibility,width:this.width};return this._colors&&(t.colors=this._colors),this._color&&(t.color=this._color),e.greasedLineMaterialOptions=t,e}parse(e,t,n){super.parse(e,t,n);let r=e.greasedLineMaterialOptions;this.colorsTexture?.dispose(),r.color&&this.setColor(r.color,!0),r.colorDistributionType&&(this.colorsDistributionType=r.colorDistributionType),r.colors&&(this.colors=r.colors),r.colorsSampling&&(this.colorsSampling=r.colorsSampling),r.colorMode&&(this.colorMode=r.colorMode),r.useColors&&(this.useColors=r.useColors),r.visibility&&(this.visibility=r.visibility),r.useDash&&(this.useDash=r.useDash),r.dashCount&&(this.dashCount=r.dashCount),r.dashRatio&&(this.dashRatio=r.dashRatio),r.dashOffset&&(this.dashOffset=r.dashOffset),r.width&&(this.width=r.width),r.sizeAttenuation&&(this.sizeAttenuation=r.sizeAttenuation),r.resolution&&(this.resolution=r.resolution),this.colors?this.colorsTexture=V.CreateColorsTexture(`${this._material.name}-colors-texture`,this.colors,this.colorsSampling,t):V.PrepareEmptyColorsTexture(t),this.markAllDefinesAsDirty()}copyTo(e){let t=e;t.colorsTexture?.dispose(),this._colors&&(t.colorsTexture=V.CreateColorsTexture(`${t._material.name}-colors-texture`,this._colors,t.colorsSampling,this._scene)),t.setColor(this.color,!0),t.colorsDistributionType=this.colorsDistributionType,t.colorsSampling=this.colorsSampling,t.colorMode=this.colorMode,t.useColors=this.useColors,t.visibility=this.visibility,t.useDash=this.useDash,t.dashCount=this.dashCount,t.dashRatio=this.dashRatio,t.dashOffset=this.dashOffset,t.width=this.width,t.sizeAttenuation=this.sizeAttenuation,t.resolution=this.resolution,t.markAllDefinesAsDirty()}_isGLSL(e){return e===0||this._forceGLSL}},W.GREASED_LINE_MATERIAL_NAME=`GreasedLinePluginMaterial`,W.ForceGLSL=!1,G=!1})),q,J,Y=e((()=>{E(),De(),b(),_(),t(),H(),B(),S(),q=`GREASED_LINE_USE_OFFSETS`,J=class e extends Ee{constructor(t,r,i){let a=r.getEngine(),o=a.isWebGPU&&!(i.forceGLSL||e.ForceGLSL),s=[`COLOR_DISTRIBUTION_TYPE_LINE 1.`,`COLOR_DISTRIBUTION_TYPE_SEGMENT 0.`,`COLOR_MODE_SET 0.`,`COLOR_MODE_ADD 1.`,`COLOR_MODE_MULTIPLY 2.`];r.useRightHandedSystem&&s.push(`GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM`);let c=[`position`,`grl_widths`,`grl_offsets`,`grl_colorPointers`];i.cameraFacing?(s.push(`GREASED_LINE_CAMERA_FACING`),c.push(`grl_previousAndSide`,`grl_nextAndCounters`)):(c.push(`grl_slopes`),c.push(`grl_counters`));let l=[`grlColorsWidth`,`grlUseColors`,`grlWidth`,`grlColor`,`grl_colorModeAndColorDistributionType`,`grlResolution`,`grlAspect`,`grlAizeAttenuation`,`grlDashArray`,`grlDashOffset`,`grlDashRatio`,`grlUseDash`,`grlVisibility`,`grlColors`];if(o||l.push(`world`,`viewProjection`,`view`,`projection`),super(t,r,{vertex:`greasedLine`,fragment:`greasedLine`},{uniformBuffers:o?[`Scene`,`Mesh`]:void 0,attributes:c,uniforms:l,samplers:o?[]:[`grlColors`],defines:s,extraInitializationsAsync:async()=>{o?await Promise.all([C(()=>import(`./greasedLine.vertex-C1-Ko7YN.js`),__vite__mapDeps([4,5,1,2,6,7,8,9])),C(()=>import(`./greasedLine.fragment-kNpS3r4T.js`),__vite__mapDeps([10,11,1,2]))]):await Promise.all([C(()=>import(`./greasedLine.vertex-Wn-vmw8H.js`),__vite__mapDeps([12,13,1,2,14,15])),C(()=>import(`./greasedLine.fragment-B0D8AjqE.js`),__vite__mapDeps([16,17,1,2]))])},shaderLanguage:+!!o}),this._color=x.White(),this._colorsDistributionType=0,this._colorsTexture=null,i||={color:z.DEFAULT_COLOR},this.visibility=i.visibility??1,this.useDash=i.useDash??!1,this.dashRatio=i.dashRatio??.5,this.dashOffset=i.dashOffset??0,this.dashCount=i.dashCount??1,this.width=i.width?i.width:i.sizeAttenuation&&i.cameraFacing?z.DEFAULT_WIDTH_ATTENUATED:z.DEFAULT_WIDTH,this.sizeAttenuation=i.sizeAttenuation??!1,this.color=i.color??x.White(),this.useColors=i.useColors??!1,this.colorsDistributionType=i.colorDistributionType??0,this.colorsSampling=i.colorsSampling??D.NEAREST_NEAREST,this.colorMode=i.colorMode??0,this._colors=i.colors??null,this._cameraFacing=i.cameraFacing??!0,this.resolution=i.resolution??new g(a.getRenderWidth(),a.getRenderHeight()),i.colorsTexture?this.colorsTexture=i.colorsTexture:this._colors?this.colorsTexture=V.CreateColorsTexture(`${this.name}-colors-texture`,this._colors,this.colorsSampling,r):(this._color=this._color??z.DEFAULT_COLOR,this.colorsTexture=V.PrepareEmptyColorsTexture(r)),o){let e=new n;e.setParameters(),e.samplingMode=this.colorsSampling,this.setTextureSampler(`grlColorsSampler`,e)}a.onDisposeObservable.add(()=>{V.DisposeEmptyColorsTexture()})}dispose(){this._colorsTexture&&this._colorsTexture!==z.EmptyColorsTexture&&this._colorsTexture.dispose(),super.dispose()}_setColorModeAndColorDistributionType(){this.setVector2(`grl_colorModeAndColorDistributionType`,new g(this._colorMode,this._colorsDistributionType))}updateLazy(){this._colors&&this.setColors(this._colors,!1,!0)}get colors(){return this._colors}set colors(e){this.setColors(e)}setColors(e,t=!1,n=!1){let r=this._colors?.length??0;if(this._colors=e,e===null||e.length===0){this._colorsTexture&&this._colorsTexture!==z.EmptyColorsTexture&&this._colorsTexture.dispose();let e=this.getScene();e&&(this.colorsTexture=V.PrepareEmptyColorsTexture(e))}else if(!t||n){if(this._colorsTexture&&r===e.length&&!n){let t=V.Color3toRGBAUint8(e);this._colorsTexture.update(t)}else this._colorsTexture&&this._colorsTexture!==z.EmptyColorsTexture&&this._colorsTexture.dispose(),this.colorsTexture=V.CreateColorsTexture(`${this.name}-colors-texture`,e,this.colorsSampling,this.getScene())}}get colorsTexture(){return this._colorsTexture??null}set colorsTexture(e){this._colorsTexture=e,this.setFloat(`grlColorsWidth`,this._colorsTexture.getSize().width),this.setTexture(`grlColors`,this._colorsTexture)}get width(){return this._width}set width(e){this._width=e,this.setFloat(`grlWidth`,e)}get useColors(){return this._useColors}set useColors(e){this._useColors=e,this.setFloat(`grlUseColors`,V.BooleanToNumber(e))}get colorsSampling(){return this._colorsSampling}set colorsSampling(e){this._colorsSampling=e}get visibility(){return this._visibility}set visibility(e){this._visibility=e,this.setFloat(`grlVisibility`,e)}get useDash(){return this._useDash}set useDash(e){this._useDash=e,this.setFloat(`grlUseDash`,V.BooleanToNumber(e))}get dashOffset(){return this._dashOffset}set dashOffset(e){this._dashOffset=e,this.setFloat(`grlDashOffset`,e)}get dashRatio(){return this._dashRatio}set dashRatio(e){this._dashRatio=e,this.setFloat(`grlDashRatio`,e)}get dashCount(){return this._dashCount}set dashCount(e){this._dashCount=e,this._dashArray=1/e,this.setFloat(`grlDashArray`,this._dashArray)}get sizeAttenuation(){return this._sizeAttenuation}set sizeAttenuation(e){this._sizeAttenuation=e,this.setFloat(`grlSizeAttenuation`,V.BooleanToNumber(e))}get color(){return this._color}set color(e){this.setColor(e)}setColor(e){e??=z.DEFAULT_COLOR,this._color=e,this.setColor3(`grlColor`,e)}get colorsDistributionType(){return this._colorsDistributionType}set colorsDistributionType(e){this._colorsDistributionType=e,this._setColorModeAndColorDistributionType()}get colorMode(){return this._colorMode}set colorMode(e){this._colorMode=e,this._setColorModeAndColorDistributionType()}get resolution(){return this._resolution}set resolution(e){this._resolution=e,this.setVector2(`grlResolution`,e),this.setFloat(`grlAspect`,e.x/e.y)}serialize(){let e=super.serialize(),t={colorDistributionType:this._colorsDistributionType,colorsSampling:this._colorsSampling,colorMode:this._colorMode,color:this._color,dashCount:this._dashCount,dashOffset:this._dashOffset,dashRatio:this._dashRatio,resolution:this._resolution,sizeAttenuation:this._sizeAttenuation,useColors:this._useColors,useDash:this._useDash,visibility:this._visibility,width:this._width,cameraFacing:this._cameraFacing};return this._colors&&(t.colors=this._colors),e.greasedLineMaterialOptions=t,e}parse(e,t,n){let r=e.greasedLineMaterialOptions;this._colorsTexture?.dispose(),r.color&&(this.color=r.color),r.colorDistributionType&&(this.colorsDistributionType=r.colorDistributionType),r.colorsSampling&&(this.colorsSampling=r.colorsSampling),r.colorMode&&(this.colorMode=r.colorMode),r.useColors&&(this.useColors=r.useColors),r.visibility&&(this.visibility=r.visibility),r.useDash&&(this.useDash=r.useDash),r.dashCount&&(this.dashCount=r.dashCount),r.dashRatio&&(this.dashRatio=r.dashRatio),r.dashOffset&&(this.dashOffset=r.dashOffset),r.width&&(this.width=r.width),r.sizeAttenuation&&(this.sizeAttenuation=r.sizeAttenuation),r.resolution&&(this.resolution=r.resolution),this.colorsTexture=r.colors?V.CreateColorsTexture(`${this.name}-colors-texture`,r.colors,this.colorsSampling,this.getScene()):V.PrepareEmptyColorsTexture(t),this._cameraFacing=r.cameraFacing??!0,this.setDefine(`GREASED_LINE_CAMERA_FACING`,this._cameraFacing)}},J.ForceGLSL=!1})),Ve=e((()=>{Oe(),ke()})),X,Z,Q,$,He=e((()=>{K(),pe(),w(),fe(),le(),Y(),H(),(function(e){e[e.POINTS_MODE_POINTS=0]=`POINTS_MODE_POINTS`,e[e.POINTS_MODE_PATHS=1]=`POINTS_MODE_PATHS`})(X||={}),(function(e){e[e.FACES_MODE_SINGLE_SIDED=0]=`FACES_MODE_SINGLE_SIDED`,e[e.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING=1]=`FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING`,e[e.FACES_MODE_DOUBLE_SIDED=2]=`FACES_MODE_DOUBLE_SIDED`})(Z||={}),(function(e){e[e.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT=0]=`AUTO_DIRECTIONS_FROM_FIRST_SEGMENT`,e[e.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS=1]=`AUTO_DIRECTIONS_FROM_ALL_SEGMENTS`,e[e.AUTO_DIRECTIONS_ENHANCED=2]=`AUTO_DIRECTIONS_ENHANCED`,e[e.AUTO_DIRECTIONS_FACE_TO=3]=`AUTO_DIRECTIONS_FACE_TO`,e[e.AUTO_DIRECTIONS_NONE=99]=`AUTO_DIRECTIONS_NONE`})(Q||={}),$=class extends me{constructor(e,t,n){super(e,t,null,null,!1,!1),this.name=e,this._options=n,this._lazy=!1,this._updatable=!1,this._engine=t.getEngine(),this._lazy=n.lazy??!1,this._updatable=n.updatable??!1,this._vertexPositions=[],this._indices=[],this._uvs=[],this._points=[],this._colorPointers=n.colorPointers??[],this._widths=n.widths??Array(n.points.length).fill(1)}getClassName(){return`GreasedLineMesh`}_updateWidthsWithValue(e){let t=0;for(let e of this._points)t+=e.length;let n=t/3*2-this._widths.length;for(let t=0;t<n;t++)this._widths.push(e)}updateLazy(){this._setPoints(this._points),this._options.colorPointers||this._updateColorPointers(),this._createVertexBuffers(this._options.ribbonOptions?.smoothShading),!this.doNotSyncBoundingInfo&&this.refreshBoundingInfo(),this.greasedLineMaterial?.updateLazy()}addPoints(e,t){for(let t of e)this._points.push(t);this._lazy||this.setPoints(this._points,t)}dispose(e,t=!1){super.dispose(e,t)}isLazy(){return this._lazy}get uvs(){return this._uvs}set uvs(e){this._uvs=e instanceof Float32Array?e:new Float32Array(e),this._createVertexBuffers()}get offsets(){return this._offsets}set offsets(e){this.material instanceof J&&this.material.setDefine(q,e?.length>0),this._offsets=e,this._offsetsBuffer?this._offsetsBuffer.update(e):this._createOffsetsBuffer(e)}get widths(){return this._widths}set widths(e){this._widths=e,this._lazy||this._widthsBuffer&&this._widthsBuffer.update(e)}get colorPointers(){return this._colorPointers}set colorPointers(e){this._colorPointers=e,this._lazy||this._colorPointersBuffer&&this._colorPointersBuffer.update(e)}get greasedLineMaterial(){if(this.material&&this.material instanceof J)return this.material;let e=this.material?.pluginManager?.getPlugin(W.GREASED_LINE_MATERIAL_NAME);if(e)return e}get points(){let e=[];return ce.DeepCopy(this._points,e),e}setPoints(e,t){this._points=V.ConvertPoints(e,t?.pointsOptions??this._options.pointsOptions),this._updateWidths(),t?.colorPointers||this._updateColorPointers(),this._setPoints(this._points,t)}_initGreasedLine(){this._vertexPositions=[],this._indices=[],this._uvs=[]}_createLineOptions(){return{points:this._points,colorPointers:this._colorPointers,lazy:this._lazy,updatable:this._updatable,uvs:this._uvs,widths:this._widths,ribbonOptions:this._options.ribbonOptions}}serialize(e){super.serialize(e),e.type=this.getClassName(),e.lineOptions=this._createLineOptions()}_createVertexBuffers(e=!1){let t=new T;return t.positions=this._vertexPositions,t.indices=this._indices,t.uvs=this._uvs,e&&(t.normals=[],T.ComputeNormals(this._vertexPositions,this._indices,t.normals)),t.applyToMesh(this,this._options.updatable),t}_createOffsetsBuffer(e){let t=this._scene.getEngine(),n=new de(t,e,this._updatable,3);this.setVerticesBuffer(n.createVertexBuffer(`grl_offsets`,0,3)),this._offsetsBuffer=n}}})),Ue=e((()=>{we(),Te()}));export{Le as C,N as D,F as E,M as O,Ne as S,Me as T,z as _,X as a,Ie as b,J as c,W as d,U as f,H as g,V as h,Z as i,P as k,q as l,K as m,$ as n,He as o,Be as p,Q as r,Ve as s,Ue as t,Y as u,B as v,je as w,Pe as x,Fe as y};