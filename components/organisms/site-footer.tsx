import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/atoms/icons"
import { Reveal } from "@/components/atoms/reveal"
import { Logo } from "@/components/atoms/logo"
import { SubscribeForm } from "@/components/molecules/subscribe-form"
import { footerColumns, footerCredits, socialLinks } from "@/content/landing"

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
} as const

export function SiteFooter() {
  return (
    <footer className="footer section">
      <Reveal className="container stack-8">
        <div className="lp-split lp-split--start">
          <div className="lp-split__a stack-4">
            <Logo />
            <p className="t-h3">
              Suscribite y descubrí lo último de Costa Rica: eventos, noticias y
              experiencias directo en tu correo.
            </p>
          </div>
          <SubscribeForm className="lp-split__b stack-3" />
        </div>
        <div className="lp-cols lp-cols--foot lp-cols--ruled">
          {footerColumns.map((column) => (
            <nav
              className="footer__col stack-3"
              aria-label={column.title}
              key={column.title}
            >
              <p className="t-body-strong">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="row-4 justify-between">
          <div className="social">
            {socialLinks.map(({ network, label, href }) => {
              const Icon = socialIcons[network]
              return (
                <a href={href} aria-label={label} key={network}>
                  <Icon />
                </a>
              )
            })}
          </div>
          <div className="stack-1">
            <p className="t-caption">{footerCredits.copyright}</p>
            <p className="t-caption">{footerCredits.photos}</p>
          </div>
        </div>
      </Reveal>
    </footer>
  )
}
