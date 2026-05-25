// Plant.id API Configuration
// Uses Plant.id API v3 for plant health assessment and disease detection

export const PLANTID_CONFIG = {
  API_KEY: "aI8k7im3C2eoaK7NkaxorAnNd7Ci3IJSe3OUfXjDITk4keczVk",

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
