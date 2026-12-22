// The table is not quite flat. One height for the road, the grass and everything standing on them.
export const heightAt = (x, z) => 2.6 * Math.sin(x * 0.0165 + 0.8) * Math.cos(z * 0.0145 - 0.4) + 1.3 * Math.sin((x + z) * 0.024 + 2.1);
