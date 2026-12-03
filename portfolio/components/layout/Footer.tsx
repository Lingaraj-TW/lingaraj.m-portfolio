import { Mail, type LucideIcon } from "lucide-react";

import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { footer } from "@/content/contact";

type ConnectIcon = LucideIcon | typeof LinkedInIcon | typeof GitHubIcon;

const connectIconMap: Record<string, ConnectIcon> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Email: Mail,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer shrink-0 pb-20">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
        <p className="text-center text-xs text-muted-foreground sm:text-left">
          © {year} {footer.copyright}
        </p>

        <div className="site-footer-social-row">
          {footer.connect.map((item) => {
            const Icon = connectIconMap[item.label];
            if (!Icon) return null;
            const isBrand = Icon === LinkedInIcon || Icon === GitHubIcon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="site-footer-social"
                aria-label={item.label}
                {...("external" in item && item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {isBrand ? (
                  <Icon className="h-4 w-4" />
                ) : (
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

/** @deprecated Use Footer */
export const SiteFooter = Footer;
