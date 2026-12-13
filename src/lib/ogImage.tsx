import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getSeoText } from "@data/seoConfig";
import { truncateText } from "@lib/seo";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const C = {
  bg: "#0E0E10",
  accent: "#21E4D7",
  primary: "#9E99FF",
  tertiary: "#99dfff",
  text: "#E8E8E8",
  gray: "#a5a5af",
};

/** Textos de la imagen social en el idioma de la página. */
export interface OgTexts {
  /** Frase de disponibilidad de la home. */
  available: string;
  /** Chip junto a la disponibilidad. */
  remote: string;
  /** Rótulo de la imagen de proyecto, antes de "Patricio Pittana". */
  project: string;
}

const GRADIENT = `linear-gradient(90deg, ${C.tertiary}, ${C.primary})`;
const HOST = "codebypittana.vercel.app";

type Font = { name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" };

let fontsPromise: Promise<Font[]> | null = null;

async function loadFont(weight: 400 | 700): Promise<Font> {
  // Sin User-Agent de navegador, Google Fonts responde con TTF, que es lo que admite Satori.
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@${weight}`, {
      signal: AbortSignal.timeout(4000),
    })
  ).text();
  const url = css.match(/src: url\((.+?)\) format\("?'?(?:truetype|opentype)/)?.[1];
  if (!url) throw new Error("fuente no encontrada en el css");
  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if (!res.ok) throw new Error(`fuente ${res.status}`);
  return { name: "Josefin Sans", data: await res.arrayBuffer(), weight, style: "normal" };
}

/** Josefin Sans desde Google Fonts. Sin red devuelve [] y Satori usa su fuente por defecto. */
function loadFonts(): Promise<Font[]> {
  fontsPromise ??= Promise.all([loadFont(400), loadFont(700)]).catch((error) => {
    console.warn("OG: sin Josefin Sans, se usa la fuente por defecto.", error);
    fontsPromise = null;
    return [];
  });
  return fontsPromise;
}

/**
 * Captura del proyecto como data URI JPEG (Satori no lee webp). Si el archivo no existe
 * o sharp falla, devuelve null y la imagen sale sin captura.
 */
async function loadScreenshot(imagePath: string | undefined, w: number, h: number): Promise<string | null> {
  if (!imagePath || !imagePath.startsWith("/images/")) return null;
  try {
    const file = await readFile(path.join(process.cwd(), "public", imagePath));
    const { default: sharp } = await import("sharp");
    const buffer = await sharp(file)
      .resize(w * 2, h * 2, { fit: "cover", position: "top" })
      .jpeg({ quality: 85 })
      .toBuffer();
    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch (error) {
    console.warn("OG: no se pudo preparar la captura", imagePath, error);
    return null;
  }
}

/** Logo real (public/images/logo-og.png, generado desde logo-og.svg) como data URI, o null si falta. */
async function loadLogo(): Promise<string | null> {
  try {
    const file = await readFile(path.join(process.cwd(), "public", "images", "logo-og.png"));
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch (error) {
    console.warn("OG: no se pudo leer el logo", error);
    return null;
  }
}

function LogoMark({ logo, size }: { logo: string | null; size: number }) {
  if (!logo) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={logo} alt="" width={size} height={size} />;
}

const gradientText = {
  backgroundImage: GRADIENT,
  backgroundClip: "text",
  color: "transparent",
} as const;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.bg,
        fontFamily: "Josefin Sans",
        color: C.text,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -260,
          right: -200,
          width: 700,
          height: 700,
          borderRadius: 350,
          backgroundImage: "radial-gradient(circle, rgba(158,153,255,0.28) 0%, rgba(158,153,255,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -280,
          left: -220,
          width: 700,
          height: 700,
          borderRadius: 350,
          backgroundImage: "radial-gradient(circle, rgba(33,228,215,0.20) 0%, rgba(33,228,215,0) 70%)",
        }}
      />
      {children}
    </div>
  );
}

function HomeImage({ texts, logo }: { texts: OgTexts; logo: string | null }) {
  return (
    <Frame>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "56px 72px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <LogoMark logo={logo} size={92} />
          <div style={{ fontSize: 28, color: C.gray }}>{HOST}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, ...gradientText }}>Patricio Pittana</div>
          <div style={{ fontSize: 38, marginTop: 14 }}>Full Stack Engineer</div>
          <div style={{ fontSize: 30, marginTop: 14, color: C.tertiary }}>React · Next · NestJS · Flutter</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontSize: 28, color: C.gray }}>{texts.available}</div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: C.accent,
              border: `2px solid ${C.accent}`,
              borderRadius: 999,
              padding: "4px 20px",
            }}
          >
            {texts.remote}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export interface OgProject {
  name: string;
  summary: string;
  tags: string[];
  /** Data URI de la captura, o null para la versión sin captura. */
  screenshot: string | null;
}

const SHOT = { w: 600, h: 478 };

function ProjectImage({ project, texts, logo }: { project: OgProject; texts: OgTexts; logo: string | null }) {
  const hasShot = project.screenshot !== null;
  const nameSize = project.name.length > 16 ? 64 : project.name.length > 12 ? 60 : 84;
  return (
    <Frame>
      <div style={{ display: "flex", width: "100%", padding: "56px 64px", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: hasShot ? 480 : 900,
            paddingRight: hasShot ? 40 : 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <LogoMark logo={logo} size={72} />
            <div style={{ fontSize: 26, color: C.gray }}>{`${texts.project} · Patricio Pittana`}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: nameSize, fontWeight: 700, lineHeight: 1.05, ...gradientText }}>{project.name}</div>
            <div style={{ fontSize: 32, marginTop: 18, lineHeight: 1.25 }}>{project.summary}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
              {project.tags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    fontSize: 22,
                    color: C.tertiary,
                    border: `2px solid ${C.primary}`,
                    borderRadius: 999,
                    padding: "2px 16px",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: 26, color: C.accent }}>{HOST}</div>
        </div>
        {hasShot && (
          <div
            style={{
              display: "flex",
              width: SHOT.w,
              height: SHOT.h,
              borderRadius: 24,
              overflow: "hidden",
              border: `3px solid ${C.primary}`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.screenshot ?? ""} alt="" width={SHOT.w} height={SHOT.h} style={{ objectFit: "cover" }} />
          </div>
        )}
      </div>
    </Frame>
  );
}

export async function homeOgImage(texts: OgTexts): Promise<ImageResponse> {
  const [fonts, logo] = await Promise.all([loadFonts(), loadLogo()]);
  return new ImageResponse(<HomeImage texts={texts} logo={logo} />, { ...OG_SIZE, fonts });
}

export async function projectOgImage(
  project: {
    name: string;
    shortDescription?: string;
    description?: string | null;
    image?: string;
    technologies?: string[];
  },
  texts: OgTexts,
  locale: string = "es",
): Promise<ImageResponse> {
  const [fonts, screenshot, logo] = await Promise.all([loadFonts(), loadScreenshot(project.image, SHOT.w, SHOT.h), loadLogo()]);
  const summary = truncateText(project.shortDescription || project.description || getSeoText(locale).description, 110);
  const tags = (project.technologies ?? []).slice(0, 4);
  return new ImageResponse(<ProjectImage project={{ name: project.name, summary, tags, screenshot }} texts={texts} logo={logo} />, {
    ...OG_SIZE,
    fonts,
  });
}
