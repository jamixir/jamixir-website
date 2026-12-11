import { Link } from "react-router-dom";
import { links, releasePage, terms, version } from "@/data/site";

type Item = { label: string; to?: string; href?: string };

const columns: { title: string; items: Item[] }[] = [
  {
    title: "Jamixir",
    items: [
      { label: "Run a node", to: "/run" },
      { label: `Download ${version.release}`, href: releasePage },
      { label: "All releases", href: links.releases },
      { label: "Roadmap", to: "/#roadmap" },
    ],
  },
  {
    title: "Ecosystem",
    items: [
      { label: "jamboree", href: links.jamboree },
      { label: "jamixir-sdk", href: links.sdk },
      { label: "pvm-rust", href: links.pvmRust },
      { label: "jamixir-vm", href: links.jamixirVm },

    ],
  },
  {
    title: "JAM",
    items: [
      { label: "JAM on the Polkadot wiki", href: terms.jam },
      { label: "Gray Paper", href: terms.graypaper },
      { label: "JIPs", href: terms.jips },
      { label: "JAM Toaster", href: terms.toaster },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Telegram", href: links.telegram },
      { label: "JAM chat (Matrix)", href: links.jamChat },
      { label: "JAM DAO Discord", href: links.jamDaoDiscord },
      { label: "X (Twitter)", href: links.x },
      { label: "YouTube", href: links.youtube },
      { label: "Email", href: links.email },
    ],
  },
];

const linkClass = "inline-flex min-h-9 items-center transition-colors hover:text-foreground";

export const Footer = () => (
  <footer className="border-t border-border">
    <div className="container py-14">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="space-y-4">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2.5">
            <img src="/images/logo-tile.png" alt="" width={32} height={32} className="h-8 w-8 rounded-md" />
            <span className="text-[19px] font-semibold tracking-tight">jamixir</span>
          </Link>
          <p className="max-w-xs text-[15px] leading-relaxed text-muted-foreground">
            A JAM node built in Elixir, for Polkadot's next chapter.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-3 text-sm font-semibold">{col.title}</p>
            <ul className="text-[15px] text-muted-foreground">
              {col.items.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  ) : (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
        <p>© {new Date().getFullYear()} Jamixir. Binaries are public; the source opens after the JAM Prize.</p>
        <p>Understand JAM by building it.</p>
      </div>
    </div>
  </footer>
);
