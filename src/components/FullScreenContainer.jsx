import { useEffect, useState } from "react";

export default function FullScreenContainer({ children }) {
  const getNavbarHeight = () =>
    parseInt(getComputedStyle(document.body).paddingTop || "60");

  const [height, setHeight] = useState(
    window.innerHeight - getNavbarHeight()
  );

  useEffect(() => {
    function handleResize() {
      setHeight(window.innerHeight - getNavbarHeight());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ height: height, overflow: "hidden" }}>
      {children}
    </div>
  );
}
