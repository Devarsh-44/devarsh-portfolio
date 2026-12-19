import { contact, footer, studio } from "@/content";
import { FooterLink } from "./FooterLink";

export function Footer() {
  return (
    <footer className="border-t border-canvas-grid px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-xs text-chalk-muted">
        <p>
          © {new Date().getFullYear()} · {footer.line}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <FooterLink
              href={`mailto:${contact.email}`}
              label={contact.email}
              doodle="plane"
              tilt={-8}
            />
          </li>
          <li>
            <FooterLink
              href={contact.github.href}
              label={contact.github.label}
              doodle="code"
              tilt={7}
              external
            />
          </li>
          {contact.linkedin.href && (
            <li>
              <FooterLink
                href={contact.linkedin.href}
                label={contact.linkedin.label}
                doodle="spark"
                tilt={-7}
                external
              />
            </li>
          )}
          <li>
            <FooterLink
              href={studio.href}
              label={studio.name}
              doodle="portal"
              tilt={8}
              transition
            />
          </li>
        </ul>
      </div>
    </footer>
  );
}
