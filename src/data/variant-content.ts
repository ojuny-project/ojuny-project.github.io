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
        body: "Pro is the workplace template. Its GNOME desktop layer is implemented, while the Pro template and installer are still in development.",
        columns: [
          {
            title: "Implemented desktop",
            items: [
              "GNOME session with GDM and Wayland",
              "default, Windows-like, and macOS-like presets",
              "reviewed extension allowlist",
              "Google Dark Stylix theming",
            ],
          },
          {
            title: "Available now",
            items: [
              "NixOS and Home Manager modules",
              "runnable nested preset sessions",
              "extension and wallpaper preset data",
              "desktop security defaults",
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
            title: "Three GNOME layouts",
            body: "Use the stock default layout, a Windows-like panel and Start menu, or a macOS-like dock and Spotlight runner.",
          },
          {
            title: "Reviewed extensions",
            body: "Preset extensions come from a pinned allowlist: dash-to-panel, dash-to-dock, arcmenu, and just-perfection.",
          },
          {
            title: "Google Dark theming",
            body: "Stylix applies the Google Dark palette, fonts, cursor, and recolored wallpaper presets, with an option to leave host Stylix settings in control.",
          },
          {
            title: "Secure desktop defaults",
            body: "Screen locking, idle blanking, privacy flags, disabled remote services, and locked extension installation are enabled by the desktop module.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Run Pro",
        title: "Use the Pro desktop layer.",
        items: [
          {
            title: "Run a preset session",
            body: "Start the default, Windows-like, or macOS-like session with nix run.",
            page: "installation",
          },
          {
            title: "NixOS or Home Manager module",
            body: "Add the Pro desktop module to an existing GNOME system.",
            page: "installation",
          },
          {
            title: "Template and installer status",
            body: "The Pro template and installer are in development and have no flake or media yet.",
            page: "overview",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Pro docs",
        title: "Read the Pro documentation.",
        items: [
          {
            title: "Overview",
            body: "The desktop layer, current repositories, and template status.",
            page: "overview",
          },
          {
            title: "Installation",
            body: "Module install, preset runners, and template status.",
            page: "installation",
          },
          {
            title: "GNOME presets",
            body: "The three layouts and their extensions and keybindings.",
            page: "gnome-presets",
          },
          {
            title: "Configuration",
            body: "The desktop.ojuny.pro options shared by NixOS and Home Manager.",
            page: "configuration",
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
        kicker: "Run Console",
        title: "Set up the console template.",
        items: [
          {
            title: "Template setup",
            body: "Fork the Console template and run its setup app on an existing NixOS system.",
            page: "installation",
          },
          {
            title: "Desktop module",
            body: "Add the sessions, greeter, and console options to an existing NixOS or Home Manager configuration.",
            page: "installation",
          },
          {
            title: "Installer status",
            body: "The Console installer repository contains a design draft only and has no media yet.",
            page: "overview",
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
          "The terminal installer still installs any conforming template, so the same media can start Minimal or a full Ojuny template.",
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
        kicker: "Two templates, one server line",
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
        id: "session",
        kind: "split",
        kicker: "One simple session",
        title: "A MangoWM session with an allowlisted drawer.",
        body: "The Obunny desktop layer is implemented and untested. The Obunny template and installer are still in development.",
        columns: [
          {
            title: "In the session",
            items: [
              "MangoWM monocle layout with reserved bar space",
              "bottom waybar with clock, drawer, power, screenshot, and notification buttons",
              "app drawer limited to allowlisted desktop entries",
              "lock screen, clipboard history, on-screen keyboard, and rotation helpers",
            ],
          },
          {
            title: "Look and limits",
            items: [
              "Stylix cupcake palette and generated Dux Icons theme",
              "no terminal, package manager, or system settings app",
              "no accounts, parental controls, or schedules implemented yet",
              "runs through the NixOS module or temporary nix run session",
            ],
          },
        ],
      },
      {
        id: "features",
        kind: "cards",
        kicker: "Desktop features",
        title: "Simple for a child with clear limits.",
        items: [
          {
            title: "Allowlisted apps",
            body: "Add application entries to desktop.obunny.apps. The drawer shows only those entries and hides file search.",
          },
          {
            title: "Bottom bar and notifications",
            body: "Waybar carries the session controls. SwayNotificationCenter provides the notification center and notifications.",
          },
          {
            title: "Session helpers",
            body: "Power menu, lock screen, screenshots, clipboard history, on-screen keyboard, and accelerometer rotation are available as options.",
          },
          {
            title: "Generated theming",
            body: "Stylix supplies the palette; generated CSS and icons color the bar, drawer, lock screen, power menu, and helpers from one theme.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Run Obunny",
        title: "Use the Obunny desktop layer.",
        items: [
          {
            title: "Run without installing",
            body: "Start the compositor, bar, and helpers with temporary XDG directories.",
            page: "installation",
          },
          {
            title: "NixOS module",
            body: "Add the Obunny session, GDM theming, portals, polkit, and packages to a host.",
            page: "installation",
          },
          {
            title: "Template and installer status",
            body: "Obunny template and installer repositories contain README files only.",
            page: "overview",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Obunny docs",
        title: "Read the Obunny documentation.",
        items: [
          {
            title: "Overview",
            body: "Current repositories, desktop scope, and template status.",
            page: "overview",
          },
          {
            title: "Desktop",
            body: "The MangoWM session, bottom bar, drawer, notifications, and helpers.",
            page: "desktop",
          },
          {
            title: "Configuration",
            body: "The desktop.obunny options and defaults.",
            page: "configuration",
          },
          {
            title: "Installation",
            body: "The nix run session and NixOS module.",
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
        title: "One flake for a cluster of machines.",
        paragraphs: [
          "Ojuny Cluster declares nodes, roles, services, users, and shares in one flake. Master and node roles run Docker Swarm, a WireGuard overlay, SOPS secret wiring, deploy-rs node definitions, and a bespoke cluster web GUI.",
          "The cluster GUI runs against a writable checkout with nix run or as a service on a master. It edits the flake with staged diffs, validation, and atomic save.",
        ],
      },
      {
        id: "roles",
        kind: "split",
        kicker: "Roles and components",
        title: "Masters, nodes, and component modules.",
        columns: [
          {
            title: "Master",
            body: "Swarm manager and cluster control.",
            items: [
              "Docker Swarm manager",
              "cluster web GUI service",
              "flake replication leader",
              "optional overlay entry, DNS, and proxy",
            ],
          },
          {
            title: "Node",
            body: "Cluster member running declared components.",
            items: [
              "Docker Swarm worker",
              "component NixOS modules",
              "Docker services and Swarm tasks",
              "WireGuard overlay client",
            ],
          },
        ],
      },
      {
        id: "declaration",
        kind: "list",
        kicker: "In the flake",
        title: "Nodes, components, secrets, and links.",
        items: [
          {
            title: "Node directories",
            body: "Each node has host, hardware, base-imports, and imports files under nodes/<hostname>.",
          },
          {
            title: "Component modules",
            body: "Services, users, and shares live in their own directories and are selected by each node's imports list.",
          },
          {
            title: "Docker Swarm and links",
            body: "Docker services on one node run locally; services on several nodes become a Swarm stack. Links define cluster and firewall connections.",
          },
          {
            title: "SOPS and replication",
            body: "Secrets live in encrypted SOPS files. Follower masters replicate the flake branch from the leader.",
          },
          {
            title: "Web GUI",
            body: "Edit cluster files, inspect diffs, stage saves, manage secrets, and run node jobs from one interface.",
          },
        ],
      },
      {
        id: "routes",
        kind: "links",
        kicker: "Set up the cluster",
        title: "Prepare, add nodes, and deploy.",
        items: [
          {
            title: "Prepare the flake",
            body: "Run setup and check, then scaffold or create node directories.",
            page: "installation",
          },
          {
            title: "Open the cluster GUI",
            body: "Run the web GUI with nix run against a writable checkout or enable the master service.",
            page: "installation",
          },
          {
            title: "Deploy nodes",
            body: "Use cluster-deploy build, push, and confirm with deploy-rs rollback.",
            page: "operations",
          },
        ],
      },
      {
        id: "docs",
        kind: "links",
        kicker: "Cluster docs",
        title: "Read the cluster documentation.",
        items: [
          {
            title: "Overview",
            body: "Roles, repository layout, components, and cluster features.",
            page: "overview",
          },
          {
            title: "Installation",
            body: "Prepare a fork, add nodes, and open the cluster GUI.",
            page: "installation",
          },
          {
            title: "Operations",
            body: "GUI workflows, deploy and rollback, replication, and recovery.",
            page: "operations",
          },
          {
            title: "Configuration",
            body: "The ojuny.cluster options, component modules, links, and secrets.",
            page: "configuration",
          },
        ],
      },
    ],
  },
};
