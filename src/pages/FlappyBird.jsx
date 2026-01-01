import Navbar from "../components/Navbar";
import FullScreenContainer from "../components/FullScreenContainer";

export default function FlappyBird() {
  return (
    <div>
      <Navbar />

      <FullScreenContainer>
        {/* Your game canvas or div goes here */}
        <canvas
          id="gameCanvas"
          width={400}
          height={600}
          style={{ background: "#70c5ce", display: "block", margin: "0 auto" }}
        ></canvas>
      </FullScreenContainer>
    </div>
  );
}
