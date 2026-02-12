import { useRef, forwardRef, useImperativeHandle } from "react";

const MusicPlayer = forwardRef((props, ref) => {
  const audioRef = useRef(null);

  // Expose play function to parent
  useImperativeHandle(ref, () => ({
    playMusic: () => {
      if (audioRef.current) {
        audioRef.current.play().catch((err) => {
          console.log("Audio play failed:", err);
        });
      }
    }
  }));

  return (
    <audio ref={audioRef} preload="auto">
      <source src="/romantic.mp3" type="audio/mpeg" />
    </audio>
  );
});

export default MusicPlayer;
