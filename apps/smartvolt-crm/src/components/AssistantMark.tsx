import { BRAND } from "@/lib/brand";

/** K identifies the assistant independently from the Convelta product mark. */
export function AssistantMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={BRAND.colors.accent} />
      <path
        d="M13.5 11v18m13-18L17 20l9.5 9"
        fill="none"
        stroke={BRAND.colors.onAccent}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
