import { useState, type ImgHTMLAttributes } from "react";

// Lazy image that shows a pulsing skeleton until it has loaded (or failed).
const LazyImage = ({
  className = "",
  onLoad,
  onError,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) => {
  const [done, setDone] = useState(false);

  return (
    <img
      loading="lazy"
      decoding="async"
      {...props}
      onLoad={(e) => {
        setDone(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setDone(true);
        onError?.(e);
      }}
      className={`${className} ${
        done ? "" : "animate-pulse bg-gray-700 text-transparent"
      }`}
    />
  );
};

export default LazyImage;
