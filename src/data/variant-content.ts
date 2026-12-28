export interface LandingItem {
  title: string;
  body?: string;
  page?: string;
  label?: string;
}

export interface LandingColumn {
  title: string;
  body?: string;
  items: string[];
}

export type LandingSectionKind =
  | "cards"
  | "steps"
  | "split"
  | "prose"
  | "list"
  | "links";

export interface LandingSection {
  id: string;
  kind: LandingSectionKind;
  kicker: string;
  title: string;
  body?: string;
  items?: LandingItem[];
  columns?: LandingColumn[];
  paragraphs?: string[];
}

export interface VariantContent {
  sections: LandingSection[];
}

export const VARIANT_CONTENT: Record<string, VariantContent> = {
  pro: {
    sections: [
      {
        id: "workplace",
        kind: "split",
        kicker: "Workplace edition",
        title: "A workplace desktop, built around GNOME.",
        body: "Pro is the workplace edition of Ojuny. The flake contract stays; the desktop becomes GNOME, and the machine stays individualized.",
        columns: [
          {
            title: "Kept from Ojuny",
            items: [
              "flake contract and generated machine modules",
              "settings GUI and patch switch",
              "readable, forkable configuration",
            ],
          },
          {
            title: "Built for Pro",
            items: [
              "GNOME desktop and workflow",
              "high security baseline",
              "trusted software and inputs",
              "professional audio, video, and image work",
            ],
          },
        ],
      },
      {
        id: "features",
        kind: "cards",
        kicker: "Selling features",
        title: "A desk that feels like work.",
        items: [
          {
            title: "GNOME for professional work",
            body: "GNOME with GDM and portals brings a desktop workflow for audio, video, image, and office work, with three layout presets.",
          },
          {
            title: "High security baseline",
            body: "Firewall deny, SSH off, LUKS offered at install, Secure Boot through the post-install path, and one readable Security page.",
          },
          {
            title: "Trusted software",
            body: "Trusted org flake inputs, a pinned extension allowlist, and application sources kept to nixpkgs and approved remotes.",
          },
          {
            title: "Individualized, not enrolled",
            body: "Pro stays a single workplace machine that a person owns, with no Fleet enrollment and no remote management connection.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Pro.",
        items: [
          {
            title: "Pro ISO",
            body: "Install from the Pro ISO, or run the Pro template from any Ojuny ISO.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Pro docs",
        title: "Read the Pro manual.",
        items: [
          {
            title: "Overview",
            body: "The product shape, target users, and template relationship.",
            page: "overview",
          },
          {
            title: "Installation",
            body: "The install media, preset choice, and security questions.",
            page: "installation",
          },
          {
            title: "GNOME presets",
            body: "The three layouts and what each one changes.",
            page: "gnome-presets",
          },
          {
            title: "Security",
            body: "The baseline, trusted inputs, and exceptions.",
            page: "security",
          },
        ],
      },
    ],
  },

  console: {
    sections: [
      {
        id: "one-screen",
        kind: "prose",
        kicker: "One screen, one session",
        title: "No desktop in the way.",
        paragraphs: [
          "Console is SteamOS-like by design: it boots straight into Steam Big Picture under a gamescope wrapper. The session is `ojuny-console`, and it is the only session; there is no desktop target behind it.",
          "Remote management uses nix-connect and nix-web-gui, phone remote control uses KDE Connect, and full-session FSR scales the whole gamescope session.",
        ],
      },
      {
        id: "features",
        kind: "cards",
        kicker: "Selling features",
        title: "Made for the TV. Managed from the browser.",
        items: [
          {
            title: "SteamOS-like session",
            body: "One session runs Steam in Big Picture mode under gamescope with the SteamOS-style flags. The standard steam.desktop entry is never claimed.",
          },
          {
            title: "Full-session FSR support",
            body: "The Upscaling page exposes FSR, NIS, SGSR, scaler and filter controls for the full gamescope session, with sharpness tuning.",
          },
          {
            title: "Controller support out of the box",
            body: "Steam controller support, xpadneo, Steam Input on Wayland, and udev rules are ready from the first boot.",
          },
          {
            title: "Remote control and management",
            body: "Phone Remote input runs over KDE Connect on gamescope's Xwayland, while nix-web-gui and nix-connect manage the console from the LAN.",
          },
        ],
      },
      {
        id: "inside",
        kind: "split",
        kicker: "What is inside",
        title: "Play, capture, cast, connect.",
        columns: [
          {
            title: "Play",
            items: [
              "Steam Big Picture and Proton GE",
              "Proton-CachyOS and DXVK-Sarek",
              "GameMode and per-game tooling",
              "Replay capture and screenshots",
            ],
          },
          {
            title: "Cast and connect",
            items: [
              "AirPlay, YouTube cast, Spotify, and Miracast",
              "KDE Connect on gamescope's Xwayland",
              "Web apps and non-Steam apps in Big Picture",
              "Generated cover art and shortcuts",
            ],
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Console.",
        items: [
          {
            title: "Console ISO",
            body: "Install from the Console ISO, or use the Console template from any Ojuny ISO.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Console manual",
        title: "Set up the living room.",
        items: [
          {
            title: "Overview",
            body: "The template, session layer, and installer.",
            page: "overview",
          },
          {
            title: "Sessions",
            body: "The single gamescope session, auto-login, and recovery.",
            page: "sessions",
          },
          {
            title: "Configuration",
            body: "The console pages in nix-web-gui.",
            page: "configuration",
          },
          {
            title: "Controllers",
            body: "Steam Input, xpadneo, udev rules, and phone input.",
            page: "controllers",
          },
        ],
      },
    ],
  },

  fleet: {
    sections: [
      {
        id: "control-plane",
        kind: "prose",
        kicker: "Enterprise control plane",
        title: "A centrally managed fleet for enterprise.",
        paragraphs: [
          "Fleet is a self-hosted control plane for centrally managed enterprise systems. The controller owns the host, shared services, VPN, cache, storage, and deployment queue; the manager edits managed Nix files through a browser; enrolled machines run an integrated endpoint template.",
          "Fleet brings security, VPN connectivity, fleet caching, remote deployment, and mass deployment through pre-addressed images into one control plane.",
        ],
      },
      {
        id: "parts",
        kind: "split",
        kicker: "Architecture",
        title: "Three parts, one model.",
        columns: [
          {
            title: "Controller (OFC)",
            body: "The headless NixOS host.",
            items: [
              "deployment queue and audit",
              "VPN, DNS, proxy, cache",
              "NFS and centralized backup",
              "install media builder",
            ],
          },
          {
            title: "Manager (OFM)",
            body: "The browser interface.",
            items: [
              "users, groups, endpoints, servers",
              "applications, policies, templates",
              "diff preview before save or deploy",
              "role-based access and logs",
            ],
          },
          {
            title: "Endpoint template",
            body: "The managed machine.",
            items: [
              "part of the controller repository",
              "NixOS system and hardware data",
              "device-bound policies",
              "VPN enrollment and rollback",
            ],
          },
        ],
      },
      {
        id: "model",
        kind: "cards",
        kicker: "What it should do",
        title: "Nix files, not database rows.",
        items: [
          {
            title: "Entities are files",
            body: "Users, groups, endpoints, servers, applications, policies, and templates are Nix files stored in Git and edited by the manager.",
          },
          {
            title: "Policies are modules",
            body: "Policies bind at user, group, device, or application level with explicit, testable precedence.",
          },
          {
            title: "Deployments are commits",
            body: "A deployment builds an endpoint from a commit, records the result, and keeps the previous generation bootable.",
          },
          {
            title: "Images are pre-addressed",
            body: "The controller generates live ISOs for several targets at once for mass deployment, with USB retargeting instead of reflashing.",
          },
          {
            title: "Highly secure by design",
            body: "Default-deny firewall, VPN-only reachability, a controller-generated CA, audited roles, and secrets stored outside the Nix store.",
          },
        ],
      },
      {
        id: "deployment",
        kind: "list",
        kicker: "Enterprise operations",
        title: "VPN, caching, and mass deployment.",
        items: [
          {
            title: "VPN connectivity",
            body: "Endpoints connect out to the controller over the VPN, and the controller deploys over that address.",
          },
          {
            title: "Fleet cache",
            body: "Hydra and nix-serve-ng provide a shared binary cache for every enrolled machine.",
          },
          {
            title: "Remote deployment",
            body: "deploy-rs pushes updates over the VPN, and nixos-anywhere provisions fresh machines.",
          },
          {
            title: "Mass deployment",
            body: "The controller generates pre-addressed install images for several targets at once with USB retargeting.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to stand up the controller.",
        items: [
          {
            title: "ISO as custom template",
            body: "Use any Ojuny ISO and install Fleet as a custom template. Enrolled endpoints are deployed by the controller.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Fleet docs",
        title: "Read the Fleet manual.",
        items: [
          {
            title: "Overview",
            body: "The parts, model, and architecture.",
            page: "overview",
          },
          {
            title: "Controller",
            body: "The host, shared services, and deployment engine.",
            page: "controller",
          },
          {
            title: "Manager",
            body: "The browser interface and editing rules.",
            page: "manager",
          },
          {
            title: "Security",
            body: "Accounts, roles, audit, and network boundaries.",
            page: "security",
          },
        ],
      },
    ],
  },

  minimal: {
    sections: [
      {
        id: "template",
        kind: "list",
        kicker: "Extremely small and simple",
        title: "Build your own, readable in one sitting.",
        body: "Minimal is the smallest template that meets the Ojuny install and boot contract. Fork it and make it the base for your own machine.",
        items: [
          {
            title: "A dendritic flake",
            body: "Built from nixpkgs, flake-parts, and import-tree, with base hostname, locale, keymap, NetworkManager, and flakes.",
          },
          {
            title: "Build-your-own base",
            body: "Start from the bare system and add the desktop, settings GUI, or applications your machine needs.",
          },
          {
            title: "Readable in one sitting",
            body: "The whole tree stays small enough to read end to end before you change it.",
          },
          {
            title: "Two hosts",
            body: "The starter builds an x86_64-linux host and an aarch64-linux host.",
          },
        ],
      },
      {
        id: "installer",
        kind: "cards",
        kicker: "The installer",
        title: "A console TUI and two ISOs.",
        items: [
          {
            title: "Online ISO",
            body: "A console-only live image with a nine-screen TUI and eight install phases.",
          },
          {
            title: "Discovery ISO",
            body: "Runs nix-cache-discovery on the LAN and falls back to public caches.",
          },
          {
            title: "Second /home drive",
            body: "Keep /home on root, reformat a disk with optional LUKS2, or mount an existing partition.",
          },
          {
            title: "Any conforming template",
            body: "The embedded Minimal template is the default; a git URL with token and branch installs a fork.",
          },
        ],
      },
      {
        id: "shape",
        kind: "split",
        kicker: "What it edits",
        title: "Generated, not hidden.",
        columns: [
          {
            title: "Written by setup",
            items: [
              "modules/00-hardware.nix",
              "modules/00-host.nix",
              "modules/00-user.nix",
              "modules/facter.json",
            ],
          },
          {
            title: "Left to the fork",
            items: [
              "desktop and compositor",
              "settings GUI and patches",
              "application catalog",
              "Home Manager input",
            ],
          },
        ],
      },
      {
        id: "extend",
        kind: "prose",
        kicker: "Build your own",
        title: "Start minimal, then make it yours.",
        paragraphs: [
          "Keep the base system and add a desktop, a settings GUI, patches, or an application catalog on top of the fork.",
          "The terminal installer still installs any conforming template, so the same media can start Minimal or a full product.",
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Minimal.",
        items: [
          {
            title: "Minimal ISO",
            body: "Boot the Minimal online or discovery ISO from the terminal installer.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Minimal docs",
        title: "Start from the smallest system.",
        items: [
          {
            title: "Template shape",
            body: "The generated modules, flake outputs, and minimum requirements.",
            page: "template-shape",
          },
          {
            title: "Installer",
            body: "The screens, keys, disk layout, and install phases.",
            page: "installer",
          },
          {
            title: "Installation",
            body: "The setup app and both install media paths.",
            page: "installation",
          },
          {
            title: "Limits",
            body: "What the template and installer deliberately do not do.",
            page: "limits",
          },
        ],
      },
    ],
  },

  "home-server": {
    sections: [
      {
        id: "awake",
        kind: "cards",
        kicker: "Out of the box",
        title: "The server wakes up already serving.",
        items: [
          {
            title: "The most powerful NAS",
            body: "The home server template runs the full stack out of the box: panel, DNS, proxy, databases, media, monitoring, backup, and optional services.",
          },
          {
            title: "Dashboard and manual",
            body: "Glance lists enabled services with links and health checks, and a web manual ships with the server.",
          },
          {
            title: "DNS and reverse proxy",
            body: "dnsmasq on port 53 and Caddy on ports 80 and 443 are core services, not optional add-ons.",
          },
          {
            title: "LDAP and nix-connect",
            body: "Loopback OpenLDAP backs service authentication, and nix-connect handles LAN discovery, pairing, and updates.",
          },
        ],
      },
      {
        id: "shapes",
        kind: "split",
        kicker: "Two products, one server line",
        title: "Home server appliance or modular server.",
        columns: [
          {
            title: "Home server template",
            body: "Out-of-the-box functionality for the most powerful NAS.",
            items: [
              "PostgreSQL and MariaDB",
              "restic backup",
              "media stack and Hydra",
              "shared pages and backend wiring",
            ],
          },
          {
            title: "Modular server",
            body: "Highly modular, easy to use, and meant for tinkerers.",
            items: [
              "Docker as an always-on engine",
              "server-modules registry and CLI",
              "dependency-aware page installs",
              "composable service pages",
            ],
          },
        ],
      },
      {
        id: "shelves",
        kind: "cards",
        kicker: "Service shelves",
        title: "Turn on what the house needs.",
        items: [
          {
            title: "Media stack",
            body: "qBittorrent, Prowlarr, Bazarr, Radarr, Sonarr, Lidarr, Jellyfin, Seerr, and periodic rescans.",
          },
          {
            title: "Files and cloud",
            body: "Nextcloud, Collabora Office, NFS exports, SFTP shares, mounts, and shared databases.",
          },
          {
            title: "Build and scan",
            body: "Hydra, nix-cache-discovery, and CVE scanning for the server and its flake registry.",
          },
          {
            title: "Monitoring",
            body: "Glances, Prometheus, Grafana, node exporter, and blackbox exporter.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Home Server.",
        items: [
          {
            title: "ISO as custom template",
            body: "Use any Ojuny ISO and install Home Server as a custom template.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Server docs",
        title: "Run the quiet machine.",
        items: [
          {
            title: "Overview",
            body: "The template, modular server, and server-modules registry.",
            page: "overview",
          },
          {
            title: "Services",
            body: "Core services, optional template services, and the module catalogue.",
            page: "services",
          },
          {
            title: "Storage",
            body: "Mounts, NFS and SFTP shares, databases, and backup.",
            page: "storage",
          },
          {
            title: "Recovery",
            body: "Generation rollback, module recovery, and what is not implemented.",
            page: "recovery",
          },
        ],
      },
    ],
  },

  infrastructure: {
    sections: [
      {
        id: "roles",
        kind: "split",
        kicker: "Two server roles",
        title: "One line, two machines.",
        columns: [
          {
            title: "CI server",
            body: "CI testing, builds, and caching on one host.",
            items: [
              "Hydra and local PSI builder",
              "nix-cache-discovery on port 5055",
              "nix-web-gui and nix-connect",
              "declarative jobsets and timers",
            ],
          },
          {
            title: "Pentest server",
            body: "Isolated pentesting for Ojuny templates.",
            items: [
              "disposable target VM",
              "mediated tool runner",
              "local AI VM and fetch proxy",
              "verified findings for human triage",
            ],
          },
        ],
      },
      {
        id: "ci",
        kind: "cards",
        kicker: "CI server",
        title: "Hydra, cache, panel, and LAN management on one host.",
        items: [
          {
            title: "Hydra and a local builder",
            body: "Hydra server on port 3000, gRPC queue runner on 50051, and a dynamic PSI-aware builder on the same host.",
          },
          {
            title: "nix-cache-discovery",
            body: "A LAN binary cache with peer discovery and public fallback on port 5055.",
          },
          {
            title: "nix-web-gui and nix-connect",
            body: "Browser settings on port 8787 and LAN device management on ports 5060 and 5061.",
          },
          {
            title: "Declarative jobsets",
            body: "A standard repository list, extra repository rows, target toggles, and an optional aarch64 builder VM.",
          },
        ],
      },
      {
        id: "flow",
        kind: "steps",
        kicker: "Checks",
        title: "Fast, Nix, and heavy on the host that fits.",
        items: [
          {
            title: "Fast on every change",
            body: "Formatting, pure evaluation, static checks, and generated-file drift on pull requests and pushes.",
          },
          {
            title: "Nix on touched repositories",
            body: "Package builds and unit tests for affected repositories.",
          },
          {
            title: "Heavy on Hydra and tags",
            body: "System builds, VM tests, ISO builds, and reproducibility on Hydra, nightly, and tags.",
          },
          {
            title: "Cache on the LAN",
            body: "Built closures stay available to the LAN through nix-cache-discovery.",
          },
        ],
      },
      {
        id: "scope",
        kind: "prose",
        kicker: "Server line",
        title: "CI testing, pentesting, and workflows.",
        paragraphs: [
          "The Infrastructure line covers the machines nobody sits in front of: a CI server for builds and caching, a pentest server for isolated security testing, and the shared CI workflows that keep checks moving.",
          "The pentest server keeps its lab isolated, passes tool arguments to execve, validates reports outside the sandbox, and leaves disclosure and triage to a person.",
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Infrastructure.",
        items: [
          {
            title: "ISO as custom template",
            body: "Use any Ojuny ISO and install the CI server as a custom template.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Infrastructure manual",
        title: "Operate the server line.",
        items: [
          {
            title: "CI server",
            body: "Hydra, cache, web GUI, nix-connect, storage, and operations.",
            page: "ci-server",
          },
          {
            title: "CI workflows",
            body: "The tiers, manifest, runner, and workflows.",
            page: "ci-workflows",
          },
          {
            title: "Configuration",
            body: "The settings pages and options behind the CI server.",
            page: "configuration",
          },
          {
            title: "Security",
            body: "Firewall, admin access, cache boundaries, and trust model.",
            page: "security",
          },
        ],
      },
    ],
  },

  obunny: {
    sections: [
      {
        id: "audiences",
        kind: "split",
        kicker: "Two audiences",
        title: "Playful for the child, legible for the parent.",
        columns: [
          {
            title: "For the child",
            items: [
              "easy to use",
              "one bright app shelf",
              "one window at a time",
              "picture sign-in and a friendly lock",
              "no terminal or system settings",
            ],
          },
          {
            title: "For the parent",
            items: [
              "the same readable Ojuny flake",
              "parental control over allowed apps",
              "daily and weekend screen windows",
              "normal desktop tools behind the parent account",
            ],
          },
        ],
      },
      {
        id: "features",
        kind: "cards",
        kicker: "Family desktop",
        title: "Simple, clean, and managed by parents.",
        items: [
          {
            title: "Easy for kids",
            body: "Allowed applications appear as large friendly tiles, with a reviewed allowlist in the flake before an app shows up.",
          },
          {
            title: "Simple and clean",
            body: "The kid session keeps one application visible, with a picture sign-in and no open terminals, package managers, or system panels.",
          },
          {
            title: "Parental control",
            body: "Parents choose the app shelf, set weekday and weekend windows, add a wind-down reminder, and keep updates and recovery behind their own account.",
          },
          {
            title: "Gentle schedules",
            body: "When the daily window ends, the session returns to a friendly lock and the sign-in screen.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Obunny.",
        items: [
          {
            title: "Obunny ISO",
            body: "Install from the Obunny ISO, or use the Obunny template from any Ojuny ISO.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Parent guide",
        title: "Read the family manual.",
        items: [
          {
            title: "Overview",
            body: "The family product, audiences, and template shape.",
            page: "overview",
          },
          {
            title: "Desktop",
            body: "The kid session, app shelf, schedules, and parent session.",
            page: "desktop",
          },
          {
            title: "Configuration",
            body: "The parent settings pages and their options.",
            page: "configuration",
          },
          {
            title: "Installation",
            body: "The install paths and account flow.",
            page: "installation",
          },
        ],
      },
    ],
  },

  cluster: {
    sections: [
      {
        id: "one-file",
        kind: "prose",
        kicker: "Multi-node server setup",
        title: "One declaration for a cluster of machines.",
        paragraphs: [
          "Cluster is a self-hosted cluster system for enterprise: many nodes declared in one flake, with a centralized GUI editor and self-deployment from one control node.",
          "The controller holds the cluster declaration, the rollout queue, and the GUI editor. Every node remains an ordinary Ojuny NixOS system, and one control node can deploy the rest of the cluster.",
        ],
      },
      {
        id: "roles",
        kind: "split",
        kicker: "Roles",
        title: "Controller, builders, services.",
        columns: [
          {
            title: "Controller",
            body: "Holds the cluster declaration.",
            items: [
              "rollout queue",
              "internal DNS and proxy",
              "health view",
              "cluster control services",
            ],
          },
          {
            title: "Builder",
            body: "Shares build work and cache.",
            items: [
              "joins the cluster cache",
              "runs Nix builds and CI jobs",
              "stores artifacts",
            ],
          },
          {
            title: "Service",
            body: "Runs the declared workloads.",
            items: [
              "web services and shares",
              "workload profiles",
              "shared storage mounts",
            ],
          },
        ],
      },
      {
        id: "declaration",
        kind: "list",
        kicker: "What the declaration contains",
        title: "Everything a small cluster shares.",
        items: [
          {
            title: "Nodes and roles",
            body: "Every machine has a role, an address, and generated hardware data in the same flake.",
          },
          {
            title: "Shared networking",
            body: "Internal DNS, a reverse proxy, and an optional access VPN publish cluster services under stable names.",
          },
          {
            title: "Shared storage and cache",
            body: "NFS exports, backups, and the build cache are declared once and attached to the roles that need them.",
          },
          {
            title: "Centralized GUI editor",
            body: "Declare nodes, roles, services, and rollouts from one browser interface on the control node.",
          },
          {
            title: "Self-deployment from one control node",
            body: "The control node builds and applies node configurations in order, stopping when a health probe fails.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Install routes",
        title: "Three ways to install Cluster.",
        items: [
          {
            title: "ISO as custom template",
            body: "Use any Ojuny ISO and install the Cluster template as a custom template.",
            page: "installation",
          },
          {
            title: "ncon remote deployment",
            body: "Deploy remotely with nix-connect (ncon).",
            page: "installation",
          },
          {
            title: "Setup script",
            body: "Install on an existing NixOS system with the setup script.",
            page: "installation",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Cluster docs",
        title: "Read the cluster manual.",
        items: [
          {
            title: "Overview",
            body: "The roles, shared model, and cluster topology.",
            page: "overview",
          },
          {
            title: "Installation",
            body: "Controller provisioning and adding worker nodes.",
            page: "installation",
          },
          {
            title: "Operations",
            body: "Rollouts, health checks, drift, and recovery.",
            page: "operations",
          },
          {
            title: "Configuration",
            body: "The cluster options and declaration shape.",
            page: "configuration",
          },
        ],
      },
    ],
  },
};
