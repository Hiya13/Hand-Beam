import { useEffect } from "react";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import { useHandStore } from "../store/handStore";

export default function useHandTracking(videoRef) {
  const setHands = useHandStore((state) => state.setHands);

  useEffect(() => {
    let handLandmarker;
    let animationFrameId;
    let lastVideoTime = -1;

    async function init() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
        );

        handLandmarker = await HandLandmarker.createFromOptions(
          vision,
          {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task",
            },
            runningMode: "VIDEO",
            numHands: 2,
          }
        );

        console.log("HandLandmarker Loaded");

        setTimeout(() => {
          detect();
        }, 1000);
      } catch (err) {
        console.error("MediaPipe Init Error:", err);
      }
    }

    function detect() {
      const video = videoRef.current;

      if (
        !video ||
        !handLandmarker ||
        video.readyState < 2 ||
        video.videoWidth === 0
      ) {
        animationFrameId = requestAnimationFrame(detect);
        return;
      }

      try {
        if (video.currentTime !== lastVideoTime) {
          lastVideoTime = video.currentTime;

          const results = handLandmarker.detectForVideo(
            video,
            performance.now()
          );

          let left = null;
          let right = null;

          if (results.landmarks && results.landmarks.length > 0) {
            console.log("Hands Found:", results.landmarks.length);

            results.landmarks.forEach((hand, index) => {
              const fingertip = hand[8];

              const point = [
                (fingertip.x - 0.5) * 30,
                -(fingertip.y - 0.5) * 30,
                fingertip.z * 30,
              ];

              const handedness =
                results.handedness[index][0].categoryName;

              if (handedness === "Left") {
                left = point;
              } else {
                right = point;
              }
            });
          }

          setHands(left, right);
        }
      } catch (err) {
        console.error("Detection Error:", err);
      }

      animationFrameId = requestAnimationFrame(detect);
    }

    init();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [videoRef, setHands]);
}