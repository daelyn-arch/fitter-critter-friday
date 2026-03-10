import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { ExerciseMapping } from "../data/types";

// ─── Progress ring ───
const ProgressRing: React.FC<{
  progress: number;
  color: string;
  size: number;
}> = ({ progress, color, size }) => {
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={7}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={7}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
};

// ─── Bottom progress ───
const WorkoutProgress: React.FC<{
  current: number;
  total: number;
  color: string;
}> = ({ current, total, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 20 } });
  const pct = (current / total) * 100;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 70,
        left: 50,
        right: 50,
        opacity: interpolate(enter, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 22,
            fontWeight: 600,
            color: "rgba(255,255,255,0.35)",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Progress
        </span>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 24,
            fontWeight: 700,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          {current}/{total}
        </span>
      </div>
      <div
        style={{
          height: 6,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: color,
            borderRadius: 3,
          }}
        />
      </div>
    </div>
  );
};

// ─── Single exercise screen ───
const ExerciseScreen: React.FC<{
  mapping: ExerciseMapping;
  exerciseIndex: number;
  totalExercises: number;
  durationFrames: number;
}> = ({ mapping, exerciseIndex, totalExercises, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introPhase = 25;
  const countdownPhase = 55;
  const workoutStart = countdownPhase + 5;
  const workoutEnd = durationFrames - 25;
  const workoutLength = workoutEnd - workoutStart;

  // Intro zoom-punch
  const introScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const introOvershoot = interpolate(introScale, [0, 1], [1.2, 1]);
  const introOpacity = interpolate(introScale, [0, 0.2], [0, 1], { extrapolateRight: "clamp" });

  const workoutProgress = frame > workoutStart ? Math.min((frame - workoutStart) / workoutLength, 1) : 0;

  const countdownNum = frame >= introPhase && frame < countdownPhase
    ? 3 - Math.floor((frame - introPhase) / 10)
    : null;

  const currentRep = frame > workoutStart
    ? Math.min(Math.ceil(workoutProgress * mapping.totalReps), mapping.totalReps)
    : 0;

  const phaseLabel =
    workoutProgress >= 1 ? "Done" :
    workoutProgress >= 0.75 ? "Almost there" :
    workoutProgress >= 0.5 ? "Halfway" :
    workoutProgress >= 0.25 ? "Keep going" :
    frame > workoutStart ? "Let's go" : "";

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(170deg, #0D0D14 0%, #13111C 40%, #0F0D17 100%)",
        overflow: "hidden",
      }}
    >
      {/* Top accent glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 500,
          background: `radial-gradient(circle, ${mapping.color}12 0%, transparent 70%)`,
          borderRadius: "50%",
        }}
      />

      {/* Counter badge */}
      <div
        style={{
          position: "absolute",
          top: 65,
          right: 50,
          opacity: introOpacity,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 10,
          padding: "8px 18px",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 28,
            fontWeight: 700,
            color: "rgba(255,255,255,0.4)",
          }}
        >
          {exerciseIndex + 1}
          <span style={{ color: "rgba(255,255,255,0.2)" }}>/{totalExercises}</span>
        </span>
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "0 50px",
          transform: `scale(${introOvershoot})`,
          opacity: introOpacity,
        }}
      >
        {/* Icon */}
        <div
          style={{
            fontSize: 90,
            marginBottom: 20,
            filter: `drop-shadow(0 0 25px ${mapping.color}44)`,
          }}
        >
          {mapping.icon}
        </div>

        {/* Exercise name */}
        <h1
          style={{
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            fontSize: 72,
            fontWeight: 800,
            color: "#FFFFFF",
            margin: "0 0 12px 0",
            textAlign: "center",
            letterSpacing: -1,
            lineHeight: 1.05,
          }}
        >
          {mapping.exercise}
        </h1>

        {/* Stat source */}
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 30,
            fontWeight: 500,
            color: "rgba(255,255,255,0.35)",
            marginBottom: 60,
          }}
        >
          {mapping.statLabel}: {mapping.count} × {mapping.repsPerOccurrence}
        </div>

        {/* Countdown */}
        {countdownNum !== null && countdownNum > 0 && (
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 180,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1,
              transform: `scale(${spring({ frame: (frame - introPhase) % 10, fps, config: { damping: 8 } })})`,
            }}
          >
            {countdownNum}
          </div>
        )}

        {/* GO */}
        {frame >= countdownPhase && frame < countdownPhase + 15 && (
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 130,
              fontWeight: 800,
              color: mapping.color,
              lineHeight: 1,
              transform: `scale(${spring({ frame: frame - countdownPhase, fps, config: { damping: 8 } })})`,
            }}
          >
            GO
          </div>
        )}

        {/* Timer + reps */}
        {frame >= workoutStart && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: interpolate(frame - workoutStart, [0, 10], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ position: "relative" }}>
              <ProgressRing progress={workoutProgress} color={mapping.color} size={320} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 100,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1,
                  }}
                >
                  {currentRep}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 28,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.3)",
                  }}
                >
                  of {mapping.totalReps}
                </span>
              </div>
            </div>

            {/* Phase label */}
            <div
              style={{
                marginTop: 36,
                fontFamily: "'Inter', sans-serif",
                fontSize: 32,
                fontWeight: 700,
                color: mapping.color,
                letterSpacing: 5,
                textTransform: "uppercase",
              }}
            >
              {phaseLabel}
            </div>
          </div>
        )}
      </div>

      <WorkoutProgress
        current={exerciseIndex + (workoutProgress >= 1 ? 1 : 0)}
        total={totalExercises}
        color={mapping.color}
      />
    </AbsoluteFill>
  );
};

// ─── Main ───
export const WorkoutSegment: React.FC<{
  exercises: ExerciseMapping[];
  framesPerExercise?: number;
}> = ({ exercises, framesPerExercise = 300 }) => {
  return (
    <AbsoluteFill>
      {exercises.map((ex, i) => (
        <Sequence
          key={ex.stat}
          from={i * framesPerExercise}
          durationInFrames={framesPerExercise}
        >
          <ExerciseScreen
            mapping={ex}
            exerciseIndex={i}
            totalExercises={exercises.length}
            durationFrames={framesPerExercise}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
