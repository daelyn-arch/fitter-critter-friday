import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EpisodeStats } from "../data/types";

// ─── Stat row — bold, large, mobile-readable ───
const StatRow: React.FC<{
  label: string;
  value: number;
  maxValue: number;
  color: string;
  icon: string;
  delay: number;
}> = ({ label, value, maxValue, color, icon, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const slideY = interpolate(enter, [0, 1], [50, 0]);
  const opacity = interpolate(enter, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const barFill = interpolate(enter, [0, 1], [0, (value / maxValue) * 100]);
  const countUp = Math.round(interpolate(enter, [0, 1], [0, value]));

  return (
    <div
      style={{
        transform: `translateY(${slideY}px)`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "16px 24px",
        background: "rgba(255,255,255,0.04)",
        borderRadius: 16,
        borderLeft: `4px solid ${color}`,
        marginBottom: 12,
      }}
    >
      {/* Icon */}
      <span style={{ fontSize: 40, width: 48, textAlign: "center" }}>
        {icon}
      </span>

      {/* Label + bar */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            fontSize: 30,
            fontWeight: 700,
            color: "#E8E8F0",
            letterSpacing: 0.3,
            marginBottom: 8,
          }}
        >
          {label}
        </div>
        <div
          style={{
            height: 10,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 5,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${barFill}%`,
              background: `linear-gradient(90deg, ${color}99, ${color})`,
              borderRadius: 5,
            }}
          />
        </div>
      </div>

      {/* Value */}
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 52,
          fontWeight: 800,
          color,
          minWidth: 70,
          textAlign: "right",
          lineHeight: 1,
        }}
      >
        {countUp}
      </div>
    </div>
  );
};

// ─── Main Stats Breakdown ───
export const StatsBreakdown: React.FC<{ stats: EpisodeStats }> = ({
  stats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const headerOpacity = interpolate(headerScale, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(
    spring({ frame: frame - 8, fps, config: { damping: 20 } }),
    [0, 1],
    [0, 100]
  );

  const maxStatValue = Math.max(
    stats.nat20s,
    stats.nat1s,
    stats.successfulChecks,
    stats.failedChecks,
    stats.combatRounds,
    stats.spellsCast,
    ...Object.values(stats.skillChecks)
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(170deg, #0D0D14 0%, #13111C 40%, #0F0D17 100%)",
        padding: "80px 44px 120px",
        overflow: "hidden",
      }}
    >
      {/* Accent glow */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)",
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
            textAlign: "center",
            transform: `scale(${headerScale})`,
            opacity: headerOpacity,
            marginBottom: 12,
          }}
        >
          {/* Episode pill */}
          <div
            style={{
              display: "inline-block",
              background: "rgba(99,102,241,0.15)",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 24,
              padding: "8px 28px",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', 'Segoe UI', sans-serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#818CF8",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              C{stats.campaign} · Episode {stats.episode}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 72,
              fontWeight: 800,
              color: "#FFFFFF",
              margin: "0 0 8px 0",
              letterSpacing: -1,
              lineHeight: 1.1,
            }}
          >
            Episode Stats
          </h1>
          <div
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 32,
              fontWeight: 400,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            {stats.title}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: `${lineWidth}%`,
            height: 2,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
            margin: "20px auto 24px",
          }}
        />

        {/* Stat Rows */}
        <StatRow label="Natural 20s" value={stats.nat20s} maxValue={maxStatValue} color="#FACC15" icon="🎯" delay={18} />
        <StatRow label="Natural 1s" value={stats.nat1s} maxValue={maxStatValue} color="#EF4444" icon="💀" delay={24} />
        <StatRow label="Successes" value={stats.successfulChecks} maxValue={maxStatValue} color="#34D399" icon="✓" delay={30} />
        <StatRow label="Failures" value={stats.failedChecks} maxValue={maxStatValue} color="#F97316" icon="✗" delay={36} />
        <StatRow label="Combat Rounds" value={stats.combatRounds} maxValue={maxStatValue} color="#F43F5E" icon="⚔" delay={42} />
        <StatRow label="Spells Cast" value={stats.spellsCast} maxValue={maxStatValue} color="#A78BFA" icon="✦" delay={48} />
        <StatRow label="Perception" value={stats.skillChecks.perception} maxValue={maxStatValue} color="#38BDF8" icon="◉" delay={54} />
        <StatRow label="Stealth" value={stats.skillChecks.stealth} maxValue={maxStatValue} color="#6366F1" icon="◈" delay={60} />
        <StatRow label="Investigation" value={stats.skillChecks.investigation} maxValue={maxStatValue} color="#2DD4BF" icon="⊕" delay={66} />
        <StatRow label="Persuasion" value={stats.skillChecks.persuasion} maxValue={maxStatValue} color="#EC4899" icon="◇" delay={72} />
      </div>

      {/* Bottom brand */}
      <div
        style={{
          position: "absolute",
          bottom: 55,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(
            spring({ frame: Math.max(0, frame - 50), fps }),
            [0, 1],
            [0, 0.5]
          ),
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            fontSize: 24,
            fontWeight: 700,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: 8,
            textTransform: "uppercase",
          }}
        >
          Fitter Critter Friday
        </span>
      </div>
    </AbsoluteFill>
  );
};
