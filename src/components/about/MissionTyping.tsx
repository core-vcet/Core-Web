import { ScrollTyping } from "@/components/ui/ScrollTyping";

export function MissionTyping({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <ScrollTyping
      text={text}
      as="p"
      reservedHeightClass="min-h-[5rem]"
      charDelayMs={25}
      className={className}
    />
  );
}
