// Tema VSL Indonesia, diambil dari prototipe "Minimalis Bersih".
import type { TextStyle } from "react-native";

export const app = {
  name: "VSL Indonesia",
  shortName: "VSLI",
} as const;

export const colors = {
  // dasar
  ink: "#0F172A",
  muted: "#64748B",
  hairline: "#E2E8F0",
  surface: "#F8FAFC",
  white: "#FFFFFF",
  subtle: "#F1F5F9", // track progres, chip netral
  disabled: "#94A3B8", // bar akurasi sebelum cocok

  // aksen
  accent: "#0F766E",
  accentPressed: "#115E59",
  accentLight: "#F0FDFA",
  accentBorder: "#99F6E4",

  // umpan balik benar
  successBg: "#ECFDF5",
  successBorder: "#A7F3D0",
  successText: "#065F46",

  // area kamera
  cameraBg: "#0F172A",
  cameraBorder: "#1E293B",
  tracking: "#2DD4BF",
  trackingTag: "#14B8A6",
  trackingSuccess: "#34D399",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20, // padding tepi layar
  xxl: 24,
} as const;

export const radius = {
  sm: 6, // badge kotak
  md: 12, // tombol, input
  lg: 16, // kartu
  xl: 24, // area kamera, pratinjau, modal
  full: 999, // pill, avatar
} as const;

// Di Android, font kustom memilih ketebalan lewat fontFamily, bukan fontWeight.
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  extrabold: "Inter_800ExtraBold",
} as const;

export const typography = {
  display: { fontFamily: fonts.bold, fontSize: 24, color: colors.ink }, // kata di Detail
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.ink }, // judul layar
  heading: { fontFamily: fonts.bold, fontSize: 16, color: colors.ink }, // judul kartu besar
  cardTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.ink },
  body: { fontFamily: fonts.regular, fontSize: 12, color: colors.ink },
  caption: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  button: { fontFamily: fonts.semibold, fontSize: 12, color: colors.white },
  overline: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
} satisfies Record<string, TextStyle>;

// Gaya kartu putih bergaris tipis yang dipakai di hampir semua layar.
export const card = {
  backgroundColor: colors.white,
  borderWidth: 1,
  borderColor: colors.hairline,
  borderRadius: radius.lg,
  padding: spacing.lg,
} as const;

// Jarak dasar isi layar.
export const screen = {
  padding: spacing.xl,
  gap: spacing.lg,
} as const;
