// Global illumination for the town. Hand-written C, compiled to WebAssembly SIMD, runs in a worker.
// The town is a 2 m voxel grid. Every probe (4 m apart) shoots rays, gathers sky, sun-lit walls, lamps and
// the light that already bounced on earlier passes, and stores colour plus main direction (first-order SH).
typedef unsigned char u8; typedef unsigned short u16; typedef unsigned int u32;
void *memset(void *d, int c, __SIZE_TYPE__ n) { return __builtin_memset(d, c, n); }
void *memcpy(void *d, const void *s, __SIZE_TYPE__ n) { return __builtin_memcpy(d, s, n); }
#define X __attribute__((visibility("default")))
#define VX 384
#define VZ 384
#define VY 18            // layer 0 is the ground, layer 1 starts at y = 0
#define PX 192
#define PZ 192
#define PY 8
#define NV (VX * VY * VZ)
#define NP (PX * PY * PZ)
#define PI 3.14159265f
static u8 vox[NV], sunb[NV], sunv[VX * VZ * 16];
static float pal[256][8];          // albedo rgb, -, emission rgb, -
static float acc[NP][6], cur[NP][6]; static u8 solid[NP];
static u16 out0[NP * 4]; static u8 out1[NP * 4];
static float P[32];                // 0 sunDir 3 sunCol 6 zenith 9 horizon 12 field colour 15 sun glow
static float lamps[1024 * 8]; static int nl, passes;
X u8 *vx(void) { return vox; } X float *palette(void) { return &pal[0][0]; } X float *param(void) { return P; } X float *lampBuf(void) { return lamps; }
X u16 *o0(void) { return out0; } X u8 *o1(void) { return out1; } X u8 *osun(void) { return sunv; }
static inline float sqrtf_(float x) { return __builtin_sqrtf(x); }
static inline float maxf(float a, float b) { return a > b ? a : b; }
static inline int ix(int x, int y, int z) { return (y * VZ + z) * VX + x; }
static u32 seed = 1; static inline float rnd(void) { seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5; return (seed >> 8) * (1.f / 16777216.f); }
static float sinT(float x) { x -= 6.2831853f * __builtin_floorf(x / 6.2831853f + .5f); float s = 1.2732395f * x - .4052847f * x * __builtin_fabsf(x); return .225f * (s * __builtin_fabsf(s) - s) + s; }

// Amanatides-Woo walk. Returns voxel index, or -1 for sky, -2 for the land outside the grid. axis: 0 x, 1 y, 2 z.
static int walk(float ox, float oy, float oz, float dx, float dy, float dz, int maxs, int *axis, float *tout) {
  int x = (int)ox, y = (int)oy, z = (int)oz;
  int sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1;
  float ix_ = 1.f / (__builtin_fabsf(dx) + 1e-7f), iy_ = 1.f / (__builtin_fabsf(dy) + 1e-7f), iz_ = 1.f / (__builtin_fabsf(dz) + 1e-7f);
  float tx = (dx > 0 ? x + 1 - ox : ox - x) * ix_, ty = (dy > 0 ? y + 1 - oy : oy - y) * iy_, tz = (dz > 0 ? z + 1 - oz : oz - z) * iz_, t = 0;
  for (int i = 0; i < maxs; i++) {
    if (tx < ty && tx < tz) { x += sx; t = tx; tx += ix_; *axis = 0; if ((unsigned)x >= VX) return dy < 0 ? -2 : -1; }
    else if (ty < tz) { y += sy; t = ty; ty += iy_; *axis = 1; if (y >= VY) return -1; if (y < 0) return -2; }
    else { z += sz; t = tz; tz += iz_; *axis = 2; if ((unsigned)z >= VZ) return dy < 0 ? -2 : -1; }
    int k = ix(x, y, z); if (vox[k]) { *tout = t; return k; }
  }
  *tout = t; return dy < 0 ? -2 : -1;
}
static void sky(float dx, float dy, float dz, float *c) {
  float k = sqrtf_(maxf(dy, 0)), g = maxf(dx * P[0] + dy * P[1] + dz * P[2], 0); g *= g; g *= g; g *= g;
  for (int i = 0; i < 3; i++) c[i] = P[9 + i] + (P[6 + i] - P[9 + i]) * k + P[15 + i] * g;
}
static inline int blocked(int x, int y, int z) { float t; int a; if (P[1] <= .01f) return 1; return walk(x + .5f, y + .5f, z + .5f, P[0], P[1], P[2], 260, &a, &t) >= 0; }

// Direct light on voxel faces: sun as three bits (one per axis), lamps as colour. Also the sun volume used by the fog.
static u32 lampPacked[NV];
static u32 pack(const float *c) { float m = maxf(c[0], maxf(c[1], c[2])); if (m < 1e-6f) return 0; int e = 0; while (m > 1.f) { m *= .5f; e++; } while (m < .5f) { m *= 2; e--; } float s = 255.f; for (int i = 0; i < e; i++) s *= .5f; for (int i = 0; i > e; i--) s *= 2; return (u32)(c[0] * s) | (u32)(c[1] * s) << 8 | (u32)(c[2] * s) << 16 | (u32)(e + 64) << 24; }
static void unpack(u32 v, float *c) { if (!v) { c[0] = c[1] = c[2] = 0; return; } int e = (int)(v >> 24) - 64; float s = 1 / 255.f; for (int i = 0; i < e; i++) s *= 2; for (int i = 0; i > e; i--) s *= .5f; c[0] = (v & 255) * s; c[1] = (v >> 8 & 255) * s; c[2] = (v >> 16 & 255) * s; }
X void direct(int n) {
  nl = n; passes = 0;
  int fx = P[0] > 0 ? 1 : -1, fz = P[2] > 0 ? 1 : -1;
  for (int y = 0; y < VY; y++) for (int z = 0; z < VZ; z++) for (int x = 0; x < VX; x++) {
    int k = ix(x, y, z);
    if (vox[k]) { u8 b = 0; lampPacked[k] = 0;
      if (x + fx >= 0 && x + fx < VX && !vox[k + fx] && !blocked(x + fx, y, z)) b |= 1;
      if (y + 1 < VY && !vox[ix(x, y + 1, z)] && !blocked(x, y + 1, z)) b |= 2;
      if (z + fz >= 0 && z + fz < VZ && !vox[ix(x, y, z + fz)] && !blocked(x, y, z + fz)) b |= 4;
      sunb[k] = b;
    }
    if (y >= 1 && y <= 16) sunv[((y - 1) * VZ + z) * VX + x] = vox[k] ? 0 : blocked(x, y, z) ? 0 : 255;
  }
  for (int l = 0; l < nl; l++) { float *L = lamps + l * 8; int R = (int)L[6];
    for (int y = 0; y < 8; y++) for (int z = (int)L[2] - R; z <= (int)L[2] + R; z++) for (int x = (int)L[0] - R; x <= (int)L[0] + R; x++) {
      if (x < 0 || z < 0 || x >= VX || z >= VZ) continue; int k = ix(x, y, z); if (!vox[k]) continue;
      float dx = x + .5f - L[0], dy = y + .5f - L[1], dz = z + .5f - L[2], d2 = dx * dx + dy * dy + dz * dz + 1.f, d = sqrtf_(d2), t; int a; if (d > R) continue;
      int h = walk(L[0], L[1], L[2], dx / d, dy / d, dz / d, 60, &a, &t); if (h != k) continue;
      float c[3]; unpack(lampPacked[k], c); for (int i = 0; i < 3; i++) c[i] += L[3 + i] * .6f / d2; lampPacked[k] = pack(c);
    } }
  for (int j = 0; j < PY; j++) for (int z = 0; z < PZ; z++) for (int x = 0; x < PX; x++) solid[(j * PZ + z) * PX + x] = vox[ix(x * 2 + 1, j * 2 + 2 < VY ? j * 2 + 2 : VY - 1, z * 2 + 1)] != 0;
  for (int i = 0; i < NP; i++) for (int c = 0; c < 6; c++) acc[i][c] = cur[i][c] = 0;
}
// One slice of one pass. Rays are a spherical Fibonacci set, turned at random for each probe.
X void pass(int z0, int z1, int rays) {
  for (int j = 0; j < PY; j++) for (int z = z0; z < z1; z++) for (int x = 0; x < PX; x++) {
    int p = (j * PZ + z) * PX + x; if (solid[p]) continue;
    seed = (u32)(p * 747796405u + passes * 2891336453u) | 1; rnd(); float ox = x * 2 + 1.f, oy = j * 2 + 2.f, oz = z * 2 + 1.f; // probe centre in voxels
    float r0 = rnd(), r1 = rnd() * 6.2831853f, S[6] = {0}; int n = j < 4 ? rays : rays / 2;
    for (int i = 0; i < n; i++) {
      float y = 1 - 2 * (i + r0) / n, s = sqrtf_(maxf(0, 1 - y * y)), a = i * 2.3999632f + r1, dx = sinT(a + 1.5707963f) * s, dz = sinT(a) * s, c[3], t; int ax = 0;
      int k = walk(ox + (rnd() - .5f), oy + (rnd() - .5f) * .9f, oz + (rnd() - .5f), dx, y, dz, 110, &ax, &t);
      if (k == -1) sky(dx, y, dz, c);
      else if (k == -2) { float e = maxf(P[1], 0) / PI; for (int q = 0; q < 3; q++) c[q] = P[12 + q] * (P[3 + q] * e + (P[6 + q] + P[9 + q]) * .5f); }
      else {
        float *m = pal[vox[k]], nl_ = ax == 0 ? __builtin_fabsf(P[0]) : ax == 1 ? P[1] : __builtin_fabsf(P[2]);
        int face = ax == 0 ? (dx > 0) != (P[0] > 0) : ax == 1 ? y < 0 : (dz > 0) != (P[2] > 0), lit = face && (sunb[k] >> ax & 1);
        float Lm[3]; unpack(lampPacked[k], Lm);
        int gx = (int)((ox + dx * (t - .6f)) * .5f), gy = (int)((oy + y * (t - .6f) - 1) * .5f), gz = (int)((oz + dz * (t - .6f)) * .5f);
        gx = gx < 0 ? 0 : gx >= PX ? PX - 1 : gx; gy = gy < 0 ? 0 : gy >= PY ? PY - 1 : gy; gz = gz < 0 ? 0 : gz >= PZ ? PZ - 1 : gz;
        float *b = acc[(gy * PZ + gz) * PX + gx], ny = ax == 0 ? (dx > 0 ? -1 : 1) * b[3] : ax == 1 ? (y > 0 ? -1 : 1) * b[4] : (dz > 0 ? -1 : 1) * b[5], w = maxf(1 + 2 * ny, .1f);
        for (int q = 0; q < 3; q++) c[q] = m[q] * ((lit ? P[3 + q] * nl_ : 0) / PI + Lm[q] / PI + b[q] * w) + m[4 + q];
      }
      float l = c[0] * .3f + c[1] * .59f + c[2] * .11f; S[0] += c[0]; S[1] += c[1]; S[2] += c[2]; S[3] += l * dx; S[4] += l * y; S[5] += l * dz;
    }
    for (int q = 0; q < 6; q++) S[q] /= n;
    for (int l = 0; l < nl; l++) { float *L = lamps + l * 8, dx = L[0] - ox, dy = L[1] - oy, dz = L[2] - oz, d2 = dx * dx + dy * dy + dz * dz + .6f; if (d2 > L[6] * L[6]) continue; float d = sqrtf_(d2), t; int ax;
      int h = walk(ox, oy, oz, dx / d, dy / d, dz / d, (int)(d * 1.8f) + 1, &ax, &t); if (h >= 0 && t < d - 1.2f) continue;
      float lum = 0; for (int q = 0; q < 3; q++) { float e = L[3 + q] / d2 / (4 * PI); S[q] += e; lum += e * (q == 0 ? .3f : q == 1 ? .59f : .11f); } S[3] += lum * dx / d; S[4] += lum * dy / d; S[5] += lum * dz / d; }
    for (int q = 0; q < 6; q++) cur[p][q] += S[q];
  }
}
static u16 half(float f) { union { float f; u32 u; } v = {f}; int e = (int)(v.u >> 23 & 255) - 112; if (e <= 0) return 0; if (e > 30) return 0x7bff; return (u16)(e << 10 | (v.u >> 13 & 1023)); }
// Average the passes, fill probes that sit inside walls from their neighbours, and pack for the GPU.
X void resolve(void) {
  passes++; float k = 1.f / passes; const int D[6] = {1, -1, PX, -PX, PX * PZ, -PX * PZ}; static u8 ok[NP];
  for (int i = 0; i < NP; i++) { ok[i] = !solid[i]; if (!ok[i]) continue; float l = (cur[i][0] * .3f + cur[i][1] * .59f + cur[i][2] * .11f) * k + 1e-6f; for (int q = 0; q < 3; q++) { acc[i][q] = cur[i][q] * k; acc[i][3 + q] = cur[i][3 + q] * k / l; } }
  for (int it = 1; it <= 2; it++) for (int i = 0; i < NP; i++) if (!ok[i]) { float s[6] = {0}; int n = 0; for (int d = 0; d < 6; d++) { int j = i + D[d]; if (j < 0 || j >= NP || !ok[j] || ok[j] > it) continue; n++; for (int q = 0; q < 6; q++) s[q] += acc[j][q]; } if (n) { for (int q = 0; q < 6; q++) acc[i][q] = s[q] / n; ok[i] = (u8)(it + 1); } }
  for (int i = 0; i < NP; i++) { for (int q = 0; q < 3; q++) { out0[i * 4 + q] = half(acc[i][q]); float d = acc[i][3 + q] * .5f + .5f; out1[i * 4 + q] = (u8)(maxf(0, d > 1 ? 1 : d) * 255.f); } out0[i * 4 + 3] = 0x3c00; out1[i * 4 + 3] = solid[i] ? 0 : 255; }
}
