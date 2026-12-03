(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95477,e=>{"use strict";let t,n,i,r;var o=e.i(43476),s=e.i(71645),a=e.i(90072),l=e.i(75056),c=e.i(38408),d=e.i(31811),u=e.i(86795),f=e.i(26389),h=e.i(98903),p=e.i(43257),m=e.i(48455);let g=e=>new a.Es(e),x={daylight:{sun:4.1,sunColor:g("#fff0da"),elevation:.62,swing:.17,softness:5,hemi:.4,hemiSky:g("#fbf5ec"),env:.62,exposure:1,evening:0,downlights:0,bounce:.38,sky:g("#ffffff")},warm:{sun:3.2,sunColor:g("#ffb36e"),elevation:.3,swing:.42,softness:6,hemi:.28,hemiSky:g("#ffe2c2"),env:.42,exposure:1.04,evening:.5,downlights:.22,bounce:.3,sky:g("#ffd9ae")},cool:{sun:1.5,sunColor:g("#e4ecff"),elevation:.95,swing:-.15,softness:14,hemi:.62,hemiSky:g("#eef3fa"),env:.88,exposure:1,evening:0,downlights:0,bounce:.42,sky:g("#dde5ee")},night:{sun:.22,sunColor:g("#8ea2c9"),elevation:.62,swing:.17,softness:6,hemi:.05,hemiSky:g("#9fb1d6"),env:.07,exposure:1.06,evening:1,downlights:1,bounce:.03,sky:g("#25304a")}};function v({room:e,lighting:t,shadowMapSize:n=2048}){let{width:i,depth:r}=e,l=Math.max(i,r),d=(0,c.f)(e=>e.scene),u=(0,c.f)(e=>e.gl),g=(0,c.f)(e=>e.invalidate),w=(0,f.Y)(),y=(0,s.useRef)(null),b=(0,s.useRef)(null),[M]=(0,s.useState)(()=>new a.t),S=(0,s.useMemo)(()=>{let e;return{...e=x[t.preset],sunColor:e.sunColor.clone(),hemiSky:e.hemiSky.clone(),sky:e.sky.clone()}},[]);(0,s.useEffect)(()=>{g()},[t.preset,t.brightness,g]),(0,h.f)((e,n)=>{let r=x[t.preset],o=1-Math.exp(-3.2*Math.min(n,.1)),s=!1;["sun","elevation","swing","softness","hemi","env","evening","downlights","bounce"].forEach(e=>{let t=r[e],n=t-S[e];Math.abs(n)>5e-4?(S[e]+=n*o,s=!0):S[e]=t});let a=r.exposure*t.brightness;for(let e of(Math.abs(a-S.exposure)>5e-4?(S.exposure+=(a-S.exposure)*o,s=!0):S.exposure=a,["sunColor","hemiSky","sky"])){let t=S[e],n=r[e];Math.abs(t.r-n.r)+Math.abs(t.g-n.g)+Math.abs(t.b-n.b)>.002?(t.lerp(n,o),s=!0):t.copy(n)}if(y.current){let e=-i/2-Math.cos(S.elevation)*Math.cos(S.swing)*9,t=9*Math.sin(S.elevation),n=Math.cos(S.elevation)*Math.sin(S.swing)*9;y.current.position.set(e,t,n),y.current.intensity=S.sun,y.current.color.copy(S.sunColor),y.current.shadow.radius=S.softness}b.current&&(b.current.intensity=S.hemi,b.current.color.copy(S.hemiSky)),d.environmentIntensity=S.env,u.toneMappingExposure=S.exposure;let l=w.current;l.evening=S.evening,l.downlights=S.downlights,l.bounce=S.bounce,l.sky.copy(S.sky),s&&g()});let E=.8*l;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("primitive",{object:M,position:[.4,0,-.3]}),(0,o.jsx)("directionalLight",{ref:y,target:M,position:[-i/2-7.5,6.4,1.4],intensity:4.1,color:"#fff0da",castShadow:!0,"shadow-mapSize":[n,n],"shadow-bias":-25e-5,"shadow-normalBias":.03,"shadow-radius":5,"shadow-camera-left":-E,"shadow-camera-right":E,"shadow-camera-top":E,"shadow-camera-bottom":-E,"shadow-camera-near":1,"shadow-camera-far":30}),(0,o.jsx)("hemisphereLight",{ref:b,args:["#fbf5ec","#cdbba3",.4]}),(0,o.jsxs)(p.f,{resolution:256,frames:1,children:[(0,o.jsx)("color",{attach:"background",args:["#cbbfae"]}),(0,o.jsx)(m.f,{form:"rect",intensity:3,color:"#fff3e2",position:[-i/2-3,1.5,0],"rotation-y":Math.PI/2,scale:[3.2,2.4,1]}),(0,o.jsx)(m.f,{form:"rect",intensity:.9,position:[0,6,0],"rotation-x":Math.PI/2,scale:[12,12,1]}),(0,o.jsx)(m.f,{form:"rect",intensity:.5,color:"#f2e6d4",position:[0,1.5,r/2+4],"rotation-y":Math.PI,scale:[12,3,1]})]})]})}var w=e.i(34552),y=e.i(77621),b=e.i(88781),M=e.i(31067),S=a,E=a;let j=new E.VQ,P=new E.cE;class z extends E.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new E.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new E.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new E.hC(t,6,1);return this.setAttribute("instanceStart",new E.Zq(n,3,0)),this.setAttribute("instanceEnd",new E.Zq(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new E.hC(n,2*t,1);return this.setAttribute("instanceColorStart",new E.Zq(i,t,0)),this.setAttribute("instanceColorEnd",new E.Zq(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new E.nw(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new E.VQ);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),j.setFromBufferAttribute(t),this.boundingBox.union(j))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new E.L0),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)P.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(P)),P.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(P));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var A=a,L=e.i(8560),_=e.i(31497);class k extends A.Zg{constructor(e){super({type:"LineMaterial",uniforms:A.SP.clone(A.SP.merge([L.O.common,L.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new A.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${_.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let I=_.f>=125?"uv1":"uv2",C=new S.$i,U=new S.cE,R=new S.cE,O=new S.$i,B=new S.$i,T=new S.$i,D=new S.cE,W=new S.nd,F=new S._i,G=new S.cE,V=new S.VQ,H=new S.L0,$=new S.$i;function N(e,t,i){return $.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),$.multiplyScalar(1/$.w),$.x=n/i.width,$.y=n/i.height,$.applyMatrix4(e.projectionMatrixInverse),$.multiplyScalar(1/$.w),Math.abs(Math.max($.x,$.y))}class q extends S.kE{constructor(e=new z,t=new k({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,r=0,o=t.count;e<o;e++,r+=2)U.fromBufferAttribute(t,e),R.fromBufferAttribute(n,e),i[r]=0===r?0:i[r-1],i[r+1]=i[r]+U.distanceTo(R);let r=new S.hC(i,2,1);return e.setAttribute("instanceDistanceStart",new S.Zq(r,1,0)),e.setAttribute("instanceDistanceEnd",new S.Zq(r,1,1)),this}raycast(e,i){let r,o,s=this.material.worldUnits,a=e.camera;null!==a||s||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,d=this.geometry,u=this.material;if(n=u.linewidth+l,null===d.boundingSphere&&d.computeBoundingSphere(),H.copy(d.boundingSphere).applyMatrix4(c),s)r=.5*n;else{let e=Math.max(a.near,H.distanceToPoint(t.origin));r=N(a,e,u.resolution)}if(H.radius+=r,!1!==t.intersectsSphere(H)){if(null===d.boundingBox&&d.computeBoundingBox(),V.copy(d.boundingBox).applyMatrix4(c),s)o=.5*n;else{let e=Math.max(a.near,V.distanceToPoint(t.origin));o=N(a,e,u.resolution)}V.expandByScalar(o),!1!==t.intersectsBox(V)&&(s?function(e,i){let r=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,a=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count);for(let o=0;o<l;o++){F.start.fromBufferAttribute(s,o),F.end.fromBufferAttribute(a,o),F.applyMatrix4(r);let l=new S.cE,c=new S.cE;t.distanceSqToSegment(F.start,F.end,c,l),c.distanceTo(l)<.5*n&&i.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:o,uv:null,[I]:null})}}(this,i):function(e,i,r){let o=i.projectionMatrix,s=e.material.resolution,a=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,d=l.attributes.instanceEnd,u=Math.min(l.instanceCount,c.count),f=-i.near;t.at(1,T),T.w=1,T.applyMatrix4(i.matrixWorldInverse),T.applyMatrix4(o),T.multiplyScalar(1/T.w),T.x*=s.x/2,T.y*=s.y/2,T.z=0,D.copy(T),W.multiplyMatrices(i.matrixWorldInverse,a);for(let i=0;i<u;i++){if(O.fromBufferAttribute(c,i),B.fromBufferAttribute(d,i),O.w=1,B.w=1,O.applyMatrix4(W),B.applyMatrix4(W),O.z>f&&B.z>f)continue;if(O.z>f){let e=O.z-B.z,t=(O.z-f)/e;O.lerp(B,t)}else if(B.z>f){let e=B.z-O.z,t=(B.z-f)/e;B.lerp(O,t)}O.applyMatrix4(o),B.applyMatrix4(o),O.multiplyScalar(1/O.w),B.multiplyScalar(1/B.w),O.x*=s.x/2,O.y*=s.y/2,B.x*=s.x/2,B.y*=s.y/2,F.start.copy(O),F.start.z=0,F.end.copy(B),F.end.z=0;let l=F.closestPointToPointParameter(D,!0);F.at(l,G);let u=S.rB.lerp(O.z,B.z,l),h=u>=-1&&u<=1,p=D.distanceTo(G)<.5*n;if(h&&p){F.start.fromBufferAttribute(c,i),F.end.fromBufferAttribute(d,i),F.start.applyMatrix4(a),F.end.applyMatrix4(a);let n=new S.cE,o=new S.cE;t.distanceSqToSegment(F.start,F.end,o,n),r.push({point:o,pointOnLine:n,distance:t.origin.distanceTo(o),object:e,face:null,faceIndex:i,uv:null,[I]:null})}}}(this,a,i))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(C),this.material.uniforms.resolution.value.set(C.z,C.w))}}class Y extends z{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,i=new Float32Array(2*n);if(3===t)for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];else for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5],i[2*r+6]=e[r+6],i[2*r+7]=e[r+7];return super.setColors(i,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class X extends q{constructor(e=new Y,t=new k({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let Q=s.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:i,lineWidth:r,segments:o,dashed:l,...d},u){var f,h;let p=(0,c.f)(e=>e.size),m=s.useMemo(()=>o?new q:new X,[o]),[g]=s.useState(()=>new k),x=(null==n||null==(f=n[0])?void 0:f.length)===4?4:3,v=s.useMemo(()=>{let i=o?new z:new Y,r=e.map(e=>{let t=Array.isArray(e);return e instanceof a.cE||e instanceof a.$i?[e.x,e.y,e.z]:e instanceof a.wq?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(i.setPositions(r.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof a.Es?e.toArray():e);i.setColors(e.flat(),x)}return i},[e,o,n,x]);return s.useLayoutEffect(()=>{m.computeLineDistances()},[e,m]),s.useLayoutEffect(()=>{l?g.defines.USE_DASH="":delete g.defines.USE_DASH,g.needsUpdate=!0},[l,g]),s.useEffect(()=>()=>{v.dispose(),g.dispose()},[v]),s.createElement("primitive",(0,M.f)({object:m,ref:u},d),s.createElement("primitive",{object:v,attach:"geometry"}),s.createElement("primitive",(0,M.f)({object:g,attach:"material",color:t,vertexColors:!!n,resolution:[p.width,p.height],linewidth:null!=(h=null!=i?i:r)?h:1,dashed:l,transparent:4===x},d)))}),Z="#a27b55",K="#1d1915";function J({width:e,depth:t,height:n,wall:i,selected:r,onRotateStart:a}){let l=(0,s.useMemo)(()=>{let r=e+.12,o=(i?n:t)+.12;return function(e,t,n,i=6){let r=[];for(let[o,s,a]of[[e/2-n,t/2-n,0],[-e/2+n,t/2-n,Math.PI/2],[-e/2+n,-t/2+n,Math.PI],[e/2-n,-t/2+n,3*Math.PI/2]])for(let e=0;e<=i;e++){let t=a+e/i*(Math.PI/2);r.push([o+Math.cos(t)*n,s+Math.sin(t)*n,0])}return r.push(r[0]),r}(r,o,Math.min(.08,r/4,o/4))},[e,t,n,i]),c=r?Z:K,d=r?2.2:1.2;if(i)return(0,o.jsx)("group",{position:[0,0,.045],children:(0,o.jsx)(Q,{points:l,color:c,lineWidth:d,transparent:!0,opacity:r?1:.45,depthTest:!1,renderOrder:10})});let u=t/2+.06+.26;return(0,o.jsxs)("group",{children:[(0,o.jsx)("group",{position:[0,.03,0],rotation:[-Math.PI/2,0,0],children:(0,o.jsx)(Q,{points:l,color:c,lineWidth:d,transparent:!0,opacity:r?.95:.45,depthTest:!r,renderOrder:10*!!r})}),r&&(0,o.jsxs)("group",{position:[0,.05,u],children:[(0,o.jsx)(Q,{points:[[0,0,-.26],[0,0,-.1]],color:Z,lineWidth:2,depthTest:!1,renderOrder:10}),(0,o.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],onPointerDown:a,onPointerEnter:()=>document.body.style.cursor="grab",onPointerLeave:()=>document.body.style.cursor="",children:[(0,o.jsx)("circleGeometry",{args:[.2,24]}),(0,o.jsx)("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1})]}),(0,o.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],renderOrder:11,children:[(0,o.jsx)("circleGeometry",{args:[.1,40]}),(0,o.jsx)("meshBasicMaterial",{color:"#faf7f2",depthTest:!1,transparent:!0})]}),(0,o.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],renderOrder:12,children:[(0,o.jsx)("ringGeometry",{args:[.085,.1,40]}),(0,o.jsx)("meshBasicMaterial",{color:K,depthTest:!1,transparent:!0})]}),(0,o.jsx)("group",{rotation:[-Math.PI/2,0,0],children:(0,o.jsx)(Q,{points:Array.from({length:15},(e,t)=>{let n=.2*Math.PI+t/14*Math.PI*1.35;return[.045*Math.cos(n),.045*Math.sin(n),.001]}),color:Z,lineWidth:2.2,depthTest:!1,renderOrder:13})})]})]})}function ee({room:e,layout:t,objects:n,wallState:i}){let r=(0,c.f)(e=>e.camera),l=(0,c.f)(e=>e.gl),u=(0,c.f)(e=>e.controls),f=(0,c.f)(e=>e.invalidate),h=(0,d.r)(e=>e.selectedUid),p=(0,d.r)(e=>e.hoveredUid),m=(0,s.useRef)(null),g=(0,s.useMemo)(()=>new a.zx,[]),x=(0,s.useMemo)(()=>new a.wq,[]),v=(0,s.useMemo)(()=>new a.cE,[]),b=(0,s.useCallback)((e,t,n)=>{let i=l.domElement.getBoundingClientRect();return x.set((e-i.left)/i.width*2-1,-(2*((t-i.top)/i.height))+1),g.setFromCamera(x,r),g.ray.intersectPlane(n,v)},[r,l,g,x,v]),M=(0,s.useCallback)(t=>{let i=m.current;if(!i)return;if(!i.moved){if(4>Math.hypot(t.clientX-i.start.x,t.clientY-i.start.y))return;i.moved=!0,d.r.getState().setDragging(!0),document.body.style.cursor="rotate"===i.interaction.kind?"grabbing":"move"}let r=i.interaction,o=b(t.clientX,t.clientY,r.plane),s=n.get(r.uid),a=d.r.getState().layout.find(e=>e.uid===r.uid),l=a&&(0,w.F)(a.furnitureId);if(!o||!s||!a||!l)return;let c=(0,y.U)(l,a.scale??1),u=!t.shiftKey;if("move"===r.kind){let t=(0,y.n)(c.w,c.d,a.rotationY??0),n=(0,y.S)(o.x+r.offset.x,o.z+r.offset.y,t,e,{snap:u});s.position.x=n.x,s.position.z=n.z,r.last=n}else if("wall"===r.kind&&a.wall){let t=(0,y.F)(a.wall,o.x,o.z)+r.offset.x,n=(0,y.m)(t,o.y+r.offset.y,c,a.wall,e,u);s.position.set(...(0,y.j)(a.wall,n.along,n.y,e)),s.rotation.y=(0,y.l)(a.wall,n.along,e),r.last=n}else if("rotate"===r.kind){let e=Math.atan2(o.x-r.center.x,o.z-r.center.z);u&&(e=Math.round(e/y.y)*y.y),s.rotation.y=e,r.last=e}f()},[n,b,e,f]),S=(0,s.useCallback)(e=>{let t=m.current;m.current=null,window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S),u&&(u.enabled=!0),document.body.style.cursor="";let n=d.r.getState();if(n.setDragging(!1),!t||!t.moved)return;let i=t.interaction,r=!e.shiftKey;"move"===i.kind&&i.last&&n.moveItem(i.uid,i.last.x,i.last.z,r),"wall"===i.kind&&i.last&&n.moveWallItem(i.uid,i.last.along,i.last.y,!1),"rotate"===i.kind&&null!==i.last&&n.setRotation(i.uid,i.last)},[u,M]);(0,s.useEffect)(()=>()=>{window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S)},[M,S]);let E=(0,s.useCallback)((e,t)=>{u&&(u.enabled=!1),m.current={interaction:e,start:{x:t.nativeEvent.clientX,y:t.nativeEvent.clientY},moved:!1},window.addEventListener("pointermove",M),window.addEventListener("pointerup",S),window.addEventListener("pointercancel",S)},[u,M,S]),j=(0,s.useCallback)((e,t)=>{let i=n.get(e.uid);if(!i)return;if(e.wall){let n=new a.cE(Math.sin(i.rotation.y),0,Math.cos(i.rotation.y)),r=new a._m().setFromNormalAndCoplanarPoint(n,i.position),o=t.ray.intersectPlane(r,new a.cE);if(!o)return;let s=e.along??0,l=new a.wq(s-(0,y.F)(e.wall,o.x,o.z),(e.y??y.b)-o.y);E({kind:"wall",uid:e.uid,offset:l,plane:r,last:null},t);return}let r=new a._m(new a.cE(0,1,0),0),o=t.ray.intersectPlane(r,new a.cE);if(!o)return;let s=new a.wq(i.position.x-o.x,i.position.z-o.z);E({kind:"move",uid:e.uid,offset:s,plane:r,last:null},t)},[n,E]),P=(0,s.useCallback)((e,t)=>{let i=n.get(e.uid);if(!i)return;let r=new a._m(new a.cE(0,1,0),-.02);E({kind:"rotate",uid:e.uid,center:i.position.clone(),plane:r,last:null},t)},[n,E]);return(0,o.jsx)("group",{children:t.map(t=>(0,o.jsx)(et,{item:t,room:e,objects:n,wallState:i,selected:h===t.uid,hovered:p===t.uid,onMoveStart:j,onRotateStart:P},t.uid))})}function et({item:e,room:t,objects:n,wallState:i,selected:r,hovered:a,onMoveStart:l,onRotateStart:c}){let u=(0,s.useRef)(null),f=(0,w.F)(e.furnitureId),p=f?b.f[f.modelId]:void 0;if((0,h.f)(()=>{e.wall&&u.current&&(u.current.visible=i[e.wall])}),!f||!p)return null;let{position:m,rotationY:g}=(0,y.s)(e,f,t),x=e.scale??1,v=(0,y.U)(f,x);return(0,o.jsxs)("group",{ref:t=>{u.current=t,t?n.set(e.uid,t):n.delete(e.uid)},position:m,rotation:[0,g,0],onPointerEnter:()=>{d.r.getState().setHovered(e.uid),d.r.getState().dragging||(document.body.style.cursor=r?"move":"pointer")},onPointerLeave:()=>{let t=d.r.getState();t.hoveredUid===e.uid&&t.setHovered(null),t.dragging||(document.body.style.cursor="")},onClick:t=>{t.delta>4||(t.stopPropagation(),d.r.getState().select(e.uid))},onDoubleClick:t=>{t.stopPropagation(),d.r.getState().focusItem(e.uid)},onPointerDown:t=>{r&&0===t.button&&function(e,t){let n=e.intersections[0]?.object??null;for(;n;){if(n===t)return!0;n=n.parent}return!1}(t,u.current)&&(t.stopPropagation(),l(e,t))},children:[(0,o.jsx)("group",{scale:x,children:(0,o.jsx)(p,{color:e.color??f.colors[0].hex})}),(r||a)&&(0,o.jsx)(J,{width:v.w,depth:v.d,height:v.h,wall:!!e.wall,selected:r,onRotateStart:t=>{0===t.button&&(t.stopPropagation(),c(e,t))}})]})}var en=e.i(88014);let ei=new a.cE,er=new a.cE,eo=new a.cE,es=new a.wq;function ea(e,t,n){let i=ei.setFromMatrixPosition(e.matrixWorld);i.project(t);let r=n.width/2,o=n.height/2;return[i.x*r+r,-(i.y*o)+o]}let el=e=>1e-10>Math.abs(e)?0:e;function ec(e,t,n=""){let i="matrix3d(";for(let n=0;16!==n;n++)i+=el(t[n]*e.elements[n])+(15!==n?",":")");return n+i}let ed=(i=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>ec(e,i)),eu=(r=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>ec(e,r(t),"translate(-50%,-50%)")),ef=s.forwardRef(({children:e,eps:t=.001,style:n,className:i,prepend:r,center:o,fullscreen:l,portal:d,distanceFactor:u,sprite:f=!1,transform:p=!1,occlude:m,onOcclude:g,castShadow:x,receiveShadow:v,material:w,geometry:y,zIndexRange:b=[0x1000037,0],calculatePosition:S=ea,as:E="div",wrapperClass:j,pointerEvents:P="auto",...z},A)=>{let{gl:L,camera:_,scene:k,size:I,raycaster:C,events:U,viewport:R}=(0,c.f)(),[O]=s.useState(()=>document.createElement(E)),B=s.useRef(null),T=s.useRef(null),D=s.useRef(0),W=s.useRef([0,0]),F=s.useRef(null),G=s.useRef(null),V=(null==d?void 0:d.current)||U.connected||L.domElement.parentNode,H=s.useRef(null),$=s.useRef(!1),N=s.useMemo(()=>{var e;return m&&"blending"!==m||Array.isArray(m)&&m.length&&(e=m[0])&&"object"==typeof e&&"current"in e},[m]);s.useLayoutEffect(()=>{let e=L.domElement;m&&"blending"===m?(e.style.zIndex=`${Math.floor(b[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[m]),s.useLayoutEffect(()=>{if(T.current){let e=B.current=en.createRoot(O);if(k.updateMatrixWorld(),p)O.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=S(T.current,_,I);O.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return V&&(r?V.prepend(O):V.appendChild(O)),()=>{V&&V.removeChild(O),e.unmount()}}},[V,p]),s.useLayoutEffect(()=>{j&&(O.className=j)},[j]);let q=s.useMemo(()=>p?{position:"absolute",top:0,left:0,width:I.width,height:I.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:o?"translate3d(-50%,-50%,0)":"none",...l&&{top:-I.height/2,left:-I.width/2,width:I.width,height:I.height},...n},[n,o,l,I,p]),Y=s.useMemo(()=>({position:"absolute",pointerEvents:P}),[P]);s.useLayoutEffect(()=>{var t,r;$.current=!1,p?null==(t=B.current)||t.render(s.createElement("div",{ref:F,style:q},s.createElement("div",{ref:G,style:Y},s.createElement("div",{ref:A,className:i,style:n,children:e})))):null==(r=B.current)||r.render(s.createElement("div",{ref:A,style:q,className:i,children:e}))});let X=s.useRef(!0);(0,h.f)(e=>{if(T.current){_.updateMatrixWorld(),T.current.updateWorldMatrix(!0,!1);let e=p?W.current:S(T.current,_,I);if(p||Math.abs(D.current-_.zoom)>t||Math.abs(W.current[0]-e[0])>t||Math.abs(W.current[1]-e[1])>t){var n;let t,i,r,o,s=(n=T.current,t=ei.setFromMatrixPosition(n.matrixWorld),i=er.setFromMatrixPosition(_.matrixWorld),r=t.sub(i),o=_.getWorldDirection(eo),r.angleTo(o)>Math.PI/2),l=!1;N&&(Array.isArray(m)?l=m.map(e=>e.current):"blending"!==m&&(l=[k]));let c=X.current;l?X.current=function(e,t,n,i){let r=ei.setFromMatrixPosition(e.matrixWorld),o=r.clone();o.project(t),es.set(o.x,o.y),n.setFromCamera(es,t);let s=n.intersectObjects(i,!0);if(s.length){let e=s[0].distance;return r.distanceTo(n.ray.origin)<e}return!0}(T.current,_,C,l)&&!s:X.current=!s,c!==X.current&&(g?g(!X.current):O.style.display=X.current?"block":"none");let d=Math.floor(b[0]/2),h=m?N?[b[0],d]:[d-1,0]:b;if(O.style.zIndex=`${function(e,t,n){if(t instanceof a.zm||t instanceof a.Sc){let i=ei.setFromMatrixPosition(e.matrixWorld),r=er.setFromMatrixPosition(t.matrixWorld),o=i.distanceTo(r),s=(n[1]-n[0])/(t.far-t.near),a=n[1]-s*t.far;return Math.round(s*o+a)}}(T.current,_,h)}`,p){let[e,t]=[I.width/2,I.height/2],n=_.projectionMatrix.elements[5]*t,{isOrthographicCamera:i,top:r,left:o,bottom:s,right:a}=_,l=ed(_.matrixWorldInverse),c=i?`scale(${n})translate(${el(-(a+o)/2)}px,${el((r+s)/2)}px)`:`translateZ(${n}px)`,d=T.current.matrixWorld;f&&((d=_.matrixWorldInverse.clone().transpose().copyPosition(d).scale(T.current.scale)).elements[3]=d.elements[7]=d.elements[11]=0,d.elements[15]=1),O.style.width=I.width+"px",O.style.height=I.height+"px",O.style.perspective=i?"":`${n}px`,F.current&&G.current&&(F.current.style.transform=`${c}${l}translate(${e}px,${t}px)`,G.current.style.transform=eu(d,1/((u||10)/400)))}else{let t=void 0===u?1:function(e,t){if(t instanceof a.Sc)return t.zoom;if(!(t instanceof a.zm))return 1;{let n=ei.setFromMatrixPosition(e.matrixWorld),i=er.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*n.distanceTo(i))}}(T.current,_)*u;O.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}W.current=e,D.current=_.zoom}}if(!N&&H.current&&!$.current)if(p){if(F.current){let e=F.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=_;if(t||y)z.scale&&(Array.isArray(z.scale)?z.scale instanceof a.cE?H.current.scale.copy(z.scale.clone().divideScalar(1)):H.current.scale.set(1/z.scale[0],1/z.scale[1],1/z.scale[2]):H.current.scale.setScalar(1/z.scale));else{let t=(u||10)/400,n=e.clientWidth*t,i=e.clientHeight*t;H.current.scale.set(n,i,1)}$.current=!0}}}else{let t=O.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/R.factor,n=t.clientWidth*e,i=t.clientHeight*e;H.current.scale.set(n,i,1),$.current=!0}H.current.lookAt(e.camera.position)}});let Q=s.useMemo(()=>({vertexShader:p?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[p]);return s.createElement("group",(0,M.f)({},z,{ref:T}),m&&!N&&s.createElement("mesh",{castShadow:x,receiveShadow:v,ref:H},y||s.createElement("planeGeometry",null),w||s.createElement("shaderMaterial",{side:a.Vs,vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader})))});function eh({objects:e}){let t=(0,d.r)(e=>e.hoveredUid),n=(0,d.r)(e=>e.selectedUid),i=(0,d.r)(e=>e.dragging),r=(0,d.r)(e=>e.layout),l=(0,c.f)(e=>e.invalidate),u=(0,s.useMemo)(()=>{if(!t)return null;let n=e.get(t);if(!n)return null;let i=new a.VQ().setFromObject(n),r=i.getCenter(new a.cE);return new a.cE(r.x,i.max.y+.12,r.z)},[t,e,r]);if((0,s.useEffect)(()=>{l()},[u,l]),!u||!t||t===n||i)return null;let f=r.find(e=>e.uid===t),h=f&&(0,w.F)(f.furnitureId);return h?(0,o.jsx)(ef,{position:u,center:!0,zIndexRange:[30,0],pointerEvents:"none",children:(0,o.jsxs)("div",{className:"pointer-events-none w-max -translate-y-1/2 rounded-full border border-white/70 bg-ivory/90 px-3 py-1.5 font-sans text-note font-semibold text-ink shadow-soft backdrop-blur-md",children:[h.name,(0,o.jsx)("span",{className:"ml-1.5 font-normal text-stone",children:"· click to select"})]})}):null}var ep=e.i(67780);function em({from:e,to:t,tickAxis:n,label:i}){let r=(e,t)=>{let i=[...e],r=[...e];return i[n]-=.12*t,r[n]+=.12*t,[i,r]},s=[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2];return(0,o.jsxs)("group",{children:[(0,o.jsx)(Q,{points:[e,t],color:"#1d1915",lineWidth:1.4}),(0,o.jsx)(Q,{points:r(e,1),color:"#1d1915",lineWidth:1.4}),(0,o.jsx)(Q,{points:r(t,1),color:"#1d1915",lineWidth:1.4}),(0,o.jsx)(ef,{position:s,center:!0,zIndexRange:[20,0],pointerEvents:"none",children:(0,o.jsx)("span",{className:"pointer-events-none block w-max rounded-full bg-ink px-2.5 py-1 font-sans text-caption font-semibold tabular-nums text-ivory",children:i})})]})}let eg=e=>`${e.toFixed(2)} m`;function ex({room:e}){let{width:t,depth:n,height:i}=e,r=ep.v+.4;return(0,o.jsxs)("group",{children:[(0,o.jsx)(em,{from:[-t/2,.02,-n/2-r],to:[t/2,.02,-n/2-r],tickAxis:2,label:eg(t)}),(0,o.jsx)(em,{from:[-t/2-r,.02,-n/2],to:[-t/2-r,.02,n/2],tickAxis:0,label:eg(n)}),(0,o.jsx)(em,{from:[-t/2-r,0,-n/2-r],to:[-t/2-r,i,-n/2-r],tickAxis:0,label:eg(i)})]})}var ev=e.i(47078),ew=e.i(28988),ey=e.i(30297),eb=e.i(19788),eM=e.i(94281);function eS({room:e,objects:t}){let n=(0,s.useRef)(null),i=(0,c.f)(e=>e.camera),r=(0,c.f)(e=>e.size),l=(0,c.f)(e=>e.invalidate),u=(0,d.r)(e=>e.cameraCommand),f=(0,d.r)(e=>e.activePreset),p=(0,d.r)(e=>e.previewing),m=(0,d.r)(e=>e.markCameraMoved),g=(0,s.useRef)(null),x=(0,s.useMemo)(()=>({target:new a.cE,offset:new a.cE,box:new a.VQ}),[]),v=5*Math.max(e.width,e.depth),w=r.width/Math.max(r.height,1),y=(0,s.useCallback)((e,t=1.15)=>{let r=n.current;if(!r)return;let o=new a.cE(...e.target),s=new a.cE(...e.position).sub(o),c=i.position.clone().sub(r.target),d=new a.tQ().setFromVector3(c),u=new a.tQ().setFromVector3(s),f=u.theta-d.theta;f>Math.PI&&(f-=2*Math.PI),f<-Math.PI&&(f+=2*Math.PI),u.theta=d.theta+f,g.current={fromTarget:r.target.clone(),toTarget:o,from:d,to:u,fromFov:i.fov,toFov:e.fov??i.fov,elapsed:0,duration:t},r.enabled=!1,l()},[i,l]),b=(0,s.useRef)(!1);(0,s.useEffect)(()=>{let t=n.current;if(b.current||!t)return;b.current=!0;let r=(0,eb.b)("3d",e,w),o=new a.cE(...r.target),s=new a.cE(...r.position).sub(o).multiplyScalar(1.55);s.applyAxisAngle(new a.cE(0,1,0),-.7),t.target.copy(o),i.position.copy(o).add(s),i.lookAt(o),y(r,1.8)},[e,w,i,y]);let M=(0,s.useRef)(0);(0,s.useEffect)(()=>{let r=n.current;if(!u||!r||u.id===M.current)return;if(M.current=u.id,"preset"===u.type)return void y((0,eb.b)(u.preset,e,w),u.instant?.001:1.15);if("zoom"===u.type){let e=i.position.clone().sub(r.target),t=a.rB.clamp(e.length()*u.factor,.6,v);e.setLength(t),y({target:r.target.toArray(),position:r.target.clone().add(e).toArray()},.45);return}let o=t.get(u.uid);if(!o)return;x.box.setFromObject(o);let s=x.box.getCenter(new a.cE),l=x.box.getSize(new a.cE).length()/2,c=i.position.clone().sub(r.target).normalize(),d=new a.tQ().setFromVector3(c);d.phi=a.rB.clamp(d.phi,.55,1.2),d.radius=a.rB.clamp(3.2*l,1.4,v);let f=new a.cE().setFromSpherical(d).add(s);y({target:s.toArray(),position:f.toArray()},1)},[u,e,w,i,t,y,v,x]);let S=`${e.width}|${e.depth}|${e.height}|${e.shape??"rectangle"}`,E=(0,s.useRef)(S);(0,s.useEffect)(()=>{S!==E.current&&(E.current=S,f?y((0,eb.b)(f,e,w),.6):l())},[S,f,e,w,y,l]),(0,s.useEffect)(()=>{l()},[p,l]);let j=(0,s.useCallback)(()=>{let t=n.current;if(!t||g.current)return;let r=t.target,o=(0,ep.K)(e);x.target.set(a.rB.clamp(r.x,-e.width/2,e.width/2),a.rB.clamp(r.y,0,e.height),a.rB.clamp(r.z,-e.depth/2-o.back,e.depth/2+o.front)),x.target.equals(r)||(x.offset.subVectors(x.target,r),r.add(x.offset),i.position.add(x.offset))},[i,e,x]);return(0,h.f)((e,t)=>{let r,o=g.current,s=n.current;if(s&&(eM._.azimuth=Math.atan2(i.position.x-s.target.x,i.position.z-s.target.z)),!o||!s)return;o.elapsed+=Math.min(t,.05);let c=(r=Math.min(1,o.elapsed/o.duration))<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;s.target.lerpVectors(o.fromTarget,o.toTarget,c);let d=new a.tQ(a.rB.lerp(o.from.radius,o.to.radius,c),a.rB.lerp(o.from.phi,o.to.phi,c),a.rB.lerp(o.from.theta,o.to.theta,c));i.position.setFromSpherical(d).add(s.target),i.lookAt(s.target),o.fromFov!==o.toFov&&(i.fov=a.rB.lerp(o.fromFov,o.toFov,c),i.updateProjectionMatrix()),c>=1&&(g.current=null,s.enabled=!0,s.update()),l()}),(0,o.jsx)(ey.f,{ref:n,makeDefault:!0,enableDamping:!0,dampingFactor:.09,rotateSpeed:.7,zoomSpeed:.9,panSpeed:.8,screenSpacePanning:!0,minDistance:.6,maxDistance:v,minPolarAngle:0,maxPolarAngle:.495*Math.PI,autoRotate:p,autoRotateSpeed:.55,onStart:()=>{g.current=null,m()},onChange:j})}var eE=e.i(48279),ej=e.i(97602),eP=e.i(27515),ez=e.i(61903);let eA={paint:.25,limewash:.9,microcement:1.2,panelling:3,brick:4};function eL(e,t){let n=(0,ej.l)(t.materialId),i=e.map,r=(0,ez.X)((0,ez.M)(t.materialId,t.textureId),1.6/eP.i[t.materialId]);e.map=r,e.bumpMap=r,e.bumpScale=eA[t.materialId],e.roughness="paint"===t.materialId&&"eggshell"===t.textureId?.6:n.roughness,e.needsUpdate=!0,i&&i!==r&&i.dispose()}class e_{entries=[];ghosted=!1;add(e){return this.entries.push({material:e,depthWrite:e.depthWrite}),e}setGhosted(e){if(e===this.ghosted)return!1;for(let{material:t,depthWrite:n}of(this.ghosted=e,this.entries))t.colorWrite=!e,t.depthWrite=!e&&n;return!0}dispose(){for(let{material:e}of this.entries)e.dispose();this.entries.length=0}}var ek=e.i(1242);function eI(e,t){let n=t.filter(e=>e.sill<=0).sort((e,t)=>e.offset-t.offset),i=[],r=-e/2;for(let e of n){let t=e.offset-e.width/2;t>r&&i.push([r,t]),r=e.offset+e.width/2}return r<e/2&&i.push([r,e/2]),i}function eC({from:e,to:t,size:n,material:i}){let r=e[1]===t[1],s=(r?Math.abs(t[0]-e[0]):Math.abs(t[1]-e[1]))+n;return(0,o.jsx)("mesh",{position:[(e[0]+t[0])/2,(e[1]+t[1])/2,0],material:i,castShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[r?s:n,r?n:s,.05]})})}function eU({opening:e,thickness:t,materials:n,viewRef:i}){let{offset:r,width:s,sill:a,top:l}=e,c=r-s/2,d=r+s/2,u=Math.max(2,Math.round(s/.95)),f=l-a>1.6?l-.5:null;return(0,o.jsxs)("group",{children:[(0,o.jsxs)("group",{position:[0,0,-t/2],children:[(0,o.jsx)(eC,{from:[c,a],to:[d,a],size:.045,material:n.steel}),(0,o.jsx)(eC,{from:[c,l],to:[d,l],size:.045,material:n.steel}),(0,o.jsx)(eC,{from:[c,a],to:[c,l],size:.045,material:n.steel}),(0,o.jsx)(eC,{from:[d,a],to:[d,l],size:.045,material:n.steel}),Array.from({length:u-1},(e,t)=>{let i=c+s*(t+1)/u;return(0,o.jsx)(eC,{from:[i,a],to:[i,l],size:.028,material:n.steel},t)}),null!==f&&(0,o.jsx)(eC,{from:[c,f],to:[d,f],size:.028,material:n.steel})]}),(0,o.jsx)("mesh",{position:[r,a-.015,(-t/2+.05)/2],material:n.trim,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[s+.06,.03,t/2+.05]})}),(0,o.jsx)("mesh",{ref:i,position:[r,(a-.3+l+.08)/2,-t-.15],material:n.view,children:(0,o.jsx)("planeGeometry",{args:[s+1.4,l-a+.38]})})]})}function eR({opening:e,thickness:t,materials:n}){let{offset:i,width:r,top:s}=e,a=i-r/2,l=i+r/2;return(0,o.jsxs)("group",{children:[(0,o.jsx)("mesh",{position:[a-.035,s/2,.01],material:n.trim,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[.07,s,.02]})}),(0,o.jsx)("mesh",{position:[l+.035,s/2,.01],material:n.trim,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[.07,s,.02]})}),(0,o.jsx)("mesh",{position:[i,s+.035,.01],material:n.trim,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[r+.14,.07,.02]})}),(0,o.jsx)("mesh",{position:[i,(s-.01)/2,-t/2],material:n.door,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[r-.02,s-.01,.045]})}),(0,o.jsxs)("group",{position:[l-.1,1.02,-t/2+.045],children:[(0,o.jsx)("mesh",{rotation:[Math.PI/2,0,0],material:n.brass,children:(0,o.jsx)("cylinderGeometry",{args:[.022,.022,.012,24]})}),(0,o.jsx)("mesh",{position:[-.055,0,.035],rotation:[0,0,Math.PI/2],material:n.brass,castShadow:!0,children:(0,o.jsx)("cylinderGeometry",{args:[.009,.009,.12,12]})})]})]})}function eO({opening:e,ceiling:t,materials:n}){let i=t-.1,r=(0,s.useMemo)(()=>{let e=new a.CQ(.5,i,72,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getX(e)+.25)/.5;t.setZ(e,.045*Math.sin(n*Math.PI*12)+.02*Math.sin(n*Math.PI*4.6))}return e.computeVertexNormals(),e},[i]);(0,s.useEffect)(()=>()=>r.dispose(),[r]);let{offset:l,width:c}=e,d=i/2+.02;return(0,o.jsxs)("group",{position:[0,0,.12],children:[(0,o.jsx)("mesh",{geometry:r,position:[l-c/2-.05,d,0],material:n.sheer}),(0,o.jsx)("mesh",{geometry:r,position:[l+c/2+.05,d,0],material:n.sheer}),(0,o.jsx)("mesh",{position:[l,t-.08,0],rotation:[0,0,Math.PI/2],material:n.brass,children:(0,o.jsx)("cylinderGeometry",{args:[.01,.01,c+.9,12]})})]})}let eB=ep.v;function eT({side:e,state:t,length:n,extend:i,height:r,openings:l,x:c,z:d,rotationY:u,mode:p,finish:m}){let g=(0,f.Y)(),x=(0,s.useMemo)(()=>new e_,[]),v=(0,s.useMemo)(()=>({wall:x.add(new a.aV({color:"#efe8dd",roughness:.95})),cap:x.add(new a.aV({color:"#d6cbbb",roughness:.9})),trim:x.add(new a.aV({color:"#f3eee6",roughness:.7})),steel:x.add(new a.aV({color:"#23211f",roughness:.45,metalness:.6})),door:x.add(new a.aV({color:"#f1ebe1",roughness:.55})),brass:x.add((0,eE.j)()),sheer:x.add(new a.aV({color:"#f7f2ea",roughness:1,transparent:!0,opacity:.92,side:a.Vs,emissive:"#fff6ea",emissiveIntensity:.15})),view:new a.p$({map:(0,ez.c)(),toneMapped:!1})}),[x]),w=(0,s.useMemo)(()=>new a.aV({color:"#d6cbbb",roughness:.9}),[]);(0,s.useLayoutEffect)(()=>{eL(v.wall,m)},[v,m.materialId,m.textureId]),(0,ek.f)(v.wall,m.color),(0,s.useEffect)(()=>()=>{x.dispose(),v.view.dispose(),w.dispose()},[x,v,w]);let y=n+2*i,b=(0,s.useMemo)(()=>(function(e,t,n){let i=[],r=[...n].sort((e,t)=>e.offset-t.offset),o=-e/2;for(let n of r){let r=Math.max(-e/2,n.offset-n.width/2),s=Math.min(e/2,n.offset+n.width/2);r>o+1e-4&&i.push({x0:o,x1:r,y0:0,y1:t}),n.sill>0&&i.push({x0:r,x1:s,y0:0,y1:Math.min(n.sill,t)}),n.top<t&&i.push({x0:r,x1:s,y0:n.top,y1:t}),o=s}return o<e/2-1e-4&&i.push({x0:o,x1:e/2,y0:0,y1:t}),i})(y,r,l).map(e=>{let t,n,i,o;return{rect:e,geometry:(t=e.x1-e.x0,n=e.y1-e.y0,o=(i=new a.kG(t,n,eB)).attributes.uv,[{su:eB,sv:n,ou:0,ov:e.y0},{su:eB,sv:n,ou:0,ov:e.y0},{su:t,sv:eB,ou:e.x0,ov:0},{su:t,sv:eB,ou:e.x0,ov:0},{su:t,sv:n,ou:e.x0,ov:e.y0},{su:t,sv:n,ou:-e.x1,ov:e.y0}].forEach((e,t)=>{for(let n=0;n<4;n++){let i=4*t+n;o.setXY(i,(e.ou+o.getX(i)*e.su)/1.6,(e.ov+o.getY(i)*e.sv)/1.6)}}),o.needsUpdate=!0,i),material:[v.wall,v.wall,e.y1>=r-1e-4?v.cap:v.wall,v.wall,v.wall,v.wall]}}),[y,r,l,v]);(0,s.useEffect)(()=>()=>b.forEach(e=>e.geometry.dispose()),[b]);let M=(0,s.useMemo)(()=>eI(y,l),[y,l]),S=(0,s.useMemo)(()=>eI(n,l),[n,l]),E=(0,s.useRef)(null),j=(0,s.useRef)(null),P=(0,s.useRef)(new Map),z=(0,s.useMemo)(()=>new a.cE(c,0,d),[c,d]),A=(0,s.useMemo)(()=>new a.cE(Math.sin(u),0,Math.cos(u)),[u]),L=(0,s.useMemo)(()=>new a.cE,[]);return(0,h.f)(({camera:n})=>{let i=L.copy(n.position).sub(z).dot(A)>0,o="full"===p||"low"!==p&&i;t[e]=o,x.setGhosted(!o),E.current&&(E.current.visible=!o),j.current&&(j.current.visible=o);let s=n.position,a=(s.y-r)/Math.max(Math.hypot(s.x,s.z),.001)>2.5;P.current.forEach(e=>e.visible=o&&!a),v.view.color.copy(g.current.sky)}),(0,o.jsxs)("group",{position:[c,0,d],rotation:[0,u,0],children:[b.map(({rect:e,geometry:t,material:n})=>(0,o.jsx)("mesh",{geometry:t,material:n,position:[(e.x0+e.x1)/2,(e.y0+e.y1)/2,-eB/2],castShadow:!0,receiveShadow:!0},`${e.x0}-${e.y0}`)),S.map(([e,t])=>(0,o.jsx)("mesh",{position:[(e+t)/2,.045,.008],material:v.trim,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[t-e,.09,.016]})},`skirt-${e}`)),l.map(e=>(0,o.jsx)(s.Fragment,{children:"window"===e.kind?(0,o.jsx)(eU,{opening:e,thickness:eB,materials:v,viewRef:t=>{t?P.current.set(e.id,t):P.current.delete(e.id)}}):(0,o.jsx)(eR,{opening:e,thickness:eB,materials:v})},e.id)),(0,o.jsx)("group",{ref:j,children:l.filter(e=>"window"===e.kind).map(e=>(0,o.jsx)(eO,{opening:e,ceiling:r,materials:v},e.id))}),(0,o.jsx)("group",{ref:E,visible:!1,children:M.map(([e,t])=>(0,o.jsx)("mesh",{position:[(e+t)/2,.06,-eB/2],material:w,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[t-e,.12,eB]})},`stub-${e}`))})]})}function eD(e,t,n,i,r=0){let o=e/2+r,s=t/2,a=[];if(n>0)for(let e=0;e<=64;e++){let t=Math.PI-e/64*Math.PI;a.push([o*Math.cos(t),-s-(n+r)*Math.sin(t)])}else a.push([-o,-s-r],[o,-s-r]);if(i>0)for(let e=0;e<=64;e++){let t=e/64*Math.PI;a.push([o*Math.cos(t),s+(i+r)*Math.sin(t)])}else a.push([o,s+r],[-o,s+r]);return a}function eW(e){return new a.Ow(e.map(([e,t])=>new a.wq(e,-t)))}function eF(e,t,n,i,r,o){let s=new a.Jy(eW(eD(e,t,n,i,r)),{depth:o,bevelEnabled:!1,curveSegments:1});return s.rotateX(-Math.PI/2),s}function eG(e,t,n,i,r){let o=[],s=[],l=[],c=[],d=[],u=n=>new a.wq(e*Math.cos(n),-t*Math.sin(n)),f=i=>new a.wq((e+n)*Math.cos(i),-(t+n)*Math.sin(i)),h=(e,t,n)=>new a.wq(Math.cos(e)/t,-Math.sin(e)/n).normalize();function p(e,t,n,i,a,u){let f=c.length,p=o.length/3,m=0,g=e(0);for(let c=0;c<=64;c++){let d=c/64*Math.PI,f=e(d);m+=f.distanceTo(g),g=f;let p=h(d,t,n).multiplyScalar(i);for(let e of[a,u])o.push(f.x,e,f.y),s.push(p.x,0,p.y),l.push(m/r,e/r)}for(let e=0;e<64;e++){let t=p+2*e;i<0?c.push(t,t+1,t+2,t+1,t+3,t+2):c.push(t,t+2,t+1,t+1,t+2,t+3)}d.push({start:f,count:c.length-f,material:0})}p(u,e,t,-1,0,i),p(f,e+n,t+n,1,0,i);let m=c.length,g=o.length/3;for(let e=0;e<=64;e++){let t=e/64*Math.PI;for(let e of[u(t),f(t)])o.push(e.x,i,e.y),s.push(0,1,0),l.push(e.x/r,e.y/r)}for(let e=0;e<64;e++){let t=g+2*e;c.push(t,t+1,t+2,t+1,t+3,t+2)}d.push({start:m,count:c.length-m,material:1});let x=new a.ld;for(let e of(x.setAttribute("position",new a.ki(o,3)),x.setAttribute("normal",new a.ki(s,3)),x.setAttribute("uv",new a.ki(l,2)),x.setIndex(c),d))x.addGroup(e.start,e.count,e.material);return x}let eV=ep.v;function eH({side:e,state:t,width:n,bulge:i,height:r,z:l,depth:c,mode:d,finish:u}){let f=(0,s.useMemo)(()=>new e_,[]),p=(0,s.useMemo)(()=>({wall:f.add(new a.aV({color:"#efe8dd",roughness:.95})),cap:f.add(new a.aV({color:"#d6cbbb",roughness:.9})),trim:f.add(new a.aV({color:"#f3eee6",roughness:.7}))}),[f]),m=(0,s.useMemo)(()=>new a.aV({color:"#d6cbbb",roughness:.9}),[]);(0,s.useLayoutEffect)(()=>{eL(p.wall,u)},[p,u.materialId,u.textureId]),(0,ek.f)(p.wall,u.color),(0,s.useEffect)(()=>()=>{f.dispose(),m.dispose()},[f,m]);let g=n/2,x=(0,s.useMemo)(()=>({wall:eG(g,i,eV,r,1.6),skirting:eG(g-.016,i-.016,.016,.09,1.6),stub:eG(g,i,eV,.12,1.6)}),[g,i,r]);(0,s.useEffect)(()=>()=>Object.values(x).forEach(e=>e.dispose()),[x]);let v=(0,s.useRef)(null),w="back"===e?-1:1;return(0,h.f)(({camera:n})=>{let i=(n.position.z-l)*w,r=Math.abs(n.position.x)>g&&i>-c/2,o="full"===d||"low"!==d&&i<0&&!r;t[e]=o,f.setGhosted(!o),v.current&&(v.current.visible=!o)}),(0,o.jsxs)("group",{position:[0,0,l],rotation:[0,"back"===e?0:Math.PI,0],children:[(0,o.jsx)("mesh",{geometry:x.wall,material:[p.wall,p.cap],castShadow:!0,receiveShadow:!0}),(0,o.jsx)("mesh",{geometry:x.skirting,material:[p.trim,p.trim],receiveShadow:!0}),(0,o.jsx)("mesh",{ref:v,geometry:x.stub,material:[m,m],visible:!1,receiveShadow:!0})]})}let e$=ep.v;function eN({room:e,wallMode:t,wallState:n,walls:i,floor:r}){let{width:l,depth:c,height:d}=e,u=e.shape??"rectangle",f=(0,s.useMemo)(()=>(0,ep.K)(e),[l,c,u]),h=f.back>0||f.front>0,p=(0,s.useMemo)(()=>(0,ep.c)(e),[l,c,d]),m=(0,eE.r)(()=>{let e,t,n;return e=(0,ej.O)(r),t=(0,ez.X)((0,ez.E)(r),l/e.tile,c/e.tile),(n=new a.Ox({map:t,color:"oak-natural"===r?"#f2ebe3":"#ffffff",roughness:e.roughness,clearcoat:e.clearcoat,clearcoatRoughness:.35})).addEventListener("dispose",()=>t.dispose()),n},[r,l,c]),g=(0,eE.r)(()=>new a.aV({color:"#e2d8ca",roughness:.9}),[]),x=(0,s.useMemo)(()=>h?function(e,t,n,i){let r=new a.pY(eW(eD(e,t,n,i))),o=r.attributes.position,s=r.attributes.uv;for(let n=0;n<o.count;n++)s.setXY(n,(o.getX(n)+e/2)/e,(o.getY(n)+t/2)/t);return s.needsUpdate=!0,r.rotateX(-Math.PI/2),r}(l,c,f.back,f.front):null,[h,l,c,f]),v=(0,s.useMemo)(()=>h?eF(l,c,f.back,f.front,e$,.14):null,[h,l,c,f]);(0,s.useEffect)(()=>()=>{x?.dispose(),v?.dispose()},[x,v]);let w={state:n,height:d,mode:t};return(0,o.jsxs)("group",{children:[x&&v?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("mesh",{geometry:x,material:m,receiveShadow:!0}),(0,o.jsx)("mesh",{geometry:v,position:[0,-.14,0],material:g,receiveShadow:!0})]}):(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("mesh",{rotation:[-Math.PI/2,0,0],material:m,receiveShadow:!0,children:(0,o.jsx)("planeGeometry",{args:[l,c]})}),(0,o.jsx)("mesh",{position:[0,-.072,0],material:g,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[l+2*e$,.14,c+2*e$]})})]}),f.back>0?(0,o.jsx)(eH,{side:"back",...w,finish:i.back,width:l,bulge:f.back,z:-c/2,depth:c}):(0,o.jsx)(eT,{side:"back",...w,finish:i.back,length:l,extend:e$,openings:p.back,x:0,z:-c/2,rotationY:0}),f.front>0?(0,o.jsx)(eH,{side:"front",...w,finish:i.front,width:l,bulge:f.front,z:c/2,depth:c}):(0,o.jsx)(eT,{side:"front",...w,finish:i.front,length:l,extend:e$,openings:p.front,x:0,z:c/2,rotationY:Math.PI}),(0,o.jsx)(eT,{side:"left",...w,finish:i.left,length:c,extend:0,openings:p.left,x:-l/2,z:0,rotationY:Math.PI/2}),(0,o.jsx)(eT,{side:"right",...w,finish:i.right,length:c,extend:0,openings:p.right,x:l/2,z:0,rotationY:-Math.PI/2}),(0,o.jsx)(eq,{width:l,depth:c,height:d,back:f.back,front:f.front})]})}function eq({width:e,depth:t,height:n,back:i,front:r}){let l=(0,f.Y)(),c=(0,s.useMemo)(()=>new e_,[]),d=(0,s.useMemo)(()=>c.add(new a.aV({color:"#f4f0e9",roughness:1,emissive:"#efe6d9",emissiveIntensity:.38})),[c]),u=(0,s.useMemo)(()=>c.add(new a.aV({color:"#fffaf0",emissive:"#fff1d6",emissiveIntensity:.3})),[c]);(0,s.useEffect)(()=>()=>c.dispose(),[c]);let p=(0,s.useMemo)(()=>i>0||r>0?eF(e,t,i,r,e$,e$):null,[e,t,i,r]);(0,s.useEffect)(()=>()=>p?.dispose(),[p]);let m=(0,s.useMemo)(()=>{let n=Math.max(2,Math.round(e/1.9)),i=Math.max(2,Math.round(t/1.9)),r=[];for(let o=0;o<n;o++)for(let s=0;s<i;s++)r.push([((o+.5)/n-.5)*e*.86,((s+.5)/i-.5)*t*.86]);return r},[e,t]),g=(0,s.useMemo)(()=>[[-e/4,-t/4],[e/4,-t/4],[-e/4,t/4],[e/4,t/4]],[e,t]),[x]=(0,s.useState)(()=>Array.from({length:4},()=>new a.t)),v=(0,s.useRef)([]),w=(0,s.useRef)(null);return(0,h.f)(({camera:o})=>{let s=o.position,a=e/2,f=s.z<-t/2?i:s.z>t/2?r:0,h=Math.abs(s.z)-t/2,p=Math.abs(s.x)<a&&(h<0||f>0&&(s.x/a)**2+(h/f)**2<1)&&s.y<n;p!==w.current&&(w.current=p,c.setGhosted(!p));let m=l.current;for(let e of(d.emissiveIntensity=m.bounce,u.emissiveIntensity=.3+2.4*m.downlights,v.current))e&&(e.intensity=12*m.downlights)}),(0,o.jsxs)("group",{children:[p?(0,o.jsx)("mesh",{geometry:p,position:[0,n,0],material:d,castShadow:!0,receiveShadow:!0}):(0,o.jsx)("mesh",{position:[0,n+e$/2,0],material:d,castShadow:!0,receiveShadow:!0,children:(0,o.jsx)("boxGeometry",{args:[e+2*e$,e$,t+2*e$]})}),m.map(([e,t])=>(0,o.jsx)("mesh",{position:[e,n-.002,t],rotation:[Math.PI/2,0,0],material:u,children:(0,o.jsx)("circleGeometry",{args:[.045,24]})},`${e}-${t}`)),g.map(([e,t],i)=>(0,o.jsxs)("group",{children:[(0,o.jsx)("primitive",{object:x[i],position:[e,0,t]}),(0,o.jsx)("spotLight",{ref:e=>{v.current[i]=e},position:[e,n-.05,t],target:x[i],angle:.85,penumbra:.9,distance:2.6*n,decay:2,color:"#ffe2bd",intensity:0})]},i))]})}function eY(){let e=(0,c.f)(e=>e.gl),t=(0,c.f)(e=>e.scene),n=(0,c.f)(e=>e.camera);return(0,s.useEffect)(()=>(0,u.m)(()=>(e.render(t,n),e.domElement.toDataURL("image/png"))),[e,t,n]),null}function eX({deps:e}){let t=(0,c.f)(e=>e.invalidate);return(0,s.useEffect)(()=>{t()},[t,...e]),null}e.s(["default",0,function({tier:e,onReady:t,onContextLost:n}){let i=(0,d.r)(e=>e.room),r=(0,d.r)(e=>e.layout),c=(0,d.r)(e=>e.wallMode),u=(0,d.r)(e=>e.showDimensions),h=(0,d.r)(e=>e.walls),p=(0,d.r)(e=>e.floor),m=(0,d.r)(e=>e.lighting),g=(0,d.r)(e=>e.setHovered),x=(0,d.r)(e=>e.selectedUid),w=(0,d.r)(e=>e.select),y=(0,s.useMemo)(()=>new Map,[]),b=(0,s.useMemo)(()=>({back:!0,front:!0,left:!0,right:!0}),[]);return(0,o.jsxs)(l.f,{shadows:"percentage",frameloop:"demand",dpr:"high"===e?[1,1.75]:1,camera:{fov:42,near:.05,far:120,position:[10,8,12]},gl:{antialias:!0,powerPreference:"high-performance"},onCreated:({gl:e})=>{e.toneMapping=a.x8,e.toneMappingExposure=1,e.domElement.addEventListener("webglcontextlost",n)},onPointerMissed:()=>{g(null),w(null)},children:[(0,o.jsx)("color",{attach:"background",args:["#ebe4d9"]}),(0,o.jsxs)(f.N,{children:[(0,o.jsx)(v,{room:i,lighting:m,shadowMapSize:"high"===e?2048:1024}),(0,o.jsx)(eN,{room:i,wallMode:c,wallState:b,walls:h,floor:p}),(0,o.jsx)(ee,{room:i,layout:r,objects:y,wallState:b}),u&&(0,o.jsx)(ex,{room:i}),(0,o.jsx)(eh,{objects:y}),(0,o.jsx)(eS,{room:i,objects:y}),(0,o.jsx)(eY,{}),(0,o.jsx)(ew.f,{max:"high"===e?1.75:1,min:"high"===e?1:.8}),!1,(0,o.jsx)(ev.f,{onReady:t}),(0,o.jsx)(eX,{deps:[i,r,c,u,x,h,p,m]})]})]})}],95477)},21955,function(e){e.n(e.i(95477))}]);