// Mirrors src/tokens/tokens.css; used by tests to guard BRAND-SPEC §5.
export const palette = {
  paper: "#FFFFFF",
  cream: "#FAF6F0",
  sand: "#EDE3D6",
  ink: "#1F1A17",
  stone: "#6B625A",
  dust: "#8C837A",
  seal: "#0B6870",
  "seal-dark": "#08525A",
  "seal-tint": "#E2F0F0",
  indigo: "#2B3A67",
  "indigo-dark": "#1F2B4F",
  "indigo-tint": "#E8EBF3",
  success: "#2F6B3F",
  "success-bg": "#E8F1EA",
  warning: "#8A5A00",
  "warning-bg": "#FBF1DE",
  error: "#9B2C5A",
  "error-bg": "#F7E8EE",
  clay: "#B8875F", // drawings only
} as const;

export type Token = keyof typeof palette;
