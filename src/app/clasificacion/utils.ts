// Helper function to get position styling
export function getPositionStyle(position: number): string {
  if (position <= 4) return "text-betis-verde font-bold"; // Champions League
  if (position <= 6) return "text-scotland-blue font-bold"; // Europa League
  if (position <= 7) return "text-orange-600 font-bold"; // Conference League
  if (position >= 18) return "text-red-600 font-bold"; // Relegation
  return "text-gray-900";
}

// Helper function to get position badge
export function getPositionBadge(
  position: number,
  relegationText = "DESC",
): { text: string; color: string } | null {
  if (position <= 4)
    return { text: "UCL", color: "bg-betis-verde-light text-betis-verde-dark" };
  if (position <= 6)
    return { text: "UEL", color: "bg-blue-100 text-scotland-blue" };
  if (position <= 7)
    return { text: "UECL", color: "bg-orange-100 text-orange-800" };
  if (position >= 18)
    return { text: relegationText, color: "bg-red-100 text-red-800" };
  return null;
}

// Helper function to format form
export function formatForm(form: string): string[] {
  if (!form) return [];

  // Filter out commas and other unwanted characters, only keep W, D, L
  return form
    .split("")
    .filter((char) => ["W", "D", "L"].includes(char))
    .slice(-5); // Take last 5 valid results
}

// Helper function to get form result style
export function getFormResultStyle(result: string): string {
  switch (result) {
    case "W":
      return "bg-tartan-green text-white";
    case "D":
      return "bg-betis-oro text-tartan-navy";
    case "L":
      return "bg-red-500 text-white";
    default:
      return "bg-gray-300 text-gray-700";
  }
}
