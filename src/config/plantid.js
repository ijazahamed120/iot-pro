// Plant.id API Configuration
// Uses Plant.id API v3 for plant health assessment and disease detection
// Set VITE_PLANTID_API_KEY in your .env file

export const PLANTID_CONFIG = {
  API_KEY: import.meta.env.VITE_PLANTID_API_KEY || "",

  ENDPOINTS: {
    HEALTH_ASSESSMENT: "https://plant.id/api/v3/health_assessment",
    IDENTIFICATION: "https://plant.id/api/v3/identification",
  },

  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  ACCEPTED_FORMATS: ["image/jpeg", "image/png", "image/webp"],
};

export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const assessPlantHealth = async (base64Images) => {
  if (!PLANTID_CONFIG.API_KEY) {
    throw new Error("Plant.id API key is not configured. Please set VITE_PLANTID_API_KEY in your .env file.");
  }

  const response = await fetch(
    `${PLANTID_CONFIG.ENDPOINTS.HEALTH_ASSESSMENT}?details=local_name,description,treatment,cause`,
    {
      method: "POST",
      headers: {
        "Api-Key": PLANTID_CONFIG.API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        images: base64Images,
        similar_images: true,
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.error?.message || `API request failed with status ${response.status}`
    );
  }

  return response.json();
};
