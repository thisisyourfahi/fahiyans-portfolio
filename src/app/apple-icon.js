import { ImageResponse } from "next/og";
import iconArt from "@/lib/iconArt";

// Home-screen icon for iOS, generated at build time. iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(iconArt(size.width, { rounded: false }), { ...size });
}
