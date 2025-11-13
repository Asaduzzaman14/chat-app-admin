import React from "react";
import { PulseLoader } from "react-spinners";

const Loding = () => {
  return (
    <div className="flex justify-center py-3">
      <PulseLoader color="#1d4ed8" size={12} />
    </div>
  );
};

Loding.displayName = "Loding";

export { Loding };
