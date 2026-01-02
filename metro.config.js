const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname, {
  // Enable CSS support
  isCSSEnabled: true,
});

// Add support for additional file extensions
config.resolver.assetExts.push(
  // Add video formats
  "mp4",
  "mov",
  "avi",
  "mkv",
  // Add audio formats
  "mp3",
  "wav",
  "aac",
  // Add font formats
  "ttf",
  "otf",
  "woff",
  "woff2"
);

// Enable tree shaking for production builds
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;
