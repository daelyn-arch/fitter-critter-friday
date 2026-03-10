import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EpisodeStats } from "../data/types";

export const IntroCard: React.FC<{ stats: EpisodeStats }> = ({ stats }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: White flash
  const flashOpacity = interpolate(frame, [0, 3, 6], [0, 0.9, 0], {
    extrapolateRight: "clamp",
  });

  // Phase 2: Logo zoom-punch
  const logoSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [2.5, 1]);
  const logoOpacity = interpolate(logoSpring, [0, 0.15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Phase 3: Tagline
  const tagSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const tagSlideY = interpolate(tagSpring, [0, 1], [30, 0]);
  const tagOpacity = interpolate(tagSpring, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Phase 4: Episode info
  const epSpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const epOpacity = interpolate(epSpring, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });
  const epSlideY = interpolate(epSpring, [0, 1], [20, 0]);

  // Divider wipe
  const lineWidth = interpolate(
    spring({ frame: frame - 24, fps, config: { damping: 22 } }),
    [0, 1],
    [0, 70]
  );

  // Background glow
  const bgGlow = interpolate(Math.sin(frame * 0.06), [-1, 1], [0.04, 0.1]);

  // Exit zoom
  const totalDuration = 90;
  const exitStart = totalDuration - 12;
  const exitProgress = interpolate(frame, [exitStart, totalDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.15]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(170deg, #0D0D14 0%, #13111C 40%, #0F0D17 100%)",
        overflow: "hidden",
      }}
    >
      {/* Accent glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          background: `radial-gradient(circle, rgba(250,204,21,${bgGlow}) 0%, transparent 60%)`,
          borderRadius: "50%",
        }}
      />

      {/* Flash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#FFFFFF",
          opacity: flashOpacity,
          zIndex: 10,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${exitScale})`,
          opacity: exitOpacity,
        }}
      >
        {/* Title — zoom punch */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          <h1
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 100,
              fontWeight: 900,
              color: "#FFFFFF",
              margin: 0,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            FITTER
          </h1>
          <h1
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 100,
              fontWeight: 900,
              color: "#FACC15",
              margin: 0,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            CRITTER
          </h1>
          <h1
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 100,
              fontWeight: 900,
              color: "#FFFFFF",
              margin: 0,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            FRIDAY
          </h1>
        </div>

        {/* Tagline */}
        <div
          style={{
            transform: `translateY(${tagSlideY}px)`,
            opacity: tagOpacity,
            marginTop: 20,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 28,
              fontWeight: 600,
              color: "rgba(255,255,255,0.45)",
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            Roll for gains
          </span>
        </div>

        {/* Divider */}
        <div
          style={{
            width: `${lineWidth}%`,
            height: 2,
            background: "linear-gradient(90deg, transparent, rgba(250,204,21,0.5), transparent)",
            margin: "30px auto",
          }}
        />

        {/* Episode info */}
        <div
          style={{
            transform: `translateY(${epSlideY}px)`,
            opacity: epOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.06)",
              borderRadius: 12,
              padding: "12px 30px",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 30,
                fontWeight: 700,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Campaign {stats.campaign}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 30,
                fontWeight: 400,
                color: "rgba(255,255,255,0.2)",
                margin: "0 14px",
              }}
            >
              ·
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 30,
                fontWeight: 700,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Episode {stats.episode}
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 36,
              fontWeight: 600,
              color: "rgba(255,255,255,0.5)",
              marginTop: 16,
            }}
          >
            {stats.title}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
