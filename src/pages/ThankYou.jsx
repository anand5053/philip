import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function ThankYou() {
  useEffect(() => {
    if (!window.gtag) return;

    window.gtag("event", "conversion", {
      send_to: "AW-17814015188/LmIiCJzB_NMbENSZsa5C",
      value: 1.0,
      currency: "INR",
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Thank You!</h1>
        <p className="text-base sm:text-lg mb-6">
          Your enquiry has been submitted successfully. Our team will contact you shortly.
        </p>

        <Link
          to="/"
          className="inline-block border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
