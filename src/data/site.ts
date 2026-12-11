// Facts and numbers shown on the site, each with where it comes from. Prose lives in the components.

import { tex } from "./tex";

export const links = {
  github: "https://github.com/jamixir",
  releases: "https://github.com/jamixir/jamixir-releases/releases",
  latestRelease: "https://github.com/jamixir/jamixir-releases/releases/latest",
  jamboree: "https://github.com/jamixir/jamboree",
  sdk: "https://github.com/jamixir/jamixir-sdk",
  sdkTutorial: "https://github.com/jamixir/jamixir-sdk/blob/main/docs/TUTORIAL.md",
  sdkExamples: "https://github.com/jamixir/jamixir-sdk/tree/main/examples",
  pvmRust: "https://github.com/jamixir/pvm-rust",
  jamixirVm: "https://github.com/jamixir/jamixir-vm",
  sampleServices: "https://github.com/jamixir/jam-sample-services",
  jamx: "https://github.com/jamixir/jamx",
  testVectors: "https://github.com/davxy/jam-test-vectors",
  conformance: "https://github.com/davxy/jam-conformance",
  telegram: "https://t.me/+jlaRqhcS06o1YTYx",
  x: "https://x.com/jamixir",
  email: "mailto:hello@jamixir.org",
  youtube: "https://www.youtube.com/playlist?list=PLjGN96vX3BTKjLfBd5LimBuDuch-QfKPy",
  jamChat: "https://matrix.to/#/#jam:polkadot.io",
  jamDaoDiscord: "https://discord.gg/vx8t5bc7tk",
};

// Where each term a reader may not know is explained
const wiki = "https://wiki.polkadot.com/learn/learn-jam-chain/";
export const terms = {
  jam: wiki,
  pvm: `${wiki}#polkadot-virtual-machine-pvm`,
  services: `${wiki}#service-entry-points`,
  refine: `${wiki}#refine-function`,
  accumulate: `${wiki}#accumulate-function`,
  safrole: `${wiki}#safrole`,
  graypaper: "https://graypaper.com",
  polkadot: "https://polkadot.com",
  elixir: "https://elixir-lang.org",
  erlang: "https://www.erlang.org",
  rust: "https://www.rust-lang.org",
  riscv: "https://riscv.org",
  polkajam: "https://github.com/paritytech/polkajam-releases",
  jamnp: "https://github.com/zdave-parity/jam-np/blob/main/simple.md",
  quic: "https://en.wikipedia.org/wiki/QUIC",
  erasureCoding: "https://en.wikipedia.org/wiki/Erasure_code",
  doom: "https://en.wikipedia.org/wiki/Doom_(1993_video_game)",
  jips: "https://github.com/polkadot-fellows/JIPs",
  jip2: "https://github.com/polkadot-fellows/JIPs/blob/main/JIP-2.md",
  jip3: "https://github.com/polkadot-fellows/JIPs/blob/main/JIP-3.md",
  toaster: `${wiki}#jam-toaster`,
  exunit: "https://hexdocs.pm/ex_unit/ExUnit.html",
};

// The latest published binaries; polkajam is the release the /run guide pairs them with
export const version = {
  release: "0.8.1",
  releaseDate: "11 December 2026",
  platform: "Linux x86-64",
  polkajam: "v0.2.0",
};

export const releasePage = `${links.releases}/tag/${version.release}`;

export const releaseAsset = (build: "tiny" | "full", v = version.release) =>
  `https://github.com/jamixir/jamixir-releases/releases/download/${v}/jamixir_linux-x86-64_${v}_${build}.tar.gz`;

// The full chain, from the Gray Paper's constants: V = 1023, C = 341, P = 6
export const chain = { validators: "1,023", cores: "341", slotSeconds: 6 };

// The 20-minute mixed run of review/mixed-network (phase 3)
export const doomRun = [
  { term: "Network", value: "6 validators: 3 Jamixir, 3 of another JAM implementation" },
  { term: "Ran for", value: "20 minutes, the game served through a Jamixir node" },
  { term: "Ended with", value: "all six nodes on the same chain head" },
];

export type Contender = { rank: number; name: string | null; ms: number };

// Block import benchmark on one machine over the public jam-test-vectors traces, one implementation at a
// time. Score of a trace set: 35% p50, 25% p90, 20% mean, 10% p99, 10% std dev of the import time; ms is
// the geometric mean over the 8 sets. Jamixir: development build 93b3e8c with the recompiler; the others:
// their published fuzzer images. Other implementations are shown by rank only.
export const speed = {
  measured: { jamixir: "11 December 2026", others: "10 December 2026" },
  implementations: 10,
  rows: [
    { rank: 1, name: null, ms: 1.34 },
    { rank: 2, name: null, ms: 2.93 },
    { rank: 3, name: "Jamixir", ms: 3.25 },
    { rank: 4, name: null, ms: 8.96 },
    { rank: 5, name: null, ms: 22.31 },
    { rank: 6, name: null, ms: 32.2 },
    { rank: 7, name: null, ms: 35.56 },
    { rank: 8, name: null, ms: 40.45 },
    { rank: 9, name: null, ms: 71.31 },
    { rank: 10, name: null, ms: 120.53 },
  ] satisfies Contender[],
};

export type Equation = { tex: string; tag: string };

export type SpecFigureData = {
  source: string;
  lead?: string;
  equations: Equation[];
  mark?: string;
  file: string;
  code: string;
};

// Code from Jamixir's main, with the version left out of the formula tags; "..." marks lines left out
export const assuranceFigure: SpecFigureData = {
  source: "Gray Paper, section 11.2.1: The Assurances Extrinsic",
  lead: `The signature must be one whose public key is that of the validator assuring and whose message is the serialization of the parent hash $${tex.parentHash}$ and the aforementioned bitstring:`,
  equations: [
    { tex: tex.assuranceSignature, tag: "11.13" },
    { tex: tex.availableContext, tag: "11.14" },
  ],
  mark: "11.13",
  file: "lib/block/extrinsic/assurance.ex",
  code: `for a <- existing_assurances,
    # Formula (11.13)
    verify_signature(a, Enum.at(state[:curr_validators], a.validator_index).ed25519),
    # Formula (11.15)
    valid_bits?(a, core_reports_1),
    do: a
...
def verify_signature(%__MODULE__{hash: h, bitfield: b, signature: s}, public_key) do
  payload = SigningContexts.jam_available() <> h(h <> b)
  Crypto.valid_signature?(s, payload, public_key)
end`,
};

// Formula tags in lib/ on main, 11 December 2026: 486
export const formulaTags = "480+";

// examples/hash_chain_service.ex in jamixir-sdk, without its moduledoc
export const sdkExample = `defmodule JamixirSDK.Examples.HashChainService do
  use JamixirSDK.Service, name: "HashChainService"

  @rounds 1000

  storage do
    table(:hashes, key: :hash32, value: :hash32, prefix: :none)
  end

  @impl true
  def refine(_ctx, payload) do
    1..@rounds
    |> Enum.reduce(payload, fn _round, acc ->
      Crypto.blake2b_256(acc)
    end)
  end

  @impl true
  def accumulate(_ctx, items) do
    for {:work_item, item} <- items, {:ok, digest} <- [item.result] do
      if byte_size(digest) == 32 do
        Storage.put(:hashes, item.payload_hash, digest)
        Host.yield_hash(digest)
      end
    end

    :ok
  end
end`;

export const sdkSteps = [
  { title: "Write", text: "An Elixir module with refine and accumulate", command: "mix jam.new" },
  { title: "Test", text: "ExUnit on your laptop, no chain needed", command: "mix test" },
  { title: "Build", text: "Compiled into a PVM program", command: "mix jam.build" },
  { title: "Deploy", text: "To any JAM node, over RPC", command: "mix jam.deploy" },
];

export type Mark = "sdk" | "pvmRust" | "jamixirVm" | "jamboree" | "services" | "jamx";

export type Tool = { name: string; tagline: string; text: string; href: string; mark: Mark };

// The Jamixir ecosystem around the node, in the order the ecosystem map draws them
export const tools: Tool[] = [
  {
    name: "jamixir-sdk",
    tagline: "JAM services in Elixir",
    text: "Write, test and compile services for any JAM node.",
    href: links.sdk,
    mark: "sdk",
  },
  {
    name: "pvm-rust",
    tagline: "Jamixir's PVM, in Rust",
    text: "An interpreter and a recompiler to x86-64, with a C interface.",
    href: links.pvmRust,
    mark: "pvmRust",
  },
  {
    name: "jamixir-vm",
    tagline: "A PVM you can read",
    text: "Our first PVM, in Elixir, to read next to the Gray Paper.",
    href: links.jamixirVm,
    mark: "jamixirVm",
  },
  {
    name: "jamboree",
    tagline: "JAM networks in one command",
    text: "Start, break and watch local networks of any JAM node.",
    href: links.jamboree,
    mark: "jamboree",
  },
  {
    name: "jam-sample-services",
    tagline: "Small JAM services",
    text: "The services we test the node with.",
    href: links.sampleServices,
    mark: "services",
  },
  {
    name: "jamx",
    tagline: "An exchange on JAM",
    text: "A non-custodial exchange, built as a JAM service.",
    href: links.jamx,
    mark: "jamx",
  },
];

export type Status = "done" | "progress" | "planned";

// Target quarters set by the team on 11 December 2026
export const targets = { progress: "Q1 2027", planned: "Q2 2027" };

export const roadmap: { status: Status; title: string; when?: string; goal?: string; items: string[] }[] = [
  {
    status: "done",
    title: "Works today",
    items: [
      "Imports and checks every block",
      "Makes blocks with Safrole",
      "Runs services in its PVM",
      "Recompiles services to x86-64",
      "Kusama-level speed",
      "One network with other JAM nodes",
      "RPC and telemetry",
    ],
  },
  {
    status: "progress",
    title: "In progress",
    when: targets.progress,
    items: ["Auditing other validators' work", "Fetching data from other cores"],
  },
  {
    status: "planned",
    title: "Next",
    when: targets.planned,
    goal: "Ready for JAM's launch on Polkadot",
    items: ["1,023 nodes on the JAM Toaster", "Finality with GRANDPA", "Polkadot-level speed", "A full security audit"],
  },
];

// Validators in the networks we run today, and in a full JAM network
export const scale = { today: 6, full: 1023 };

export type Event = { date: string; title: string; href?: string };

// Oldest first, as the timeline reads left to right
export const timeline: Event[] = [
  { date: "Aug 2025", title: "Release 0.7.0", href: `${links.releases}/tag/0.7.0` },
  { date: "Feb 2026", title: "Release 0.7.2", href: `${links.releases}/tag/0.7.2` },
  { date: "Nov 2026", title: "DOOM runs on Jamixir" },
  { date: "Dec 2026", title: "Mixed networks with another JAM node" },
  { date: "Dec 2026", title: `Release ${version.release}`, href: releasePage },
  { date: "Dec 2026", title: "Jamixir SDK on GitHub", href: links.sdk },
];

export type Member = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  github: string;
  x: string;
  email: string;
};

export const team: Member[] = [
  {
    name: "Daniel Cukier",
    role: "Core developer",
    bio: "Software engineer with deep expertise in distributed systems and functional programming. Bridges formal specifications and working code.",
    avatar: "/lovable-uploads/8d8b04cd-7ec3-40d1-a6cb-cf9d0edd9ed7.png",
    github: "danicuki",
    x: "danicuki",
    email: "daniel@jamixir.org",
  },
  {
    name: "Baruch “Luke” Fishman",
    role: "Core developer",
    bio: "Systems architect focused on fault-tolerant distributed systems and resilient, high-performance applications on Erlang/OTP.",
    avatar: "/lovable-uploads/765bd2c6-26e9-4df0-90f2-4320fbc5fbfd.png",
    github: "daiagi",
    x: "luke_fishman",
    email: "daiagi@jamixir.org",
  },
];
