
// import { useState, useRef } from "react";
// import Hearts from "../components/Hearts";
// import ValentineCard from "../components/ValentineCard";

// function ValentinePage() {
//   const [accepted, setAccepted] = useState(false);
//   const audioRef = useRef(null);

//   const handleYes = () => {
//     setAccepted(true);

//     setTimeout(() => {
//       if (audioRef.current) {
//         audioRef.current.play();
//       }
//     }, 300);
//   };

//   return (
//     <div className="app">
//       <Hearts />

//       {!accepted ? (
//         <ValentineCard onYes={handleYes} />
//       ) : (
//         <div style={{ textAlign: "center", marginTop: "100px" }}>
//           <h1 style={{ color: "red", fontSize: "40px" }}>
//             😍 I Knew It!!! ❤️
//           </h1>
//         </div>
//       )}

//       <audio ref={audioRef}>
//         <source src="/romantic.mp3" type="audio/mpeg" />
//       </audio>
//     </div>
//   );
// }

// export default ValentinePage;

import { useState, useRef } from "react";
import ValentineCard from "../components/ValentineCard";
import "./ValentinePage.css";

function ValentinePage() {
  const [accepted, setAccepted] = useState(false);
  const audioRef = useRef(null);

  const handleYes = () => {
    setAccepted(true);

    // Play music after 300ms
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch((err) => {
          console.log("Audio play failed:", err);
        });
      }
    }, 300);
  };

  return (
    <div className={accepted ? "page love-bg" : "page"}>
      {!accepted ? (
        <ValentineCard onYes={handleYes} />
      ) : (
        <div className="love-message">
          <h1>💕 I knew it Shreelalipi 🐱</h1>

          <div className="cat-emoji">
            You select "Yes"💖
            {/* 🐱💋💖 */}
          </div>

          <p>
           I love you not only for who you are, but for who I am when I am with you
            <br />
            You are my today, my tomorrow, and my always. 💞
          </p>
        </div>
      )}

      <audio ref={audioRef}>
        <source src="/romantic.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}

export default ValentinePage;
