import type { GraphicKind } from "./install-graphics";
import {
  lt,
  pickLevel,
  type FlowDefinition,
  type FlowId,
  type FlowStep,
  type LevelText,
  type StepOption,
  type TechnicalLevel,
} from "./install-flow-shared";

export { lt, pickLevel } from "./install-flow-shared";
export type {
  FlowDefinition,
  FlowId,
  FlowStep,
  LevelText,
  StepOption,
  TechnicalLevel,
} from "./install-flow-shared";

export const TECHNICAL_LEVELS: {
  id: TechnicalLevel;
  label: string;
  hint: string;
}[] = [
  {
    id: "low",
    label: "Low",
    hint: "Plain language for someone who has never installed an operating system. Every term and each screen or control is explained.",
  },
  {
    id: "medium",
    label: "Medium",
    hint: "Plain language for someone who has installed an operating system before. Technical terms are explained briefly.",
  },
  {
    id: "high",
    label: "High",
    hint: "Full sentences for experienced users who know git, GitHub, Nix, terminal commands, partitions, disks, and networking. Only Ojuny-specific concepts are explained.",
  },
];

export interface WelcomeStep {
  title: LevelText;
  body: LevelText;
}

export interface WelcomeContent {
  lead: LevelText;
  howTitle: LevelText;
  steps: WelcomeStep[];
  noteTitle: LevelText;
  notes: WelcomeStep[];
}

export const WELCOME: WelcomeContent = {
  lead: lt(
    "This guide asks a few questions about your computer and the Ojuny system you want. It then shows you one step at a time. Each step tells you what to do and what should happen next. You can go back whenever you need to. The technical level buttons change how much detail the guide shows, so you can choose the amount that suits you.",
    "This guide asks a few questions, then walks you through the installation one step at a time. You can go back at any point, and the technical level buttons change how much detail is shown.",
    "Answer the questions, then follow the installation one step at a time. You can return to earlier steps and change the technical level at any time.",
  ),
  howTitle: lt(
    "How this guide works and what each part does for you",
    "How the guide works and how to move through it",
    "The guide has these stages.",
  ),
  steps: [
    {
      title: lt("Choose the template for your Ojuny system", "Choose your template", "Select a template."),
      body: lt(
        "First, choose the kind of Ojuny system you want. A template is a starting system configuration: a set of files that describe how the system should look and work. The installer copies the template and adapts it for your computer. Cards shown in gray represent projects that are not finished yet. You can still open their guides to read what they plan to do.",
        "Start by choosing the kind of Ojuny system you want. A template is a starting system configuration that the installer copies and adapts for your machine. Gray cards mark unfinished projects, but their guides remain readable.",
        "Select the template that defines the starting configuration for the Ojuny system. Gray cards mark unfinished repositories, although their guides remain available.",
      ),
    },
    {
      title: lt("Choose how you want to install Ojuny", "Choose an install method", "Pick a method."),
      body: lt(
        "Next, choose how you want to install it. Attended ISO builds a disk image that you copy to a USB stick; you then start the target computer from that stick and answer the installer questions on screen. Unattended ISO builds a USB stick that installs the system by itself without questions. nix-connect installs the system over your local network from another computer. liveIMG creates a USB stick that runs Ojuny directly and keeps your files on the stick. The next screen explains each method and what you need for it.",
        "Choose an installation method. Attended ISO installs interactively from a USB stick, Unattended ISO installs without prompts from a prepared USB stick, nix-connect installs over the local network from another computer, and liveIMG creates a persistent USB system. The next screen explains each method and its prerequisites.",
        "Select the installation method: Attended ISO runs an interactive installer from USB, Unattended ISO installs without prompts, nix-connect installs over the LAN from another computer, and liveIMG creates a persistent USB system.",
      ),
    },
    {
      title: lt("Answer the follow-up question about your installer", "Answer the follow-up questions", "Answer the follow-up prompt."),
      body: lt(
        "If you choose Attended ISO and your template has its own installer, the guide asks which ISO variant to download. If your template does not have its own installer, the guide asks you to choose an installer instead. The Minimal terminal installer is recommended: it uses text menus on a black screen. You can also choose the mainline graphical installer, which uses windows and a mouse. The steps that follow change to match the installer you choose because the disk and partitioning screens differ. All other installation methods go straight to their steps. Each screen asks one question and provides a Continue button.",
        "When you choose Attended ISO, the guide asks for an installer and, when relevant, an ISO variant. If the template has no dedicated installer, the Minimal terminal installer is recommended and the mainline graphical installer is also offered. The following steps adapt to the selected installer because their disk and partitioning screens differ. Other methods skip this question.",
        "Attended ISO asks for an installer and ISO variant. If the template has no dedicated installer, the guide recommends the Minimal terminal installer and also offers the mainline graphical installer; the following disk and partitioning steps match the installer you choose because their screens differ. All other methods proceed directly to their steps.",
      ),
    },
    {
      title: lt("Follow each step, then complete the checklist", "Follow the steps, then the checklist", "Follow the steps and the checklist."),
      body: lt(
        "Each installation step explains one action, lists what you need before you start, and describes what should happen when the action succeeds. After the installation finishes, a checklist covers git, the first system settings, and any tasks that apply to your template. Use the Back and Next buttons to move between steps.",
        "Each step describes the action, what you need, and the expected result. Use the Back and Next buttons to move through the guide. After installation, a checklist covers git, first settings, and template-specific tasks.",
        "Each step gives the required action, its prerequisites, and the expected result. Use Back and Next to navigate, then complete the post-install checklist for git, initial settings, and template-specific tasks.",
      ),
    },
  ],
  noteTitle: lt("The page elements you will see during the installation guide", "Things you will see on the page during the guide", "The page uses the following controls."),
  notes: [
    {
      title: lt("The technical level setting and how it changes the detail in the guide", "The technical level switch and how it changes the guide", "The technical level control sets the detail shown."),
      body: lt(
        "The technical level switch changes how much detail the guide shows. Every level shows the same steps and the same commands; only the wording of the explanations changes. Low uses plain language, explains every term, including NixOS, the operating system that Ojuny is built on, Nix flakes, the configuration format it uses, and disk images, files that contain a complete disk or system, and names each screen and control. Medium is shorter and explains technical terms briefly. High uses concise full sentences for people who already know NixOS, Nix flakes, and disk images. The switch starts at Low. You can change it at any time, and the guide keeps your place.",
        "The technical level switch starts at Low and changes only the wording, not the steps or the commands. Every level shows the same instructions, screenshots, and commands. Low uses plain language, explains terms, and names each control, Medium explains technical terms briefly in a little less detail, and High uses concise full sentences for readers who already know NixOS, Nix flakes, and disk images. You can switch levels at any time without losing your place.",
        "The technical level control changes only the wording; every level shows the same steps and commands. Low explains terminology, Medium adds brief technical explanations, and High uses concise full sentences that assume familiarity with NixOS, Nix flakes, and disk images. You can switch levels at any time without losing your place.",
      ),
    },
    {
      title: lt("Media Creator and the direct commands option in each step", "Media Creator and the direct commands option", "Use Media Creator or direct commands."),
      body: lt(
        "Most steps use the Ojuny Media Creator application because it provides a simple window for building and writing USB media. Each step also offers a Direct commands option for people who prefer to type the equivalent commands themselves in a terminal, which is a text window where commands are entered.",
        "Most steps use Media Creator, the Ojuny application for building and writing USB media. The Direct commands option shows the equivalent terminal commands.",
        "Steps use Media Creator by default. The Direct commands option shows the equivalent terminal commands.",
      ),
    },
    {
      title: lt("Screenshots and picture placeholders that appear with each step", "Screenshots and picture placeholders in each step", "Each step has a picture and a placeholder."),
      body: lt(
        "Every step includes a picture and a marked area for a screenshot. The markers describe the screenshot that will be placed in that area later. These areas are placeholders for real screenshots and are not buttons or controls.",
        "Every step includes a graphic and a placeholder marker describing the screenshot that will appear there later.",
        "Each step includes a graphic and a marked screenshot placeholder that describes the image to be added later.",
      ),
    },
    {
      title: lt("Going back to an earlier step and starting over", "Going back steps and starting over", "Use the navigation controls."),
      body: lt(
        "Back returns to the previous step or question. Start over clears all your answers and returns to the first question. The How this guide works control returns you to this page at any time.",
        "Back returns to the previous step or question. Start over clears your answers and returns to the first question. The How this guide works control returns you to this page.",
        "Back returns to the previous step or question, Start over clears your answers, and the How this guide works control returns to this page.",
      ),
    },
  ],
};

export type TemplateState = "ready" | "in-progress" | "planned";

export interface TemplateEntry {
  id: string;
  label: string;
  shortName: string;
  repo: string;
  flakeRef: string;
  state: TemplateState;
  stateLabel: string;
  dedicatedInstaller?: string;
  supportsLiveImg: boolean;
  summary: LevelText;
  statusNote: LevelText;
  postInstall: string[];
}

export const TEMPLATES: TemplateEntry[] = [
  {
    id: "mainline",
    label: "ojuny-template (mainline)",
    shortName: "Mainline",
    repo: "ojuny-project/ojuny-template",
    flakeRef: "github:ojuny-project/ojuny-template",
    state: "ready",
    stateLabel: "Available",
    dedicatedInstaller: "ojuny-installer",
    supportsLiveImg: true,
    summary: lt(
      "This is the main desktop template for everyday use. It includes MangoWM, the window manager that arranges and controls application windows; the Dux shell, which provides the desktop panel and application menu; the settings application for changing options; and patches, which are optional add-on modules you can choose to install later.",
      "The main Ojuny desktop template. It provides the MangoWM window manager, the Dux shell, a graphical settings menu, and optional patches.",
      "The main desktop template provides the MangoWM window manager, the Dux shell, the settings application, and patches.",
    ),
    statusNote: lt(
      "This template is ready to use. It is the default choice for most people who are not sure which template to pick.",
      "The template is ready to use and is the default choice for most people.",
      "The template is ready to use and is the default choice.",
    ),
    postInstall: ["mainline-desktop", "post-secureboot", "mainline-multiboot"],
  },
  {
    id: "pro",
    label: "ojuny-pro-template (pro)",
    shortName: "Pro",
    repo: "ojuny-project/ojuny-pro-template",
    flakeRef: "github:ojuny-project/ojuny-pro-template",
    state: "planned",
    stateLabel: "Draft only",
    dedicatedInstaller: "ojuny-pro-installer",
    supportsLiveImg: false,
    summary: lt(
      "This is the workplace desktop version. It uses GNOME, a desktop environment that provides a familiar graphical workspace, with three layout presets, a list of reviewed extensions that are allowed to run, and a basic security setup. The template and its installer are still drafts, which means they are designs that are not finished or ready to install yet.",
      "A GNOME workplace desktop template with three layout presets, an allowlist of reviewed extensions, and a security baseline. The template and its installer are still drafts.",
      "The workplace GNOME template provides three layout presets, an allowlist of reviewed extensions, and a security baseline, but it remains a draft.",
    ),
    statusNote: lt(
      "Only a design draft exists right now. This guide describes the intended path, but there is no finished template to install yet.",
      "Only a draft exists right now, so there is no working template to install yet.",
      "The repository contains only a draft, with no installable template yet.",
    ),
    postInstall: ["pro-layouts", "pro-security", "post-secureboot"],
  },
  {
    id: "obunny",
    label: "obunny-template (obunny)",
    shortName: "Obunny",
    repo: "ojuny-project/obunny-template",
    flakeRef: "github:ojuny-project/obunny-template",
    state: "planned",
    stateLabel: "Draft only",
    dedicatedInstaller: "obunny-installer",
    supportsLiveImg: false,
    summary: lt(
      "This is a simple desktop session made for children. It has an app drawer, which is a menu for opening applications, that shows only approved applications, and it includes a small set of applications. The template and its installer have not been built yet.",
      "A simple desktop session for children with an allowlisted app drawer and a small set of applications. The template and installer are not built yet.",
      "This restricted MangoWM session for children provides an allowlisted app drawer, but the template and installer are not implemented yet.",
    ),
    statusNote: lt(
      "The template repository and the installer repository currently contain only README files. A README is a document that explains the project. The desktop module that provides the child-friendly session exists in a separate repository.",
      "The template and installer repositories currently contain only README files; the desktop module is kept in a separate repository.",
      "The template and installer repositories contain only README files at this time; the desktop module is maintained separately.",
    ),
    postInstall: ["obunny-apps"],
  },
  {
    id: "minimal",
    label: "ojuny-minimal-template (minimal)",
    shortName: "Minimal",
    repo: "ojuny-project/ojuny-minimal-template",
    flakeRef: "github:ojuny-project/ojuny-minimal-template",
    state: "ready",
    stateLabel: "Available",
    dedicatedInstaller: "ojuny-minimal-installer",
    supportsLiveImg: false,
    summary: lt(
      "This is a bare starting template with a text login screen and no desktop or settings application. It is meant to be used as a base that you build on, and it installs with the text-only terminal installer.",
      "The smallest template. It starts at a text login with no desktop or settings application, is intended as a base to build on, and installs with the terminal installer.",
      "This minimal template boots to a console login, provides a bare module tree, and installs with the terminal installer.",
    ),
    statusNote: lt(
      "This template and its Minimal terminal installer are ready to use now.",
      "This template is ready to use with the terminal installer.",
      "The template is ready to use.",
    ),
    postInstall: ["minimal-console"],
  },
  {
    id: "console",
    label: "ojuny-console-template (console)",
    shortName: "Console",
    repo: "ojuny-project/ojuny-console-template",
    flakeRef: "github:ojuny-project/ojuny-console-template",
    state: "ready",
    stateLabel: "Available",
    dedicatedInstaller: "ojuny-console-installer",
    supportsLiveImg: true,
    summary: lt(
      "This template turns the computer into a living-room game console that starts directly into Steam Big Picture, a full-screen interface for games. It supports game controllers, remote input from a phone, casting from phones or computers, and live images, which are systems that run from a USB stick. The template is valid and ready to use, but its dedicated installer is still a draft. Because of that, this guide uses the standard installers for it.",
      "A living-room console template that runs gamescope, boots directly into Steam Big Picture, and supports controllers, phone remote input, casting, and live images. The template is valid, but its dedicated installer is still a draft, so the standard installers are used.",
      "This gamescope console template boots directly into Steam Big Picture and supports controllers, KDE Connect, casting, and liveimg-base; its dedicated installer is still a draft.",
    ),
    statusNote: lt(
      "This is a valid template that you can install today. Its dedicated installer is still a draft, so use a standard installer and select this template as a custom template for Attended ISO or Unattended ISO, or choose Console in the live image wizard.",
      "The template is valid and supports liveIMG, but its dedicated installer is a draft. Use a standard installer as a custom template, or choose Console in the live image wizard.",
      "The template includes liveimg-base, but no dedicated installer exists yet.",
    ),
    postInstall: ["console-steam", "console-controllers", "console-management", "console-casting"],
  },
  {
    id: "home-server",
    label: "ojuny-home-server-template (home server)",
    shortName: "Home Server",
    repo: "ojuny-project/ojuny-home-server-template",
    flakeRef: "github:ojuny-project/ojuny-home-server-template",
    state: "ready",
    stateLabel: "Available",
    dedicatedInstaller: "ojuny-home-server-installer",
    supportsLiveImg: false,
    summary: lt(
      "A home server for storing and sharing files and running services in your home. It includes a web control panel, DNS for local network names, a reverse proxy that directs network requests to the right service, shared folders, backups, and many optional services. The template is valid, but its dedicated installer is still a draft, so this guide uses the standard installers for it.",
      "A headless home server template with a web control panel, DNS through dnsmasq, a Caddy reverse proxy, shared storage, backups, and optional services. The template is valid, but its dedicated installer is still a draft, so the standard installers are used.",
      "This headless home server template provides a web panel, dnsmasq, Caddy, LDAP, storage, backups, and optional services, but its dedicated installer is still a draft.",
    ),
    statusNote: lt(
      "This is a valid template. Its dedicated installer is still a draft, so use a standard installer and select this template as a custom template.",
      "The template is valid, but its dedicated installer is a draft, so use a standard installer as a custom template.",
      "The template is available, but it has no dedicated installer yet.",
    ),
    postInstall: ["home-server-panel", "home-server-services", "home-server-nextcloud"],
  },
  {
    id: "modular-server",
    label: "ojuny-modular-server (modular server)",
    shortName: "Modular Server",
    repo: "ojuny-project/ojuny-modular-server",
    flakeRef: "github:ojuny-project/ojuny-modular-server",
    state: "ready",
    stateLabel: "Available",
    supportsLiveImg: false,
    summary: lt(
      "A server without a graphical desktop, similar to Home Server, where you add services from a list of modules. A module is a packaged piece of configuration that adds a service. The template is valid and has no dedicated installer, so this guide uses the standard installers for it.",
      "A headless server template like Home Server where services are installed from module repositories. It is valid and has no dedicated installer, so the standard installers are used.",
      "This modular server builds on Home Server and installs services from the server-modules registry, and it has no dedicated installer.",
    ),
    statusNote: lt(
      "This is a valid template. It has no dedicated installer, so a standard installer installs it as a custom template.",
      "The template is valid but has no dedicated installer, so use a standard installer as a custom template.",
      "The template is available, but it has no dedicated installer.",
    ),
    postInstall: ["modular-panel", "modular-modules"],
  },
  {
    id: "fleet",
    label: "ojuny-fleet-controller (fleet)",
    shortName: "Fleet",
    repo: "ojuny-project/ojuny-fleet-controller",
    flakeRef: "github:ojuny-project/ojuny-fleet-controller",
    state: "planned",
    stateLabel: "Draft only",
    supportsLiveImg: false,
    summary: lt(
      "A central control server for managing many Ojuny computers. The plan includes a web manager, a VPN for private network connections, a local package cache, storage, and a template for the computers it manages. Only design drafts exist right now, which means the project is still being planned and has not been built.",
      "A planned fleet control server with a web manager, VPN, cache, storage, and an endpoint template. Only design drafts exist so far.",
      "This planned fleet controller would provide a manager, VPN, cache, storage, and endpoint template, but only design drafts exist.",
    ),
    statusNote: lt(
      "The Fleet repositories only contain design drafts. There is no controller to install yet.",
      "The repository contains only design drafts, so there is no controller to install yet.",
      "The repository contains only design drafts, and no controller is implemented yet.",
    ),
    postInstall: ["fleet-status"],
  },
  {
    id: "ci-server",
    label: "ojuny-ci-server (CI server)",
    shortName: "CI Server",
    repo: "ojuny-project/ojuny-ci-server",
    flakeRef: "github:ojuny-project/ojuny-ci-server",
    state: "ready",
    stateLabel: "Available",
    supportsLiveImg: false,
    summary: lt(
      "A self-hosted build server that you run yourself. It includes Hydra, a system that builds and tests software; a local network cache that shares downloaded packages; a web settings page; and remote management. It is implemented and maintained, and it has no dedicated installer, so the standard installers can install it as a custom template.",
      "A maintained self-hosted CI server template with Hydra, a LAN cache, a web settings page, and nix-connect. It has no dedicated installer, so the standard installers install it as a custom template.",
      "This maintained CI server template provides Hydra, a builder, nix-cache-discovery, nix-web-gui, and nix-connect, and it has no dedicated installer.",
    ),
    statusNote: lt(
      "This server is implemented and kept in maintenance. Use a standard installer with this template as a custom template, or use the direct setup application on an existing NixOS system.",
      "The server is implemented and maintained. Install it as a custom template with a standard installer, or use the direct setup application on an existing NixOS system.",
      "The template is implemented and maintained, but it has no dedicated installer.",
    ),
    postInstall: ["ci-settings", "ci-first-boot"],
  },
  {
    id: "pentest-server",
    label: "ojuny-pentest-server (pentest server)",
    shortName: "Pentest Server",
    repo: "ojuny-project/ojuny-pentest-server",
    flakeRef: "github:ojuny-project/ojuny-pentest-server",
    state: "planned",
    stateLabel: "Draft only",
    supportsLiveImg: false,
    summary: lt(
      "An isolated security testing lab that starts a test system, runs testing tools, and writes findings for a person to review. It is still a design draft and has no code yet.",
      "A planned isolated security testing lab that runs tools and writes findings for a person to review. It is still a design draft with no code yet.",
      "This planned penetration testing lab would include a controller, an AI VM, a tool runner, and a target VM, but it remains a draft.",
    ),
    statusNote: lt(
      "Only a design draft exists for the pentest server right now. The lab itself is not implemented yet.",
      "The pentest server repository contains only a design draft, and the lab is not implemented yet.",
      "The repository contains only a draft, and the lab is not implemented.",
    ),
    postInstall: ["pentest-status"],
  },
  {
    id: "cluster",
    label: "ojuny-cluster (cluster)",
    shortName: "Cluster",
    repo: "ojuny-project/ojuny-cluster",
    flakeRef: "github:ojuny-project/ojuny-cluster",
    state: "ready",
    stateLabel: "Available",
    supportsLiveImg: false,
    summary: lt(
      "A group of servers managed together from one configuration file called a flake. It includes master and worker nodes, Docker Swarm for managing containers, a VPN overlay that connects the machines privately, secret management, and a web editor. The template is valid and has no dedicated installer, so this guide uses the standard installers for it.",
      "A multi-node server cluster template with master and worker roles, Docker Swarm, a WireGuard VPN overlay, SOPS secrets, deploy-rs, and a web GUI. It has no dedicated installer, so the standard installers are used.",
      "This cluster flake defines master and node roles with Swarm, a WireGuard overlay, SOPS secrets, and deploy-rs, and it has no dedicated installer.",
    ),
    statusNote: lt(
      "This is a valid template. It has no dedicated installer, so the standard installers install it as a custom template.",
      "The template is valid but has no dedicated installer, so use a standard installer as a custom template.",
      "The template is available, but it has no dedicated installer.",
    ),
    postInstall: ["cluster-nodes", "cluster-gui", "cluster-secrets"],
  },
  {
    id: "custom",
    label: "custom (bring your own template)",
    shortName: "Custom",
    repo: "",
    flakeRef: "github:your-name/your-template",
    state: "ready",
    stateLabel: "Your repository",
    supportsLiveImg: true,
    summary: lt(
      "Use your own Ojuny template, or a copy of one of the listed templates that you have modified. Your template must follow the Ojuny template module contract, which is the set of required pieces a template must provide, and it must provide the live image module for liveIMG.",
      "Use your own Ojuny template or a fork of one of the listed templates. It must follow the Ojuny template module contract and provide the liveimg-base module for liveIMG.",
      "This is your own template flake; it must follow the template module contract and provide liveimg-base for liveIMG.",
    ),
    statusNote: lt(
      "Keep the web address of your template repository nearby. You will paste it during the installation.",
      "Keep your template repository URL nearby, because you will paste it during installation.",
      "Prepare the template flake URL and repository details before continuing.",
    ),
    postInstall: ["custom-docs"],
  },
];

export interface IsoVariant {
  id: string;
  label: string;
  shortLabel: string;
  output: string;
  summary: LevelText;
}

export interface InstallerEntry {
  id: string;
  label: string;
  shortLabel: string;
  style: "graphical" | "terminal";
  implemented: boolean;
  repo: string;
  bundledTemplateId?: string;
  summary: LevelText;
  variants: IsoVariant[];
}

export const INSTALLERS: InstallerEntry[] = [
  {
    id: "ojuny-installer",
    label: "Ojuny graphical installer",
    shortLabel: "Graphical installer",
    style: "graphical",
    implemented: true,
    repo: "github:ojuny-project/ojuny-installer",
    bundledTemplateId: "mainline",
    summary: lt(
      "The main graphical installer. It uses the Calamares installer program, which shows windows with buttons and text fields that you use with a mouse and keyboard. It can install either the mainline template that is included in the installer or a custom template repository.",
      "The Calamares graphical installer uses windows and a mouse to install either the bundled mainline template or a custom template repository.",
      "The Calamares graphical installer installs either the bundled mainline template or a custom template repository.",
    ),
    variants: [
      {
        id: "normal",
        label: "Normal (online)",
        shortLabel: "Normal",
        output: "ojuny-iso",
        summary: lt(
          "The normal online installer. The ISO image includes pre-built copies of Ojuny packages that are not in the public cache, so the installation can download the rest from the internet without building them. Building packages means compiling software from source on your computer, which takes time. This image is larger than Discovery.",
          "The online ISO with prebuilt Ojuny packages that are not in the public cache; the remaining packages are downloaded from the internet. It is larger than Discovery.",
          "This online ISO includes prebuilt packages outside the public cache and is larger than Discovery.",
        ),
      },
      {
        id: "discovery",
        label: "Discovery (local cache)",
        shortLabel: "Discovery",
        output: "ojuny-iso-discovery",
        summary: lt(
          "A smaller online installer. It leaves out the pre-built Ojuny packages that are not in the public cache. It is only recommended if you already have another Ojuny device running nix-cache-discovery on the same network. That device can serve those packages to the installer. Without that device, the installation falls back to the public cache or builds the packages itself, which can be much slower.",
          "A smaller online ISO that omits prebuilt packages not in the public cache. It is recommended only when another device on the local network runs nix-cache-discovery to serve them; otherwise the install can build those packages and take much longer.",
          "This smaller online ISO omits prebuilt packages outside the public cache. Use it only when an existing nix-cache-discovery peer is available on the LAN; otherwise those packages are built locally.",
        ),
      },
      {
        id: "offline",
        label: "Offline (full system)",
        shortLabel: "Offline",
        output: "ojuny-iso-offline",
        summary: lt(
          "The largest download. It contains the full default system inside the USB stick image, so a normal installation can work without an internet connection at all, although unusual hardware and patches may still need one.",
          "The offline full-system ISO carries the default system, so a normal installation works without a network connection, although unusual hardware and patches may still need one.",
          "The offline ISO includes the full default system, but some hardware and patches may still need the network.",
        ),
      },
    ],
  },
  {
    id: "ojuny-minimal-installer",
    label: "Minimal terminal installer",
    shortLabel: "Terminal installer",
    style: "terminal",
    implemented: true,
    repo: "github:ojuny-project/ojuny-minimal-installer",
    bundledTemplateId: "minimal",
    summary: lt(
      "A small installer that uses only text on a black screen. It has no desktop, starts in a text console, which is a text-only screen, and installs either the Minimal template included in the installer or a custom template repository URL.",
      "The console text interface installer has no desktop and runs text screens on a console to install either the bundled Minimal template or a custom repository URL.",
      "The console TUI installer runs on x86_64 and installs either the embedded Minimal template or a custom flake URL.",
    ),
    variants: [
      {
        id: "normal",
        label: "Normal (online)",
        shortLabel: "Normal",
        output: "ojuny-minimal-iso",
        summary: lt(
          "A small text-only installer image that needs an internet connection during installation.",
          "The online console ISO needs network access during installation.",
          "The online minimal ISO needs network access.",
        ),
      },
      {
        id: "discovery",
        label: "Discovery (local cache)",
        shortLabel: "Discovery",
        output: "ojuny-minimal-iso-discovery",
        summary: lt(
          "A text-only installer image that uses Ojuny cache computers on your local network before falling back to the public cache. Use it only when you already have another device running nix-cache-discovery on the same network.",
          "A Discovery console ISO that uses nix-cache-discovery peers with public cache fallback. It is recommended only when an existing device on the local network runs nix-cache-discovery.",
          "This Discovery minimal ISO uses nix-cache-discovery peers with public cache fallback and requires an existing LAN cache peer.",
        ),
      },
    ],
  },
  {
    id: "ojuny-pro-installer",
    label: "Pro installer",
    shortLabel: "Pro installer",
    style: "graphical",
    implemented: false,
    repo: "github:ojuny-project/ojuny-pro-installer",
    bundledTemplateId: "pro",
    summary: lt(
      "The Pro installer is still being planned. It has not been built yet.",
      "The Pro installer is planned but has not been built yet.",
      "The Pro installer is planned and not implemented.",
    ),
    variants: [],
  },
  {
    id: "ojuny-console-installer",
    label: "Console installer",
    shortLabel: "Console installer",
    style: "graphical",
    implemented: false,
    repo: "github:ojuny-project/ojuny-console-installer",
    bundledTemplateId: "console",
    summary: lt(
      "The Console installer is still being planned. It has not been built yet.",
      "The Console installer is planned but has not been built yet.",
      "The Console installer is planned and not implemented.",
    ),
    variants: [],
  },
  {
    id: "obunny-installer",
    label: "Obunny installer",
    shortLabel: "Obunny installer",
    style: "graphical",
    implemented: false,
    repo: "github:ojuny-project/obunny-installer",
    bundledTemplateId: "obunny",
    summary: lt(
      "The Obunny installer is still being planned. It has not been built yet.",
      "The Obunny installer is planned but has not been built yet.",
      "The Obunny installer is planned and not implemented.",
    ),
    variants: [],
  },
  {
    id: "ojuny-home-server-installer",
    label: "Home Server installer",
    shortLabel: "Home Server installer",
    style: "graphical",
    implemented: false,
    repo: "github:ojuny-project/ojuny-home-server-installer",
    bundledTemplateId: "home-server",
    summary: lt(
      "The Home Server installer is still being planned. It has not been built yet.",
      "The Home Server installer is planned but has not been built yet.",
      "The Home Server installer is planned and not implemented.",
    ),
    variants: [],
  },
];

export type MethodId = "attended" | "unattended" | "nix-connect" | "liveimg";

export interface InstallMethod {
  id: MethodId;
  label: string;
  graphic: GraphicKind;
  tagline: LevelText;
  summary: LevelText;
}

export const METHODS: InstallMethod[] = [
  {
    id: "attended",
    label: "Attended ISO",
    graphic: "iso",
    tagline: lt("Make a USB stick and answer the installer questions on screen.", "Boot a USB stick and answer the installer questions.", "Run an interactive installer ISO from a USB stick."),
    summary: lt(
      "Best for a new computer or a fresh installation. You build a USB stick, start the computer from it, and follow the screens. You choose the template inside the installer. If your template has its own installer, the guide uses it. If it does not, the guide recommends the Minimal terminal installer and also offers the mainline graphical installer, with different disk guidance for each. Inside the installer, choose Custom to install your template.",
      "Attended ISO installs from a USB stick while the installer asks questions on screen. You choose the template inside the installer. If the template has no dedicated installer, use the recommended Minimal terminal installer with text prompts or the mainline graphical installer with Calamares windows; the disk guidance follows your choice.",
      "Attended ISO installs interactively from a USB stick and selects the template inside the installer. Use the dedicated installer when one exists; otherwise select the recommended Minimal terminal installer or the mainline graphical installer, and the following disk steps match the installer type.",
    ),
  },
  {
    id: "unattended",
    label: "Unattended ISO",
    graphic: "wizard",
    tagline: lt("Build a USB stick that installs the system by itself without questions.", "Build an ISO that wipes the target disk and installs without prompts.", "Build a preloaded unattended installer ISO."),
    summary: lt(
      "Best when you want the same installation repeated on more than one computer, or when you are setting up a server without touching a keyboard. You fill in a form, choose the base template, build a USB stick, start the target computer from it, and the installation runs by itself. Unattended always uses the mainline Ojuny installer and passes your chosen template to it, so every template, including servers, works from the same wizard.",
      "The unattended ISO bakes the settings and template into the image, then wipes the target disk during boot without prompts. It always uses the mainline installer with the selected template override, so desktops and servers use the same wizard.",
      "The unattended ISO bakes the settings and template into the image and wipes the target disk without prompts. It always uses the mainline installer with the selected template override.",
    ),
  },
  {
    id: "nix-connect",
    label: "nix-connect",
    graphic: "network",
    tagline: lt("Let another computer on your local network run the installation and watch its progress.", "Manage installations over your local network from another computer with nix-connect.", "Run a LAN-managed remote installation through nix-connect."),
    summary: lt(
      "Best when the target computer is hard to reach physically, or when you already use nix-connect. You build a small live USB target image, start the target computer from it, pair the target with your main computer, and run the installation from your main computer. A live image is a system that runs from the USB stick without installing to the internal disk yet. The target keeps its connection after installation.",
      "nix-connect runs the installation from an administrator computer over the local network. Boot a small deploy target USB image on the target, let nix-connect discover it, pair it, and deploy from the CLI, TUI, or GUI.",
      "nix-connect manages the installation from an administrator computer over the LAN using a deploy target ISO, the daemon, and the CLI, TUI, or GUI.",
    ),
  },
  {
    id: "liveimg",
    label: "liveIMG",
    graphic: "liveimg",
    tagline: lt("Make a USB stick that runs Ojuny and keeps your files on the stick.", "Build a persistent USB system with a separate home partition.", "Build a persistent USB image with ojuny-liveimg."),
    summary: lt(
      "Best when you want to carry Ojuny around with you or try it without changing a disk inside the computer. The USB stick runs the system and keeps your files on a separate home partition. A partition is a named section of a disk. Mainline and Console support this method today. Custom templates can also support it if they provide the live image module.",
      "The persistent USB image runs the system from a USB stick and keeps /home on a separate partition that survives operating system updates. Mainline and Console support it, and custom templates must provide the liveimg-base module.",
      "The persistent USB image runs from the stick and keeps /home on a separate partition. Mainline and Console support it, and custom templates must provide flake.modules.nixos.liveimg-base.",
    ),
  },
];

export function templateById(id: string): TemplateEntry | undefined {
  return TEMPLATES.find((template) => template.id === id);
}

export function installerById(id: string): InstallerEntry | undefined {
  return INSTALLERS.find((installer) => installer.id === id);
}

export function dedicatedInstaller(template: TemplateEntry): InstallerEntry | undefined {
  if (!template.dedicatedInstaller) return undefined;
  const installer = installerById(template.dedicatedInstaller);
  return installer?.implemented ? installer : undefined;
}

export function plannedInstaller(template: TemplateEntry): InstallerEntry | undefined {
  if (!template.dedicatedInstaller) return undefined;
  const installer = installerById(template.dedicatedInstaller);
  return installer && !installer.implemented ? installer : undefined;
}

export function selectableInstallers(template: TemplateEntry): InstallerEntry[] {
  const dedicated = dedicatedInstaller(template);
  if (dedicated) return [dedicated];
  const minimal = installerById("ojuny-minimal-installer");
  return INSTALLERS.filter((installer) => installer.implemented && installer.id !== minimal?.id).reduce(
    (list, installer) => [...list, installer],
    minimal ? [minimal] : [],
  );
}

export function defaultInstaller(template: TemplateEntry): InstallerEntry {
  return dedicatedInstaller(template) ?? (installerById("ojuny-minimal-installer") as InstallerEntry);
}

export function recommendedFallbackInstaller(template: TemplateEntry): InstallerEntry | undefined {
  if (dedicatedInstaller(template)) return undefined;
  return installerById("ojuny-minimal-installer");
}

export function variantsFor(installer: InstallerEntry): IsoVariant[] {
  return installer.variants;
}

export function defaultVariant(installer: InstallerEntry): IsoVariant | undefined {
  return installer.variants[0];
}

export function methodAvailability(
  template: TemplateEntry,
  method: InstallMethod,
): { available: boolean; reason?: LevelText } {
  if (method.id === "liveimg" && !template.supportsLiveImg) {
    return {
      available: false,
      reason: lt(
        "This template does not provide the live image module yet, so liveIMG cannot build it.",
        "Template lacks flake.modules.nixos.liveimg-base.",
        "The template does not provide the flake.modules.nixos.liveimg-base module required by liveIMG.",
      ),
    };
  }
  return { available: true };
}

export const ATTENDED_ISO_INTRO: LevelText = lt(
  "An ISO is a disk image, which is a single file that contains a complete bootable system. You copy the ISO to a USB stick. A template with its own installer uses that installer. If your template has no installer of its own, choose the Minimal terminal installer, which is recommended, or the mainline graphical installer. The installer you choose changes the guidance that follows because the mainline graphical installer partitions disks in a windowed application with a mouse, while the Minimal terminal installer asks the same disk questions in a full-screen text menu. Inside the installer, choose Custom to install your template.",
  "A template with a dedicated installer uses that installer. Otherwise choose the recommended Minimal terminal installer, which uses text menus, or the mainline graphical installer, which uses a windowed Calamares interface. The disk guidance that follows matches your choice. Inside the installer, choose Custom to install your template.",
  "Use the dedicated installer when the template has one; otherwise select the recommended Minimal terminal installer or the mainline graphical installer, and the disk guidance that follows will match that installer. Choose Custom inside the installer to install the template.",
);

export const RECOMMENDED_FALLBACK: LevelText = lt(
  "This template has no install ISO of its own, so either available installer can install it. The Minimal terminal installer is recommended because it is smaller and its prompts are fixed and predictable. The mainline graphical installer also works; choose it if you prefer to use a mouse and windows. The steps and screenshots in this guide change to match your choice.",
  "This template has no dedicated ISO, so the Minimal terminal installer is recommended and the mainline graphical installer also works. The steps and screenshots follow your choice.",
  "This template has no dedicated ISO. Either installer can install it, and the guidance that follows matches your choice.",
);

export const PREPARE_STEP: FlowStep = {
  id: "prepare",
  title: lt("Prepare your tools before you start the installation", "Prepare the tools you will use for the build", "Prepare the build host."),
  body: lt(
    "Do this once before the installation steps. Choose Media Creator or the Direct commands option for this guide, then follow the matching option in this step. The next installation step assumes this tool is ready.",
    "Set up the tool you will use for the rest of the guide: Media Creator, or Nix with flakes for direct commands.",
    "Prepare Media Creator or a Nix host with flakes enabled before continuing.",
  ),
  media: lt(
    "Start Media Creator in one of two ways. Pick the option that matches your computer.",
    "Start Media Creator and choose one of the two options.",
    "Choose the AppImage or nix run.",
  ),
  options: [
    {
      id: "appimage",
      title: lt("Option A: Download and run the AppImage file", "Option A: AppImage download", "Use the AppImage."),
      body: lt(
        "Choose this option if Nix is not installed on your computer. The AppImage is a single file that contains its own Nix runtime, so you do not need to install Nix separately.",
        "Choose this if Nix is not installed on your computer; the AppImage includes its own Nix runtime.",
        "Download the AppImage if Nix is not installed; it includes its own Nix runtime.",
      ),
      actions: [
        lt(
          "Open the downloads page and download the Media Creator AppImage for your computer architecture. Architecture means the type of processor, such as x86_64.",
          "Download the Media Creator AppImage for your architecture from the downloads page.",
          "Download the Media Creator AppImage for your architecture.",
        ),
        lt(
          "Open the folder on your computer that contains the file you downloaded.",
          "Open the folder where the AppImage file was downloaded.",
          "Open the folder that contains the AppImage.",
        ),
        lt(
          "Run the two commands shown below, or double-click the downloaded AppImage file to start it.",
          "Run the two commands shown below, or double-click the AppImage file.",
          "Run the two commands below, or double-click the file.",
        ),
      ],
      href: "{{base}}downloads/",
      linkLabel: lt("Open the downloads page to find the AppImage", "Open the Media Creator downloads page", "Open the downloads page."),
      commands: [
        "chmod +x ./ojuny-media-creator-*.AppImage",
        "./ojuny-media-creator-*.AppImage",
      ],
    },
    {
      id: "nix-run",
      title: lt("Option B: Start Media Creator with nix run", "Option B: Nix run command", "Use nix run."),
      body: lt(
        "Choose this option if Nix with flakes is already installed on your computer. Nix is a package manager, and flakes are its reproducible configuration format.",
        "Choose this option when Nix with flakes is already installed on your computer.",
        "Use this option when Nix with flakes is already installed.",
      ),
      actions: [
        lt("Open a terminal, which is a text window where you type commands.", "Open a terminal on your computer.", "Open a terminal."),
        lt("Run the command shown below to open Media Creator on your computer.", "Run the command below to start Media Creator.", "Run the command below."),
      ],
      commands: ["nix run github:ojuny-project/ojuny-media-creator"],
    },
  ],
  direct: lt(
    "The nix-command and flakes features are options inside Nix that this guide needs. Set them up by running the commands below in order.",
    "Set up Nix with the nix-command and flakes features. Run the commands below in order.",
    "Set up Nix with the nix-command and flakes features using the commands below.",
  ),
  directActions: [
    lt(
      "Run the version check. If it prints a version number, Nix is already installed and you can skip the installer command.",
      "Run the version check; skip the installer command if a version prints.",
      "Check the version and skip the installer if one is reported.",
    ),
    lt(
      "If Nix is missing, run the installer command and follow the instructions shown on screen.",
      "If Nix is missing, run the installer command.",
      "Install Nix if it is missing.",
    ),
    lt(
      "Run the commands that create the Nix configuration folder and turn on flakes support.",
      "Run the commands that create the configuration folder and enable flakes.",
      "Create the config directory and enable flakes.",
    ),
    lt(
      "Close and reopen the terminal so the new settings take effect.",
      "Close and reopen the terminal window.",
      "Reopen the terminal.",
    ),
  ],
  commands: [
    "nix --version",
    "sh <(curl -L https://nixos.org/nix/install) --daemon",
    "mkdir -p ~/.config/nix",
    "printf 'experimental-features = nix-command flakes\\n' >> ~/.config/nix/nix.conf",
  ],
  needs: lt(
    "You need a computer with a terminal and an internet connection, and either one of the Media Creator options or permission to install Nix. You also need an 8 GB USB stick for the build step.",
    "A build computer with a terminal and network access, and either the Media Creator AppImage or Nix with flakes.",
    "A build host with a terminal, network access, and either the Media Creator AppImage or Nix with flakes.",
  ),
  outcome: lt(
    "Media Creator is open, or Nix with flakes is ready in a new terminal window. The next step assumes this is done.",
    "Media Creator is open, or Nix with flakes is ready in a new terminal.",
    "Media Creator is open, or Nix with flakes is ready.",
  ),
  mediaWarning: lt(
    "Choose only one option. Do not install Nix for the AppImage option because the AppImage carries its own Nix runtime.",
    "Choose only one option; the AppImage needs no Nix.",
    "Choose one option; the AppImage needs no Nix.",
  ),
  directWarning: lt(
    "Install Nix only if the version check fails. Close and reopen the terminal after you change the flakes setting.",
    "Install Nix only if the version check fails, and reopen the terminal after enabling flakes.",
    "Install Nix only if it is missing, and reopen the terminal.",
  ),
  screenshot: "Media Creator window open, or terminal showing the Nix and flakes setup output",
  extraScreenshots: ["Downloads page showing the Media Creator AppImage release link"],
  graphic: "build",
};

export const FLOWS: Record<FlowId, FlowDefinition> = {
  "attended-calamares": {
    id: "attended-calamares",
    title: lt("Attended install with the graphical installer", "Attended install with the graphical installer", "Attended Calamares install"),
    summary: lt(
      "You will build one USB stick, boot the target computer, answer the installer screens, and reboot into Ojuny.",
      "Build a USB stick, boot it, follow Calamares, reboot.",
      "Build attended ISO, boot, complete Calamares, reboot.",
    ),
    steps: [
      PREPARE_STEP,
      {
        id: "build",
        title: lt("Build the installer image", "Build the installer image", "Build installer ISO"),
        body: lt(
          "Build the installer image, then continue to write it to the USB stick.",
          "Build {{isoChoiceName}}, then write it to USB in the next step.",
          "Build {{isoChoiceName}}.",
        ),
        media: lt(
          "Use Media Creator to build {{isoChoiceName}}.",
          "In Media Creator, build {{isoChoiceName}}.",
          "Build {{isoChoiceName}} in Media Creator.",
        ),
        mediaActions: [
          lt("Click the Attended tile.", "Click Attended.", "Attended."),
          lt("Choose {{isoChoiceName}}.", "Choose {{isoChoiceName}}.", "Choose {{isoChoiceName}}."),
          lt(
            "Press Build and wait until the image appears in the Write list.",
            "Press Build and wait for the image in Write.",
            "Build; wait for Write entry.",
          ),
        ],
        direct: lt(
          "Run the build command below. Skip it if the ISO is already built.",
          "Run the build command below; skip if already built.",
          "Run build; skip if built.",
        ),
        commands: ["nix build {{isoRef}}"],
        needs: lt(
          "The prepared build computer from the previous step, network access for the build, and space for the ISO file.",
          "Prepared build computer, network access, and space for the ISO.",
          "Prepared build host, network, ISO disk space.",
        ),
        outcome: lt(
          "The installer image is built and listed in the Media Creator Write section, or written under result/iso/ for direct commands.",
          "Installer image built and ready to write.",
          "ISO artifact built and ready to write.",
        ),
        screenshot: "Media Creator Attended tab with the installer and variant selected and the Build button visible",
        extraScreenshots: ["Media Creator build log or Write list showing the finished installer image"],
        graphic: "build",
      },
      {
        id: "write",
        title: lt("Write the installer to the USB stick", "Write the installer to the USB stick", "Write installer USB"),
        body: lt(
          "Write the built image to the USB stick.",
          "Write the built installer image to the USB whole disk.",
          "Write the image to USB.",
        ),
        media: lt(
          "Use the Write section in Media Creator.",
          "Use the Media Creator Write section.",
          "Media Creator Write.",
        ),
        mediaActions: [
          lt("Select the new installer image in Write.", "Select the new image in Write.", "Select image in Write."),
          lt("Press Write and choose the USB whole disk.", "Press Write, choose the USB whole disk.", "Write -> USB whole disk."),
          lt("Confirm. This erases the USB stick.", "Confirm. Writing erases the stick.", "Confirm; erases USB."),
        ],
        direct: lt(
          "Run the disk list, then write the ISO to the USB whole disk.",
          "List disks, replace /dev/sdX with the USB whole disk, then write.",
          "lsblk, replace /dev/sdX, dd.",
        ),
        directActions: [
          lt("Run the disk list command below.", "Run the disk list command below.", "Run disk list."),
          lt(
            "Find the USB whole disk, such as /dev/sdb, and use that name in place of /dev/sdX.",
            "Pick the USB whole disk such as /dev/sdb and replace /dev/sdX.",
            "Replace /dev/sdX with the USB whole disk.",
          ),
          lt("Run the write command.", "Run the write command.", "Run dd."),
        ],
        commands: [
          "lsblk -d -o NAME,SIZE,MODEL,TRAN",
          "sudo dd if=result/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
        ],
        needs: lt(
          "An 8 GB USB stick and the built installer image from the previous step.",
          "An 8 GB USB stick and the built installer image.",
          "8 GB USB and built ISO.",
        ),
        outcome: lt(
          "You have one bootable Ojuny USB stick with the installer you chose.",
          "Bootable Ojuny installer USB stick created.",
          "Bootable installer USB ready.",
        ),
        warning: lt(
          "Writing the USB stick erases everything on it. Pick the USB whole disk, not an internal drive and not a partition such as /dev/sdb1.",
          "Writing erases the USB stick. Do not pick an internal drive or a partition.",
          "Writing the USB device erases its contents. Choose the whole disk, not an internal drive or a partition.",
        ),
        screenshot: "Media Creator Write section with the new installer image selected",
        extraScreenshots: ["Media Creator USB device selection or confirmation dialog"],
        graphic: "usb",
      },
      {
        id: "boot",
        title: lt("Boot the target computer from the USB stick", "Boot the target computer from the USB stick", "Boot installer USB"),
        body: lt(
          "Start the target computer from the USB stick.",
          "Boot the target from the installer USB stick.",
          "Boot the installer USB stick.",
        ),
        actions: [
          lt(
            "Plug the USB stick into the target computer and turn it on.",
            "Insert the USB stick and power on the target.",
            "Insert USB; power on.",
          ),
          lt(
            "Press the boot menu key: usually F12, F11, Esc, or F8.",
            "Open the boot menu with F12, F11, Esc, or F8.",
            "Open boot menu.",
          ),
          lt(
            "Choose the USB stick entry that says UEFI.",
            "Choose the UEFI USB entry.",
            "Choose UEFI USB.",
          ),
        ],
        needs: lt(
          "The target computer with power connected, the USB stick, and any firmware password if the computer has one.",
          "The target computer, the USB stick, and any firmware password the computer requires.",
          "You need the target computer, the USB stick, and any firmware password the computer requires.",
        ),
        outcome: lt(
          "The Ojuny installer welcome screen appears. The mainline graphical installer shows the Calamares welcome window; the Minimal terminal installer shows a text Welcome screen on a black console.",
          "The installer welcome screen appears: a Calamares window for the graphical installer or a text console for the terminal installer.",
          "The installer welcome screen appears: Calamares for the graphical installer or a text console for the terminal installer.",
        ),
        warning: lt(
          "If the computer starts its normal system instead, restart and try the boot menu key again. Some firmware also needs Secure Boot turned off to boot the installer USB.",
          "If normal system boots, retry boot menu. Some firmware needs Secure Boot off.",
          "If the normal system starts instead, retry the boot menu key, and disable Secure Boot if the firmware blocks the unsigned installer.",
        ),
        screenshot: "Firmware boot menu with the USB stick entry highlighted",
        graphic: "boot",
      },
      {
        id: "template",
        title: lt("Choose your template in the installer", "Choose your template in the installer", "Template page"),
        body: lt(
          "Choose your template on the Template page. {{templateChoice}}",
          "On the Template page, {{templateChoice}}",
          "Template page: {{templateChoice}}",
        ),
        needs: lt(
          "The template repository URL shown on this page if the installer needs Custom mode, and optionally a branch or access token for a private repository.",
          "The custom template URL, and optionally a branch or access token for a private repository.",
          "You need the custom template URL, and optionally a branch or access token for a private repository.",
        ),
        outcome: lt(
          "The installer knows which template to copy.",
          "Template selected.",
          "The installer now knows which template to copy.",
        ),
        screenshot: "Calamares template page showing bundled and custom choices",
        graphic: "template",
      },
      {
        id: "account",
        title: lt("Set language, keyboard, account, and git", "Set language, keyboard, account, and git", "Locale, account, git origin"),
        body: lt(
          "Set language and keyboard, then create your account and hostname. The git origin page is optional.",
          "Set locale, keyboard, account, password, and hostname. Git origin is optional.",
          "Set locale, keymap, account, password, hostname; optional git origin.",
        ),
        actions: [
          lt("Choose your language and keyboard layout.", "Choose language and keyboard.", "Language and keyboard."),
          lt(
            "Create your account, full name, password, and hostname.",
            "Create account, password, and hostname.",
            "Account and hostname.",
          ),
          lt(
            "Optionally enter your git fork URL, or skip the page.",
            "Optionally enter your git fork URL.",
            "Optional git origin.",
          ),
        ],
        needs: lt(
          "The password you want for your main account, the hostname you want the machine to use, and optionally your fork URL.",
          "The account password, the desired hostname, and optionally the fork URL.",
          "You need the account password, the desired hostname, and optionally the fork URL.",
        ),
        outcome: lt(
          "The installer knows how to create your account, hostname, and git settings.",
          "The installer has the account, hostname, and git origin settings it needs.",
          "The installer has the account, hostname, and git origin settings it needs.",
        ),
        warning: lt(
          "Remember the password. Ojuny keeps users.mutableUsers off by default, so changing it later means editing the configuration and rebuilding rather than using a separate password reset flow.",
          "Remember the password; users.mutableUsers is off by default, so changing it later requires a configuration edit and rebuild.",
          "Remember the password; users.mutableUsers is off by default, so changing it later requires editing the configuration and rebuilding.",
        ),
        screenshot: "Calamares account page with the user and git origin fields",
        graphic: "account",
      },
      {
        id: "disk",
        title: lt("Partition the disks and choose encryption", "Partition the disks and choose encryption", "Partition disks and LUKS"),
        body: lt(
          "Choose where Ojuny installs and how the disk is formatted.",
          "Choose target disk, filesystem, swap, and optional encryption.",
          "Set disk mode, filesystem, swap, optional LUKS2.",
        ),
        actions: [
          lt(
            "Choose Erase disk for a blank computer. Use Replace or Alongside to keep other systems.",
            "Choose Erase disk, Replace a partition, or Install alongside.",
            "Choose disk mode.",
          ),
          lt(
            "Pick a filesystem: ext4 is the safe default.",
            "Pick ext4, btrfs, xfs, or f2fs.",
            "Pick filesystem.",
          ),
          lt(
            "Choose swap, then optionally turn on encryption.",
            "Choose swap and optional LUKS2 encryption.",
            "Choose swap, optional LUKS2.",
          ),
        ],
        needs: lt(
          "The disk you want to install to. Disconnect backup drives you do not want to touch. Keep the BitLocker recovery key if Windows uses it.",
          "The target disk, with backup drives disconnected; keep the BitLocker recovery key if Windows uses it.",
          "You need the target disk and should disconnect backup drives; keep the BitLocker recovery key if Windows uses it.",
        ),
        outcome: lt(
          "The installer has a clear disk plan and knows whether to encrypt.",
          "The installer has a partition, filesystem, swap, and encryption plan.",
          "The installer has a partition, filesystem, swap, and encryption plan.",
        ),
        warning: lt(
          "Erase disk wipes the selected disk completely. Windows NTFS is never resized by Ojuny. Shrink Windows partitions in Windows first and keep the BitLocker recovery key.",
          "Erase disk wipes the target disk; Ojuny never resizes NTFS, so shrink Windows partitions first and keep the BitLocker recovery key.",
          "Erase disk wipes the selected disk. Ojuny never resizes NTFS, so shrink Windows partitions in Windows first and keep the BitLocker recovery key.",
        ),
        screenshot: "Calamares partition page with Erase disk selected and encryption option visible",
        graphic: "disk",
      },
      {
        id: "home",
        title: lt("Optional: use a separate home drive", "Optional: use a separate home drive", "Optional home drive"),
        body: lt(
          "Optionally put /home on a different disk or partition.",
          "Optionally set up a separate /home drive.",
          "Optional separate /home.",
        ),
        actions: [
          lt(
            "Keep /home on the root disk for the simplest setup.",
            "Keep home on root, or choose Reformat or Existing.",
            "Keep on root, Reformat, or Existing.",
          ),
          lt(
            "Reformat erases a whole second disk for /home. Existing keeps a supported partition.",
            "Reformat erases a second disk; Existing keeps a supported partition.",
            "Reformat or reuse partition.",
          ),
        ],
        needs: lt(
          "A second disk or an existing partition only if you want /home separated. Otherwise skip this page.",
          "A second disk or existing supported partition for a separate /home, or skip.",
          "Optional second disk or supported partition.",
        ),
        outcome: lt(
          "Home stays on the root disk, or the installer has a separate /home disk or partition plan.",
          "Home plan set: root, reformatted disk, or existing partition.",
          "Home filesystem plan set.",
        ),
        warning: lt(
          "Reformat erases the selected whole disk. Existing mode keeps the partition contents. The target disk, the live USB, mounted devices, vfat, and NTFS are rejected.",
          "Reformat erases the selected disk; Existing keeps contents. Target disk, live USB, mounted devices, vfat, and NTFS are rejected.",
          "Reformat is destructive; Existing preserves contents. Target/live USB/mounted devices and vfat/NTFS rejected.",
        ),
        screenshot: "Calamares Home page showing keep on root, reformat, and existing options",
        extraScreenshots: ["Calamares Home page with a second disk and encryption controls visible"],
        graphic: "disk",
      },
      {
        id: "install",
        title: lt("Review and install", "Review and install", "Review and install"),
        body: lt(
          "Review the summary and start the install.",
          "Review the summary and press Install.",
          "Review summary and install.",
        ),
        actions: [
          lt("Check the account, hostname, template, disk, and encryption.", "Check the summary.", "Check summary."),
          lt("Press Install.", "Press Install.", "Install."),
          lt("Wait for Finished.", "Wait for Finished.", "Wait for Finished."),
        ],
        needs: lt(
          "Power connected, and time to let the install finish.",
          "The computer needs power connected and enough time for the install to finish.",
          "The computer needs power connected and enough time for the install to finish.",
        ),
        outcome: lt(
          "Ojuny is installed on the disk and the installer shows Finished.",
          "Ojuny is installed on the disk and the installer shows Finished.",
          "Ojuny is installed on the disk and the installer shows Finished.",
        ),
        warning: lt(
          "Do not unplug power or the USB stick while the install is running.",
          "Do not remove power or the USB stick while the install is running.",
          "Do not remove power or the USB stick while the install is running.",
        ),
        screenshot: "Calamares summary page and the install progress bar",
        graphic: "review",
      },
      {
        id: "reboot",
        title: lt("Remove the USB stick and reboot", "Remove the USB stick and reboot", "Finish and reboot"),
        body: lt(
          "Remove the USB stick and reboot into Ojuny.",
          "Remove the USB stick, reboot, and sign in.",
          "Remove USB, reboot, sign in.",
        ),
        actions: [
          lt("Remove the USB stick.", "Remove the USB stick.", "Remove USB."),
          lt("Press Reboot.", "Press Reboot.", "Reboot."),
          lt("Sign in with the account you created.", "Sign in with your account.", "Sign in."),
        ],
        needs: lt(
          "Remove the USB stick when the installer has finished.",
          "Remove the USB stick once the installer has finished.",
          "Remove the USB stick once the installer has finished.",
        ),
        outcome: lt(
          "The installed Ojuny system starts.",
          "The installed Ojuny system starts.",
          "The installed Ojuny system starts.",
        ),
        warning: lt(
          "If the computer starts the installer again, remove the USB stick and choose the internal disk or Linux Boot Manager in the boot menu.",
          "If the computer starts the installer again, remove the USB stick and select the internal disk or Linux Boot Manager in the boot menu.",
          "If the computer starts the installer again, remove the USB stick and select the internal disk or Linux Boot Manager in the boot menu.",
        ),
        screenshot: "Calamares finished page with the Reboot button",
        graphic: "reboot",
      },
    ],
  },
  "attended-terminal": {
    id: "attended-terminal",
    title: lt("Attended install with the terminal installer", "Attended install with the terminal installer", "Attended terminal install"),
    summary: lt(
      "You will build a small text-mode USB stick, boot it, answer the console screens, and reboot into Ojuny.",
      "Build text-mode USB, boot it, complete console screens, reboot.",
      "Build the minimal ISO, boot it, complete the console installer screens, and reboot into Ojuny.",
    ),
    steps: [
      PREPARE_STEP,
      {
        id: "build",
        title: lt("Build the terminal installer image", "Build the terminal installer image", "Build minimal ISO"),
        body: lt(
          "Create the terminal installer image first. If you use Media Creator, click Attended, pick the Minimal installer and the variant shown on this page, and press Build. If you use Direct commands, run the build command on this step. The next step writes the finished image to your USB stick.",
          "Build {{isoChoiceName}}. In Media Creator choose Attended, select the installer and variant, and press Build. With Direct commands, run the build command on this step to write the ISO under result/iso/.",
          "Build {{isoChoiceName}} with Media Creator or the build command on this step.",
        ),
        media: lt(
          "In the Media Creator window click Attended, choose {{isoChoiceName}}, and press Build. Wait for the progress log to finish and the new image to appear in the Write list.",
          "In Media Creator choose Attended, select {{isoChoiceName}}, press Build, and wait for the entry to appear in Write.",
          "Media Creator: Attended, {{isoChoiceName}}, Build.",
        ),
        direct: lt(
          "Run the build command below. It writes the finished ISO under result/iso/. Skip this command if the ISO is already built.",
          "Run the build command below to create the ISO under result/iso/; skip it if the image is already built.",
          "Run build; output is under result/iso/.",
        ),
        commands: ["nix build {{isoRef}}"],
        needs: lt(
          "The prepared x86_64 build computer from the previous step, network access during the build, and space for the ISO file.",
          "Prepared x86_64 build computer, network access, and space for the ISO.",
          "Prepared x86_64 build host, network, ISO disk space.",
        ),
        outcome: lt(
          "The terminal installer image is built and listed in Media Creator Write, or written under result/iso/ for direct commands.",
          "Terminal installer image built and ready to write.",
          "Minimal ISO artifact built and ready to write.",
        ),
        screenshot: "Media Creator Attended tab with the Minimal installer and variant selected",
        extraScreenshots: ["Media Creator build log or Write list showing the finished Minimal installer image"],
        graphic: "build",
      },
      {
        id: "write",
        title: lt("Write the terminal installer to the USB stick", "Write the terminal installer to the USB stick", "Write minimal USB"),
        body: lt(
          "Now copy the built image to the USB stick. If you use Media Creator, select the new image in the Write section, press Write, choose the USB whole disk, and confirm. If you use Direct commands, run the disk list command, find the USB whole disk by size and model, and put that name in place of /dev/sdX in the write command before running it.",
          "In Media Creator select the Minimal installer image in Write, choose the USB whole disk, and confirm. With Direct commands, list disks, replace /dev/sdX with the USB whole disk such as /dev/sdb, and run the write command.",
          "Write the minimal ISO to the USB whole disk with Media Creator Write or the lsblk and dd commands on this step.",
        ),
        media: lt(
          "In the Write section select the new installer image, press Write, pick the USB whole disk, and confirm.",
          "In Media Creator Write, select the installer image, press Write, choose the USB whole disk, and confirm.",
          "Media Creator Write: select image, choose USB whole disk, confirm.",
        ),
        direct: lt(
          "Run the commands below in order. The disk list command shows drives; choose the USB stick by size and model and use its whole-disk name, such as /dev/sdb, not a partition such as /dev/sdb1. Put that name in place of /dev/sdX in the write command. Writing erases the chosen disk.",
          "Run the disk list, replace /dev/sdX with the USB whole disk such as /dev/sdb, and write the ISO; writing erases the device.",
          "Run lsblk, replace /dev/sdX with the USB whole disk, run dd.",
        ),
        commands: [
          "lsblk -d -o NAME,SIZE,MODEL,TRAN",
          "sudo dd if=result/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
        ],
        needs: lt(
          "An 8 GB USB stick and the built terminal installer image from the previous step.",
          "An 8 GB USB stick and the built terminal installer image.",
          "8 GB USB and built minimal ISO.",
        ),
        outcome: lt(
          "You have a bootable terminal installer USB stick.",
          "Bootable terminal installer USB stick created.",
          "Bootable minimal installer USB ready.",
        ),
        warning: lt(
          "Writing the USB stick erases everything on it. Pick the USB whole disk, not a partition.",
          "Writing the USB stick erases its contents, so choose the whole disk, not a partition.",
          "Writing the USB stick erases its contents. Choose the whole disk, not a partition.",
        ),
        screenshot: "Media Creator Write section with the Minimal installer image selected",
        extraScreenshots: ["Media Creator USB device selection or confirmation dialog"],
        graphic: "usb",
      },
      {
        id: "boot",
        title: lt("Boot the target computer", "Boot the target computer", "Boot minimal ISO"),
        body: lt(
          "Plug the USB stick into the target computer, turn it on, and open the boot menu with the key shown at startup such as F12, F11, Esc, or F8. Choose the USB UEFI entry. The Minimal installer starts as text on a console screen. There is no desktop and no mouse. Use arrow keys or Tab to move, Enter to open or confirm a field, Space to toggle, and Esc to cancel an edit.",
          "Insert the USB stick, open the boot menu, and choose the UEFI USB entry. The installer starts as a text console interface; use the arrow keys or Tab to move, Enter to confirm, Space to toggle, and Esc to cancel an edit.",
          "Boot from the UEFI USB entry and operate the console text interface with the arrow keys, Tab, Enter, Space, and Esc.",
        ),
        needs: lt(
          "The target computer and the USB stick.",
          "The target computer and the USB stick.",
          "You need the target computer and the USB stick.",
        ),
        outcome: lt(
          "The Welcome screen appears on the console.",
          "The installer Welcome screen appears on the console.",
          "The installer Welcome screen appears on the console.",
        ),
        warning: lt(
          "If the computer starts its normal system, reboot and try the boot menu key again. Some firmware needs Secure Boot turned off for this unsigned installer.",
          "Retry boot menu if normal system starts. Disable Secure Boot if needed.",
          "If the normal system starts, retry the boot menu key, and disable Secure Boot if the firmware blocks the unsigned installer.",
        ),
        screenshot: "Terminal installer Welcome screen on a console",
        graphic: "boot",
      },
      {
        id: "template",
        title: lt("Choose the template", "Choose the template", "Template screen"),
        body: lt(
          "On the Template screen, {{terminalTemplateInstruction}} Use the arrow keys to move between fields and press Enter to continue to the next screen. The token and branch fields are optional; leave the branch empty to use the repository default.",
          "On the Template screen, {{terminalTemplateInstruction}} Press Enter to continue to the next screen.",
          "On the Template screen, {{terminalTemplateInstruction}} Press Enter to continue to the next screen.",
        ),
        needs: lt(
          "Your template repository URL unless you are installing Minimal itself, and optionally a branch or access token.",
          "The custom template repository URL unless installing Minimal, and optionally a branch or access token.",
          "You need the custom template repository URL unless you are installing Minimal itself, and optionally a branch or access token.",
        ),
        outcome: lt(
          "The installer knows which template repository to install.",
          "Template target set.",
          "The installer knows which template repository to install.",
        ),
        screenshot: "Terminal installer Template screen with the repository input field",
        graphic: "template",
      },
      {
        id: "git",
        title: lt("Enter git origin details", "Enter git origin details", "Git origin screen"),
        body: lt(
          "The Git origin screen asks where to push your configuration later. Enter your fork URL and branch if you have them. You can leave this empty and add a remote after install. Press Enter to continue.",
          "Enter the optional git origin URL and branch, or leave the fields empty and add a remote after installation; press Enter to continue.",
          "Enter the optional git origin URL and branch, or leave the fields empty and add a remote after installation.",
        ),
        needs: lt(
          "Your fork URL and branch if you want to push later.",
          "The fork URL and branch only if you intend to push the configuration later.",
          "You need the fork URL and branch only if you intend to push the configuration later.",
        ),
        outcome: lt(
          "The installed flake is ready to connect to your git repository, or has no remote yet.",
          "Git origin set or skipped.",
          "The installed flake is configured for the git origin, or has no remote if you skipped it.",
        ),
        screenshot: "Terminal installer Git origin screen",
        graphic: "git",
      },
      {
        id: "system",
        title: lt("Set system and account details", "Set system and account details", "System screen"),
        body: lt(
          "On the System screen fill in locale, keyboard layout, time zone, hostname, user name, full name, and password. Locale selects the language and number and date formatting; the keymap is for the text console; the time zone is a city or region name from the timezone database. The login shell is fixed to bash in the Minimal installer. Use Tab or the arrow keys to move between fields and Enter to confirm each one.",
          "On the System screen, set the locale, console keymap, timezone, hostname, username, full name, and password; the login shell is fixed to bash and Enter confirms each field.",
          "On the System screen, set the locale, console keymap, timezone, hostname, username, full name, and password; the login shell is fixed to bash.",
        ),
        needs: lt(
          "The host name, account name, full name, and password you want on the installed system.",
          "The desired hostname, account name, full name, and password.",
          "You need the desired hostname, account name, full name, and password.",
        ),
        outcome: lt(
          "The installer knows your locale and account.",
          "The installer has the locale and account values it needs.",
          "The installer has the locale and account values it needs.",
        ),
        warning: lt(
          "Remember the password. Changing it later needs a configuration edit and rebuild.",
          "Remember the password. Later changes need a rebuild.",
          "Remember the password; changing it later requires editing the configuration and rebuilding.",
        ),
        screenshot: "Terminal installer System screen with host, user, and locale fields",
        graphic: "account",
      },
      {
        id: "disk",
        title: lt("Partition the disk and choose encryption", "Partition the disk and choose encryption", "Disk screen"),
        body: lt(
          "The Minimal installer partitions disks differently from the mainline graphical installer. On the Disk screen set Firmware (auto, UEFI, or BIOS), the target disk, mode, filesystem, swap, and root encryption. A disk is the physical drive; a partition is a named section on it. The installer erases the whole disk or uses the largest free region of at least 30 GiB. It creates a 4 GiB ESP on UEFI, a BIOS boot partition when BIOS needs one, optional swap, and a root filesystem. It does not keep an existing ESP and never resizes NTFS. Choose ext4 for the default, btrfs for snapshots with @, @home, and @nix subvolumes, or xfs and f2fs as alternatives. Swap is optional space used like extra memory or for hibernation. LUKS2 can wrap the root filesystem and asks for a passphrase at boot. Firmware auto reads the boot mode. Wi-Fi is not configured.",
          "On the Disk screen, set firmware, target disk, mode, filesystem, swap, and optional LUKS2 root encryption. The installer erases the whole disk or the largest free region of at least 30 GiB and creates a 4 GiB ESP plus a BIOS boot partition when needed; it does not keep an existing ESP or resize NTFS.",
          "On the Disk screen, set firmware, target disk, mode, filesystem, swap, and optional LUKS2 root encryption.",
        ),
        needs: lt(
          "The target disk name, the firmware type (UEFI is recommended), and the encryption passphrase if you turn encryption on. Disconnect backup drives first.",
          "The target disk, the firmware type, and the encryption passphrase if enabled; disconnect backup drives first.",
          "You need the target disk name, the firmware type, and the encryption passphrase if encryption is enabled; disconnect backup drives first.",
        ),
        outcome: lt(
          "The installer has a partition, filesystem, swap, and encryption plan.",
          "Disk plan set.",
          "The installer has a partition, filesystem, swap, and encryption plan.",
        ),
        warning: lt(
          "The selected disk or free region is erased. Do not choose a disk with files you need, and do not reuse a disk holding another system ESP on this installer.",
          "Selected disk or free region is erased. Existing ESP is not kept.",
          "The selected disk or free region is erased. This installer does not keep an existing ESP and does not resize NTFS.",
        ),
        screenshot: "Terminal installer Disk screen with firmware, target, filesystem, swap, and encryption rows",
        graphic: "disk",
      },
      {
        id: "home",
        title: lt("Optional: use a separate home drive", "Optional: use a separate home drive", "Optional home drive"),
        body: lt(
          "The Disk screen also has an optional Home drive row. Leave it as none to keep /home on the root filesystem. Choose reformat to erase a whole second disk and format it as ext4, btrfs, xfs, or f2fs with optional LUKS2 encryption. Choose existing to mount an existing ext4, btrfs, xfs, f2fs, or LUKS partition without formatting it. Use this only if you have a second disk or partition for files.",
          "Optional Home drive row: none keeps /home on root; reformat erases a whole disk as ext4, btrfs, xfs, or f2fs with optional LUKS2; existing mounts a supported partition without formatting.",
          "Optional Home drive row: none, reformat whole disk (ext4/btrfs/xfs/f2fs, optional LUKS2), or mount existing supported partition.",
        ),
        needs: lt(
          "A second disk or supported existing partition only if you want /home separated. Otherwise leave the row as none.",
          "A second disk or supported partition for a separate /home, or leave none.",
          "Optional second disk or supported partition.",
        ),
        outcome: lt(
          "Home stays on root, or the installer records the separate /home disk or partition.",
          "Home drive choice set: none, reformat, or existing.",
          "Home drive choice set.",
        ),
        warning: lt(
          "Reformat erases the whole selected disk. Existing keeps its contents. The target disk, live USB, mounted devices, ESP, vfat, and NTFS are rejected.",
          "Reformat erases the selected disk; existing keeps contents. Target, live USB, mounted devices, ESP, vfat, and NTFS are rejected.",
          "Reformat destructive; existing preserves contents. Target, live USB, mounted devices, ESP, vfat, NTFS rejected.",
        ),
        screenshot: "Terminal installer Disk screen with the optional Home drive row selected",
        graphic: "disk",
      },
      {
        id: "install",
        title: lt("Review and install", "Review and install", "Summary and progress"),
        body: lt(
          "Check the Summary screen and start the install. The terminal shows each phase: checking the target, preparing the template, partitioning and formatting, preparing /home, generating hardware, installing with nixos-install, writing the log and flake, and unmounting. Wait until it says Finished.",
          "Confirm the summary, start the install, and wait for the phases to reach Finished.",
          "Confirm the summary, start the install, and wait until the installer reports Finished.",
        ),
        needs: lt(
          "Power connected and time to let the install finish.",
          "The computer needs power connected and enough time for the install to finish.",
          "The computer needs power connected and enough time for the install to finish.",
        ),
        outcome: lt(
          "Ojuny is installed on the disk and the configuration is written to ~/repos/nix-flake.",
          "Ojuny is installed on the disk and the configuration is committed in ~/repos/nix-flake.",
          "Ojuny is installed on the disk and the configuration is committed in ~/repos/nix-flake.",
        ),
        warning: lt(
          "Do not remove power or the USB stick while the installer is running.",
          "Do not remove power or USB during install.",
          "Do not remove power or the USB stick while the installer is running.",
        ),
        screenshot: "Terminal installer summary and progress output",
        graphic: "progress",
      },
      {
        id: "reboot",
        title: lt("Finish and reboot", "Finish and reboot", "Finish and reboot"),
        body: lt(
          "Remove the USB stick and press the key shown on screen to reboot. The new system starts at a console login. Log in with the account you created. The next screen is the post-install checklist.",
          "Remove the USB stick, reboot, and log in at the console with the account you created.",
          "Remove the USB stick, reboot, and log in at the console with the account you created.",
        ),
        needs: lt(
          "Remove the USB stick when the installer says Finished.",
          "Remove the USB stick when the installer shows Finished.",
          "Remove the USB stick when the installer shows Finished.",
        ),
        outcome: lt(
          "The installed system starts at a text login.",
          "The installed system boots to a text login.",
          "The installed system boots to a text login.",
        ),
        screenshot: "Terminal installer Finished screen",
        graphic: "reboot",
      },
    ],
  },
  unattended: {
    id: "unattended",
    title: lt("Unattended install from a prepared USB stick", "Unattended install from a prepared USB stick", "Unattended ISO"),
    summary: lt(
      "You will fill a form, build a USB stick, boot the target computer, and let the install finish without answering questions.",
      "Fill a wizard, build ISO, boot target, wait for automatic install.",
      "Configure the unattended ISO, write it to USB, boot the target, and let the installer complete without prompts.",
    ),
    steps: [
      PREPARE_STEP,
      {
        id: "open",
        title: lt("Open Media Creator and choose Unattended", "Open Media Creator and choose Unattended", "Start unattended build"),
        body: lt(
          "Media Creator is open from the preparation step. Click Unattended. Media Creator skips the product chooser and always uses the mainline Ojuny installer. Choose Normal (online, includes pre-built Ojuny packages), Discovery (a smaller image that omits those packages and should only be used if another device on the network already runs nix-cache-discovery), or Offline (large, carries the full default system and installs without network). With Direct commands, use the command on this step to build the unattended ISO directly.",
          "In Media Creator click Unattended and choose Normal (online, prebuilt Ojuny packages), Discovery (smaller, only with an existing nix-cache-discovery peer on the LAN), or Offline (full system, no network). Unattended always uses the mainline installer. With Direct commands, use the command on this step.",
          "Open Media Creator, choose Unattended and the variant, or run the direct unattended build command on this step. Unattended uses the mainline installer.",
        ),
        media: lt(
          "In the Media Creator window click Unattended and choose Normal, Discovery, or Offline. The product step is skipped because unattended always uses the mainline installer.",
          "In Media Creator, open Unattended and choose the installer variant; the product step is skipped because unattended always uses the mainline installer.",
          "Media Creator: Unattended, choose variant.",
        ),
        direct: lt(
          "Use the command below. It builds the online variant; replace the variant flag with discovery or offline for the others. Add a fixed disk path to bake in the target disk, or leave the automatic disk choice to pick at boot. The command prompts for the account password and SSH keys.",
          "Use the command below with the template, mode, disk, and one variant flag; add a fixed disk path or keep the automatic disk choice, and answer the account password and SSH key prompts.",
          "Run the command below with template, mode, disk, and one variant flag; answer password and SSH key prompts.",
        ),
        commands: [
          "nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- --template {{templateFlakeRef}} --mode {{unattendedMode}} --disk auto --online",
        ],
        needs: lt(
          "The prepared build computer from the previous step, network access, an 8 GB USB stick, and a wired network connection on the target computer for online and discovery installs.",
          "Prepared build computer, network access, 8 GB USB stick, and a wired network connection on the target for online and discovery installs.",
          "Prepared build host, network, 8 GB USB, wired target for online and discovery variants.",
        ),
        outcome: lt(
          "The unattended variant is selected and the settings wizard is open.",
          "The unattended variant is selected and the settings wizard is open.",
          "The unattended variant is selected and the settings wizard is open.",
        ),
        warning: lt(
          "Unattended installs erase the chosen disk without asking later. Wi-Fi is not configured; use a wired connection.",
          "Target disk is erased without later prompts. Wired network only.",
          "Unattended installs erase the chosen disk without further prompts. Wi-Fi is not configured, so use a wired connection on the target.",
        ),
        screenshot: "Media Creator Build section with the Unattended tile highlighted",
        graphic: "wizard",
      },
      {
        id: "account",
        title: lt("Fill the Template and Account pages", "Fill the Template and Account pages", "Template and account"),
        body: lt(
          "On the Template page open the Base template dropdown and choose the template you want. Mainline is the default. Upstream templates are listed; entries marked no template yet can be read but cannot be continued. Choose Custom template to paste your own template repository URL. The branch field is not shown; non-mainline templates automatically use the main branch. Press Next. On the Account page enter the account name, full name, password, login shell, and any SSH public keys (one per line). The password is hashed before the image is built and is never shown in the build log.",
          "On the Template page, choose a base template or Custom with a repository URL; non-mainline templates automatically use the main branch, then press Next. On the Account page, fill the username, full name, password, shell, and SSH keys; the password is hashed before the build.",
          "On the Template page, choose a base template or Custom with a repository URL; non-mainline templates use the main branch automatically. Then fill the account username, full name, password, shell, and SSH keys.",
        ),
        needs: lt(
          "The template choice, your template repository URL if you chose Custom, and the account password or SSH public keys.",
          "The template choice, the custom repository URL if applicable, and the account password or SSH public keys.",
          "You need the template choice, the custom repository URL if applicable, and the account password or SSH public keys.",
        ),
        outcome: lt(
          "The wizard knows which template to install and who owns the system.",
          "Template and account captured.",
          "The wizard has the template and account values it needs.",
        ),
        warning: lt(
          "Choose Custom template for any repository that is not the listed upstream template. An entry marked no template yet cannot be continued.",
          "Use Custom for non-listed repositories; unavailable entries cannot continue.",
          "Choose Custom template for any repository that is not listed upstream; entries marked no template yet cannot be continued.",
        ),
        screenshot: "Unattended wizard Template and Account pages",
        graphic: "account",
      },
      {
        id: "disk",
        title: lt("Fill Locale, Disk, and Advanced pages", "Fill Locale, Disk, and Advanced pages", "Locale, disk, advanced"),
        body: lt(
          "On Locale and keyboard choose time zone, locale, and console keymap, then press Next. On Target disk and storage choose whether to detect the disk automatically at boot or use a fixed device path such as /dev/disk/by-id/..., choose firmware Auto detect, UEFI, or BIOS, choose a swap size (None or 4G to 32G), and optionally enable root encryption with a LUKS2 passphrase. On Advanced set the template path inside the home directory, state version, confirmation countdown before wiping, and whether the machine reboots or powers off after installation. A disk is the physical drive; a partition is a named section of it; swap is optional disk space used like extra memory or for hibernation.",
          "Set locale, timezone, and keymap, then choose an automatic or fixed target disk, firmware, swap, optional LUKS2 root encryption, and the advanced template path, state version, countdown, and final action; a fixed path such as /dev/disk/by-id/... names the device explicitly.",
          "Set locale, keymap, timezone, target disk, firmware, swap, optional LUKS2 root encryption, and advanced template path, state version, countdown, and final action.",
        ),
        needs: lt(
          "The target disk path if you use a fixed disk, firmware type, and the encryption passphrase if you turn encryption on.",
          "The target disk path if fixed, the firmware type, and the encryption passphrase if encryption is enabled.",
          "Target disk path if fixed, firmware type, and LUKS passphrase if enabled.",
        ),
        outcome: lt(
          "The wizard has a locale, target disk, and advanced install plan.",
          "Locale, disk, and advanced plan set.",
          "Locale, disk, and advanced values set.",
        ),
        warning: lt(
          "The whole target disk is erased. Double-check the device name. Wi-Fi is not configured on unattended installs, so use a wired connection.",
          "Target disk is erased. Use wired networking; no Wi-Fi setup.",
          "Whole target disk erased; verify device path. Wired network only.",
        ),
        screenshot: "Unattended wizard Locale, Disk, and Advanced pages",
        graphic: "disk",
      },
      {
        id: "home",
        title: lt("Fill the Home drive page", "Fill the Home drive page", "Home drive page"),
        body: lt(
          "On the Home drive page leave /home on the root disk for the simplest setup. Choose Reformat to erase a whole second disk and create one /home partition with ext4, btrfs, xfs, or f2fs and optional LUKS2 encryption. Choose Existing to mount a supported existing partition without formatting it. Leave it as none if you have only one disk.",
          "Optional Home drive page: keep /home on root, reformat a whole disk as ext4, btrfs, xfs, or f2fs with optional LUKS2, or mount an existing supported partition without formatting.",
          "Optional Home drive page: none, reformat whole disk (ext4/btrfs/xfs/f2fs, optional LUKS2), or existing supported partition.",
        ),
        needs: lt(
          "A second disk or supported existing partition only if you want /home separated. Otherwise keep the default.",
          "A second disk or supported partition for a separate /home, or keep the default.",
          "Optional second disk or supported partition.",
        ),
        outcome: lt(
          "Home stays on root, or the unattended ISO carries a separate /home plan.",
          "Home drive plan set: none, reformat, or existing.",
          "Home drive plan set.",
        ),
        warning: lt(
          "Reformat erases the whole selected disk. Existing keeps its contents. The target disk, live USB, mounted devices, vfat, and NTFS are rejected.",
          "Reformat erases the selected disk; existing keeps contents. Target, live USB, mounted devices, vfat, and NTFS rejected.",
          "Reformat destructive; existing preserves contents. Target/live USB/mounted/vfat/NTFS rejected.",
        ),
        screenshot: "Unattended wizard Home drive page with none, reformat, and existing choices",
        graphic: "disk",
      },
      {
        id: "build",
        title: lt("Review and build the ISO", "Review and build the ISO", "Review and build"),
        body: lt(
          "Open the Review page and check every value. Press Build at the top right. Media Creator runs Nix and shows the live log at the bottom. When it finishes, the image appears in the Write section.",
          "Review all values on the Review page, press Build, and watch the log until the image appears in the Write section.",
          "Review the values, press Build, and wait for the finished ISO to appear in the Write section.",
        ),
        needs: lt(
          "Network access and time for the build.",
          "Network access and enough time for the build.",
          "You need network access and enough time for the build.",
        ),
        outcome: lt(
          "The unattended ISO is ready to write.",
          "The unattended ISO is built and ready to write.",
          "The unattended ISO is built and ready to write.",
        ),
        warning: lt(
          "Offline images are much larger and take longer to build.",
          "Offline images are larger and slower to build.",
          "Offline images are much larger and take longer to build.",
        ),
        screenshot: "Unattended wizard Review page with the Build button",
        extraScreenshots: ["Media Creator build log or Write list showing the finished unattended image"],
        graphic: "build",
      },
      {
        id: "write",
        title: lt("Write the unattended USB stick", "Write the unattended USB stick", "Write unattended USB"),
        body: lt(
          "Copy the unattended image to the USB stick. In Media Creator, select it in the Write section, press Write, pick the USB whole disk, and confirm. With Direct commands, run the two commands on this step in order after replacing /dev/sdX with the USB whole disk name.",
          "Write the unattended ISO to the USB whole disk with Media Creator or the commands on this step.",
          "Write unattended ISO to USB whole disk with Media Creator Write or lsblk and dd.",
        ),
        media: lt(
          "In the Write section select the unattended image, press Write, choose the USB whole disk, and confirm.",
          "In Media Creator Write, select the unattended image, choose the USB whole disk, and confirm.",
          "Media Creator Write: select image, USB whole disk, confirm.",
        ),
        direct: lt(
          "Run the commands below in order. The disk list command shows drives; pick the USB whole disk such as /dev/sdb and put that name in place of /dev/sdX in the write command. The image is the file under result-unattended/. Writing erases the disk.",
          "Run the disk list to identify the USB whole disk such as /dev/sdb, replace /dev/sdX in the write command, and write result-unattended/*.iso; writing erases the device.",
          "Run disk list, replace /dev/sdX with USB whole disk, write result-unattended/*.iso.",
        ),
        commands: [
          "lsblk -d -o NAME,SIZE,MODEL,TRAN",
          "sudo dd if=result-unattended/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
        ],
        needs: lt(
          "An 8 GB USB stick and the built unattended image from the previous step.",
          "An 8 GB USB stick and the built unattended image.",
          "8 GB USB and built unattended ISO.",
        ),
        outcome: lt(
          "You have a bootable unattended Ojuny USB stick.",
          "Bootable unattended USB stick created.",
          "Bootable unattended USB ready.",
        ),
        warning: lt(
          "Writing the USB stick erases everything on it. Pick the USB whole disk, not an internal drive or partition.",
          "Writing erases the USB stick. Choose the whole disk.",
          "Writing erases the USB device. Choose the whole disk.",
        ),
        screenshot: "Media Creator Write section with the unattended ISO selected",
        extraScreenshots: ["Media Creator USB device selection or confirmation dialog"],
        graphic: "usb",
      },
      {
        id: "boot",
        title: lt("Boot the target and let it install", "Boot the target and let it install", "Boot target and install"),
        body: lt(
          "Plug the USB stick into the target machine, turn it on, open the boot menu with its key, and choose the UEFI USB entry. The installer waits for the disk, counts down, wipes it, copies the flake, generates hardware, and installs without questions.",
          "Boot the target from the UEFI USB entry; the unattended installer waits for the disk, counts down, wipes it, and installs.",
          "Boot target from UEFI USB; unattended installer waits, wipes, installs.",
        ),
        needs: lt(
          "The target computer with a wired network connection for online and discovery variants.",
          "Target computer with a wired network connection for online and discovery variants.",
          "Target with wired network for online and discovery variants.",
        ),
        outcome: lt(
          "The target installs Ojuny automatically.",
          "The target installs Ojuny automatically.",
          "Target installs automatically.",
        ),
        warning: lt(
          "Do not remove the USB stick or cut power while the installer is running.",
          "Do not remove USB or cut power during install.",
          "Do not interrupt the install.",
        ),
        screenshot: "Firmware boot menu with the UEFI USB stick entry highlighted",
        extraScreenshots: ["Target console showing unattended install progress"],
        graphic: "boot",
      },
      {
        id: "finish",
        title: lt("Wait for the finish or failure message", "Wait for the finish or failure message", "Completion"),
        body: lt(
          "The target shows text progress and then reboots or powers off according to the final action you chose. If something fails, it stops on tty1 with an error instead of rebooting. Read the message before unplugging anything. The install log is written to ~/ojuny-install.log on the installed system.",
          "The target shows progress and then reboots or powers off on success; on failure it stops on tty1 with an error and writes the log to ~/ojuny-install.log.",
          "The target reboots or powers off on success; on failure it stops on tty1 with an error and writes the log to ~/ojuny-install.log.",
        ),
        needs: lt(
          "The target computer left running until it finishes.",
          "Leave the target computer running until the installer finishes.",
          "Leave the target computer running until the installer finishes.",
        ),
        outcome: lt(
          "The installed Ojuny system starts on the next boot.",
          "The installed Ojuny system starts on the next boot.",
          "The installed Ojuny system starts on the next boot.",
        ),
        warning: lt(
          "If the service fails, the error stays on tty1 so you can copy it before retrying.",
          "If the service fails, the error remains on tty1 so you can read or copy it before retrying.",
          "If the service fails, the error remains on tty1 so you can read or copy it before retrying.",
        ),
        screenshot: "Target console showing unattended install progress and result",
        graphic: "reboot",
      },
    ],
  },
  "nix-connect": {
    id: "nix-connect",
    title: lt("Remote install with nix-connect", "Remote install with nix-connect", "nix-connect remote install"),
    summary: lt(
      "You will boot a small live USB on the target, then drive the install from another computer on the same network.",
      "Boot deploy target USB, pair it, deploy from admin computer.",
      "Boot the deploytarget USB on the target, then drive the installation from an admin computer on the same network using nix-connect.",
    ),
    steps: [
      PREPARE_STEP,
      {
        id: "prepare",
        title: lt("Set up nix-connect on your main computer", "Set up nix-connect on your main computer", "Prepare nix-connect"),
        body: lt(
          "nix-connect lets one computer manage an install on another over the local network. Enable the nix-connect daemon on the computer you will manage from (the admin computer) and make sure it has a management key. On an Ojuny system open the settings menu, go to the Device management page, enable nix-connect, then save and rebuild; this turns on the daemon, firewall ports, discovery, CLI, and GUI. On another NixOS computer add the nix-connect flake input, import its NixOS module, enable the service with discovery, and rebuild. After the rebuild use the commands below to check the daemon and the management keys. If the key list is empty, use the key rotate command below to create and select one.",
          "Enable nix-connect on the admin computer: on Ojuny use the settings menu Device management page, or add the nix-connect NixOS module and rebuild. Use the commands below to check the daemon and keys; rotate a key if none is selected.",
          "Enable nix-connect through the Ojuny Device management page or the NixOS module, rebuild, then verify the daemon and keys with the commands below and rotate a key if none is selected.",
        ),
        media: lt(
          "On an Ojuny admin computer use the settings menu Device management page. On another NixOS computer add the nix-connect input and module to the flake.",
          "Enable nix-connect on the admin computer through the Ojuny Device management settings page or by adding the nix-connect NixOS module, then rebuild.",
          "Enable nix-connect through the Device management settings page or the NixOS module.",
        ),
        direct: lt(
          "Use the commands below to check the daemon and the management keys. If the key list is empty, run the key rotate command to create and select one.",
          "Run the first two commands to verify the daemon and management keys, and the third if no key is selected.",
          "Verify daemon and keys with the first two commands; use the third if no key is selected.",
        ),
        commands: ["nixconnect status", "nixconnect key list", "nixconnect key rotate"],
        needs: lt(
          "The prepared admin computer from the previous step on the same network, with nix-connect installed and its daemon running.",
          "Prepared admin computer on the same network, with nix-connect installed and its daemon running.",
          "Prepared admin host on the LAN with nix-connect daemon running.",
        ),
        outcome: lt(
          "Your main computer can discover devices and build a deploy target USB.",
          "Admin host ready to discover and build deploytarget.",
          "The admin computer can discover devices, hold a management key, and build a deploy target USB.",
        ),
        warning: lt(
          "nix-connect is still in testing. A wired network gives the simplest result. Ojuny systems need a primary account set before enabling nix-connect.",
          "nix-connect is in testing. Prefer wired networking.",
          "nix-connect is still in testing, so prefer a wired network, and make sure the primary account is set before enabling it on an Ojuny system.",
        ),
        screenshot: "nix-connect window showing the device list and key controls",
        graphic: "network",
      },
      {
        id: "build",
        title: lt("Build the deploy target image", "Build the deploy target image", "Build deploytarget ISO"),
        body: lt(
          "Build the deploy target image first. In Media Creator choose the Deploytarget tile; it uses nix-connect and your selected management key to build a live USB image. Press Build and wait for the job to finish. With Direct commands, run the build command on this step; the image is placed in deploy-target-iso/iso/. The next step writes it to the USB stick.",
          "Build the deploy target ISO in Media Creator or with the build command on this step. The image lands in deploy-target-iso/iso/; the next step writes it to USB.",
          "Build deploytarget ISO with Media Creator or nixconnect build-iso; output deploy-target-iso/iso/.",
        ),
        media: lt(
          "Click Deploytarget in Media Creator, press Build, and wait for the job to finish.",
          "In Media Creator open Deploytarget, press Build, and wait for the job to finish.",
          "Media Creator: Deploytarget, Build.",
        ),
        direct: lt(
          "Run the build command below with the nix-connect daemon running and a management key selected. It builds the image into deploy-target-iso/iso/.",
          "Run the build command below with the daemon and selected management key; output is deploy-target-iso/iso/.",
          "Run nixconnect build-iso --output ./deploy-target-iso.",
        ),
        commands: ["nixconnect build-iso --output ./deploy-target-iso"],
        needs: lt(
          "The prepared admin computer, the nix-connect daemon with a management key selected, and network access.",
          "Prepared admin computer, daemon with a selected management key, and network access.",
          "Prepared admin host, daemon, selected key, network.",
        ),
        outcome: lt(
          "The deploy target image is built and ready to write to the USB stick.",
          "Deploy target image built and ready to write.",
          "Deploytarget ISO built.",
        ),
        screenshot: "Media Creator Deploytarget build page with the Build button",
        extraScreenshots: ["Media Creator build log or Write list showing the deploy target image"],
        graphic: "build",
      },
      {
        id: "write",
        title: lt("Write the deploy target to USB", "Write the deploy target to USB", "Write deploytarget USB"),
        body: lt(
          "Now write the built image to the USB stick. In Media Creator, select the deploy target image in the Write section, press Write, choose the USB whole disk, and confirm. With Direct commands, run the disk list command, find the USB whole disk by size and model, and put that name in place of /dev/sdX in the write command before running it.",
          "Write the deploy target image to the USB whole disk with Media Creator Write or the commands on this step. List disks, replace /dev/sdX with the USB whole disk such as /dev/sdb, and write the ISO.",
          "Write deploytarget ISO to USB whole disk with Media Creator Write or lsblk and dd.",
        ),
        media: lt(
          "In the Write section select the deploy target image, press Write, choose the USB whole disk, and confirm.",
          "In Media Creator Write, select the deploy target image, choose the USB whole disk, and confirm.",
          "Media Creator Write: select image, USB whole disk, confirm.",
        ),
        direct: lt(
          "Run the commands below in order. The disk list shows drives; pick the USB whole disk such as /dev/sdb and put that name in place of /dev/sdX in the write command. Writing erases the disk.",
          "Run the disk list, replace /dev/sdX with the USB whole disk such as /dev/sdb, and write deploy-target-iso/iso/*.iso; writing erases the device.",
          "Run disk list, replace /dev/sdX with USB whole disk, write deploy-target-iso/iso/*.iso.",
        ),
        commands: [
          "lsblk -d -o NAME,SIZE,MODEL,TRAN",
          "sudo dd if=deploy-target-iso/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
        ],
        needs: lt(
          "An 8 GB USB stick and the built deploy target image from the previous step.",
          "An 8 GB USB stick and the built deploy target image.",
          "8 GB USB and built deploytarget ISO.",
        ),
        outcome: lt(
          "You have a deploy target USB stick that introduces itself to nix-connect.",
          "Bootable deploy target USB stick created.",
          "Bootable deploytarget USB ready.",
        ),
        warning: lt(
          "Writing the USB stick erases everything on it. Pick the USB whole disk, not an internal drive or partition.",
          "Writing erases the USB stick. Choose the whole disk.",
          "Writing erases the USB device. Choose the whole disk.",
        ),
        screenshot: "Media Creator Write section with the deploy target image selected",
        extraScreenshots: ["Media Creator USB device selection or confirmation dialog"],
        graphic: "usb",
      },
      {
        id: "boot",
        title: lt("Boot the target and connect it", "Boot the target and connect it", "Boot target"),
        body: lt(
          "Boot the target computer from the USB stick. With a wired network it connects by itself and appears in nix-connect after a few seconds. On Wi-Fi, log in on the target console with the network text tool first. On the admin computer open the nix-connect window or text interface; the target appears in the device list with kind live. The device list command on this step prints the same list with device ids.",
          "Boot the target from USB; wired networking connects automatically, while Wi-Fi needs the network text tool on the target console. Open nix-connect or run the device list command on the admin host.",
          "Boot the target from USB; wired DHCP is automatic, Wi-Fi uses the target console tool. List devices on the admin host.",
        ),
        media: lt(
          "Open the nix-connect window on the admin computer and look for the new live device.",
          "Open the nix-connect window on the admin computer and locate the new live target in the device list.",
          "Open nix-connect and locate the live target.",
        ),
        direct: lt(
          "Run the command below on the admin computer. Copy the target short id for the next steps.",
          "Run the device list command on the admin computer and note the live target id for the next steps.",
          "Run the device list command; note the live target id.",
        ),
        commands: ["nixconnect devices"],
        needs: lt(
          "The target computer on the same network as your main computer.",
          "Target on same network as admin host.",
          "You need the target computer on the same network as the admin computer.",
        ),
        outcome: lt(
          "The target appears in the nix-connect device list as a live device.",
          "Live target visible in device list.",
          "The target appears in the nix-connect device list as a live device.",
        ),
        warning: lt(
          "The deploy target ISO is unsigned, so turn Secure Boot off on the target. Do not plug in another install USB while the live target is running.",
          "Deploy target ISO is unsigned; disable Secure Boot on target. Do not attach another install USB.",
          "Unsigned deploytarget; Secure Boot off on target. No other install USB attached.",
        ),
        screenshot: "nix-connect device list showing the live target",
        extraScreenshots: ["Firmware boot menu with the deploy target USB entry highlighted"],
        graphic: "boot",
      },
      {
        id: "pair",
        title: lt("Pair the target", "Pair the target", "Pair target"),
        body: lt(
          "Because this deploy target USB was built with your selected management key, the target already trusts it. nix-connect adds it to your managed targets automatically once it sees it, so usually there is nothing to do. If it is not managed yet, select the live target and choose Pair in the nix-connect window, or use the first command on this step. When the target booted from this ISO, pairing finishes in one step. Only a target that does not already trust your key asks you to confirm a short code on both computers; if a code is shown, confirm it on the target and use the second command below.",
          "ISO built with the selected key: target trusts it and is managed automatically. If not, use the pair command on this step or pair in the nix-connect window; if a code is shown, confirm it on the target and use the confirm command.",
          "Embedded management key trusts the target automatically; if needed use pair start, then pair confirm only when a code is shown.",
        ),
        media: lt(
          "In the nix-connect window select the live target and choose Pair if it is not already listed as managed.",
          "In the nix-connect window, select the live target and choose Pair only if it is not already listed as managed.",
          "Select live target; Pair only if not already managed.",
        ),
        direct: lt(
          "Run the first command below with the target id from the device list. For this ISO it completes in one step and prints managed <device>. If a code is printed instead, both computers show the same short code; confirm on the target, then run the second command below with the id and code.",
          "Run the pair command with the target id; for this ISO it prints managed <device>. If a code is printed, confirm it on the target and run the confirm command.",
          "Run pair start; if a code is printed, confirm it on target then run pair confirm.",
        ),
        commands: ["nixconnect pair start <device>", "nixconnect pair confirm <id> <code>"],
        needs: lt(
          "Both computers awake and on the same network, and the target id from the device list step.",
          "Both hosts online on the same LAN, with the target id from the device list step.",
          "Both hosts on the same LAN; target id from the device list step.",
        ),
        outcome: lt(
          "Your main computer is allowed to manage the target.",
          "Target added to managed devices.",
          "The admin computer is allowed to manage the target.",
        ),
        screenshot: "nix-connect pairing dialog with the short confirmation code",
        graphic: "pair",
      },
      {
        id: "deploy",
        title: lt("Run the install from your main computer", "Run the install from your main computer", "Deploy install"),
        body: lt(
          "Choose Deploy in the nix-connect window, or use the deploy command on this step. Enter the template flake {{templateFlakeRef}}, branch, and host name. Fill the install values: target disk (use /dev/disk/by-id/... from the target device list), firmware, account user name, full name, password, locale, timezone, keymap, filesystem, swap, root LUKS encryption if wanted, and the optional second /home drive. Start the install and watch progress. The target wipes the disk and installs the system itself. The admin computer is only needed until the target takes over the install.",
          "Choose Deploy in the nix-connect window or use the deploy command on this step: flake {{templateFlakeRef}}, branch, host, disk, firmware, account, locale, encryption, optional home. The target installs itself after handoff.",
          "Deploy {{templateFlakeRef}} with the command on this step: branch, host, disk, firmware, account, locale, encryption, optional home. Target installs itself after handoff.",
        ),
        media: lt(
          "In the nix-connect window choose Deploy, fill the flake, branch, host, disk, account, locale, encryption, and home drive fields on the wizard pages, then start the install.",
          "In the nix-connect window, choose Deploy, fill the flake, branch, host, disk, account, locale, encryption, and home drive fields, and start the install.",
          "In the nix-connect window choose Deploy, fill the flake, branch, host, disk, account, locale, encryption, and home drive fields.",
        ),
        direct: lt(
          "Run the deploy command below with your target id, host attribute name, disk path, account details, and password. The flags after --firmware are optional; add --encrypt with --disk-passphrase for root encryption, and --home-mode reformat --home-disk /dev/sdb or --home-mode existing --home-partition /dev/sdb1 for a separate /home.",
          "Run the deploy command below with the target id, host attribute, disk path, account values, and password; add optional flags such as --encrypt --disk-passphrase or --home-mode reformat --home-disk /dev/sdb for encryption and a separate /home.",
          "Run the deploy command below with the target id, host attribute, disk path, account values, and password; add optional flags such as --encrypt --disk-passphrase or --home-mode reformat --home-disk /dev/sdb for encryption and a separate /home.",
        ),
        commands: [
          "nixconnect deploy <device> --flake {{templateFlakeRef}} --branch main --host <host> --disk /dev/disk/by-id/... --user <user> --fullname \"Primary account\" --user-password '<password>' --firmware efi",
        ],
        needs: lt(
          "The target id, the target disk choice, account details, host attribute name, and any encryption passphrase.",
          "Target id, disk, host, account, optional passphrase.",
          "You need the target id, target disk, host attribute name, account details, and any encryption passphrase.",
        ),
        outcome: lt(
          "The target installs Ojuny from your flake.",
          "Target installs from flake.",
          "The target installs Ojuny from the prepared flake.",
        ),
        warning: lt(
          "The selected disk on the target is erased. Keep the main computer on until the target takes over the install.",
          "Target disk erased. Keep admin host on until handoff.",
          "The selected disk on the target is erased, so keep the admin computer online until the target takes over the install.",
        ),
        screenshot: "nix-connect deploy wizard summary and live progress",
        graphic: "deploy",
      },
      {
        id: "finish",
        title: lt("Wait for the reboot", "Wait for the reboot", "Verify installed device"),
        body: lt(
          "The target reboots into the installed system. It keeps its identity, management keys, and registration, so it stays in nix-connect without pairing again. On the admin computer open the nix-connect window or run the device list command on this step and confirm the same device now has kind installed.",
          "The target reboots as the installed system and stays registered. Verify the device kind with the command on this step.",
          "Reboot; identity and registration stay. Verify device kind with the device list command.",
        ),
        media: lt(
          "Check the nix-connect device list for the target showing kind installed.",
          "Check the nix-connect device list and confirm the target now appears with kind installed.",
          "Check device list for kind installed.",
        ),
        direct: lt(
          "Run the command below and find the same target id now listed as installed.",
          "Run the device list command and confirm the same target id is now listed with kind installed.",
          "Run device list; confirm same target id has kind installed.",
        ),
        commands: ["nixconnect devices"],
        needs: lt(
          "The target powered on and connected to the network.",
          "Target powered and networked.",
          "The target must be powered on and connected to the network.",
        ),
        outcome: lt(
          "The installed system is listed as an installed device in nix-connect.",
          "Installed device appears in nix-connect.",
          "The installed system is listed as an installed device in nix-connect.",
        ),
        screenshot: "nix-connect showing the installed device as registered",
        graphic: "reboot",
      },
    ],
  },
  liveimg: {
    id: "liveimg",
    title: lt("Persistent live USB with liveIMG", "Persistent live USB with liveIMG", "liveIMG persistent USB"),
    summary: lt(
      "You will build a USB system with a separate home partition, write it to a USB stick, and boot it without installing to an internal disk.",
      "Build persistent USB image, write it, boot with persistent /home.",
      "Build a persistent ojuny-liveimg image, install it to a USB stick, and boot the system with a separate /home partition.",
    ),
    steps: [
      PREPARE_STEP,
      {
        id: "open",
        title: lt("Open Media Creator and choose Live image", "Open Media Creator and choose Live image", "Start live image build"),
        body: lt(
          "Media Creator is open from the preparation step. Media Creator can build a persistent USB system instead of a disk installer. Click the Live image tile. On the Template page choose Mainline, Console, or Custom template. Mainline and Console support live images today. Pro and Obunny are listed but no template exists yet, so they cannot be continued. A custom template must provide the live image module, named flake.modules.nixos.liveimg-base. With Direct commands, use the build command on this step.",
          "In Media Creator choose Live image, then Mainline, Console, or Custom template. Pro and Obunny are unavailable because no template exists yet; custom templates must provide flake.modules.nixos.liveimg-base. With Direct commands, use the build command on this step.",
          "Media Creator -> Live image -> Mainline, Console, or Custom (requires flake.modules.nixos.liveimg-base); Pro and Obunny unavailable.",
        ),
        media: lt(
          "In the Media Creator window click Live image, and choose Mainline, Console, or Custom template on the Template page.",
          "In Media Creator, open Live image and choose Mainline, Console, or Custom template on the Template page.",
          "Media Creator: Live image, choose template.",
        ),
        direct: lt(
          "Run the build app with the template and size arguments shown on this step. Without a template argument it builds the builtin Mainline template; the builtin template prompts for the account password on the terminal unless a hashed password is passed.",
          "Run the build command with the template arguments shown; without --template it builds the builtin Mainline template, and it prompts for the account password unless --hashed-password is passed.",
          "Run build with the shown template args; builtin template prompts for password unless --hashed-password is passed.",
        ),
        commands: [
          "nix run github:ojuny-project/ojuny-liveimg#build -- {{liveimgTemplateArgs}} --size 32G --username user --hostname ojuny",
        ],
        needs: lt(
          "A USB stick of at least 16 GB, the prepared build computer from the previous step, and a desktop template that supports live images. Mainline and Console support it today.",
          "A USB stick of at least 16 GB, the prepared build computer, and a desktop template with liveimg-base; Mainline and Console support it.",
          "16 GB USB, prepared build host, liveimg-base desktop template (Mainline, Console).",
        ),
        outcome: lt(
          "The live image wizard is open with the template page showing.",
          "The live image wizard is open on the Template page.",
          "The live image wizard is open on the Template page.",
        ),
        warning: lt(
          "A live image is not a disk installer. It runs from the USB stick and keeps your files on a separate home partition.",
          "Live image runs from USB; not a disk installer.",
          "A live image is not a disk installer; it runs from the USB stick and keeps files on a separate home partition.",
        ),
        screenshot: "Media Creator Build section with the Live image tile highlighted",
        graphic: "liveimg",
      },
      {
        id: "account",
        title: lt("Fill template and account", "Fill template and account", "Template and account"),
        body: lt(
          "On the Template page choose Mainline, Console, or Custom template. For Custom enter the template repository URL and optional branch. Press Next. On the Account page enter the user name, full name, password, and host name you want on the USB system. The builtin template needs a user and password before it can build. A custom template keeps its own user unless you fill these fields.",
          "Choose the template, enter the custom repository URL and branch if applicable, then set the username, full name, password, and hostname; the builtin template requires a user and password.",
          "Choose the template, enter the custom repository URL and branch if applicable, then set the username, full name, password, and hostname.",
        ),
        needs: lt(
          "A user name, password, and host name. A template URL if you chose Custom.",
          "A username, password, hostname, and the template URL if you chose Custom.",
          "You need a username, password, hostname, and the template URL if you chose Custom.",
        ),
        outcome: lt(
          "The live image knows who to log in as and what host name to use.",
          "Account and template set.",
          "The live image has the template and account values it needs.",
        ),
        screenshot: "Live image wizard template and account pages",
        graphic: "account",
      },
      {
        id: "sizes",
        title: lt("Choose the USB sizes", "Choose the USB sizes", "Sizing"),
        body: lt(
          "On the Storage page set the total size in GiB, and optionally the root and home sizes. The minimum total is 16 GB. Root keeps the operating system; home keeps your files and survives updates. If you pick a USB device from the Auto-size dropdown, Media Creator fills in sizes that fit that stick. For a 32G stick the default split is 14G root and 14G home after the 4G ESP and 1M BIOS boot partition. Press Next to reach the Review page, which shows the resulting values.",
          "On the Storage page, set a total size of at least 16G and optionally root and home sizes; picking a USB device in Auto-size fills in values that fit, and a 32G default layout uses 14G root and 14G home.",
          "On the Storage page, set a total size of at least 16G and optionally root and home sizes; picking a USB device in Auto-size fills in values that fit, and a 32G default layout uses 14G root and 14G home.",
        ),
        needs: lt(
          "The USB stick you plan to write, or size values that fit it.",
          "The USB stick you plan to write, or size values that fit it.",
          "You need the USB stick you plan to write, or size values that fit it.",
        ),
        outcome: lt(
          "The partition sizes are set and shown on the Review page.",
          "Sizes set.",
          "The partition sizes are set and shown on the Review page.",
        ),
        warning: lt(
          "The OS root size is fixed at install time. Updates later need the same root size.",
          "Root size fixed at install; updates reuse it.",
          "The OS root size is fixed at install time, so later updates must use the same root size.",
        ),
        screenshot: "Live image wizard size page with automatic sizing",
        graphic: "disk",
      },
      {
        id: "build",
        title: lt("Review and build", "Review and build", "Review and build"),
        body: lt(
          "Check the Review page and press Build. Media Creator runs ojuny-liveimg and shows the log. The finished image appears in the Write section with its layout saved. For a direct build, the image is ojuny-liveimg.img in the current directory unless --output names another path.",
          "Review the settings, press Build, and wait for the image to appear in the Write section with its layout saved; a direct build writes ojuny-liveimg.img unless --output names another path.",
          "Review the settings, press Build, and wait for the image to appear in the Write section; a direct build writes ojuny-liveimg.img.",
        ),
        media: lt(
          "Press Build and wait for the image to appear in the Write list.",
          "Press Build and wait for the image to appear in the Write list.",
          "Press Build and wait for the image to appear in the Write list.",
        ),
        direct: lt(
          "Run the build command with the template, account, and sizes. Add --root-size or --home-size to override the split, and --branch for a template branch. The result is ojuny-liveimg.img.",
          "Run the build command with the template, account, and sizes, adding --root-size, --home-size, or --branch as needed; the result is ojuny-liveimg.img.",
          "Run the build command with the template, account, and sizes, adding --root-size, --home-size, or --branch as needed; the result is ojuny-liveimg.img.",
        ),
        commands: [
          "nix run github:ojuny-project/ojuny-liveimg#build -- {{liveimgTemplateArgs}} --size 32G --username user --hostname ojuny --output ojuny-liveimg.img",
        ],
        needs: lt(
          "Network access for the build and time to finish.",
          "Network and time.",
          "You need network access for the build and enough time for it to finish.",
        ),
        outcome: lt(
          "The live image is ready to write.",
          "Live image built.",
          "The live image is built and ready to write.",
        ),
        screenshot: "Live image wizard Review page and the build log",
        graphic: "build",
      },
      {
        id: "write",
        title: lt("Write the USB stick", "Write the USB stick", "Write USB"),
        body: lt(
          "Write the live image to the USB stick. In Media Creator, select the live image in Write, choose the USB whole disk, and confirm. Media Creator writes the system image and creates the home partition in one go; the image alone does not contain the home partition. With Direct commands, run the disk list command on this step, then put the USB whole disk name in place of /dev/sdX in the install command using the same size and root size you built. This erases the USB stick.",
          "Write the live image to the USB whole disk with Media Creator or the commands on this step; Media Creator writes the OS image and creates ojuny-home in one step, erasing the stick. From the command line, list disks, replace /dev/sdX with the USB whole disk, and run install with the same size and root size.",
          "Write to USB whole disk with Media Creator or the commands on this step; creates ojuny-os and ojuny-home and erases the device.",
        ),
        media: lt(
          "Select the live image in the Write section, press Write, pick the USB whole disk, and confirm. Media Creator applies the saved layout and creates the home partition.",
          "In the Write section, select the live image, press Write, choose the USB whole disk, and confirm; Media Creator applies the saved layout and creates the home partition.",
          "Write section: select image, Write, USB whole disk, confirm.",
        ),
        direct: lt(
          "Run the commands below in order. The disk list command shows drives; pick the USB whole disk such as /dev/sdb and put that name in place of /dev/sdX in the install command. The installer writes the OS image and formats ojuny-home using the same layout. Writing erases the disk.",
          "Run the disk list, replace /dev/sdX with the USB whole disk, and run the install command; it writes the OS image and formats ojuny-home using the same layout, erasing the device.",
          "List disks, replace /dev/sdX with the USB whole disk, run install; writes OS and formats ojuny-home.",
        ),
        commands: [
          "lsblk -d -o NAME,SIZE,MODEL,TRAN",
          "sudo nix run github:ojuny-project/ojuny-liveimg#install -- --device /dev/sdX --image ojuny-liveimg.img --size 32G --root-size 14G --yes",
        ],
        needs: lt(
          "The USB stick you sized. It will be erased.",
          "USB stick, erased.",
          "You need the USB stick you sized, and its contents will be erased.",
        ),
        outcome: lt(
          "You have a bootable persistent Ojuny USB system.",
          "Bootable persistent USB system.",
          "You have a bootable persistent Ojuny USB system.",
        ),
        warning: lt(
          "Writing erases the USB stick completely. Do not remove it while writing.",
          "Erases USB. Do not remove during write.",
          "Writing erases the USB stick completely, so do not remove it while writing.",
        ),
        screenshot: "Media Creator Write section with the live image selected",
        graphic: "usb",
      },
      {
        id: "boot",
        title: lt("Boot the USB stick", "Boot the USB stick", "Boot live USB"),
        body: lt(
          "Plug the USB stick into the computer and open the boot menu. Choose its UEFI USB entry. The system runs from the USB stick with a writable home partition, so your files stay on the stick.",
          "Boot the USB stick from the UEFI USB entry in the firmware boot menu. The system runs from the stick with a writable home partition.",
          "Boot the USB stick from UEFI; system runs from stick with writable home partition.",
        ),
        needs: lt(
          "The USB stick and a computer that can boot from USB.",
          "The USB stick and a computer with USB boot.",
          "USB stick and USB-bootable computer.",
        ),
        outcome: lt(
          "The persistent Ojuny system starts from the USB stick.",
          "Persistent Ojuny system boots from USB.",
          "Persistent system boots from USB.",
        ),
        warning: lt(
          "If the computer boots its normal system instead, retry the boot menu key and disable Secure Boot if needed.",
          "Retry boot menu if normal system starts; disable Secure Boot if needed.",
          "Retry boot menu; disable Secure Boot if required.",
        ),
        screenshot: "Ojuny desktop booted from the persistent USB stick",
        extraScreenshots: ["Firmware boot menu with the live USB entry highlighted"],
        graphic: "boot",
      },
      {
        id: "update",
        title: lt("Update the USB stick later", "Update the USB stick later", "Update live USB"),
        body: lt(
          "To update later, build a new image on another computer or from a second live medium with the same root size, then write it to the USB stick with the update command on this step. The updater verifies the ojuny-os and ojuny-home layout and writes only the BIOS boot, ESP, and OS root partitions. The home partition is left alone.",
          "Build a new image on another host with the same root size and write it with the update command on this step. The home partition is preserved; only BIOS boot, ESP, and OS root are written.",
          "Build new image on another host with same root size; update writes BIOS boot, ESP, OS root only; home preserved.",
        ),
        media: lt(
          "Build a new image on another computer, then write it to the USB stick with the install applet using the same root size. The home partition survives.",
          "Build a new image on another computer and write it with the install applet using the same root size; the home partition is preserved.",
          "Build new image on another computer; write with install applet using same root size.",
        ),
        direct: lt(
          "After booting once to confirm the stick works, build a new image on another host and run the update command below with the same size and root size as the installed stick. For this guide's 32G build that is --root-size 14G.",
          "After confirming the stick boots, build a new image on another host and run the update command below with the same size and root size; for this 32G layout that is --root-size 14G.",
          "After the stick boots, build a new image on another host and run update with the same size and root size (14G root here).",
        ),
        commands: [
          "sudo nix run github:ojuny-project/ojuny-liveimg#update -- --device /dev/sdX --image ojuny-liveimg.img --size 32G --root-size 14G --yes",
        ],
        needs: lt(
          "The USB stick, and another computer or second live medium for building and writing the update.",
          "The USB stick and another computer or second live medium for updates.",
          "USB stick and another host or live medium for updates.",
        ),
        outcome: lt(
          "The OS on the USB stick is updated while /home keeps its files.",
          "USB OS updated; /home files preserved.",
          "USB OS updated; /home preserved.",
        ),
        warning: lt(
          "You cannot update the USB stick you are currently booted from. Run the update from another computer.",
          "Cannot update the currently booted stick; run update from another host.",
          "Cannot update booted stick; run from another host.",
        ),
        screenshot: "Terminal or Media Creator showing the live image update command output",
        graphic: "progress",
      },
    ],
  },
};

export interface PostInstallTask {
  id: string;
  title: LevelText;
  body: LevelText;
  commands?: string[];
  screenshot: string;
  graphic: GraphicKind;
}

export const COMMON_POST_INSTALL = [
  "post-login",
  "post-git",
  "post-settings",
  "post-updates",
  "post-recovery",
  "post-patches",
  "post-remove",
];

export const POST_INSTALL_TASKS: PostInstallTask[] = [
  {
    id: "post-login",
    title: lt("Log in, connect the network, and check that the system works", "Log in, connect, and verify the system", "Log in and verify the system."),
    body: lt(
      "Sign in with the account you created during installation. Desktop templates start a graphical login screen and then the desktop. Minimal and console templates start at a text login screen on the console. Connect to the network: on the desktop use the network applet, a small status control that opens network options; on a console or server, plug in a wired network cable; and on Wi-Fi, use the network text tool from the console. To open a terminal on the desktop, press Ctrl+Alt+T or open the application menu and search for Terminal. Use the commands below to check the installed flake folder, failed system services, and network status. Take a minute to look around the desktop or console.",
      "Sign in with the installer account and connect the network through the desktop applet, the network text tool on a console, or a wired cable. Open a terminal and use the commands below to verify the flake folder, failed services, and network status.",
      "Log in with the installer account, connect the network, and verify ~/repos/nix-flake, failed units, and network status with the commands below.",
    ),
    commands: [
      "ls ~/repos/nix-flake",
      "systemctl --failed",
      "ojuny network status",
    ],
    screenshot: "First login screen of the installed Ojuny system",
    graphic: "account",
  },
  {
    id: "post-git",
    title: lt("Set up git and commit your configuration to your repository", "Set up git and commit your configuration", "Commit the Git configuration."),
    body: lt(
      "The folder ~/repos/nix-flake is your system: it holds the Nix files that describe every setting. Open a terminal on the desktop or log in on the console. Git is a version control tool that records changes so you can review them and roll them back. Run the commands below in order to change to the folder, set your git name and email if this is a new machine, review the change list, stage everything, and commit the current state. Staging marks which files go into a commit, and a commit is a saved snapshot. If you entered a fork URL during installation or want a remote, check the remote list with the last command and push the commit after it is made.",
      "In ~/repos/nix-flake, use the commands below to set your Git name and email, review the status, stage all files, and commit the installed configuration. Check the remotes with the last command and push if origin is your fork.",
      "In ~/repos/nix-flake, run the commands below to set the Git identity, review, stage, commit, and check remotes; push if origin is your fork.",
    ),
    commands: [
      "cd ~/repos/nix-flake",
      'git config --global user.name "Your Name"',
      'git config --global user.email "you@example.com"',
      "git status",
      "git add -A",
      'git commit -m "initial ojuny configuration"',
      "git remote -v",
    ],
    screenshot: "Terminal showing the initial git commit of ~/repos/nix-flake",
    graphic: "git",
  },
  {
    id: "post-settings",
    title: lt("Open the settings application and make your first changes", "Open the settings app and make changes", "Open settings and make changes."),
    body: lt(
      "The settings menu is the main place to change options. On desktop templates, open the application menu and choose Settings. Each page contains switches, dropdown lists, and text entries. On server templates, open the web address shown after installation or http://<host>:8787 for the web panel. Change one setting at a time, press Save & rebuild, wait for the build to finish, and commit the change in ~/repos/nix-flake. From a terminal, the command below builds and activates the configuration.",
      "Open the settings menu from the application menu or open the web panel URL on servers. Change one setting at a time, press Save & rebuild, wait for the build to finish, and commit the flake. The command below performs the same build and activation from a terminal.",
      "Open settings from the application menu or the server web panel, change one setting, press Save & rebuild, and commit the flake; the command below rebuilds from a terminal.",
    ),
    commands: ["sudo ojuny rebuild"],
    screenshot: "Settings menu on the desktop template or web settings page on a server",
    graphic: "panel",
  },
  {
    id: "post-updates",
    title: lt("Update your system when you choose to do so", "Update your system whenever you choose", "Update the system when you choose."),
    body: lt(
      "Ojuny does not update by itself. To update, run the commands below in a terminal: update the nixpkgs input, check the configuration, build it, and set it for the next boot. A generation is a saved system version that you can select at startup. Use activate-now instead of activate-boot when you want the change immediately. If the new generation fails to start, choose the previous generation in the bootloader menu. The simple-nix-update-gui application keeps an installed system in sync with your flake repository, but it does not update package versions.",
      "Ojuny does not update automatically. Run the update, validation, build, and activation commands below manually; replace activate-boot with activate-now to apply the change immediately. simple-nix-update-gui syncs the repository only and does not update package versions. If the new generation fails to boot, select the previous generation in the bootloader.",
      "Ojuny does not update automatically; run the update, validation, build, and activation commands below manually. Use simple-nix-update-gui only to sync the repository, and select the previous generation in the bootloader if a new generation fails to boot.",
    ),
    commands: [
      "ojuny flake update nixpkgs",
      "ojuny flake validate",
      "ojuny flake build",
      "ojuny flake activate-boot",
    ],
    screenshot: "Terminal showing ojuny flake update and validate output",
    graphic: "progress",
  },
  {
    id: "post-secureboot",
    title: lt("Optional feature: turn on Secure Boot in settings", "Optional feature: turn on Secure Boot", "Optionally enable Secure Boot."),
    body: lt(
      "Secure Boot is an optional feature of modern computer firmware that only lets signed bootloaders run. A bootloader is the program that starts the operating system. Ojuny supports Secure Boot with Lanzaboote, which replaces systemd-boot. It works only on UEFI systems that use systemd-boot, not on BIOS or GRUB installations. Open the settings menu and go to the Secure Boot page, enable it, follow the template's Secure Boot guide to enroll keys, and rebuild. If you also use Windows, export and keep the BitLocker recovery key before changing firmware settings.",
      "Secure Boot is an optional firmware feature that only allows signed bootloaders to run. Ojuny uses Lanzaboote on UEFI systems with systemd-boot, not on BIOS or GRUB installations. Enable it on the Secure Boot page, follow the template enrollment guide, and keep the BitLocker recovery key for dual boot.",
      "Secure Boot is optional and uses Lanzaboote on UEFI systems with systemd-boot; enable it on the Secure Boot page, follow the template enrollment guide, and keep the BitLocker recovery key for dual boot.",
    ),
    screenshot: "Secure Boot settings page showing the enrollment controls",
    graphic: "shield",
  },
  {
    id: "post-recovery",
    title: lt("Know how to recover a computer that will not boot", "Know how to recover your system", "Learn how to recover."),
    body: lt(
      "If a change prevents the computer from starting, open the bootloader menu at startup and choose the previous generation, or choose Ojuny Recovery from the firmware boot menu. Ojuny Recovery is a signed recovery image on the Ojuny EFI system partition, or ESP, that starts the installed system without systemd-boot. If the boot menu or the ESP is broken, start the computer from a live USB to repair it. Use the commands below to check recovery and boot order status. Run the recovery rebuild command as the administrator account if you need to rebuild the recovery image.",
      "If a change will not boot, select the previous generation in the bootloader menu or choose Ojuny Recovery from the firmware boot menu. Ojuny Recovery starts the installed system from a signed image on the ESP without systemd-boot; use a live USB if the ESP is broken. Check recovery and boot order with the commands below, and rebuild the recovery image if needed.",
      "Roll back through the previous bootloader generation or the Ojuny Recovery firmware entry, and use a live USB if the ESP is broken. Check state with the commands below and rebuild the recovery image if needed.",
    ),
    commands: [
      "ojuny recovery status",
      "ojuny bootorder status",
      "sudo ojuny recovery rebuild",
    ],
    screenshot: "Bootloader menu showing the previous generation and Ojuny Recovery entry",
    graphic: "recovery",
  },
  {
    id: "post-patches",
    title: lt("Optional step: add patches to your system", "Optional step: add patches", "Optionally add patches."),
    body: lt(
      "Patches are optional Nix modules from the ojuny-patches registry. A module is a reusable piece of configuration. Use the commands below in a terminal to refresh the registry, list available patch IDs, and copy one module into your flake. Installing a patch does not enable it. Open the Patches page in the settings menu, turn on the patch you installed, then press Save & rebuild. Read the patch module before installing it because a patch has the same privileges as the rest of your configuration.",
      "Patches are optional Nix modules from the ojuny-patches registry. Use the commands below to sync the registry, list available patches, and install one module; installation does not enable it. Enable the patch on the Patches page and rebuild. Read a patch before installing it because patches have the same privileges as the rest of your configuration.",
      "Use the commands below to sync the registry, list available patches, and install a desired module; installing does not enable it. Enable the module on the Patches page and rebuild, and review patches before installing them because they have configuration privileges.",
    ),
    commands: [
      "ojuny-patches sync",
      "ojuny-patches list available",
      "ojuny-patches install zed",
    ],
    screenshot: "Patches settings page with a patch listed and disabled",
    graphic: "patches",
  },
  {
    id: "post-remove",
    title: lt("Stopping or removing Ojuny from your computer", "Stopping or removing Ojuny software", "Learn how to remove Ojuny."),
    body: lt(
      "Ojuny has no uninstaller because it is a NixOS configuration rather than a normal application. The installed system starts the NixOS generation built from ~/repos/nix-flake. To stop using Ojuny, switch the system to another NixOS flake or reinstall the computer and use Ojuny only as a reference.",
      "Ojuny has no uninstaller because it is a NixOS configuration. Switch the system to another NixOS flake or reinstall the machine and use Ojuny only as a reference.",
      "Ojuny has no uninstaller because it is a NixOS configuration; switch the system to another NixOS flake or reinstall the machine.",
    ),
    screenshot: "Ojuny system settings page with the about and generation information",
    graphic: "stop",
  },
  {
    id: "mainline-desktop",
    title: lt("Take a tour of the MangoWM desktop", "Take the desktop tour", "Tour the desktop."),
    body: lt(
      "Mainline starts in the MangoWM desktop with the Dux shell. Open the application menu and the settings menu, then use the first-boot pages to connect displays, pick a theme, and check your hardware.",
      "Mainline starts in the MangoWM desktop with the Dux shell. Use the application menu, settings menu, and first-boot pages to configure displays, theme, and hardware.",
      "Mainline starts in MangoWM with Dux; use the application menu, settings, and first-boot pages.",
    ),
    screenshot: "Mainline MangoWM desktop with the settings menu open",
    graphic: "layout",
  },
  {
    id: "mainline-multiboot",
    title: lt("Optional: show other operating systems in the boot menu", "Optional: add other operating systems", "Optionally enable multiboot."),
    body: lt(
      "Ojuny can show other operating systems through an optional rEFInd helper. rEFInd is a boot menu program. The helper is off by default, and the installer turns it on when it finds another internal system. Enable or disable it on the Secure Boot page.",
      "Ojuny can add an optional rEFInd Other systems entry for other operating systems. The installer enables it when it detects a second internal system, and you can toggle it on the Secure Boot page.",
      "An optional rEFInd helper adds an Other systems entry for other operating systems; the installer enables it when it detects a second internal OS, and you can toggle it on the Secure Boot page.",
    ),
    screenshot: "Secure Boot settings page showing the multiboot helper switch",
    graphic: "recovery",
  },
  {
    id: "minimal-console",
    title: lt("Work from the text console after installation", "Work from the console", "Use the console."),
    body: lt(
      "Minimal starts at a text login and has no desktop, no settings application, and no ojuny command-line tool. Your configuration is in ~/repos/nix-flake. Log in, then use the commands below to change to that folder, edit modules with a text editor, rebuild and switch to the new configuration, and stage and commit each successful change. Add a desktop or other modules to the flake when you want them.",
      "Minimal has no desktop, settings application, or ojuny CLI. Log in and use the commands below to enter ~/repos/nix-flake, rebuild with the installed configuration, and commit changes; edit modules with a text editor.",
      "Minimal has no desktop, GUI, or ojuny CLI; edit ~/repos/nix-flake with a text editor, then rebuild and commit with the commands below.",
    ),
    commands: [
      "cd ~/repos/nix-flake",
      "sudo nixos-rebuild switch --flake ~/repos/nix-flake#ojuny",
      "git add -A",
      'git commit -m "change minimal configuration"',
    ],
    screenshot: "Minimal template console login prompt",
    graphic: "docs",
  },
  {
    id: "minimal-updates",
    title: lt("Update the Minimal system when you choose", "Update Minimal when you choose", "Update Minimal."),
    body: lt(
      "Minimal has no automatic updates and no ojuny command-line tool. Use the commands below to change to ~/repos/nix-flake, update the flake inputs, build the new system for the next boot, and commit the updated lock file. A lock file records the exact versions of each input. Reboot when convenient. Use switch instead of boot in the rebuild command when you want the change immediately. Commit the updated lock file after a successful rebuild.",
      "Minimal does not update automatically. Use the commands below to update inputs, build the system for the next boot, and commit the lock file, then reboot. Replace boot with switch to activate immediately.",
      "Minimal does not update automatically; run the commands below to update inputs, build the boot generation, and commit flake.lock, then reboot.",
    ),
    commands: [
      "cd ~/repos/nix-flake",
      "nix flake update",
      "sudo nixos-rebuild boot --flake ~/repos/nix-flake#ojuny",
      "git add -A",
      'git commit -m "update minimal inputs"',
    ],
    screenshot: "Minimal console showing nix flake update and nixos-rebuild output",
    graphic: "progress",
  },
  {
    id: "pro-layouts",
    title: lt("Pick a GNOME layout preset for your desktop", "Pick a GNOME layout", "Pick a layout."),
    body: lt(
      "Pro uses GNOME, a desktop environment, with three layout presets: default, Windows-like, and macOS-like. A layout preset changes how windows, panels, and controls are arranged. Pick one in the settings menu, then rebuild. Only review-approved extensions are allowed.",
      "Pro uses GNOME with default, Windows-like, and macOS-like layout presets. Choose one in the settings menu and rebuild; only reviewed extensions are allowed.",
      "Pro provides GNOME with default, Windows-like, and macOS-like presets; choose one in settings and rebuild.",
    ),
    screenshot: "Pro GNOME session with the layout preset selector",
    graphic: "layout",
  },
  {
    id: "pro-security",
    title: lt("Review the security baseline settings in Pro", "Review the security baseline", "Review security settings."),
    body: lt(
      "Pro turns on a firewall that blocks incoming connections by default, keeps SSH remote login off, and restricts which extensions are allowed. Review the Security page and set the disk encryption and update policy that fit your workplace.",
      "Review the Security page and confirm the default-deny firewall, disabled SSH, extension allowlist, and disk encryption and update policy that fit your workplace.",
      "Review the Security page and confirm the firewall, disabled SSH, extension allowlist, encryption, and update policy.",
    ),
    screenshot: "Pro Security page showing firewall and update baseline controls",
    graphic: "shield",
  },
  {
    id: "obunny-apps",
    title: lt("Choose the applications that appear in the app drawer", "Choose the apps in the drawer", "Choose the drawer apps."),
    body: lt(
      "Obunny uses a simple desktop session with an app drawer that only shows approved applications. Add apps with desktop.obunny.apps in the settings file, then rebuild. The session deliberately has no terminal or system settings application.",
      "Add apps to the desktop.obunny.apps allowlist in the configuration and rebuild; the session intentionally has no terminal or system settings application.",
      "Add apps to desktop.obunny.apps and rebuild; the session has no terminal or settings app.",
    ),
    screenshot: "Obunny desktop session with the allowlisted app drawer open",
    graphic: "layout",
  },
  {
    id: "console-steam",
    title: lt("Sign in to Steam on the console", "Sign in to your Steam account", "Sign in to Steam."),
    body: lt(
      "The console starts directly into Steam Big Picture. Sign in to your Steam account. Steam stores the account in your home directory, not in the Nix flake configuration.",
      "The console boots into Steam Big Picture. Sign in with your Steam account; Steam stores its credentials in your home directory rather than in the flake.",
      "The console boots into Steam Big Picture; sign in with your Steam account, stored in your home directory.",
    ),
    screenshot: "Console Steam Big Picture sign-in screen",
    graphic: "gamepad",
  },
  {
    id: "console-controllers",
    title: lt("Pair a game controller with the console", "Pair a game controller", "Pair a controller."),
    body: lt(
      "Enable Bluetooth or connect a controller with a USB cable, then pair it in Steam Big Picture. Some Xbox wireless controllers may need the xpadneo driver enabled on the Controllers page.",
      "Enable Bluetooth or connect the controller by USB, then pair it in Steam Big Picture; Xbox Bluetooth controllers may require enabling xpadneo on the Controllers page.",
      "Enable Bluetooth or connect the controller by USB, then pair it in Steam Big Picture; Xbox controllers may need xpadneo.",
    ),
    screenshot: "Steam Big Picture controller settings with a paired controller",
    graphic: "gamepad",
  },
  {
    id: "console-management",
    title: lt("Open the web settings page for the console", "Open the web settings page", "Open the web settings."),
    body: lt(
      "Console runs nix-web-gui, a web-based settings application, on port 8787 by default. Open http://<console-address>:8787 from a phone or computer on the same network and sign in with your console account. nix-connect is also enabled.",
      "Console runs nix-web-gui on port 8787 with PAM login using the device account, and nix-connect is enabled by default.",
      "Console runs nix-web-gui on port 8787 with PAM login, and nix-connect is enabled.",
    ),
    screenshot: "Browser showing the console nix-web-gui settings page",
    graphic: "panel",
  },
  {
    id: "console-casting",
    title: lt("Optional: cast media from a phone to the console", "Optional: cast from a phone", "Optionally cast media."),
    body: lt(
      "Turn on the casting receivers you need on the Casting receiver page for AirPlay, Android YouTube, Spotify, or Miracast. Playback opens on the console screen and returns to Steam Big Picture when it stops.",
      "Enable the casting receivers you need on the Casting receiver page for AirPlay, Android YouTube, Spotify, or Miracast; playback opens on the console and returns to Big Picture when it stops.",
      "Enable the casting receivers you need on the Casting receiver page; playback opens on the console and returns to Big Picture when it stops.",
    ),
    screenshot: "Console Casting receiver settings page",
    graphic: "gamepad",
  },
  {
    id: "home-server-panel",
    title: lt("Open the home server control panel", "Open the server panel", "Open the panel."),
    body: lt(
      "Log in with your account and open the control panel web address shown after installation. The panel uses your normal account password. Only members of the wheel group, the administrator group, can sign in by default.",
      "Open the control panel URL shown after installation and log in through PAM with your primary account; only members of the wheel group are allowed by default.",
      "Open the panel URL and log in through PAM; only wheel group members are allowed by default.",
    ),
    screenshot: "Home Server web panel login page",
    graphic: "panel",
  },
  {
    id: "home-server-services",
    title: lt("Turn on optional services in the server panel", "Turn on services in the panel", "Enable panel services."),
    body: lt(
      "Optional services are off until you enable them. Start with the one you need, such as Nextcloud, media, or backups. DNS and the reverse proxy that directs web requests to the right service are already on.",
      "Optional services are off by default; enable the ones you need in the panel. DNS and the Caddy reverse proxy are already enabled.",
      "Optional services are off by default; enable the ones you need in the panel.",
    ),
    screenshot: "Home Server panel service list with optional services disabled",
    graphic: "modules",
  },
  {
    id: "home-server-nextcloud",
    title: lt("Read the generated Nextcloud admin password", "Read the Nextcloud admin password", "Read the Nextcloud password."),
    body: lt(
      "If you enable Nextcloud, a self-hosted file sync and sharing service, use the generated admin account to finish setup. Read its password on the server with the ojuny-server password get nextcloud command.",
      "If you enable Nextcloud, use the generated admin account to finish setup and read its password on the server with the ojuny-server password get nextcloud command.",
      "If you enable Nextcloud, use the generated administrator account to finish setup and read its password with the ojuny-server password get nextcloud command.",
    ),
    commands: ["ojuny-server password get nextcloud"],
    screenshot: "Terminal showing the Nextcloud admin password command output",
    graphic: "docs",
  },
  {
    id: "modular-panel",
    title: lt("Open the modular server web panel", "Open the modular server panel", "Open the server panel."),
    body: lt(
      "Log in to the web panel with your primary account. The panel uses PAM, the system login service, and allows members of the wheel administrator group by default.",
      "Log in to the web panel through PAM with your primary account; the wheel group is allowed by default.",
      "Log in to the web panel through PAM; the wheel group is allowed by default.",
    ),
    screenshot: "Modular Server web panel login page",
    graphic: "panel",
  },
  {
    id: "modular-modules",
    title: lt("Install optional services as server modules", "Install services as modules", "Add modules."),
    body: lt(
      "Modular Server does not include every service by default. Open the Server modules page, enable the module repository, then install the module you want. The service it provides starts disabled until you enable it.",
      "On the Server modules page, enable the module repository and install the module you want; the service it provides remains disabled until you enable it.",
      "Enable the repository on the Server modules page and install a module; the service stays disabled until enabled.",
    ),
    commands: ["server-modules list", "server-modules install ojuny-server-modules:nextcloud"],
    screenshot: "Modular Server panel Server modules page with a module selected",
    graphic: "modules",
  },
  {
    id: "fleet-status",
    title: lt("The Fleet controller is not ready yet", "Fleet is not ready yet", "Fleet is not ready."),
    body: lt(
      "The Fleet controller repository is still a design draft. There is no working controller or endpoint installation yet. Watch the repository for changes.",
      "The Fleet controller repository is still a draft and contains no working controller or endpoint installation yet.",
      "The Fleet controller repository remains a draft and contains no working controller or endpoint installation.",
    ),
    screenshot: "Fleet repository draft overview page",
    graphic: "cluster",
  },
  {
    id: "pentest-status",
    title: lt("The pentest server is not ready yet", "Pentest server is not ready yet", "Pentest is not ready."),
    body: lt(
      "The pentest server repository is still a design draft. The isolated lab, tool runner, and reporting parts are described but not implemented.",
      "The pentest server repository is still a draft; the isolated lab, tool runner, and reporting components are described but not implemented.",
      "The pentest server repository remains a draft; the isolated lab, tool runner, and reporting components are described but not implemented.",
    ),
    screenshot: "Pentest server design draft document",
    graphic: "shield",
  },
  {
    id: "ci-settings",
    title: lt("Set the CI server settings before first boot", "Set the CI server basics before first boot", "Set CI settings before first boot."),
    body: lt(
      "Before you deploy the CI server, set ci.git.username to your git user or organization, set ci.hydra.adminPasswordHash to an Argon2id hash, set ci.network.interface to the real network card name, and check ci.hostName. A hash is a scrambled representation of a password, and Argon2id is a secure hashing method. Make sure the account has a real SSH key, a file used for secure login, or a password.",
      "Before deploying the CI server, set ci.git.username, ci.hydra.adminPasswordHash, ci.network.interface, and ci.hostName, and ensure the account has a real SSH key or password.",
      "Before deployment, set ci.git.username, ci.hydra.adminPasswordHash, ci.network.interface, and ci.hostName, and ensure the account has an SSH key or password.",
    ),
    screenshot: "CI server settings page showing git, Hydra, network, and account fields",
    graphic: "panel",
  },
  {
    id: "ci-first-boot",
    title: lt("Check that the CI services are running", "Check the CI services", "Check CI services."),
    body: lt(
      "After reboot, open http://<host>:8787 for the web settings page, http://<host>:3000 for Hydra, and http://<host>:5055 for the LAN cache. Check that hydra-server, hydra-builder, nix-cache-discovery, nix-web-gui, and nix-connect are running.",
      "After reboot, verify the web settings page on port 8787, Hydra on port 3000, the LAN cache on port 5055, and that the core systemd units are running.",
      "After reboot, verify the web UI on 8787, Hydra on 3000, the LAN cache on 5055, and the core systemd units.",
    ),
    commands: [
      "systemctl status hydra-server hydra-queue-runner hydra-builder nix-cache-discovery nix-web-gui nix-connect",
    ],
    screenshot: "CI web GUI dashboard after first boot",
    graphic: "panel",
  },
  {
    id: "cluster-nodes",
    title: lt("Prepare the cluster flake and its node folders", "Prepare the flake and nodes", "Prepare the nodes."),
    body: lt(
      "Run the setup and check applications, then add node folders with the cluster scaffold helper. Each node has a host file, a hardware file, a base imports file, and an imports file.",
      "Run the setup and check apps, then scaffold node directories with the cluster helper so each node has host, hardware, base-imports, and imports files.",
      "Run the setup app, then scaffold node directories with the cluster helper for host, hardware, base-imports, and imports files.",
    ),
    screenshot: "Cluster repository showing a node directory and setup output",
    graphic: "cluster",
  },
  {
    id: "cluster-gui",
    title: lt("Open the cluster web GUI in a browser", "Open the cluster web GUI", "Open the cluster GUI."),
    body: lt(
      "Run the cluster GUI from a terminal against a writable copy of the repository, or enable it on a master node. Edit the flake, inspect the diff, and save staged changes. A diff shows what changed.",
      "Run the cluster GUI from a terminal against a writable checkout or enable it on a master node, then edit the flake, inspect the diff, and save staged changes.",
      "Run the cluster GUI from a terminal on a writable checkout or enable it on a master node; edit, diff, and save staged changes.",
    ),
    screenshot: "Cluster web GUI showing the node and service editor",
    graphic: "panel",
  },
  {
    id: "cluster-secrets",
    title: lt("Set up encrypted SOPS secrets for the cluster", "Set up SOPS encrypted secrets", "Set up SOPS secrets."),
    body: lt(
      "Cluster secrets are stored in encrypted files managed by SOPS. A secret is a sensitive value such as a password or key. Use the .sops.yaml creation rules on your master node. Never commit plaintext secrets, which means unencrypted secrets, to the repository.",
      "Cluster secrets live in SOPS-encrypted files using the .sops.yaml creation rules on your master node. Never commit plaintext secrets.",
      "Cluster secrets use SOPS-encrypted files with .sops.yaml creation rules on the master node; never commit plaintext secrets.",
    ),
    screenshot: "Cluster repository showing encrypted secret files and .sops.yaml",
    graphic: "shield",
  },
  {
    id: "custom-docs",
    title: lt("Follow the documentation for your custom template", "Follow your template documentation", "Read your template docs."),
    body: lt(
      "Your custom template defines its own settings and first-boot steps. Make sure it follows the Ojuny module contract, which is the set of required module rules, provides a prepare-repo application, and documents how to rebuild. Commit the prepared flake and read its README file, the main documentation file in a repository.",
      "Your custom template defines its own settings and first-boot steps. Ensure it follows the Ojuny module contract, provides a prepare-repo app, and documents rebuilds, then commit the prepared flake.",
      "Your custom template defines its own settings and first-boot steps; ensure it follows the Ojuny module contract, provides a prepare-repo app, documents rebuilds, and commit the prepared flake.",
    ),
    screenshot: "Custom template README and repository root",
    graphic: "docs",
  },
];

export function postInstallTaskById(id: string): PostInstallTask | undefined {
  return POST_INSTALL_TASKS.find((task) => task.id === id);
}

export function postInstallForTemplate(template: TemplateEntry): PostInstallTask[] {
  const common =
    template.id === "minimal"
      ? ["post-login", "post-git", "minimal-console", "minimal-updates", "post-remove"]
      : COMMON_POST_INSTALL;
  const ids = [...new Set([...common, ...template.postInstall])];
  return ids
    .map((id) => postInstallTaskById(id))
    .filter((task): task is PostInstallTask => Boolean(task));
}
