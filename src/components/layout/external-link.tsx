import { ExternalLinkIcon } from "lucide-react";

type ExternalLinkProps = {
  href: string;
  children: string;
};

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link flex items-center gap-1"
    >
      {children}
      <ExternalLinkIcon className="size-3.5" />
    </a>
  );
}
