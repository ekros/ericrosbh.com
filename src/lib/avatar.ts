import avatar from "../assets/avatar.svg";

export type Avatar = { src: string; srcset: string };

// Replace src/assets/avatar.svg to change the avatar everywhere.
// SVG is served as-is (no rasterization), so it stays a text asset.
export async function getAvatar(_size: number): Promise<Avatar> {
  return { src: avatar.src, srcset: avatar.src };
}

// Social previews use the generated OG card (PNG) instead of the avatar.
export async function getShareImage() {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return `${base}og/es/default.png`;
}
