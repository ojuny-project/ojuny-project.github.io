import {
  lt,
  type FlowDefinition,
  type LevelText,
  type FlowStep,
  type StepOption,
} from "../install-flow-shared";

const adminOptions: StepOption[] = [
  {
    id: "ojuny",
    title: lt(
      "Option A: Use an Ojuny admin computer, which already includes the settings for nix-connect.",
      "Option A: Use an Ojuny admin computer.",
      "Option A: Use an Ojuny admin host.",
    ),
    body: lt(
      "Choose this option if the admin computer already runs Ojuny, a Linux system that includes a settings app. The admin computer is the computer that controls the install. The Device management screen in Ojuny settings turns on the nix-connect background service, opens the network ports it needs, enables local network discovery, and installs both the terminal client and the graphical client at the same time. A background service is a program that keeps running without a window.",
      "Use this option when the admin computer runs Ojuny. The Device management screen in Ojuny settings enables the nix-connect daemon, firewall ports, discovery, command line client, and graphical client together. The daemon is the background service that performs nix-connect work.",
      "Use this option when the admin computer runs Ojuny. Device management enables the nix-connect daemon, firewall rules, discovery, CLI, and GUI together.",
    ),
    actions: [
      lt(
        "Open the Ojuny settings app. Open the Device management screen.",
        "Open Ojuny settings and open Device management.",
        "Open Ojuny settings and select Device management.",
      ),
      lt(
        "Check that Primary account is filled in. The primary account is the ordinary user account that nix-connect will use for remote sign-in and for permission checks on this computer. Turn on Enable nix-connect.",
        "Set Primary account if it is empty, then turn on Enable nix-connect. The primary account is the user nix-connect uses for SSH and permission checks on this computer.",
        "Ensure Primary account is set, then enable Enable nix-connect. The primary account is the user that nix-connect uses for SSH and permission checks on this host.",
      ),
      lt(
        "Save the change and rebuild. The rebuild installs the daemon as a system service, opens the local network discovery and control ports on private networks, enables discovery, and installs the command line client and the graphical client.",
        "Save and rebuild to install the daemon, firewall entries, discovery, command line client, and graphical client.",
        "Save and rebuild, which installs the daemon, firewall rules, discovery, CLI, and GUI.",
      ),
      lt(
        "When the rebuild finishes, open the nix-connect window. If you prefer to type commands in a terminal, switch this guide to Direct commands and use the commands listed on this step. A terminal is a text window where you type commands.",
        "When the rebuild finishes, open the nix-connect window. Alternatively, switch the guide to Direct commands to verify the daemon and management key in a terminal.",
        "Open the nix-connect window after the rebuild, or switch to Direct commands to verify the daemon and key in a terminal.",
      ),
    ],
  },
  {
    id: "nixos",
    title: lt(
      "Option B: Use an admin computer that runs NixOS, a Linux system configured by a flake, without Ojuny.",
      "Option B: Use another NixOS admin computer.",
      "Option B: Use another NixOS admin host.",
    ),
    body: lt(
      "Choose this option if the admin computer runs NixOS but not Ojuny. NixOS is a Linux operating system whose configuration is written in files. A flake is a NixOS configuration project that lists its inputs and outputs. You add nix-connect as an input in the flake, import the nix-connect NixOS module, and enable the service. A module is a reusable configuration file that adds options to NixOS. The module creates the daemon service, the nix-connect user group, the firewall entries, discovery, and a local permission service.",
      "Use this option if the admin computer runs NixOS without Ojuny. Add the nix-connect flake input, import its NixOS module, enable the service with discovery, and rebuild the system. The module creates the daemon service, the nix-connect group, firewall entries, discovery, and the local permission service.",
      "Add the github:ojuny-project/nix-connect flake input, import nixosModules.default, enable the service with discovery, and rebuild.",
    ),
    actions: [
      lt(
        "Open the flake configuration for the admin computer and add github:ojuny-project/nix-connect as a flake input. This tells Nix where to download nix-connect from.",
        "Add github:ojuny-project/nix-connect as a flake input in the admin computer configuration.",
        "Add github:ojuny-project/nix-connect as a flake input.",
      ),
      lt(
        "In the host configuration, import the nix-connect NixOS module inputs.nix-connect.nixosModules.default. Set services.nix-connect.enable to true and set services.nix-connect.discovery.auto to true. These settings turn on the background service and automatic local network discovery.",
        "Import inputs.nix-connect.nixosModules.default in the host configuration, enable services.nix-connect, and enable services.nix-connect.discovery.auto.",
        "Import inputs.nix-connect.nixosModules.default, then set services.nix-connect.enable and services.nix-connect.discovery.auto to true.",
      ),
      lt(
        "Rebuild the admin computer with your usual NixOS rebuild command and wait for it to finish. After the rebuild, the nix-connect daemon runs as a system service, and the firewall allows discovery and management traffic on the local network.",
        "Rebuild the admin computer and wait for the nix-connect daemon service to start. The firewall then allows discovery and management traffic on the local network.",
        "Rebuild the host and verify that the daemon starts.",
      ),
      lt(
        "Open the nix-connect graphical client, or run the terminal client in a terminal. You can also switch this guide to Direct commands to check the daemon and create a management key.",
        "Open the nix-connect client, or switch to Direct commands to verify the daemon and create a management key.",
        "Launch the nix-connect client, or verify the daemon and create a management key through Direct commands.",
      ),
    ],
  },
];

const nixConnectSteps: FlowStep[] = [
  {
    id: "configure-admin",
    title: lt(
      "Enable nix-connect on the admin computer, the computer that controls the install.",
      "Enable nix-connect on the admin computer.",
      "Configure the nix-connect admin host.",
    ),
    body: lt(
      "nix-connect is a tool for managing NixOS machines over your local network. Its local service is called the daemon. The daemon advertises this computer, discovers other devices, holds the management keys, and runs jobs such as building the deploy target ISO. Management keys are cryptographic keypairs that authorize management of other devices. The nix-connect window and the terminal interface are frontends that talk to the daemon, and both need the daemon running. In this step you turn on the daemon on the admin computer and make sure it has a selected management key. On an Ojuny computer, use the settings app. On another NixOS computer, add the nix-connect module and rebuild.",
      "nix-connect manages devices over the local network. Its daemon advertises the host, discovers peers, holds management keys, and runs jobs. The command line, terminal, and graphical clients are frontends that talk to the daemon. Enable the daemon on the admin computer through the Ojuny Device management screen or the nix-connect NixOS module, then verify that a management key is selected.",
      "Enable the nix-connect daemon on the admin host through Ojuny Device management or the nix-connect NixOS module with discovery enabled. The CLI, TUI, and GUI are daemon clients. Verify that the daemon is running and that a management key is selected.",
    ),
    media: lt(
      "Choose the option that matches how the admin computer is set up. The option you choose sets up the daemon and the management key that the rest of this guide uses.",
      "Choose the option that matches the admin computer: Ojuny settings or the NixOS module. This enables the daemon and the management key used by the rest of the guide.",
      "Choose Ojuny Device management or the nix-connect NixOS module for the admin host.",
    ),
    options: adminOptions,
    direct: lt(
      "Use these commands in a terminal on the admin computer. A terminal is a text window where you type commands and press Enter. The first command asks the daemon whether it is running and prints its status. The second command lists the management keys stored on this computer. The third command creates a new management key and selects it, but you should run it only when no key is selected.",
      "Run these commands in order on the admin computer: check that the daemon is running, list the management keys, and create and select a key only if none is selected.",
      "Verify the daemon and management keys, and create and select a key only when none is selected.",
    ),
    directActions: [
      lt(
        "Run the status command below. It asks the daemon for its identity and state, including the device fingerprint, which is a short unique identifier for this computer, and the discovery status, which says whether other devices can find it. If the command reports that the daemon is unavailable or the service is not running, go back to Enable nix-connect on this step and rebuild before continuing.",
        "Run the status command and confirm that the daemon answers with its identity and discovery state. If it does not answer, enable the service first.",
        "Run the status command and confirm that the daemon is reachable and that discovery is active.",
      ),
      lt(
        "Run the key list command below. A management key is a pair of cryptographic keys that nix-connect uses to authorize management of other devices. The private key stays only on this computer, and the public key can be shared safely. The list shows every key this computer holds and marks the selected key. The selected key is used for pairing and is built into the deploy target ISO.",
        "Run the key list command to see the management keys this computer holds and which one is selected. The selected key is used for pairing and for the deploytarget ISO.",
        "Run the key list command and note the selected management key.",
      ),
      lt(
        "If the list is empty or no key is marked as selected, run the rotate command below. The rotate command creates a new management key, stores its private half only on this computer, and selects it. Do not run it if a key is already selected unless you intend to make a new key and rebuild the deploy target ISO with it.",
        "Only if no key is selected, run the rotate command to create and select one. Otherwise, skip it.",
        "Run the rotate command only when no key is selected.",
      ),
      lt(
        "Keep the admin computer turned on and connected to the same local network as the target from now on. The next step builds the deploy target ISO with the selected management key.",
        "Keep the admin computer online on the same network as the target. The next step uses the selected key.",
        "Keep the admin host online on the LAN. The next step embeds the selected key.",
      ),
    ],
    commands: ["nixconnect status", "nixconnect key list", "nixconnect key rotate"],
    needs: lt(
      "You need an admin computer on the same local network as the target. The admin computer must run Ojuny or NixOS, have the prepared tools needed for this guide, and allow you to rebuild its system configuration. On Ojuny, the primary account must already be set.",
      "You need an admin computer on the same local network as the target, running Ojuny or NixOS, with the prepared tools and permission to rebuild it. On Ojuny, the primary account must be set.",
      "The admin host runs Ojuny or NixOS on the target LAN, has the prepared tools and rebuild access, and on Ojuny has a primary account set.",
    ),
    outcome: lt(
      "The nix-connect daemon is running on the admin computer. The graphical window and terminal client open, and one management key is selected for pairing and for building the deploy target.",
      "The daemon is running, a client opens, and one management key is selected.",
      "The daemon is running, a client is reachable, and a management key is selected.",
    ),
    screenshot:
      "Ojuny settings Device management page with Enable nix-connect turned on, or the nix-connect terminal status output on another NixOS host",
    extraScreenshots: [
      "nix-connect graphical window showing the admin computer identity and device list",
      "Management key list with the selected key marked",
    ],
    graphic: "network",
  },
  {
    id: "build",
    title: lt(
      "Build the deploy target image, the small live system you will write to the USB stick.",
      "Build the deploy target image.",
      "Build the deploytarget ISO.",
    ),
    body: lt(
      "The deploy target image, also called the deploytarget ISO, is a small live NixOS system that you will write to a USB stick. An ISO is a single image file that contains a complete bootable system. You build the image on the admin computer while the nix-connect daemon is running and a management key is selected. The daemon builds a small wrapper around the deploytarget configuration, adds the selected management public key, uses Nix to build an ISO file, and places the result in an output link. An output link is a shortcut in the file system that points to the built file. The ISO does not contain the private key. It carries only the public key that lets the target accept this admin computer.",
      "Build the deploytarget ISO on the admin computer with the daemon running and a management key selected. The daemon wraps the deploytarget configuration with the selected management public key, builds the ISO with Nix, and writes the result under deploy-target-iso/iso/.",
      "Build the deploytarget ISO through the daemon using the selected management public key. The wrapper extends nixosConfigurations.deploytarget, and the output is written under deploy-target-iso/iso/.",
    ),
    media: lt(
      "Use the Deploytarget tile in Media Creator on the admin computer. Media Creator is the graphical tool for building and writing system images. The daemon performs the Nix build and reports progress as a job. A job is a task whose progress and result nix-connect tracks.",
      "Open Deploytarget in Media Creator on the admin computer, then select Build. The daemon runs the build as a job.",
      "In Media Creator, open Deploytarget and select Build. The daemon runs the build as a job.",
    ),
    mediaActions: [
      lt(
        "Make sure Media Creator is open on the admin computer and that the nix-connect daemon from the previous step is running. Media Creator talks to the local daemon to build the deploytarget image, so the daemon must be available.",
        "Open Media Creator on the admin computer while the nix-connect daemon is running.",
        "Open Media Creator while the nix-connect daemon is running.",
      ),
      lt(
        "Open the Build screen and click the Deploytarget tile. This tile builds the nix-connect deploy target image. Do not choose Attended installer, Unattended installer, or Live image, because those are different images.",
        "Open Build and click Deploytarget. Do not choose the Attended installer, Unattended installer, or Live image tiles.",
        "Open Build, then click Deploytarget instead of the installer or Live image tiles.",
      ),
      lt(
        "Check that the Deploytarget screen shows the selected management key or identity, then press Build. The daemon builds the image in the background, and Media Creator shows the live build log, which is the running text output from the build. The first build can take several minutes because Nix downloads packages and creates the ISO.",
        "Confirm that the selected management key or identity is shown, then press Build and watch the job log. The first build takes several minutes while Nix downloads packages and builds the image.",
        "Confirm the selected management key or identity, press Build, and watch the daemon job log.",
      ),
      lt(
        "Wait until the build finishes successfully and the new deploy target image appears in the Write screen. If the build fails, read the last lines of the log and check network access, daemon status, and that a management key is selected before retrying.",
        "Wait for the image to appear in Write. If the build fails, check the log, network access, daemon status, and selected key before retrying.",
        "Wait for the Write entry. If the build fails, inspect the log, network access, daemon status, and key selection.",
      ),
    ],
    direct: lt(
      "Use a terminal on the admin computer. The command asks the daemon to build the image and creates an output link named deploy-target-iso in the current folder. The current folder is the folder the terminal is open in.",
      "Run the build command in a terminal on the admin computer. It creates the output link deploy-target-iso in the current directory.",
      "Run the build command in a terminal on the admin host. The output link deploy-target-iso is created in the current directory.",
    ),
    directActions: [
      lt(
        "Open a terminal on the admin computer and change to the folder where you want the output link to appear. The deploy target USB writing step expects the link at deploy-target-iso in the current folder.",
        "Open a terminal on the admin computer in the folder where the output link should be created.",
        "Open a terminal in the output directory.",
      ),
      lt(
        "Confirm that the nix-connect daemon is running and that the management key you want to embed is selected. The previous step checked both. The daemon uses the selected key for this image, and the image contains only the public half of the key.",
        "Confirm that the daemon is running and the intended management key is selected before building.",
        "Confirm the daemon status and the selected management key.",
      ),
      lt(
        "Run the build command below. It builds the image as a daemon job and creates the deploy-target-iso output link. When it finishes, the ISO file is at deploy-target-iso/iso/deploytarget-<short-id>.iso, where the short id identifies the target daemon configuration. Wait for the command to finish before continuing.",
        "Run the build command. The ISO is written under deploy-target-iso/iso/ with the short id in its name.",
        "Run the build command. The ISO is written to deploy-target-iso/iso/deploytarget-<short-id>.iso.",
      ),
    ],
    commands: ["nixconnect build-iso --output ./deploy-target-iso"],
    needs: lt(
      "You need the admin computer from the previous step, the nix-connect daemon running, one management key selected, a network connection so Nix can download packages, and enough free disk space for the ISO file.",
      "You need the admin computer with the daemon running, a selected management key, network access, and disk space for the ISO.",
      "You need the admin host, the running daemon, a selected management key, network access, and disk space for the ISO.",
    ),
    outcome: lt(
      "The deploy target image is built. It appears in the Media Creator Write screen, or it is stored under deploy-target-iso/iso/ when you use direct commands.",
      "The deploy target image is built and ready to write.",
      "The deploytarget ISO is built at deploy-target-iso/iso/.",
    ),
    screenshot:
      "Media Creator Deploytarget build page with the selected management key and Build button visible",
    extraScreenshots: [
      "Media Creator build log showing the deploy target job running",
      "Media Creator Write list with the finished deploy target image",
    ],
    graphic: "build",
  },
  {
    id: "write",
    title: lt(
      "Write the deploy target to the USB stick, the removable storage device used to start the target computer.",
      "Write the deploy target to the USB stick.",
      "Write the deploytarget ISO to the USB stick.",
    ),
    body: lt(
      "Now copy the finished deploy target ISO onto the USB stick. A USB stick is a small removable storage device that plugs into a USB port. Writing an ISO replaces everything on the stick and makes it bootable, which means the computer can start from it, so the USB stick will be erased. Choose the USB stick's whole disk device, such as /dev/sdb, not a partition such as /dev/sdb1. A disk is the whole storage device, and a partition is a section of that disk. The resulting USB stick is the deploy target media that you will start the target computer from.",
      "Write the built deploytarget ISO to the USB stick. Writing erases the entire stick, so choose the USB whole disk, not a partition or an internal drive. The stick becomes the bootable deploy target medium.",
      "Write the deploytarget ISO to the USB whole disk. This erases the stick, so do not select a partition or internal disk.",
    ),
    media: lt(
      "Open Media Creator on the admin computer and open the Write screen. The Write screen copies a built image to a USB stick.",
      "Open the Write screen in Media Creator.",
      "Open Media Creator, then open Write.",
    ),
    mediaActions: [
      lt(
        "Plug the USB stick into the admin computer and open Write in Media Creator. If the stick is new or contains files you need, copy those files somewhere else first because writing erases the whole stick.",
        "Insert the USB stick, copy any files you need off it, and open Write in Media Creator.",
        "Insert the USB stick, back up any needed files, and open Write.",
      ),
      lt(
        "Select the newly built deploy target image in the Write list. It is the image that appeared after the Deploytarget build and is named with the deploytarget short id. Do not select an attended or unattended installer image.",
        "Select the newly built deploy target image in the Write list.",
        "Select the deploytarget image.",
      ),
      lt(
        "Press Write and choose the USB stick's whole disk from the device chooser, which is the list of disks available to write. Identify the stick by its size and model, not only by its drive letter, and make sure it is the USB stick and not an internal disk.",
        "Press Write, choose the USB whole disk by size and model, and confirm that it is not an internal disk.",
        "Press Write and select the USB whole disk.",
      ),
      lt(
        "Confirm the write and wait for Media Creator to finish. When it reports success, safely remove the USB stick from the admin computer. Safe removal means ejecting or unmounting it so all data is written before you unplug it.",
        "Confirm the write and wait for completion, then safely remove the USB stick.",
        "Confirm the write, wait for completion, and remove the USB stick.",
      ),
    ],
    direct: lt(
      "Run the disk list command first. It lists the disks on the admin computer. Find the USB whole disk, replace /dev/sdX in the write command with that disk name, and then run the write command. Writing erases the chosen disk. A command is a line of text you type in a terminal and run with Enter.",
      "Run the disk list command, find the USB whole disk, replace /dev/sdX in the write command with that disk, then run the command to write deploy-target-iso/iso/*.iso. Writing erases the device.",
      "Run the disk list command, replace /dev/sdX with the USB whole disk, and run the write command for deploy-target-iso/iso/*.iso.",
    ),
    directActions: [
      lt(
        "Plug the USB stick into the admin computer, then run the disk list command below. It lists whole disks with their name, size, model, and transport. Transport describes how the disk connects, and a transport value of usb identifies the USB stick.",
        "Insert the USB stick and run the disk list command to see whole disks with size, model, and transport.",
        "Insert the USB stick and run the disk list command.",
      ),
      lt(
        "Find the USB stick by its size and model, and note its whole disk name, such as /dev/sdb. Do not use a partition name with a number at the end, such as /dev/sdb1. Do not choose the admin computer's internal disk.",
        "Identify the USB whole disk, such as /dev/sdb, by size and model. Do not choose a partition or the internal disk.",
        "Choose the USB whole disk, such as /dev/sdb, rather than a partition or the internal disk.",
      ),
      lt(
        "Replace /dev/sdX in the write command below with that whole disk name, then run the command. The command copies the ISO to the raw disk, shows progress output, and flushes the write before finishing. Flushing means making sure all data is saved to the device. Wait for the prompt to return before unplugging the stick.",
        "Replace /dev/sdX with the USB whole disk and run the write command. Wait for the command to finish and flush the data.",
        "Replace /dev/sdX, run the write command, and wait for the command to finish and flush.",
      ),
      lt(
        "Run the disk list command again if you want to confirm that the stick changed, then safely remove it. Label the stick or keep it separate so you do not confuse it with another USB drive later.",
        "Safely remove the USB stick and keep it separate from other drives.",
        "Remove the USB stick safely.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo dd if=deploy-target-iso/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
    ],
    needs: lt(
      "You need an 8 GB or larger USB stick and the built deploy target image from the previous step. The stick must be at least 8 GB because the image and its file system need that much space.",
      "You need an 8 GB or larger USB stick and the built deploy target image.",
      "You need an 8 GB or larger USB stick and the built deploytarget ISO.",
    ),
    outcome: lt(
      "The USB stick is now bootable as a deploy target and is ready to use on the target computer.",
      "The bootable deploy target USB stick is ready.",
      "The bootable deploytarget USB stick is ready.",
    ),
    screenshot:
      "Media Creator Write section with the new deploy target image selected",
    extraScreenshots: [
      "Media Creator USB whole disk selection dialog showing size and model",
      "Media Creator write completion message",
    ],
    graphic: "usb",
  },
  {
    id: "boot",
    title: lt(
      "Start the target computer from the USB stick and connect it to nix-connect.",
      "Boot the target and connect it to nix-connect.",
      "Boot the target and discover it with nix-connect.",
    ),
    body: lt(
      "Now start the target computer from the deploy target USB stick. The target computer is the machine that receives Ojuny. Booting means starting the computer and loading a system from the USB stick. The target starts a small live NixOS system with no desktop. A live system runs from the USB stick without installing anything yet. The target shows a text console on tty1, which is the first text screen, with a message explaining that the nix-connect daemon is running and how to connect Wi-Fi with nmtui. nmtui is a text-based tool for connecting to wireless networks. On a wired network, the target gets an address automatically with DHCP, which is a network service that assigns addresses to computers, and connects to the admin computer through discovery. Discovery is the process where devices find each other on the local network. When the daemon is up, the target appears in the nix-connect device list on the admin computer with kind live, which means it is running the live USB environment rather than an installed system.",
      "Boot the target from the deploy target USB stick. The live system starts the nix-connect daemon, configures wired networking with DHCP automatically, and appears in the admin computer device list with kind live. On Wi-Fi, use nmtui on the target console to join the network first.",
      "Boot the deploytarget USB stick on the target. The live image starts the daemon, configures wired networking with DHCP, and appears as a live device on the admin host. Wi-Fi requires nmtui on tty1.",
    ),
    media: lt(
      "Turn on the target with the USB stick, connect it to the network, then open the nix-connect window on the admin computer and look for the new live device.",
      "Boot the target and open the nix-connect window on the admin computer to find the new live device.",
      "Boot the target with network access, then locate the live device in nix-connect.",
    ),
    mediaActions: [
      lt(
        "Plug only the deploy target USB stick into the target computer, make sure the admin computer and the target are on the same network, and turn the target on. If the firmware, the software built into the computer that starts it, asks for a boot menu key, press the key shown at startup, such as F12, F11, Esc, or F8, and choose the UEFI USB entry for the stick. UEFI is the modern firmware mode that starts the operating system.",
        "Insert only the deploy target USB stick into the target, power it on, open the boot menu, and choose the UEFI USB entry.",
        "Insert only the deploytarget USB stick, power on the target, and boot the UEFI USB entry.",
      ),
      lt(
        "On a wired connection, wait for the target console to finish booting. It logs in automatically on tty1 and shows a message that the daemon is running. DHCP configures the wired network without any typing. On Wi-Fi, use the NetworkManager text tool, nmtui, on the target console to choose and connect to your network, then wait for the daemon to announce itself on the local network.",
        "Wait for the live console when using wired networking. On Wi-Fi, join the network with nmtui on the target console.",
        "Wait for tty1. Wired networking uses DHCP automatically, and Wi-Fi requires nmtui on the target console.",
      ),
      lt(
        "Open the nix-connect window on the admin computer. The device table lists discovered devices with columns for host name, id, address, kind, state, and status. Look for the new target whose host name is deploy-target and whose kind is live. If other devices are listed, choose the one that matches the target you just booted.",
        "Open the nix-connect window on the admin computer and find the new deploy-target row with kind live.",
        "Open nix-connect and locate the deploy-target row with kind live.",
      ),
      lt(
        "Click the live target row to select it and note its host name, short id, and address for the next steps. If it does not appear after a minute, check that both computers are on the same local network, that the target has a network connection, that discovery ports 5060 and 5061 are not blocked, and that guest network isolation or a VPN is not separating the two computers. A VPN is a private network tunnel that can hide devices from each other.",
        "Select the live target and note its id. If it is missing, check the LAN, network link, discovery ports, and network isolation.",
        "Select the live target. If it is absent, verify the LAN, the network link, ports 5060 and 5061, and network isolation.",
      ),
    ],
    direct: lt(
      "Start the target and connect it to the network, then run the device list command on the admin computer and copy the live target id for pairing. The id is the short identifier that nix-connect shows for the target.",
      "Boot the target, then run the device list command on the admin computer and note the live target id.",
      "Boot the target, run the device list command on the admin host, and note the live target id.",
    ),
    directActions: [
      lt(
        "Plug only the deploy target USB stick into the target computer, power it on, open the firmware boot menu with its boot key, such as F12, F11, Esc, or F8, and choose the UEFI USB entry.",
        "Insert only the deploy target USB stick, boot the target, and choose the UEFI USB entry from the boot menu.",
        "Boot the target from the UEFI USB entry with no other install USB attached.",
      ),
      lt(
        "Wait for the live console on the target. Wired networking connects automatically with DHCP. On Wi-Fi, use the NetworkManager text tool, nmtui, on the target console to join the network, then return to the admin computer.",
        "Wait for the live console with wired DHCP, or connect Wi-Fi with nmtui on the target console.",
        "Wait for tty1. Wired DHCP is automatic, and Wi-Fi uses nmtui.",
      ),
      lt(
        "On the admin computer, open a terminal and run the device list command below. Find the new device with host name deploy-target and kind live, and note its short id or fingerprint to use as <device> in the next steps. If it is missing, check the same network and firewall conditions described for the desktop window.",
        "Run the device list command on the admin computer, find the deploy-target live device, and note its id.",
        "Run the device list command and note the deploy-target live id.",
      ),
    ],
    commands: ["nixconnect devices"],
    needs: lt(
      "You need the target computer with the deploy target USB stick, power connected, and a network connection on the same local network as the admin computer. On Wi-Fi, you also need the network name and password to enter on the target console.",
      "You need the target computer, the deploy target USB stick, power, and a connection to the same local network as the admin computer. On Wi-Fi, you need the network credentials on the target console.",
      "You need the target host, the deploytarget USB stick, power, and LAN connectivity, plus Wi-Fi credentials if you use nmtui.",
    ),
    outcome: lt(
      "The target is running the live deploy target system and appears in nix-connect on the admin computer with kind live.",
      "The live target appears in the admin device list with kind live.",
      "The live target is visible to the admin host.",
    ),
    warning: lt(
      "The deploy target ISO is unsigned, which means it does not carry a digital signature that Secure Boot can verify, so turn Secure Boot off on the target before booting it. Secure Boot is a firmware feature that blocks unsigned boot software. Do not attach another install USB or USB drive to the target while the live target is running.",
      "The deploy target ISO is unsigned, so disable Secure Boot on the target. Do not attach another install USB or USB drive while the live target is running.",
      "The unsigned deploytarget ISO requires Secure Boot to be off on the target. Do not attach any other install USB or USB drive.",
    ),
    screenshot:
      "nix-connect device window on the admin computer showing the new deploy-target device with kind live",
    extraScreenshots: [
      "Firmware boot menu on the target with the UEFI deploy target USB entry highlighted",
      "Target tty1 console showing the deploy target welcome message and network tool hint",
    ],
    graphic: "boot",
  },
  {
    id: "pair",
    title: lt(
      "Pair the target with the admin computer, which records that the admin computer is allowed to manage the target.",
      "Pair the target with the admin computer.",
      "Pair the live target.",
    ),
    body: lt(
      "Pairing is how nix-connect records that the admin computer is allowed to manage the target. The admin computer holds a management key, which is a cryptographic keypair used to authorize management. When the target boots from the deploy target ISO you built, the ISO already contains the public half of the selected management key, so the target already accepts that key. This is why booting the ISO acts as consent, and pairing finishes in one action without a code. If the target does not already accept the key, nix-connect starts a two-step pairing. The target shows a pending request with a short code, a person at the target approves it locally, and the admin computer confirms the same short code. The matching code detects a relay that tries to substitute keys.",
      "Pairing adds the target to the admin computer's managed device list. The deploytarget ISO embeds the selected management public key, so a target booted from it already trusts the admin key and pairing completes in one step. Otherwise, approve the pending request on the target and confirm the matching code on the admin computer.",
      "Pair the live target. The deploytarget ISO seeds the selected management public key, so ISO-booted targets complete pairing in one step. Otherwise, approve the pending request locally on the target and confirm the matching code on the admin host.",
    ),
    media: lt(
      "Use the nix-connect window on the admin computer. Select the live target and choose Pair if the target is not already recorded as managed.",
      "In the nix-connect window, select the live target and choose Pair only if it is not already managed.",
      "Select the live target and choose Pair if it is not already managed.",
    ),
    mediaActions: [
      lt(
        "In the nix-connect window on the admin computer, click the live deploy-target device row. Then click Pair. The window contacts the target using the selected management key and asks whether the target already accepts that key.",
        "Select the live target and choose Pair.",
        "Select the live target and click Pair.",
      ),
      lt(
        "For a target booted from your deploy target ISO, the target already accepts the selected key, so pairing finishes in one action and the target moves into your managed devices list. No code needs to be typed because the ISO boot itself was the local approval.",
        "For this ISO, the target already accepts the key, so pairing finishes in one step with no code.",
        "For the ISO-booted target, pairing finishes in one step.",
      ),
      lt(
        "If a pairing dialog shows a short code instead, the target did not already accept that key. Read the same short code on the target console, approve the pending pairing request there, then enter or confirm that matching code on the admin computer. Stop if the two codes do not match exactly.",
        "If a code is shown, approve the matching request on the target console, then confirm the same code on the admin computer. Stop if the codes differ.",
        "If prompted, approve the pending request on the target and confirm the matching code on the admin host. Stop if the codes differ.",
      ),
    ],
    direct: lt(
      "Run the pair start command with the target id. Run the pair confirm command only if a code is printed. A code is the short confirmation value shown on both computers.",
      "Run the pair start command with the target id, and run the pair confirm command only when a code is printed.",
      "Run the pair start command. If a code is printed, approve it on the target and run the pair confirm command.",
    ),
    directActions: [
      lt(
        "On the admin computer, open a terminal and run the pair start command below after replacing <device> with the live target id from the device list. The admin daemon contacts the target using the selected management key.",
        "Run the pair start command with the live target id from the device list.",
        "Run the pair start command with the live target id.",
      ),
      lt(
        "For this deploy target ISO, the command finishes in one step and reports that the target is managed, because the ISO already contains the selected management public key and the target accepts it without a code.",
        "For this ISO, the command prints managed <device> and finishes in one step.",
        "For an ISO target, the command prints managed <device> in one step.",
      ),
      lt(
        "If the command prints a short code instead, compare it with the pending pairing code on the target console. Approve the request locally on the target console, then on the admin computer run the pair confirm command below with the target id and that exact code. If the codes differ, do not confirm. Check that both computers are on the right network and try again.",
        "If a code is printed, approve the matching pending request on the target, then run the pair confirm command on the admin computer with the target id and code. Do not confirm a mismatched code.",
        "If a code is printed, approve it on the target and run the pair confirm command with the target id and code. Stop if the codes differ.",
      ),
    ],
    commands: [
      "nixconnect pair start <device>",
      "nixconnect pair confirm <id> <code>",
    ],
    needs: lt(
      "Both computers must be powered on and on the same network. The admin computer must hold the selected management key, and the target must be live in the device list.",
      "Both computers must be online on the same local network, with the admin computer holding the selected key and the target live in the device list.",
      "Both hosts are online on the same LAN, the admin host has the selected key, and the target is live in the device list.",
    ),
    outcome: lt(
      "The target appears in the admin computer's managed targets, and the admin computer is allowed to manage it.",
      "The target is recorded as managed by the admin computer.",
      "The target is added to the admin host's managed devices.",
    ),
    screenshot:
      "nix-connect pairing action and confirmation dialog for the live deploy target",
    extraScreenshots: [
      "nix-connect trust or managed devices view showing the deploy-target entry after pairing",
      "Target console showing a pending pairing request and short confirmation code when two-step pairing is needed",
    ],
    graphic: "pair",
  },
  {
    id: "deploy",
    title: lt(
      "Run the install from the admin computer, which sends the installation job to the target.",
      "Run the install from the admin computer.",
      "Deploy the install to the target.",
    ),
    body: lt(
      "Now you tell nix-connect what to install on the target. The main value is the template flake {{templateFlakeRef}}, which is a public git repository, meaning a public code repository that describes the Ojuny system. The branch is the git line of development to use, and the default branch is main. The host is the name of the nixosConfigurations entry inside that flake. You also choose the target disk, which is the physical drive inside the target that will be erased and become the installed system. You choose firmware mode, the account user name, full name, password, locale, which is the language and region settings, keyboard layout, timezone, filesystem, swap, optional disk encryption, and an optional separate /home drive. On an Ojuny template, nix-connect first clones the flake, which copies the repository to the admin computer, generates the hardware and disk modules from your answers, builds the system, copies the built system and nix-connect identity to the target over SSH, which is a secure remote shell connection, and then hands the install job over to the target. That handoff is the point where the target takes ownership and runs the disk wipe and nixos-install itself. The live target account has passwordless sudo, which means it can run administrator commands without a password, so the consent gate allows the install without a password on the target. Keep the admin computer online until handoff completes. After that, the target can finish alone and shows progress on its tty2 screen.",
      "Enter the deployment values in the deploy wizard or command: the flake {{templateFlakeRef}}, branch, host attribute, target disk, firmware, account and locale, filesystem, optional encryption, and optional second /home drive. The admin daemon prepares the flake, builds the system, copies the system and target state to the target over SSH, then hands the job over to the target. Keep the admin computer online until handoff. The target then wipes the disk, installs the system, and shows progress on tty2.",
      "Deploy {{templateFlakeRef}} with the branch, host attribute, target disk, firmware, account and locale, filesystem, optional LUKS encryption, and optional /home drive. The admin daemon clones and prepares the flake, builds the system, copies the closure and state to the target, and hands off the job. Keep the admin host online until handoff. The target then runs disko and nixos-install and reports progress on tty2.",
    ),
    media: lt(
      "Open the nix-connect window on the admin computer, choose Deploy, and fill in the wizard pages. A wizard is a series of screens that asks for the settings needed for one task.",
      "In the nix-connect window, choose Deploy and fill in the wizard pages for the flake, disk, account, locale, encryption, and home drive.",
      "Open the Deploy wizard in the nix-connect window.",
    ),
    mediaActions: [
      lt(
        "Select the managed live target in the nix-connect window and choose Deploy. On the flake screen, enter the template flake {{templateFlakeRef}}, the branch, which defaults to main, and the host attribute name inside that flake. The flake must be a public git repository. In commit mode, the admin computer also needs push access because nix-connect commits and pushes the generated hardware configuration back to the branch.",
        "Select the managed live target and choose Deploy. Enter {{templateFlakeRef}}, the branch, and the host attribute. The repository must be public, and commit mode requires push access.",
        "Select the live target and choose Deploy. Set the flake to {{templateFlakeRef}}, then enter the branch and host attribute. The repository must be public, and commit mode requires push access.",
      ),
      lt(
        "On the Disk format screen, choose the target disk carefully from the eligible disks. nix-connect rejects removable and USB disks, the live USB medium, read-only or mounted disks, disks smaller than 8 GiB, and disks with an existing vfat partition, so choose the target internal disk. Choose firmware automatic, UEFI, or BIOS. Pick the filesystem, such as ext4 for the default, choose swap, and optionally turn on root disk encryption and enter a passphrase. This choice will erase the whole selected disk on the target.",
        "On the Disk format screen, choose the target internal disk, firmware, filesystem, swap, and optional root encryption. The selected disk will be erased.",
        "On the Disk format screen, choose the target disk, firmware, filesystem, swap, and optional LUKS encryption. The selected disk is erased.",
      ),
      lt(
        "Fill in the account and locale screens: user name, full name, password or SSH public keys, locale, keyboard layout, timezone, and host name. These values become the installed system's primary account and settings. Then open the optional Home drive screen. Leave it as none to keep /home on the root disk. Choose reformat to erase a whole second disk and format it as ext4, btrfs, xfs, or f2fs with optional encryption. Choose existing to mount a supported existing partition without formatting it. The target disk and live medium are rejected as home drives.",
        "Fill in the account, locale, keyboard, timezone, and host name fields. On the optional Home drive screen, choose none, reformat whole disk, or an existing supported partition without formatting.",
        "Fill in the account, locale, keymap, timezone, and hostname fields. For the optional Home drive, choose none, reformat a whole disk as ext4, btrfs, xfs, or f2fs with optional LUKS encryption, or mount an existing supported partition.",
      ),
      lt(
        "Open the summary screen and check every value, especially the target disk, account, host attribute, and encryption. Start the deploy. The admin computer clones the flake, prepares it if it is an Ojuny template, builds the system, and copies the system closure and nix-connect state to the target. Watch the job until it reaches the handoff point. Keep the admin computer online and awake until then.",
        "Review the summary, start the deploy, and keep the admin computer online and awake until the job hands off to the target.",
        "Review the summary and start the deploy. Keep the admin host online and awake until handoff.",
      ),
      lt(
        "After handoff, the target owns the job. It wipes the disk, installs the system, and switches to tty2 to show a full-screen monitor with the phase, progress bar, elapsed time, and final result. You can watch that screen on the target or follow the job in the nix-connect window. Press Escape on the target to return to the tty1 console if needed, and do not power off the machine while the install is running.",
        "After handoff, the target wipes the disk, installs the system, and shows progress on tty2. Do not power off the target during the install.",
        "After handoff, the target runs disko and nixos-install and reports progress on tty2. Escape returns to tty1. Do not interrupt the install.",
      ),
    ],
    direct: lt(
      "Run the deploy command in a terminal on the admin computer. Replace the placeholders with your target id, host attribute, disk path, account values, and firmware. Placeholders are sample values in angle brackets that you replace before running the command.",
      "Run the deploy command on the admin computer with the target id, host, disk, account values, and firmware.",
      "Run the deploy command with the target id, flake {{templateFlakeRef}}, host, disk, account, and firmware.",
    ),
    directActions: [
      lt(
        "Open a terminal on the admin computer and collect the values: the live target id from the device list as <device>, the host attribute name from the template flake as <host>, the whole target disk path such as /dev/disk/by-id/... from the target, the account user name, full name, and password, and the firmware mode efi or bios. The disk must be the internal disk you intend to erase, not the live USB stick. The branch is main unless your template uses another branch.",
        "Collect the target id, host attribute, target disk path such as /dev/disk/by-id/..., account values, and firmware. The branch defaults to main.",
        "Gather the target id, host attribute, target disk by-id path, account values, and firmware. The branch defaults to main.",
      ),
      lt(
        "Run the deploy command below with the placeholders replaced. The command sends the request to the admin daemon. For an Ojuny template, the daemon clones the public flake, generates its hardware and disk configuration, builds the system, and copies the result and target identity to the target. Root encryption and a separate /home drive are optional fields. Use the nix-connect window or terminal interface when you want those wizard fields, or add their matching command options.",
        "Run the deploy command with the placeholders replaced. The daemon prepares and builds the system, then copies it to the target. Optional encryption and /home fields are available in the wizard and as command options.",
        "Run the deploy command with the placeholders replaced. The daemon prepares, builds, and copies the system. Optional encryption and /home flags match the wizard fields.",
      ),
      lt(
        "Watch the command output until the job reaches handoff and the target takes ownership. Keep the admin computer online, awake, and on the same network until handoff finishes. If the build or copy fails before handoff, the target disk has not been touched, so you can fix the problem and retry safely.",
        "Watch until handoff and keep the admin computer online until then. A failure before handoff leaves the target disk untouched.",
        "Keep the admin host online until handoff. A pre-handoff failure leaves the target untouched.",
      ),
      lt(
        "After handoff, the target runs the disk wipe and installer locally and shows progress on its tty2 monitor. Do not interrupt power. A failure during the disk write phase can leave the target disk partly written, so wait for the final result before acting.",
        "After handoff, the target installs locally. Do not interrupt power. A disk-phase failure can leave the disk partly written.",
        "The post-handoff install runs locally on the target and reports progress on tty2. Do not interrupt power.",
      ),
    ],
    commands: [
      "nixconnect deploy <device> --flake {{templateFlakeRef}} --branch main --host <host> --disk /dev/disk/by-id/... --user <user> --fullname \"Primary account\" --user-password '<password>' --firmware efi",
    ],
    needs: lt(
      "You need the managed live target, all deployment values ready, a public template flake with push access if you use commit mode, network access for builds and copying, and the admin computer kept online until handoff.",
      "You need the managed live target, deployment values, a public template flake with push access for commit mode, network access, and the admin host online until handoff.",
      "You need the managed live target, deployment values, a public flake with push access for commit mode, network access, and the admin host online until handoff.",
    ),
    outcome: lt(
      "The target has been wiped and installed from {{templateFlakeRef}}, and it is ready to reboot. The install job shows success or reports an error on the target monitor.",
      "The target is installed from {{templateFlakeRef}} and ready to reboot. The job reports success or an error.",
      "The target is installed from the flake, and the job either succeeded or failed with an error.",
    ),
    warning: lt(
      "Starting the deploy erases the selected target disk completely. Keep the admin computer online and awake until the target takes over the install at handoff.",
      "The selected target disk is erased completely. Keep the admin computer online until handoff.",
      "The selected target disk is erased. Keep the admin host online until handoff.",
    ),
    screenshot:
      "nix-connect deploy wizard summary page with the target disk, account, flake, and encryption values",
    extraScreenshots: [
      "nix-connect job view showing preparation, build, copying, and handoff phases",
      "Target tty2 full-screen deploy monitor showing the install phase, progress bar, elapsed time, and result",
    ],
    graphic: "deploy",
  },
  {
    id: "finish",
    title: lt(
      "Wait for the target computer to restart and verify the installed device in nix-connect.",
      "Wait for the reboot and verify the installed device.",
      "Verify the installed device after reboot.",
    ),
    body: lt(
      "When the target finishes installing, it reboots, which means it restarts, into the new system on the internal disk. Before the reboot, nix-connect writes the target's device identity, management keys, registration, and job record into the new system. Identity is the unique id that nix-connect uses for the device, and registration records which flake and branch manage it. The installed system therefore comes up as the same device with the same management trust. The installed daemon verifies that the active system matches what was installed and marks the job succeeded. On the admin computer, the same target id now appears with kind installed instead of live, and it is still registered to {{templateFlakeRef}} on the branch you chose. You do not need to pair it again. The deployed configuration must include the nix-connect daemon to stay listed, and Ojuny templates include it. A no-commit install or a failed push leaves updates disabled until you publish or re-register.",
      "After installation, the target reboots into the new system and keeps its identity, management keys, and registration. It appears in nix-connect as the same device with kind installed. The installed daemon verifies the active generation and marks the install job succeeded. No re-pairing is needed, but the deployed flake must include the daemon to remain managed.",
      "The target reboots into the installed system, and its identity, management keys, registration, and job record carry over. The installed daemon verifies the active generation and marks the install job succeeded. The same device id appears with kind installed. No re-pairing is needed, but the deployed flake must include the nix-connect daemon.",
    ),
    media: lt(
      "Open the nix-connect window on the admin computer and check that the same target now shows kind installed.",
      "Check the nix-connect window on the admin computer for the same target with kind installed.",
      "Verify in nix-connect that the same device id has kind installed.",
    ),
    mediaActions: [
      lt(
        "Wait for the target to finish installing and reboot. Remove the USB stick if it is still inserted, and let the machine start from its internal disk. On a UEFI target, the new boot entry starts the installed system. If the firmware still chooses the USB stick, remove the stick and select the internal disk or the Linux boot entry.",
        "Wait for the reboot, remove the USB stick, and boot the installed system from the internal disk.",
        "Wait for the reboot, remove the USB stick, and boot the installed system from the internal disk.",
      ),
      lt(
        "In the nix-connect window on the admin computer, find the same target id or host name that was live before. Its kind should now be installed, and its status should show that it is registered and reachable. Open the job list and confirm that the install job succeeded with no error.",
        "Find the same target id in nix-connect and confirm kind installed, registration present, and that the install job succeeded.",
        "Confirm that the same id now has kind installed, is registered, and has a succeeded install job.",
      ),
      lt(
        "Select the installed device to inspect its details. Use Connect to open an SSH session if you want to sign in. Confirm that the system boots as expected. Future updates use the registered flake and branch. If the job was a no-commit install or the push failed, updates are disabled until you publish or re-register the device.",
        "Select the installed device, optionally open SSH, and verify that it boots. Updates use the registered flake unless no-commit disabled them.",
        "Select the installed device and verify access over SSH. Updates use the registered flake and branch unless no-commit disabled them.",
      ),
    ],
    direct: lt(
      "Run the device list and jobs commands to confirm that the same target id is installed and that the install job succeeded. The jobs command shows the history and result of tasks such as the install.",
      "Run the device list and jobs commands to confirm that the target is installed and that the job succeeded.",
      "Run the device list and jobs commands, and confirm kind installed and a succeeded job.",
    ),
    directActions: [
      lt(
        "Wait for the target to reboot, remove the deploy target USB stick, and let it boot from the internal disk. Sign in on the target console with the account you created if you want to check it directly.",
        "Wait for the reboot, remove the USB stick, and boot the installed system from the internal disk.",
        "Wait for the reboot, remove the USB stick, and boot from the internal disk.",
      ),
      lt(
        "On the admin computer, run the device list command below. Find the same target id that was live before. It should now be listed with kind installed and reachable on the network. If it is missing, check that the target booted the new system, is on the network, and that the deployed configuration includes the nix-connect daemon.",
        "Run the device list command and confirm that the same target id now has kind installed and is reachable.",
        "Run the device list command and confirm that the same id is installed and reachable.",
      ),
      lt(
        "Run the jobs command below and find the install job for that target. It should show succeeded with no error. If it shows failed, read the job error or the target monitor result before retrying. The target keeps its identity and can be retried or deployed again.",
        "Run the jobs command, find the install job, and confirm that it succeeded. Investigate any failure before retrying.",
        "Run the jobs command and confirm that the install succeeded. Otherwise, inspect the error.",
      ),
    ],
    commands: ["nixconnect devices", "nixconnect jobs"],
    needs: lt(
      "You need the target powered on with the deploy target USB stick removed, connected to the network, and the admin computer still online.",
      "You need the target powered on and networked with the USB stick removed, and the admin computer online.",
      "The target is powered on and networked with the USB stick removed, and the admin host is online.",
    ),
    outcome: lt(
      "The installed system is listed in nix-connect as an installed, registered device under the same identity, ready for post-install setup and future updates.",
      "The installed device is listed and registered under the same identity, ready for post-install steps.",
      "The same device id is listed as installed and registered, and the install job succeeded.",
    ),
    screenshot:
      "nix-connect device list on the admin computer showing the same target id now with kind installed and registered status",
    extraScreenshots: [
      "nix-connect jobs view showing the install job succeeded",
      "Installed Ojuny system login screen on the target after reboot",
    ],
    graphic: "reboot",
  },
];

export const nixConnectFlow: FlowDefinition = {
  id: "nix-connect",
  title: lt(
    "Install Ojuny remotely with nix-connect, which uses a local network connection to control the target computer.",
    "Install Ojuny remotely with nix-connect.",
    "Run an Ojuny remote install with nix-connect.",
  ),
  summary: lt(
    "This guide builds a small deploy target USB stick on your admin computer, starts the target computer from it, pairs the target with the admin computer, and runs the install over your local network with nix-connect. The target computer keeps its identity and stays connected after the install finishes.",
    "Build a deploy target USB stick on the admin computer, boot the target from it, pair the target, and run the install over the local network with nix-connect. The target keeps its identity and stays connected after installation.",
    "Build a deploytarget ISO on the admin host with nix-connect. Boot the target, pair it, and deploy over the LAN. Identity and registration persist across installation.",
  ),
  steps: nixConnectSteps,
};
