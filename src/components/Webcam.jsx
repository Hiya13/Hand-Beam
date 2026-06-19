import { useEffect, useRef } from "react";

export default function Webcam({ videoRef }) {
  useEffect(() => {
    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = stream;

      videoRef.current.onloadeddata = () => {
        console.log(
          "Video Ready",
          videoRef.current.videoWidth,
          videoRef.current.videoHeight
        );
      };
    };

    startCamera();
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 0,
      }}
    />
  );
}