export const waveFragmentShader = /* glsl */ `
  uniform float uTime;

  varying vec2 vUv;

  void main() {
    float wave = sin(vUv.x * 3.14159 + uTime * 0.5) * 0.1;
    float dist = length(vUv - 0.5) + wave;

    vec3 sabimidori = vec3(0.357, 0.678, 0.573); // #5BAD92
    vec3 obsidian = vec3(0.0, 0.0, 0.0);         // #000000

    float mixFactor = smoothstep(0.0, 0.7, dist);
    vec3 color = mix(sabimidori, obsidian, mixFactor);

    gl_FragColor = vec4(color, 1.0);
  }
`
