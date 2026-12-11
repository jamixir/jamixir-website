import { Github, Mail } from "lucide-react";
import { Section } from "./site/common";
import { team } from "@/data/site";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const iconLink =
  "inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground";

export const Team = () => (
  <Section id="team" title="Who builds Jamixir" intro="A small team, working in the open with the rest of the JAM community.">
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
      {team.map((m) => (
        <div key={m.name} className="flex gap-5 border-t-2 border-foreground pt-6">
          <img
            src={m.avatar}
            alt=""
            width={80}
            height={80}
            loading="lazy"
            className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h3 className="text-xl">{m.name}</h3>
            <p className="text-[15px] text-muted-foreground">{m.role}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{m.bio}</p>
            <div className="-ml-3 mt-3 flex">
              <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`} className={iconLink}>
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a href={`https://x.com/${m.x}`} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on X`} className={iconLink}>
                <XIcon className="h-4 w-4" />
              </a>
              <a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`} className={iconLink}>
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Section>
);
