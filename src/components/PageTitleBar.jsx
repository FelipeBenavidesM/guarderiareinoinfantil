import BannerDecor from "./BannerDecor";
import WaveDivider from "./WaveDivider";

export default function PageTitleBar({ bg, children }) {
  return (
    <div style={{ position: "relative", backgroundColor: bg, overflow: "hidden" }}>
      <BannerDecor />
      <div style={{ padding: "46px 20px 30px", textAlign: "center" }}>
        <h1 className="ri-display" style={{ position: "relative", fontSize: 32, color: "#fff", margin: 0, lineHeight: 1.25 }}>
          {children}
        </h1>
      </div>
      <WaveDivider />
    </div>
  );
}
