import { useEffect, useRef } from "react";
import bwipjs from "bwip-js";
import { Lock } from "lucide-react";

const Star = () => (
  <svg width="18" height="18" viewBox="0 0 12 12" fill="none">
    <polygon
      points="6,0.5 7.4,4.2 11.3,4.2 8.1,6.6 9.3,10.3 6,8 2.7,10.3 3.9,6.6 0.7,4.2 4.6,4.2"
      fill="hsl(var(--badge-star))"
    />
  </svg>
);

function ZimpactBadge({ serialNumber }) {

    const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current && serialNumber) {
      try {
        bwipjs.toCanvas(canvasRef.current, {
          bcid: "datamatrix",
          text: serialNumber,
          scale: 3,
          paddingwidth: 0,
          paddingheight: 0,
        });
      } catch (e) {
        console.error("DataMatrix generation error:", e);
      }
    }
  }, [serialNumber]);

  return (
    <div className="badge-container">
      <div className="badge-left">
        <div className="badge-lock">
          <Lock size={50} strokeWidth={2.5} color="white" />
        </div>

        <div className="badge-stars">
          <Star />
          <span className="relative top-1"><Star /></span>
          <Star />
        </div>
      </div>

      <div className="badge-right">
        <div className="badge-text-block">
          <span className="badge-title">ZIMPACT</span>
          <span className="badge-subtitle">COMPLIANT</span>
        </div>
        <div className="badge-bottom-row">
          <span className="badge-serial">{serialNumber}</span>
          <div className="badge-qr">
            <canvas ref={canvasRef} style={{ width: 32, height: 32 }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ZimpactBadge