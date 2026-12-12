import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Link, usePathname y useRouter que agregan y respetan el prefijo de idioma.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
