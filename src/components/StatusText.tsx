import { LensStatusLevel, LEVEL_TEXT_CLASS } from "@/lib/colors";

interface Props {
  text: string;
  level: LensStatusLevel;
}

export function StatusText({ text, level }: Props) {
  return (
    <p
      className={`text-center text-lg font-semibold leading-snug ${LEVEL_TEXT_CLASS[level]}`}
    >
      {text}
    </p>
  );
}
