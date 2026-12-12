import type { ContactProps } from "@typings/contact";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

export const ContactData: ContactProps = {
  heading: "Disponible para roles full stack remotos",
  subheading: "Hablemos de tu próximo proyecto.",
  paragraph:
    "Si buscás alguien para construir producto web y mobile, escribime o mirá mi CV.",
  ctaLabel: "Enviar Mensaje",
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
