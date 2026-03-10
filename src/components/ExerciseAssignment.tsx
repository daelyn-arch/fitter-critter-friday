import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ExerciseMapping } from "../data/types";

// ─── Exercise card ───
const ExerciseCard: React.FC<{
  mapping: ExerciseMapping;
  index: number;
  delay: number;
}> = ({ mapping, index, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const slideY = interpolate(enter, [0, 1], [40, 0]);
  const opacity = interpolate(enter, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const accentWidth = interpolate(enter, [0, 1], [0, 5]);

  const repCount = Math.round(
    interpolate(
      spring({ frame: Math.max(0, frame - delay - 8), fps, config: { damping: 15 } }),
      [0, 1],
      [0, mapping.totalReps]
    )
  );

  return (
    <div
      style={{
        transform: `translateY(${slideY}px)`,
        opacity,
        display: "flex",
        alignItems: "stretch",
        marginBottom: 12,
        borderRadius: 14,
        overflow: "hidden",
        background: "rgba(255,255,255,0.03)",
      }}
    >
      {/* Accent bar */}
      <div
        style={{
          width: accentWidth,
          background: mapping.color,
          borderRadius: "14px 0 0 14px",
          flexShrink: 0,
        }}
      />

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          padding: "18px 22px",
          gap: 18,
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: `${mapping.color}18`,
            border: `2px solid ${mapping.color}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            flexShrink: 0,
          }}
        >
          {mapping.icon}
        </div>

        {/* Text */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 24,
              fontWeight: 500,
              color: "rgba(255,255,255,0.4)",
              marginBottom: 4,
            }}
          >
            {mapping.statLabel} · {mapping.count}×
          </div>
          <div
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: -0.3,
            }}
          >
            {mapping.exercise}
          </div>
        </div>

        {/* Rep badge */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "10px 18px",
            background: `${mapping.color}20`,
            borderRadius: 12,
            minWidth: 72,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 42,
              fontWeight: 800,
              color: mapping.color,
              lineHeight: 1,
            }}
          >
            {repCount}
          </span>
          <span
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 16,
              fontWeight: 600,
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            reps
          </span>
        </div>
      </div>
    </div>
  );
};

// ─── Main ───
export const ExerciseAssignment: React.FC<{
  exercises: ExerciseMapping[];
}> = ({ exercises }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const headerSlide = interpolate(headerEnter, [0, 1], [-40, 0]);
  const headerOpacity = interpolate(headerEnter, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const totalReps = exercises.reduce((sum, e) => sum + e.totalReps, 0);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(170deg, #0D0D14 0%, #13111C 40%, #0F0D17 100%)",
        padding: "70px 40px 110px",
        overflow: "hidden",
      }}
    >
      {/* Accent glow */}
      <div
        style={{
          position: "absolute",
          bottom: -150,
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(244,63,94,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            transform: `translateY(${headerSlide}px)`,
            opacity: headerOpacity,
            marginBottom: 28,
          }}
        >
          <h1
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 68,
              fontWeight: 800,
              color: "#FFFFFF",
              margin: 0,
              letterSpacing: -1,
              textAlign: "center",
            }}
          >
            Today's Workout
          </h1>

          {/* Summary pills */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              marginTop: 20,
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: 12,
                padding: "12px 28px",
                display: "flex",
                alignItems: "baseline",
                gap: 10,
              }}
            >
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 44, fontWeight: 800, color: "#FACC15" }}>
                {exercises.length}
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 2 }}>
                exercises
              </span>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: 12,
                padding: "12px 28px",
                display: "flex",
                alignItems: "baseline",
                gap: 10,
              }}
            >
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 44, fontWeight: 800, color: "#F43F5E" }}>
                {totalReps}
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 2 }}>
                total reps
              </span>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              width: `${interpolate(spring({ frame: frame - 6, fps, config: { damping: 20 } }), [0, 1], [0, 100])}%`,
              height: 2,
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
              margin: "22px auto 0",
            }}
          />
        </div>

        {/* Exercise cards */}
        {exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.stat}
            mapping={ex}
            index={i}
            delay={16 + i * 8}
          />
        ))}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          position: "absolute",
          bottom: 55,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(
            spring({ frame: Math.max(0, frame - (16 + exercises.length * 8 + 10)), fps }),
            [0, 1],
            [0, 1]
          ),
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 32,
            fontWeight: 700,
            color: "#FACC15",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Let's go, Critters
        </div>
      </div>
    </AbsoluteFill>
  );
};
