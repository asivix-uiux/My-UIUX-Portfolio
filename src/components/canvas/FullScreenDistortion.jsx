import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useFBO } from '@react-three/drei';
import * as THREE from 'three';

const renderVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const renderFragmentShader = `
  uniform sampler2D tDiffuse;
  uniform sampler2D tFluid;
  varying vec2 vUv;

  void main() {
    vec4 fluid = texture2D(tFluid, vUv);
    
    vec2 displacement = vec2(fluid.r, fluid.g) * 0.2;
    vec2 distortedUv = vUv - displacement;
    vec4 sceneColor = texture2D(tDiffuse, distortedUv);
    
    vec3 glowColor = vec3(0.66, 0.33, 0.97) * fluid.b * 1.5; 
    vec3 cyanGlow = vec3(0.13, 0.83, 0.93) * abs(fluid.r) * 1.5; 
    
    gl_FragColor = vec4(sceneColor.rgb + glowColor + cyanGlow, 1.0);
  }
`;

const simFragmentShader = `
  uniform sampler2D tFluid;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec4 fluid = texture2D(tFluid, uv);
    fluid *= 0.96; 
    
    vec2 p = uv;
    vec2 a = uPrevMouse;
    vec2 b = uMouse;
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    float dist = length(pa - ba * h);
    
    float radius = 0.02; 
    if (dist < radius) {
      float intensity = 1.0 - (dist / radius);
      vec2 vel = (b - a) * uResolution.x * 0.1; 
      fluid.r += vel.x * intensity * 0.05;
      fluid.g += vel.y * intensity * 0.05;
      fluid.b += intensity * 0.2;
    }
    
    vec2 texel = 1.0 / uResolution;
    vec4 n = texture2D(tFluid, uv + vec2(0.0, texel.y));
    vec4 s = texture2D(tFluid, uv - vec2(0.0, texel.y));
    vec4 e = texture2D(tFluid, uv + vec2(texel.x, 0.0));
    vec4 w = texture2D(tFluid, uv - vec2(texel.x, 0.0));
    vec4 blurred = (fluid + n + s + e + w) / 5.0;
    
    gl_FragColor = mix(fluid, blurred, 0.3);
  }
`;

export default function FullScreenDistortion({ children }) {
  const { gl, scene, camera, size } = useThree();
  
  const sceneFbo = useFBO(size.width, size.height);
  const fluidFboA = useFBO(size.width, size.height, { type: THREE.FloatType });
  const fluidFboB = useFBO(size.width, size.height, { type: THREE.FloatType });
  
  const stateRef = useRef(null);
  if (stateRef.current == null) {
    const geo = new THREE.PlaneGeometry(2, 2);
    
    const simMat = new THREE.ShaderMaterial({
      vertexShader: renderVertexShader,
      fragmentShader: simFragmentShader,
      uniforms: {
        tFluid: { value: null },
        uMouse: { value: new THREE.Vector2(-1, -1) },
        uPrevMouse: { value: new THREE.Vector2(-1, -1) },
        uResolution: { value: new THREE.Vector2(size.width, size.height) }
      },
      depthWrite: false,
      depthTest: false
    });

    const renderMat = new THREE.ShaderMaterial({
      vertexShader: renderVertexShader,
      fragmentShader: renderFragmentShader,
      uniforms: {
        tDiffuse: { value: null },
        tFluid: { value: null }
      },
      depthWrite: false,
      depthTest: false
    });

    stateRef.current = {
      fluidFbos: { read: fluidFboA, write: fluidFboB },
      simMaterial: simMat,
      renderMaterial: renderMat,
      orthoCamera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
      quadScene: new THREE.Scene(),
      simQuad: new THREE.Mesh(geo, simMat),
      renderQuad: new THREE.Mesh(geo, renderMat),
      mousePos: { current: new THREE.Vector2(-1, -1), previous: new THREE.Vector2(-1, -1) }
    };
  }

  useEffect(() => {
    stateRef.current.simMaterial.uniforms.uResolution.value.set(size.width, size.height);
    stateRef.current.fluidFbos.read = fluidFboA;
    stateRef.current.fluidFbos.write = fluidFboB;
  }, [size, fluidFboA, fluidFboB]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / size.width;
      const y = 1.0 - (e.clientY / size.height);
      const mPos = stateRef.current.mousePos;
      
      if (mPos.current.x === -1) {
        mPos.previous.set(x, y);
      } else {
        mPos.previous.copy(mPos.current);
      }
      mPos.current.set(x, y);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [size]);

  useFrame(() => {
    const state = stateRef.current;
    
    // 1. Fluid Sim Pass
    state.simMaterial.uniforms.tFluid.value = state.fluidFbos.read.texture;
    state.simMaterial.uniforms.uMouse.value.copy(state.mousePos.current);
    state.simMaterial.uniforms.uPrevMouse.value.copy(state.mousePos.previous);
    
    state.quadScene.clear();
    state.quadScene.add(state.simQuad);
    
    gl.setRenderTarget(state.fluidFbos.write);
    gl.render(state.quadScene, state.orthoCamera);
    
    // Swap Ping-Pong
    const temp = state.fluidFbos.read;
    state.fluidFbos.read = state.fluidFbos.write;
    state.fluidFbos.write = temp;
    
    state.mousePos.previous.copy(state.mousePos.current);

    // 2. Main 3D Scene
    gl.setRenderTarget(sceneFbo);
    gl.render(scene, camera);

    // 3. Render Composite
    state.renderMaterial.uniforms.tDiffuse.value = sceneFbo.texture;
    state.renderMaterial.uniforms.tFluid.value = state.fluidFbos.read.texture;
    
    state.quadScene.clear();
    state.quadScene.add(state.renderQuad);
    
    gl.setRenderTarget(null);
    gl.render(state.quadScene, state.orthoCamera);
    
  }, 2); // Priority 2 to run after scene updates

  return (
    <>
      {children}
    </>
  );
}
