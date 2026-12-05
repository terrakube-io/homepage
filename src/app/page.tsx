import Image from "next/image";
import Link from "next/link";
import { CopyButton, HeroVideo } from "./client";
import { GitHubButton, ReleaseLine, type RepoFacts } from "./repo-facts";

type Shot = { src: string; alt: string; width: number; height: number };

const shotWidths = (name: string) => (/^(workspaces|hero-)/.test(name) ? [768, 1152, 2304] : [700, 1000, 1400]);
const srcSet = (name: string, ext: string) =>
  shotWidths(name)
    .map((w) => `/img/${name}-${w}.${ext} ${w}w`)
    .join(", ");

/**
 * A product screenshot captured in both application themes, pre-rendered as AVIF and WebP by
 * scripts/optimize-images.mjs. The dark capture is served to dark-scheme visitors.
 */
function ThemedShot({ shot, sizes, priority }: { shot: Shot; sizes: string; priority?: boolean }) {
  const name = shot.src.replace(/^\//, "").replace(/\.png$/, "");
  const dark = `${name}-dark`;
  const largest = shotWidths(name).at(-1);
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" type="image/avif" srcSet={srcSet(dark, "avif")} sizes={sizes} />
      <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet={srcSet(dark, "webp")} sizes={sizes} />
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <img
        src={`/img/${name}-${largest}.webp`}
        srcSet={srcSet(name, "webp")}
        sizes={sizes}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}

/** The logo's hexagonal cube, drawn from its three faces. */
function Cube({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <polygon className="face face-light" points="5,35 5,13 24,2 24,24" />
      <polygon className="face face-mid" points="24,2 43,13 43,35 24,24" />
      <polygon className="face face-dark" points="43,35 24,46 5,35 24,24" />
    </svg>
  );
}

const DOCS = "https://docs.terrakube.io";
const GITHUB = "https://github.com/terrakube-io/terrakube";
const SLACK = "https://join.slack.com/t/terrakubeworkspace/shared_invite/zt-2cx6yn95t-2CTBGvsQhBQJ5bfbG4peFg";

type Link_ = { href: string; text: string };
type Feature = {
  id?: string;
  title: string;
  description: string;
  link: Link_;
  image: Shot;
  extra?: { link: Link_ };
};
type TagGroup = { label: string; items: string[] };
type Compact = { id?: string; title: string; description: string; link: Link_; tags?: TagGroup[] };

/** One run, four moments: each step of the stepper lights up as its capture fades in. */
const runSteps = [
  { name: "Queued", text: "A push to the branch, the Terraform CLI or the UI starts a run.", shot: "hero-queued" },
  { name: "Plan", text: "The plan lands as a list of resource changes, with the console one click away.", shot: "hero-approval" },
  { name: "Approve", text: "Someone with the right role approves it in the same view.", shot: "hero-applying" },
  { name: "Apply", text: "Terrakube applies, keeps the new state and shows the outputs.", shot: "hero-done" },
];

const runFeatures: Feature[] = [
  {
    title: "Runs you can read before you apply",
    description: "Every run shows the plan as a list of resource changes, with the console one click away. Approve it in the same view.",
    link: { href: `${DOCS}/run-terraform/workspaces/creating-workspaces`, text: "Workspaces and runs" },
    image: { src: "/run.png", alt: "A completed run showing three resources to create, two to change and one to destroy", width: 1400, height: 760 },
  },
  {
    title: "Terraform and OpenTofu",
    description: "Pick the tool and the version per workspace. Both run against any cloud or on-premises configuration.",
    link: { href: `${DOCS}/run-terraform/workspaces/creating-workspaces`, text: "Creating workspaces" },
    image: { src: "/create-workspace.png", alt: "Choosing between Terraform and OpenTofu when creating a workspace", width: 1400, height: 709 },
  },
  {
    title: "Visual state",
    description: "Every resource in the state as a dependency diagram. Inspect attributes, compare versions, roll back.",
    link: { href: `${DOCS}/run-terraform/workspaces/terraform-state`, text: "Terraform state" },
    image: { src: "/visual-state.png", alt: "State version shown as a diagram of VPC, subnets, gateway, instance and database", width: 1400, height: 874 },
  },
  {
    title: "Templates and schedules",
    description: "Templates define the steps a run executes, from plan and apply to custom workflows that call external tools. Schedules run them without anyone clicking.",
    link: { href: `${DOCS}/set-up/organizations/templates`, text: "Templates" },
    image: { src: "/templates.png", alt: "Organization templates: Plan, Plan and Apply, Destroy and CLI variants", width: 1400, height: 671 },
    extra: { link: { href: `${DOCS}/run-terraform/workspaces/workspace-scheduler`, text: "Workspace scheduler" } },
  },
  {
    title: "Run triggers",
    description: "Chain workspaces that depend on each other. When one applies a change, Terrakube queues a run in the workspaces that consume its outputs, so a VPN never falls behind its VPC.",
    link: { href: `${DOCS}/run-terraform/workspaces/run-triggers`, text: "Run triggers" },
    image: { src: "/run-triggers.png", alt: "Run triggers of a vpn workspace: it runs after vpc, and app and monitoring run after it", width: 1400, height: 1011 },
  },
];

const hostFeatures: Feature[] = [
  {
    id: "registry",
    title: "Private registry",
    description: "Publish, version and reuse internal modules and providers, with the usage snippet and README next to inputs and outputs.",
    link: { href: `${DOCS}/private-registry/private-registry`, text: "Private registry" },
    image: { src: "/registry.png", alt: "A private module page with the usage block, version, source and inputs", width: 1400, height: 697 },
  },
];

const hostNotes: Compact[] = [
  {
    title: "Self-hosted anywhere",
    description: "A Kubernetes cluster on any cloud or on-premises, or the whole platform with Docker Compose.",
    link: { href: `${DOCS}/getting-started/deployment`, text: "Deployment" },
  },
  {
    title: "Private agents",
    description: "Run jobs on self-hosted or ephemeral agents, in an environment you control.",
    link: { href: `${DOCS}/getting-started/deployment/ephemeral-agents`, text: "Ephemeral agents" },
  },
  {
    title: "Open source",
    description: "Read the code, extend the platform, and start a development environment from the dev container in minutes.",
    link: { href: `${DOCS}/getting-started/development/dev-container`, text: "Development environment" },
  },
];

/** The governance honeycomb, in the order of the teaser video. */
const comb = [
  { top: "OPA", bottom: "policies", href: "#policies" },
  { top: "Drift", bottom: "detection", href: `${DOCS}/govern/drift-detection` },
  { top: "Teams", bottom: "and SSO", href: "#access" },
  { top: "Private", bottom: "registry", href: "#registry" },
  { top: "Dynamic", bottom: "credentials", href: "#credentials" },
  { top: "Cost", bottom: "tracking", href: `${DOCS}/govern/cost-estimation` },
];

const governFeatures: Feature[] = [
  {
    id: "access",
    title: "Access control",
    description: "A team maps an identity provider group to a role in the organization, so people only see what their job requires.",
    link: { href: `${DOCS}/set-up/organizations/team-management`, text: "Team management" },
    image: { src: "/teams.png", alt: "Teams settings with an admin team and a developers team", width: 1400, height: 481 },
  },
  {
    id: "policies",
    title: "Policies as code",
    description: "Write Open Policy Agent policies once, keep them in Git, and attach them to the organization, a project, a tag or a workspace. Every plan is checked before apply: advisory policies warn, soft-mandatory ones wait for an override with a justification, hard-mandatory ones stop the run.",
    link: { href: `${DOCS}/govern/policy-enforcement-opa`, text: "Policy governance (OPA)" },
    image: { src: "/opa-policy-checks.png", alt: "Policy checks of a run: one policy set passed, one advisory warning for missing tags, one soft-mandatory failure waiting for an override", width: 1400, height: 1011 },
  },
];

const governNotes: Compact[] = [
  {
    title: "Single sign-on",
    description: "Authenticate with the identity provider your organization already uses.",
    tags: [
      { label: "Providers", items: ["Azure Entra ID", "Google Cloud Identity", "Amazon Cognito", "GitHub", "Keycloak"] },
      { label: "Protocols", items: ["OIDC", "SAML"] },
    ],
    link: { href: `${DOCS}/getting-started/user-management`, text: "User management" },
  },
  {
    id: "credentials",
    title: "Dynamic credentials",
    description: "Cloud credentials issued at run time, nothing long-lived stored in the workspace.",
    tags: [
      { label: "Clouds", items: ["Amazon Web Services", "Azure", "Google Cloud"] },
      { label: "Secret stores", items: ["Vault", "OpenBao"] },
    ],
    link: { href: `${DOCS}/run-terraform/workspaces/dynamic-provider-credentials`, text: "Dynamic provider credentials" },
  },
];

/** The cloud block from the Terrakube README, as [key, value] pairs per line. */
const cloudBlock: [string, string?][] = [
  ["terraform {"],
  ["  cloud {"],
  ["    hostname     = ", '"terrakube-api.example.com"'],
  ["    organization = ", '"acme"'],
  [""],
  ["    workspaces {"],
  ["      name = ", '"hello-terrakube"'],
  ["    }"],
  ["  }"],
  ["}"],
];

const install = `helm repo add terrakube https://charts.terrakube.io
helm install terrakube terrakube/terrakube \\
  -n terrakube --create-namespace -f values.yaml`;

const sponsors = [
  { src: "/img/jetbrains.webp", alt: "JetBrains", width: 261, height: 56 },
  { src: "/img/gitbook.webp", alt: "GitBook", width: 261, height: 56 },
  { src: "/img/docker.webp", alt: "Docker", width: 222, height: 56 },
  { src: "/img/tuta.webp", alt: "Tuta", width: 156, height: 56 },
];

const support = [
  { href: "https://github.com/sponsors/terrakube-io", title: "GitHub Sponsors", text: "Recurring or one-time sponsorship through GitHub.", link: "Sponsor on GitHub" },
  { href: "https://opencollective.com/terrakube", title: "Open Collective", text: "Transparent funding for the project's infrastructure.", link: "Open Collective" },
  { href: "mailto:sponsor@terrakube.io", title: "Partnerships", text: "Talk to us about licenses or services for the project.", link: "sponsor@terrakube.io" },
];

const involved = [
  { href: `${GITHUB}/discussions`, text: "Join GitHub discussions to share ideas" },
  { href: `${GITHUB}/issues`, text: "Open issues for bugs or feature suggestions" },
  { href: `${DOCS}/getting-started/deployment`, text: "Test deployments on different cloud providers" },
];

const steps = [
  { title: "Install", text: "Helm on Kubernetes or Docker Compose. One release, your own domain." },
  { title: "Connect", text: "Sign in through your identity provider; link GitHub, GitLab, Bitbucket or Azure DevOps." },
  { title: "Run", text: "Push to a branch, or point the Terraform CLI at the remote backend. Review the plan, approve, apply." },
  { title: "Govern", text: "Teams map groups to roles; templates, policies and the private registry keep every workspace in line." },
];

const docs = [
  { title: "Install it", text: "Helm on Kubernetes or Docker Compose, with the values and secrets explained.", href: `${DOCS}/getting-started/deployment`, link: "Deployment guide" },
  { title: "Run your first workspace", text: "Connect a GitHub, GitLab, Bitbucket or Azure DevOps repository, or push from the CLI, then plan and apply.", href: `${DOCS}/run-terraform/workspaces/creating-workspaces`, link: "Creating workspaces" },
  { title: "Set up access", text: "Dex connects your identity provider; teams map groups to roles.", href: `${DOCS}/getting-started/user-management`, link: "User management" },
  { title: "Drive it from code", text: "A CLI for day-to-day work and an API for everything else.", href: `${DOCS}/integrate/terrakube-cli`, link: "Terrakube CLI", second: { href: `${DOCS}/run-terraform/workspaces/api-driven-workflow`, text: "API-driven workflow" } },
];

/** Public facts from GitHub at build time; the page then keeps them current in the browser (repo-facts.tsx). */
async function repoFacts(): Promise<RepoFacts | null> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const [repo, release] = await Promise.all([
      fetch("https://api.github.com/repos/terrakube-io/terrakube", { headers, cache: "force-cache" }).then((r) => (r.ok ? r.json() : null)),
      fetch("https://api.github.com/repos/terrakube-io/terrakube/releases/latest", { headers, cache: "force-cache" }).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (!repo) return null;
    return {
      stars: repo.stargazers_count,
      release: release?.tag_name && release?.published_at ? { tag: release.tag_name, publishedAt: release.published_at } : undefined,
    };
  } catch {
    return null;
  }
}

const rowSizes = "(min-width: 1248px) 680px, (min-width: 900px) 56vw, calc(100vw - 32px)";

function FeatureRow({ feature }: { feature: Feature }) {
  return (
    <article className="feature" id={feature.id}>
      <div className="feature-copy">
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <div className="links">
          <a className="doc-link" href={feature.link.href}>
            {feature.link.text} ↗
          </a>
          {feature.extra && (
            <a className="doc-link" href={feature.extra.link.href}>
              {feature.extra.link.text} ↗
            </a>
          )}
        </div>
      </div>
      <div className="frame">
        <ThemedShot shot={feature.image} sizes={rowSizes} />
      </div>
    </article>
  );
}

function Notes({ items }: { items: Compact[] }) {
  return (
    <div className={`notes notes-${items.length}`}>
      {items.map((item) => (
        <div className="note" key={item.title} id={item.id}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.tags && (
            <dl className="tag-groups">
              {item.tags.map((group) => (
                <div className="tag-group" key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>
                    <ul className="tags">
                      {group.items.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <a className="doc-link" href={item.link.href}>
            {item.link.text} ↗
          </a>
        </div>
      ))}
    </div>
  );
}

/* Architecture, after the app README: clients reach the API (and the registry), the API sends each
   step to the executor, and the executor writes state to object storage. Two layouts of one graph. */
type Node = { x: number; y: number; title: string; sub: string; api?: boolean };
type Graph = { w: number; h: number; nw: number; nh: number; nodes: Node[]; edges: string[]; sizes: [number, number] };

const wide: Graph = {
  w: 1152,
  h: 470,
  nw: 300,
  nh: 104,
  sizes: [26, 17],
  nodes: [
    { x: 0, y: 20, title: "CLI", sub: "terraform · tofu" },
    { x: 0, y: 346, title: "Web UI", sub: "in the browser" },
    { x: 426, y: 20, title: "Registry", sub: "modules · providers" },
    { x: 426, y: 183, title: "API", sub: "workspaces · runs", api: true },
    { x: 852, y: 183, title: "Executor", sub: "plan · apply" },
    { x: 852, y: 346, title: "State storage", sub: "S3 · Azure · GCS" },
  ],
  edges: ["M300 72 H426", "M300 72 H363 V235 H426", "M300 398 H363 V235 H426", "M726 235 H852", "M1002 287 V346"],
};

const tall: Graph = {
  w: 600,
  h: 760,
  nw: 276,
  nh: 112,
  sizes: [32, 21],
  nodes: [
    { x: 0, y: 0, title: "CLI", sub: "terraform · tofu" },
    { x: 324, y: 0, title: "Web UI", sub: "in the browser" },
    { x: 162, y: 216, title: "API", sub: "workspaces · runs", api: true },
    { x: 0, y: 432, title: "Registry", sub: "modules · providers" },
    { x: 324, y: 432, title: "Executor", sub: "plan · apply" },
    { x: 324, y: 648, title: "State storage", sub: "S3 · Azure · GCS" },
  ],
  edges: ["M60 112 V432", "M138 112 V164 H300 V216", "M462 112 V164 H300", "M300 328 V380 H462 V432", "M462 544 V648"],
};

function Architecture({ graph, className }: { graph: Graph; className: string }) {
  const [title, sub] = graph.sizes;
  return (
    <svg className={`arch ${className}`} viewBox={`-4 -4 ${graph.w + 8} ${graph.h + 8}`} aria-hidden="true">
      {graph.edges.map((d, i) => (
        <g key={d}>
          <path id={`${className}-e${i}`} className="arch-edge" d={d} />
          <g className="arch-pulse">
            <circle r="11" className="arch-pulse-halo" />
            <circle r="5" className="arch-pulse-dot" />
            <animateMotion dur="2.4s" begin={`-${i * 0.35}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
              <mpath href={`#${className}-e${i}`} />
            </animateMotion>
          </g>
        </g>
      ))}
      {graph.nodes.map((n) => (
        <g key={n.title} className={n.api ? "arch-node is-api" : "arch-node"}>
          <rect x={n.x} y={n.y} width={graph.nw} height={graph.nh} rx="12" />
          <text className="arch-title" x={n.x + 24} y={n.y + graph.nh * 0.46} fontSize={title}>
            {n.title}
          </text>
          <text className="arch-sub" x={n.x + 24} y={n.y + graph.nh * 0.78} fontSize={sub}>
            {n.sub}
          </text>
          {n.api && (
            <g transform={`translate(${n.x + graph.nw - 58} ${n.y + 16}) scale(0.85)`}>
              <polygon className="face face-light" points="5,35 5,13 24,2 24,24" />
              <polygon className="face face-mid" points="24,2 43,13 43,35 24,24" />
              <polygon className="face face-dark" points="43,35 24,46 5,35 24,24" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

export const dynamic = "force-static";

export default async function Home() {
  const facts = await repoFacts();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container">
          <Link className="brand" href="/" aria-label="Terrakube home">
            <Cube className="brand-cube" />
            <span className="brand-word">Terrakube</span>
          </Link>
          <nav className="header-nav" aria-label="Sections">
            <a href="#run">Run</a>
            <a href="#host">Host</a>
            <a href="#govern">Govern</a>
            <a href={DOCS}>Docs</a>
          </nav>
          <nav className="header-links" aria-label="Community">
            <a className="btn" href={SLACK} aria-label="Join us on Slack">
              <Image src="/img/slack.webp" alt="" width={16} height={16} />
              <span className="header-label">Slack</span>
            </a>
            <GitHubButton initial={facts} />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero-comb" aria-hidden="true" />
          <div className="container">
            <div className="hero-copy">
              <h1>
                Your IaC stays <span className="hero-accent">under your control.</span>
              </h1>
              <p className="lede">
                Terrakube is the open source platform that runs, reviews and manages Terraform and OpenTofu at scale.
                They connect to it as a remote backend: platform teams govern workspaces, access and policies, and
                application engineers plan, apply and read the result.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href={`${DOCS}/getting-started/deployment`}>
                  Get started
                </a>
                <a className="btn btn-ghost btn-lg" href="#backend">
                  See how it works
                </a>
              </div>
              <p className="hero-meta">
                <ReleaseLine initial={facts} />
                Apache 2.0 licensed
              </p>
            </div>
            <HeroVideo />
          </div>
        </section>

        {/* Old links to #features land on the first act. */}
        <span id="features" aria-hidden="true" />
        <section className="section backend" id="backend">
          <div className="container split">
            <div className="split-copy">
              <h2>One block points Terraform at&nbsp;Terrakube.</h2>
              <p>
                Terraform and OpenTofu talk to Terrakube as a remote backend. Point the <code>cloud</code> block at your
                Terrakube API, log in once, then plan and apply as usual. The run executes in Terrakube and the output
                streams back to your terminal.
              </p>
              <a className="doc-link" href={`${DOCS}/run-terraform/workspaces/cli-driven-workflow`}>
                CLI-driven workflow ↗
              </a>
            </div>
            <figure className="editor" aria-label="A main.tf file with a cloud block, then terraform login and terraform apply in a terminal">
              <div className="editor-bar">
                <span className="dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="editor-file">main.tf</span>
              </div>
              <pre className="editor-code">
                <code>
                  {cloudBlock.map(([key, value], i) => (
                    <span key={i} className={i === 2 ? "line is-marked" : "line"}>
                      {key}
                      {value && <span className="str">{value}</span>}
                    </span>
                  ))}
                </code>
              </pre>
              <pre className="editor-term">
                <code>
                  <span className="line">
                    <span className="prompt">$</span> terraform login terrakube-api.example.com
                  </span>
                  <span className="line">
                    <span className="prompt">$</span> terraform apply<span className="caret" aria-hidden="true" />
                  </span>
                </code>
              </pre>
            </figure>
          </div>
        </section>

        <section className="section" id="run">
          <div className="container">
            <header className="act-head">
              <h2>Push, review the plan, approve, apply.</h2>
              <p>Plan, review and apply from one place, with the tools your teams already use.</p>
            </header>

            <div className="run-player">
              <ol className="run-steps">
                {runSteps.map((step) => (
                  <li key={step.name}>
                    <span className="run-node" aria-hidden="true" />
                    <strong>{step.name}</strong>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
              <div
                className="frame run-frames"
                role="img"
                aria-label="A run moving through its states: queued, waiting for approval with the plan to review, applying, and completed with its outputs"
              >
                {runSteps.map((step, i) => (
                  <ThemedShot
                    key={step.shot}
                    shot={{ src: `/${step.shot}.png`, alt: "", width: 2304, height: 1440 }}
                    sizes="(min-width: 1248px) 820px, (min-width: 900px) 66vw, calc(100vw - 32px)"
                    priority={i === 0}
                  />
                ))}
              </div>
            </div>

            <div className="features">
              {runFeatures.map((feature) => (
                <FeatureRow key={feature.title} feature={feature} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="host">
          <div className="container">
            <header className="act-head">
              <h2>Your cluster, your registry, your agents.</h2>
              <p>Nothing leaves the network you choose.</p>
            </header>
            <figure
              className="arch-figure"
              role="img"
              aria-label="Architecture: the Terraform or OpenTofu CLI and the web UI talk to the Terrakube API, the CLI also reads modules and providers from the registry, the API sends each step to the executor, and the executor writes state to S3, Azure or Google Cloud storage"
            >
              <Architecture graph={wide} className="arch-wide" />
              <Architecture graph={tall} className="arch-tall" />
            </figure>
            <div className="features">
              {hostFeatures.map((feature) => (
                <FeatureRow key={feature.title} feature={feature} />
              ))}
            </div>
            <Notes items={hostNotes} />
          </div>
        </section>

        <section className="section" id="govern">
          <div className="container">
            <div className="govern-head">
              <header className="act-head">
                <h2>Govern workspaces, access and policies.</h2>
                <p>Identity comes from the provider you already run. Permissions follow the team, not the person.</p>
              </header>
              <nav className="comb" aria-label="Governance features">
                {comb.map((cell) => (
                  <a key={cell.top} className="hex" href={cell.href}>
                    <strong>{cell.top}</strong>
                    <span>{cell.bottom}</span>
                  </a>
                ))}
              </nav>
            </div>
            <div className="features">
              {governFeatures.map((feature) => (
                <FeatureRow key={feature.title} feature={feature} />
              ))}
            </div>
            <Notes items={governNotes} />
          </div>
        </section>

        <section className="section" id="setup">
          <div className="container">
            <header className="act-head">
              <h2>How it fits into your setup</h2>
            </header>
            <ol className="rail">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span className="rail-hex" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="docs">
          <div className="container">
            <header className="act-head">
              <h2>Start with the documentation</h2>
              <p>Everything on this page is documented end to end. Pick where you are.</p>
            </header>
            <div className="docs-grid">
              {docs.map((entry) => (
                <div className="docs-entry" key={entry.title}>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                  <div className="links">
                    <a className="doc-link" href={entry.href}>
                      {entry.link} ↗
                    </a>
                    {entry.second && (
                      <a className="doc-link" href={entry.second.href}>
                        {entry.second.text} ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="install" id="install">
          <div className="container">
            <Cube className="install-cube" />
            <h2>Install it in your cluster.</h2>
            <p>Helm on Kubernetes or Docker Compose. One release, your own domain.</p>
            <div className="command">
              <pre aria-label="Helm install commands">
                <code>{install}</code>
              </pre>
              <CopyButton text={install.replace(/ \\\n\s+/, " ")} label="Copy" ariaLabel="Copy the Helm install commands" />
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href={`${DOCS}/getting-started/deployment`}>
                Get started
              </a>
              <a className="btn btn-ghost btn-lg" href={`${DOCS}/getting-started/deployment/helm-chart`}>
                Helm chart reference
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="sponsors">
          <div className="container">
            <header className="act-head">
              <h2>Supported by</h2>
              <p>These organizations support the project with free licenses and services.</p>
            </header>
            <div className="sponsors">
              {sponsors.map((sponsor) => (
                <Image key={sponsor.src} src={sponsor.src} alt={sponsor.alt} width={sponsor.width} height={sponsor.height} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="support">
          <div className="container">
            <header className="act-head">
              <h2>Support the project</h2>
            </header>
            <div className="support">
              {support.map((item) => (
                <a className="support-item" key={item.href} href={item.href}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                  <span className="doc-link">{item.link} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section community" id="community">
          <div className="container">
            <div>
              <h2>Open source, by engineers for engineers</h2>
              <p>
                Whether you are fixing bugs, adding features, improving the docs or sharing feedback, your input makes a
                difference.
              </p>
              <a className="btn btn-lg" href={SLACK}>
                <Image src="/img/slack.webp" alt="" width={16} height={16} />
                Join us on Slack
              </a>
            </div>
            <div>
              <h3>Get involved</h3>
              <ul>
                {involved.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>
            Terrakube is an open source project licensed under{" "}
            <a href={`${GITHUB}/blob/main/LICENSE`}>Apache 2.0</a>.
          </span>
          <nav aria-label="Footer">
            <a href={`${GITHUB}/releases`}>Releases</a>
            <a href={`${GITHUB}/blob/main/SECURITY.md`}>Security policy</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
