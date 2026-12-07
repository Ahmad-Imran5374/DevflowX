import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

/** "Submit Your Project Requirements" opens the configured Google Form. Renders nothing when no form is configured. */
export function RequirementsButton({
  variant = "secondary",
  size = "md",
  className = "",
}: {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}) {
  if (!siteConfig.formUrl) return null;
  return (
    <ButtonLink href={siteConfig.formUrl} variant={variant} size={size} className={className}>
      Submit Your Project Requirements
    </ButtonLink>
  );
}
