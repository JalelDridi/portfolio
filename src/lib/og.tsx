import { ImageResponse } from "next/og";
import { profile } from "@/content";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The card shown when a page is shared: near black on yellow, with
 * a black bar down the left. Satori lays this out with flexbox only, so every
 * element with more than one child is `display: flex`.
 */
export function ogCard({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#ffd02e",
        color: "#141414",
      }}
    >
      <div style={{ width: 96, height: "100%", background: "#141414" }} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#141414",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: title.length > 44 ? 56 : title.length > 28 ? 68 : 84,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -1,
              color: "#141414",
              // The bundled font has one weight; a stroke makes it heavy.
              WebkitTextStroke: "3px #141414",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 32,
              marginTop: 28,
              color: "#33301f",
              lineHeight: 1.3,
            }}
          >
            {text}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#33301f",
          }}
        >
          <div>{profile.name}</div>
          <div>jaleldridi.vercel.app</div>
        </div>
      </div>
    </div>,
    OG_SIZE,
  );
}
