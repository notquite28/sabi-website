export const glassFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uRefraction;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uOpacity;
  uniform vec3 uCameraPosition;

  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;

  float Fresnel(vec3 viewDirection, vec3 normal, float power) {
    return pow(1.0 - abs(dot(viewDirection, normal)), power);
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 viewDirection = normalize(vPosition - uCameraPosition);

    float mixValue = noise(vPosition.xy * 3.0 + uTime * 0.2) * 0.5 + 0.5;
    vec3 color = mix(uColor1, uColor2, mixValue);

    float fresnel = Fresnel(viewDirection, vNormal, 3.0);

    vec3 glassColor = mix(color, vec3(1.0), fresnel * uRefraction);

    float alpha = uOpacity * (1.0 - fresnel * 0.5);

    // Edge glow — copper
    float edgeGlow = pow(fresnel, 2.0) * 0.5;
    glassColor += vec3(0.776, 0.486, 0.227) * edgeGlow;

    gl_FragColor = vec4(glassColor, alpha);
  }
`
