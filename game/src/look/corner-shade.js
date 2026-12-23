// Things that touch darken where they meet. Read from the depth of the finished picture, so every tile, kart and kerb sits on the table.
export const cornerShade = `varying vec2 at; uniform sampler2D deep; uniform mat4 unproject; uniform vec2 texel; uniform float tall; uniform float aspect;
vec3 place(vec2 p){ vec4 q = unproject * vec4(vec3(p, textureLod(deep, p, 0.0).x) * 2.0 - 1.0, 1.0); return q.xyz / q.w; }
void main(){
  vec3 p = place(at); if (-p.z > 190.0) { gl_FragColor = vec4(1.0); return; }
  vec3 r = place(at + vec2(texel.x, 0.0)) - p, l = p - place(at - vec2(texel.x, 0.0)), u = place(at + vec2(0.0, texel.y)) - p, d = p - place(at - vec2(0.0, texel.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
  float reach = 1.9, shade = 0.0, turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832, wide = min(reach * tall * 0.5 / -p.z, 0.16);
  for (int i = 0; i < 12; i++) { float k = (float(i) + 0.6) / 12.0, a = turn + float(i) * 2.39996; vec3 v = place(at + vec2(cos(a) / aspect, sin(a)) * wide * k) - p; float far = length(v); shade += max(0.0, dot(n, v) / (far + 0.02) - 0.1) * smoothstep(reach * 1.7, 0.0, far); }
  gl_FragColor = vec4(vec3(clamp(1.0 - shade / 12.0 * 2.1, 0.0, 1.0)), 1.0);
}`;
