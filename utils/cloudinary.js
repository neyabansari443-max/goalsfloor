const CLOUD_NAME = "dcezlxt8r";
const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

export const getImageUrl = (path, options = {}) => {
  if (!path) return "";

  // 1. If user pastes a full URL (Emergency override), use it.
  if (path.startsWith("http")) return path;

  // 2. Clean up the path (remove leading slashes if any)
  let cleanPath = path.startsWith("/") ? path.slice(1) : path;

  // If the user pasted the old local image path like "/images/WPC Fluted Panel/file.jpg", 
  // extract just the filename. Cloudinary root doesn't have these local UI folders.
  if (cleanPath.includes("images/")) {
    cleanPath = cleanPath.split('/').pop();
  }

  // 3. Format filename to match Cloudinary's auto-renaming rules:
  // - Replace spaces with underscores
  // - Remove "(2)", "(3)" etc. Cloudinary renames "file (2).jpg" to "file_2.jpg" or strips it
  // Actually, Cloudinary renames "image (2).jpg" to "image_2.jpg" or completely drops the parenthesis.
  // The user stated "wpc_decking_wholesaler_in_delhi_2" so "(2)" becomes "_2"
  cleanPath = cleanPath
    .replace(/ \(/g, "_")  // Replace " (" with "_"
    .replace(/\)/g, "")    // Remove closing ")"
    .replace(/ /g, "_");   // Replace all remaining spaces with "_"

  const {
    width,
    height,
    crop,
    quality = "auto",
    format = "auto",
    dpr = "auto",
  } = options;

  const transformations = [
    `f_${format}`,
    typeof quality === "number" ? `q_${quality}` : `q_${quality}`,
    `dpr_${dpr}`,
  ];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (crop) transformations.push(`c_${crop}`);

  const transformString = transformations.join(",");

  // 4. Construct optimized URL
  return `${CLOUDINARY_BASE}/${transformString}/${cleanPath}`;
};
