import { C } from "../data/theme";

export default function WaveDivider({ fill = C.white }) {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" style={{ width: "100%", height: 32, display: "block" }}>
      <path
        d="M0,20 Q50,0 100,20 T200,20 T300,20 T400,20 T500,20 T600,20 T700,20 T800,20 T900,20 T1000,20 T1100,20 T1200,20 L1200,40 L0,40 Z"
        fill={fill}
      />
    </svg>
  );
}
