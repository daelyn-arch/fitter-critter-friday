import React from "react";
import { Composition, Sequence } from "remotion";
import { IntroCard } from "./components/IntroCard";
import { StatsBreakdown } from "./components/StatsBreakdown";
import { ExerciseAssignment } from "./components/ExerciseAssignment";
import { WorkoutSegment } from "./components/WorkoutSegment";
import { sampleEpisode } from "./data/sampleEpisode";
import { buildExerciseList } from "./data/types";

const exercises = buildExerciseList(sampleEpisode);
const FRAMES_PER_EXERCISE = 300; // 10 seconds at 30fps

const INTRO_FRAMES = 90; // 3 seconds
const STATS_FRAMES = 210; // 7 seconds
const EXERCISE_FRAMES = 300; // 10 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ─── Individual segments ─── */}

      <Composition
        id="IntroCard"
        component={() => <IntroCard stats={sampleEpisode} />}
        durationInFrames={INTRO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="StatsBreakdown"
        component={() => <StatsBreakdown stats={sampleEpisode} />}
        durationInFrames={STATS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="ExerciseAssignment"
        component={() => <ExerciseAssignment exercises={exercises} />}
        durationInFrames={EXERCISE_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="WorkoutSegment"
        component={() => (
          <WorkoutSegment
            exercises={exercises}
            framesPerExercise={FRAMES_PER_EXERCISE}
          />
        )}
        durationInFrames={exercises.length * FRAMES_PER_EXERCISE}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ─── Full video: all four segments combined ─── */}
      <Composition
        id="FitterCritterFriday"
        component={() => {
          const workoutFrames = exercises.length * FRAMES_PER_EXERCISE;
          let offset = 0;

          const introStart = offset;
          offset += INTRO_FRAMES;
          const statsStart = offset;
          offset += STATS_FRAMES;
          const exerciseStart = offset;
          offset += EXERCISE_FRAMES;
          const workoutStart = offset;

          return (
            <>
              <Sequence from={introStart} durationInFrames={INTRO_FRAMES}>
                <IntroCard stats={sampleEpisode} />
              </Sequence>
              <Sequence from={statsStart} durationInFrames={STATS_FRAMES}>
                <StatsBreakdown stats={sampleEpisode} />
              </Sequence>
              <Sequence from={exerciseStart} durationInFrames={EXERCISE_FRAMES}>
                <ExerciseAssignment exercises={exercises} />
              </Sequence>
              <Sequence from={workoutStart} durationInFrames={workoutFrames}>
                <WorkoutSegment
                  exercises={exercises}
                  framesPerExercise={FRAMES_PER_EXERCISE}
                />
              </Sequence>
            </>
          );
        }}
        durationInFrames={
          INTRO_FRAMES + STATS_FRAMES + EXERCISE_FRAMES + exercises.length * FRAMES_PER_EXERCISE
        }
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
