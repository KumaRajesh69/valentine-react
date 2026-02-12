// import ValentineCard from "../components/ValentineCard";

// function ValentinePage() {
//   return (
//     <div className="app">
//       <ValentineCard />
//     </div>
//   );
// }

// export default ValentinePage;


// import { useState } from "react";

// function ValentineCard() {
//   const [message, setMessage] = useState("");
//   const [pos, setPos] = useState({ top: "200px", left: "200px" });

//   const moveNo = () => {
//     setPos({
//       top: Math.random() * 300 + "px",
//       left: Math.random() * 300 + "px",
//     });
//   };

//   return (
//     <>
//       <h1>💘 Do you love me? 💘</h1>

//       <button onClick={() => setMessage("I knew it 😍 Happy Valentine’s Day ❤️")}>
//         Yes ❤️
//       </button>

//       <button
//         onMouseOver={moveNo}
//         style={{ position: "absolute", ...pos }}
//       >
//         No 💔
//       </button>

//       <h2>{message}</h2>
//     </>
//   );
// }

// export default ValentineCard;




// function ValentineCard({ onYes }) {
//   return (
//     <div className="card">
//       <h2>Will You Be My Valentine? ❤️</h2>

//       <button onClick={onYes}>Yes 💖</button>
//       <button>No 😢</button>
//     </div>
//   );
// }

// export default ValentineCard;




// import { useState } from "react";
// import "./ValentineCard.css";


// function ValentineCard({ onYes }) {
//   const [pos, setPos] = useState({ top: "200px", left: "200px" });

//   const moveNo = () => {
//     setPos({
//       top: Math.random() * 400 + "px",
//       left: Math.random() * 400 + "px",
//     });
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "100px" }}>
//       <h1>💘 Do you love me? 💘</h1>

//       <button
//         onClick={onYes}
//         style={{
//           padding: "10px 20px",
//           fontSize: "18px",
//           marginRight: "20px",
//         }}
//       >
//         Yes ❤️
//       </button>

//       <button
//         onMouseOver={moveNo}
//         style={{
//           position: "absolute",
//           top: pos.top,
//           left: pos.left,
//           padding: "10px 20px",
//           fontSize: "18px",
//         }}
//       >
//         No 💔
//       </button>
//     </div>
//   );
// }

// export default ValentineCard;




import { useState } from "react";
import "./ValentineCard.css";

function ValentineCard({ onYes }) {
  const [pos, setPos] = useState({ top: "60%", left: "60%" });

  const moveNo = () => {
    setPos({
      top: Math.random() * 70 + "%",
      left: Math.random() * 70 + "%",
    });
  };

  return (
    <div className="card">
      <h1>💘 Do you love me? 💘</h1>

      <div className="button-box">
        <button className="yes-btn" onClick={onYes}>
          Yes ❤️
        </button>

        <button
          className="no-btn"
          onMouseEnter={moveNo}
          style={{ top: pos.top, left: pos.left }}
        >
          No 💔
        </button>
      </div>
    </div>
  );
}

export default ValentineCard;
