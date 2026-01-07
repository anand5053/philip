// src/lib/imageHelper.js

export const getApiBaseUrl = () => {
  // Use .env variable if available, fallback to local port 5001
  return import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return "";
  
  // If the imagePath already contains full URL, just return it
  // if (imagePath.startsWith("http")) {
  //   return imagePath;
  // }

  // Otherwise, prepend the base URL
  return `${getApiBaseUrl()}${imagePath}`;
};
