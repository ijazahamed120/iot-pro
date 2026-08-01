const QUALITY_RANK = { Premium: 3, 'Grade A': 2, 'Grade B': 1 };

// Sort priority: nearest distance, then highest quality, then best (lowest) price.
export function sortSellers(sellers) {
  return [...sellers].sort((a, b) => {
    const distDiff = a.distance - b.distance;
    if (Math.abs(distDiff) > 0.001) return distDiff;
    const qualityDiff = (QUALITY_RANK[b.quality] || 0) - (QUALITY_RANK[a.quality] || 0);
    if (qualityDiff !== 0) return qualityDiff;
    return a.price - b.price;
  });
}
