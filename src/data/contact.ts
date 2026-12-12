import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import type { ElementType } from 'react';

// Los textos de contacto (título, formulario, avisos) viven en messages/{es,en}.json (namespace "contact").
// Acá solo van los links, que no cambian de idioma.
export const ContactData: {
  socialLinks: { Icon: ElementType; name: string; href: string }[];
} = {
  socialLinks: [
    {
      Icon: GitHubIcon,
      name: "GitHub",
      href: "https://github.com/Lunatico0"
    },
    {
      Icon: LinkedInIcon,
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/patricio-pittana"
    },
    {
      Icon: EmailIcon,
      name: "Email",
      href: "mailto:pittanapatricio@gmail.com"
    },
  ],
};
