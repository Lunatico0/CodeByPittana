import { homeOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@lib/ogImage";

export const alt = "Patricio Pittana, Full Stack Engineer: React, Next, NestJS, Flutter";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return homeOgImage();
}
