import { Logo } from "@/components/atoms/logo"
import { IconButton } from "@/components/atoms/icon-button"
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/atoms/icons"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navLinks } from "@/content/landing"

/**
 * Primary navigation. Links show at >= 1200 container width; below that the
 * menu button opens a Sheet panel (brand green, links at H2 size) with the
 * same links. Radix traps focus inside the panel; picking a link or the close
 * button dismisses it.
 */
export function SiteNav() {
  return (
    <nav className="nav" aria-label="Principal">
      <Logo />
      <ul className="nav__links lp-nav-links">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className="row-2">
        <IconButton aria-label="Buscar">
          <SearchIcon />
        </IconButton>
        <Sheet>
          <SheetTrigger asChild>
            <IconButton aria-label="Abrir menú" className="lp-nav-menu">
              <MenuIcon />
            </IconButton>
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="gap-0 border-0 bg-brand text-on-brand"
          >
            <div className="ds-scope nav__scope h-full">
              <div className="nav__panel stack-8 h-full p-(--space-5)">
                <div className="flex items-center justify-between gap-(--space-4)">
                  <Logo />
                  <SheetClose asChild>
                    <IconButton aria-label="Cerrar menú">
                      <CloseIcon />
                    </IconButton>
                  </SheetClose>
                </div>
                <SheetHeader className="p-0">
                  <SheetTitle className="sr-only">Menú</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navegación principal
                  </SheetDescription>
                </SheetHeader>
                <ul className="stack-5 m-0 list-none p-0">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <SheetClose asChild>
                        <a className="t-h2" href={link.href}>
                          {link.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
