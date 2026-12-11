import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Navigation, SkipLink } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CodeBlock, TextLink } from "@/components/site/common";
import { links, terms, version } from "@/data/site";
import { useScrollToHash } from "@/hooks/use-scroll-to-hash";

const V = version.release;

const toc = [
  { id: "download", label: "Download" },
  { id: "keys", label: "Keys" },
  { id: "chainspec", label: "Chain spec" },
  { id: "devnet", label: "A local network" },
  { id: "mixed", label: "A mixed network" },
  { id: "doom", label: "Run DOOM" },
  { id: "fuzzer", label: "Fuzz target" },
  { id: "rpc", label: "RPC and telemetry" },
  { id: "troubleshooting", label: "Troubleshooting" },
];

const rpcMethods = [
  "bestBlock",
  "finalizedBlock",
  "parent",
  "stateRoot",
  "beefyRoot",
  "statistics",
  "serviceData",
  "serviceValue",
  "servicePreimage",
  "servicePreimageLen",
  "serviceRequest",
  "listServices",
  "parameters",
  "submitWorkPackage",
  "submitWorkPackageBundle",
  "submitPreimage",
  "workPackageStatus",
  "workReport",
  "fetchSegments",
  "fetchWorkPackageSegments",
  "stateValue",
  "syncState",
  "syncStatus",
  "subscribe / unsubscribe",
];

// the last section whose heading has passed the top of the screen
const useActiveSection = () => {
  const [active, setActive] = useState(toc[0].id);
  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = toc[0].id;
      for (const t of toc) {
        const top = document.getElementById(t.id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= 160) current = t.id;
      }
      setActive(atEnd ? toc[toc.length - 1].id : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
};

const Step = ({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border pt-10">
    <div className="flex items-baseline gap-4">
      <span aria-hidden className="font-serif text-2xl text-primary">
        {n}
      </span>
      <h2 id={`${id}-title`} className="text-[1.75rem] leading-tight">
        {title}
      </h2>
    </div>
    <div className="mt-5 max-w-[56rem] space-y-5 leading-relaxed text-muted-foreground [&>dl]:max-w-measure [&>p]:max-w-measure [&>ul]:max-w-measure [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.85em] [&_:not(pre)>code]:text-foreground">
      {children}
    </div>
  </section>
);

const Note = ({ children }: { children: ReactNode }) => (
  <div role="note" className="flex gap-3 rounded-md border border-progress/40 bg-progress/[0.06] p-4 text-[15px]">
    <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-progress" aria-hidden />
    <div className="text-foreground">{children}</div>
  </div>
);

// inside double quotes, so $(( )) waits for jamboree to fill {i}
const jamixirCmd = `./jamixir run -k lib/jamixir-${V}/priv/keys/{i}.json --chainspec chainspec.json \\
    --port {port} --db ./db/{i} --rpc-port \\$((19800+{i})) --telemetry {telemetry}`;

const Run = () => {
  useScrollToHash();
  const active = useActiveSection();
  return (
    <div className="min-h-screen bg-background">
      <SkipLink />
      <Navigation />
      <main id="main" tabIndex={-1} className="pb-24 pt-28 outline-none sm:pt-36">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-[clamp(2.4rem,1.6rem+3.4vw,3.75rem)] leading-[1.04]">From download to DOOM</h1>
            <p className="mt-6 max-w-measure text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
              Run one Jamixir node, a local network of six, or a network shared with another JAM implementation, and put a
              real service on it. Every command below is one we run ourselves.
            </p>
          </div>

          <nav aria-label="On this page" className="-mx-5 mt-10 overflow-x-auto px-5 lg:hidden">
            <ul className="flex gap-2">
              {toc.map((t) => (
                <li key={t.id} className="flex-none">
                  <Link
                    to={`/run#${t.id}`}
                    className="flex min-h-11 items-center rounded-md border border-border px-3.5 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-12 grid gap-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-24">
                <ul className="border-l border-border">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <Link
                        to={`/run#${t.id}`}
                        aria-current={active === t.id ? "location" : undefined}
                        className={cn(
                          "-ml-px flex min-h-9 items-center border-l-2 border-transparent pl-4 text-[15px] text-muted-foreground transition-colors hover:text-foreground",
                          active === t.id && "border-primary font-medium text-foreground",
                        )}
                      >
                        {t.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0 space-y-14">
              <Step id="download" n={1} title="Download">
                <p>
                  Releases are {version.platform} binaries with Erlang bundled; nothing else to install. Each release
                  comes in two builds:
                </p>
                <ul className="list-disc space-y-1 pl-6 marker:text-muted-foreground">
                  <li>
                    <span className="font-medium text-foreground">tiny</span>: 6 validators, 2 cores, 12-slot epochs. For
                    local and test networks.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">full</span>: production parameters, 1023 validators and
                    341 cores.
                  </li>
                </ul>
                <CodeBlock
                  label="shell"
                  code={[
                    `VERSION=${V}`,
                    "curl -LO https://github.com/jamixir/jamixir-releases/releases/download/$VERSION/jamixir_linux-x86-64_${VERSION}_tiny.tar.gz",
                    "mkdir jamixir && tar -xzf jamixir_linux-x86-64_${VERSION}_tiny.tar.gz -C jamixir && cd jamixir",
                    "./jamixir --help",
                  ].join("\n")}
                />
                <p>
                  Each release follows one version of the Gray Paper. Older builds are on the{" "}
                  <TextLink href={links.releases}>releases page</TextLink>.
                </p>
              </Step>

              <Step id="keys" n={2} title="Keys">
                <p>A validator needs a seed. Jamixir derives its Ed25519 and Bandersnatch keys from it as JIP-5 says.</p>
                <CodeBlock label="shell" code={`./jamixir gen-keys --file-name my-validator\n./jamixir list-keys`} />
                <p>
                  For test networks, the release ships the six dev validators' keys in{" "}
                  <code>lib/jamixir-{V}/priv/keys/0.json</code> to <code>5.json</code>.
                </p>
              </Step>

              <Step id="chainspec" n={3} title="Chain spec">
                <p>Nodes load their genesis from a JIP-4 chain spec. Jamixir writes one for a local network:</p>
                <CodeBlock label="shell" code={`./jamixir gen-chainspec --output chainspec.json`} />
                <Note>
                  The chain spec must come from the same Gray Paper version as the binary. A spec from another version
                  has different validator keys and state formats: the nodes start, but nobody authors a block.
                </Note>
              </Step>

              <Step id="devnet" n={4} title="A local network">
                <p>
                  <TextLink href={links.jamboree}>jamboree</TextLink> starts every node, gives each its port and shows
                  their logs side by side. Run it from the release folder:
                </p>
                <CodeBlock label="shell" code={`jamboree --cmd "jamixir[6]=${jamixirCmd}"`} />
                <p>
                  Each node needs its own <code>--db</code>. Delete those folders before starting a network on a new
                  genesis. Add <code>--headless 3m --head jip3</code> to run without the terminal UI and check that all
                  nodes end on the same head.
                </p>
              </Step>

              <Step id="mixed" n={5} title="A mixed network">
                <p>
                  Jamixir shares a chain with other JAM implementations built for the same Gray Paper version. With
                  PolkaJam {version.polkajam}, three validators of each:
                </p>
                <CodeBlock
                  label="shell"
                  code={`polkajam --chain dev dump-spec chainspec.json
jamboree \\
  --cmd "polkajam[3]=polkajam --chain dev run --temp --dev-validator {i} --finality-mode dummy \\
    --rpc-port \\$((19800+{i})) --telemetry {telemetry}" \\
  --cmd "jamixir[3]=${jamixirCmd}"`}
                />
                <p>
                  PolkaJam validators start no RPC server unless given <code>--rpc</code>, and do not take work packages
                  on a validator's RPC. Submit through a Jamixir node, e.g. port <code>19803</code>. PolkaJam binaries
                  are on <TextLink href={terms.polkajam}>polkajam-releases</TextLink>.
                </p>
              </Step>

              <Step id="doom" n={6} title="Run DOOM">
                <p>
                  PolkaDoom runs on CoreVM, a JAM service. <code>jamt</code>, the CoreVM builder and monitor, and the game
                  files come with the PolkaJam release.
                </p>
                <CodeBlock
                  label="shell"
                  code={`RPC=ws://127.0.0.1:19803   # a Jamixir node

# wait until the first block after genesis is finalized (slot > 0)
curl -s -X POST -H 'content-type: application/json' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"finalizedBlock","params":[]}' http://127.0.0.1:19803/rpc

jamt --rpc $RPC vm new --corevm corevm.jam -r doom-data doom.corevm
corevm-builder --rpc $RPC --listen-addr 127.0.0.1:18810
corevm-monitor               # then open http://127.0.0.1:4173`}
                />
                <p>
                  On the dev chain a refine may use one billion gas, which plays about one to two seconds of the game.
                  With a package per six-second slot, the picture pauses between packages. That is the test chain's gas
                  limit, not a stall.
                </p>
              </Step>

              <Step id="fuzzer" n={7} title="Fuzz target">
                <p>
                  The binary is also a target for the JAM conformance fuzzer (fuzz-proto v1), on a Unix socket. The
                  protocol and the fuzzers are in <TextLink href={links.conformance}>jam-conformance</TextLink>.
                </p>
                <CodeBlock label="shell" code={`./jamixir fuzzer --socket-path /tmp/jamixir.sock`} />
              </Step>

              <Step id="rpc" n={8} title="RPC and telemetry">
                <p>
                  <code>--rpc-port</code> serves JIP-2 over HTTP at <code>/rpc</code> and over WebSocket at{" "}
                  <code>/ws</code>, with subscriptions. <code>--telemetry host:port</code> streams JIP-3 events to a
                  telemetry server.
                </p>
                <CodeBlock
                  label="shell"
                  code={`curl -s -X POST -H 'content-type: application/json' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"bestBlock","params":[]}' http://127.0.0.1:19800/rpc`}
                />
                <div>
                  <h3 className="font-sans text-[15px] font-semibold text-foreground">Methods</h3>
                  <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-1.5 font-mono text-[13px] text-foreground min-[480px]:grid-cols-2 md:grid-cols-3">
                    {rpcMethods.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </Step>

              <Step id="troubleshooting" n={9} title="Troubleshooting">
                <dl className="divide-y divide-border border-y border-border">
                  <div className="py-4">
                    <dt className="font-medium text-foreground">The nodes run but nobody authors a block</dt>
                    <dd className="mt-1">
                      The chain spec is from another Gray Paper version, so no validator finds its key in genesis.
                      Regenerate it with a binary of the same version, and delete the <code>--db</code> folders.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-medium text-foreground">
                      <code>jamt</code> fails with <code>Invalid params: no match of right hand side value</code>
                    </dt>
                    <dd className="mt-1">Same cause: genesis records in another version's format.</dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-medium text-foreground">
                      <code>Failed to submit work-package to even a single proxy/guarantor</code>
                    </dt>
                    <dd className="mt-1">
                      The package went to a PolkaJam validator's RPC. Send it to a Jamixir node, or to a PolkaJam node
                      that is not a validator.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="font-medium text-foreground">jamboree faults on macOS</dt>
                    <dd className="mt-1">
                      Isolating or splitting nodes needs a second loopback address:{" "}
                      <code>sudo ifconfig lo0 alias 127.0.0.2 up</code>, once per boot.
                    </dd>
                  </div>
                </dl>
                <p>
                  Still stuck? Ask in <TextLink href={links.telegram}>Telegram</TextLink> with your node logs.
                </p>
              </Step>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Run;
