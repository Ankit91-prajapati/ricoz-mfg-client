import { dark } from "@clerk/themes";

export const ricozClerkAppearance = {
  baseTheme: dark,
  variables: {
    colorPrimary: "#0E4EB2",
    colorBackground: "#020C47",
    colorInputBackground: "#000521",
    colorInputText: "#F4F7FF",
    colorText: "#F4F7FF",
    colorTextSecondary: "#9EB2DB",
    colorDanger: "#F43F5E",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-sans)",
  },
  elements: {
    card: "bg-[#020C47] border border-[#011F65] shadow-2xl",
    headerTitle: "font-display text-[#F4F7FF] tracking-tight",
    headerSubtitle: "text-[#9EB2DB]",
    socialButtonsBlockButton:
      "bg-[#000521] border border-[#011F65] text-[#F4F7FF] hover:bg-[#011F65]/60 hover:border-[#2078CF] transition-all duration-200",
    dividerLine: "bg-[#011F65]",
    dividerText: "text-[#9EB2DB]",
    formFieldLabel: "text-[#9EB2DB] text-xs font-semibold uppercase tracking-wider",
    formFieldInput:
      "bg-[#000521] border border-[#011F65] text-[#F4F7FF] placeholder:text-[#9EB2DB]/50 focus:border-[#2078CF] focus:ring-2 focus:ring-[#0E4EB2]/40",
    formButtonPrimary:
      "bg-[#0E4EB2] hover:bg-[#2078CF] text-[#F4F7FF] font-semibold rounded-full transition-all duration-200 shadow-none",
    footerActionLink: "text-[#2078CF] hover:text-[#F4F7FF]",
    identityPreviewText: "text-[#F4F7FF]",
    identityPreviewEditButton: "text-[#2078CF]",
  },
};
