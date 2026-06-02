export const glassVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uAmplitude;
  uniform float uMorphProgress;

  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;

  // Rotate around Y axis
  vec3 rotateY(vec3 v, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return vec3(
      c * v.x + s * v.z,
      v.y,
      -s * v.x + c * v.z
    );
  }

  void main() {
    vUv = uv;
    vNormal = normal;

    vec3 newPosition = position;

    // Low-frequency wobble
    float t = uTime * uSpeed + position.y * 2.0;
    float wobble = sin(t) * uAmplitude;

    // Morph offset driven by scroll
    float morph = uMorphProgress * 0.3;

    newPosition.x += wobble + morph * sin(position.y * 3.0 + uTime);
    newPosition.y += morph * cos(position.x * 3.0 + uTime * 0.5);
    newPosition.z += morph * sin(position.x * 2.0 + position.y * 2.0 + uTime * 0.3);

    // Rotate displaced point around Y axis
    vec3 rotated = rotateY(newPosition, uTime * 0.2);

    vPosition = rotated;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(rotated, 1.0);
  }
`
