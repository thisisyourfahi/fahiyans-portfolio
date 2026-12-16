// Shared artwork for the generated favicon and apple-touch icon:
// a bold "F" drawn from shapes (so it stays heavy at any size) with a blue accent bar.
export default function iconArt(px, { rounded = true } = {}) {
  const u = px / 64; // design on a 64-unit grid
  const stem = 11 * u;
  const left = 19 * u;
  const top = 14 * u;
  const height = 34 * u;
  const bar = (w, y) => ({
    position: "absolute",
    left,
    top: y,
    width: w,
    height: stem,
    background: "#ffffff",
  });

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: px,
        height: px,
        background: "#0a0a0a",
        borderRadius: rounded ? 14 * u : 0,
        overflow: "hidden",
      }}
    >
      {/* F: stem, top arm, middle arm */}
      <div style={{ position: "absolute", left, top, width: stem, height, background: "#ffffff" }} />
      <div style={bar(28 * u, top)} />
      <div style={bar(20 * u, top + 18 * u)} />
      {/* blue accent, matches the site's hover color */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: px,
          height: 6 * u,
          background: "#1d4ed8",
        }}
      />
    </div>
  );
}
