import type { FooterData } from "@/types/footer";
import { businessName } from "./siteConfig";

export const footerData: FooterData = {
  copyright: `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`,
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/nassar.advisory.group/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596835031712" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nassaradvisory/home/?viewAsMember=true" },
  ],
};
