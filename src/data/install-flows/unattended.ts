import {
  lt,
  type FlowDefinition,
  type FlowStep,
  type LevelText,
  type StepOption,
} from "../install-flow-shared";

const VARIANT_OPTIONS: StepOption[] = [
  {
    id: "normal",
    title: lt("Normal (online)", "Normal (online)", "Normal (online)"),
    body: lt(
      "Normal is the usual choice when the target computer will have internet access. It includes prebuilt copies of Ojuny packages that are not in the public Nix cache, which is the online store of software that Nix can download, so the target does not have to build those packages itself. The rest of the system is downloaded from the internet during the install. This image is larger than Discovery and needs a wired network connection on the target computer.",
      "Normal is the recommended default. It includes prebuilt Ojuny packages that are not in the public Nix cache, so the target does not have to build them, while the rest of the system is downloaded during the install. It is larger than Discovery and requires a wired network connection on the target.",
      "Normal is the recommended default for a target with network access. It includes prebuilt Ojuny packages that are not in the public Nix cache, while the remaining closure is fetched online during installation. The image is larger than Discovery and requires wired networking on the target.",
    ),
  },
  {
    id: "discovery",
    title: lt("Discovery (local cache)", "Discovery (local cache)", "Discovery (local cache)"),
    body: lt(
      "Discovery is a smaller online image because it does not include those prebuilt Ojuny packages. Use it only when another Ojuny computer on the same local network, meaning the network in your home or office, is already running nix-cache-discovery, the service that provides those packages to other machines. Without that device, the install falls back to the public cache or builds the packages on the target, which can be much slower. It still needs a wired network connection on the target computer.",
      "Discovery is a smaller online image that omits the prebuilt non-public-cache packages. Use it only when another device on the local network runs nix-cache-discovery, the service that serves those packages; otherwise the installer falls back to the public cache or builds them locally and can be slow. It requires a wired network connection on the target.",
      "Discovery is a smaller online ISO that omits the non-public-cache packages. Use it only when an existing peer on the local network runs nix-cache-discovery; otherwise it falls back to public substituters or local builds. It requires wired networking on the target.",
    ),
  },
  {
    id: "offline",
    title: lt("Offline (full system)", "Offline (full system)", "Offline (full system)"),
    body: lt(
      "Offline is the largest image. It carries the full default system inside the USB stick, so a normal install can finish without internet access. Unusual hardware or optional patches may still need network access. Choose it when the target has no network or an unreliable connection, and allow time and a larger USB stick.",
      "Offline is the largest image and carries the full default system so a normal install works offline. Unusual hardware or patches may still require network access. Choose it when the target has no reliable network, and plan for build time and a larger USB stick.",
      "Offline is the largest image and embeds the full default system so a normal install runs without network access, though special hardware or patches may still need it. It also has the longest build time.",
    ),
  },
];

const steps: FlowStep[] = [
  {
    id: "open",
    title: lt(
      "Choose Unattended and a variant",
      "Choose Unattended and a variant",
      "Choose Unattended and a variant",
    ),
    body: lt(
      "Media Creator builds the unattended image from a settings wizard, which is a series of pages where you enter your choices. Direct commands build the same image from a terminal, which is a text window where you type commands, using a script, a saved list of instructions, with options. Unattended always uses the mainline Ojuny installer. Media Creator skips product selection, so you only choose a variant and then fill in the settings pages. With Direct commands, you choose the variant flag, meaning the option that selects the variant, for the build command you will run later.",
      "Media Creator builds the unattended image from a settings wizard, while Direct commands build it with a script and options. Unattended always uses the mainline Ojuny installer, and Media Creator skips product selection, so you choose a variant and then fill in the settings pages. With Direct commands, you select the variant with an option on the build command you run later.",
      "Media Creator builds the unattended image through a settings wizard, and Direct commands build the same image with the make-unattended-iso script. Unattended always uses the mainline Ojuny installer, and Media Creator skips product selection, so choose a variant and complete the wizard. Direct commands select the variant with a flag on the build command.",
    ),
    media: lt(
      "Media Creator is the windowed application from the Prepare your tools step. In its Build section, Unattended skips the product chooser because unattended installs always use the mainline Ojuny installer. You only choose a variant and fill in the settings wizard.",
      "In Media Creator, Unattended skips product selection because unattended installs always use the mainline installer. Choose a variant and then fill in the wizard.",
      "In Media Creator, Unattended skips product selection because it always uses the mainline installer. Choose a variant and then complete the wizard.",
    ),
    direct: lt(
      "Direct commands build the same ISO, which is a single disk image file that contains the installer, on your prepared Nix computer with the make-unattended-iso script. The script accepts the template, mode, and variant as options, prompts you for the password and SSH keys, which are login credentials, and copies the finished ISO to result-unattended/.",
      "Direct commands use the make-unattended-iso script on the prepared Nix host with template, mode, and variant options. The script prompts for the password and SSH keys and writes the ISO to result-unattended/.",
      "Direct commands use make-unattended-iso on the prepared Nix host with template, mode, and variant flags. The script prompts for the password and SSH keys and writes the ISO to result-unattended/.",
    ),
    options: VARIANT_OPTIONS,
    mediaActions: [
      lt(
        "Open the Media Creator window. In the Build section click the Unattended tile, which has the subtitle Answer-file installer ISO. Do not click Attended, Deploytarget, or Live image. Media Creator skips the product chooser for Unattended, and the image always uses the mainline Ojuny installer and passes your template to it.",
        "In Media Creator, click Unattended in the Build section. Product selection is skipped, and the image always uses the mainline Ojuny installer.",
        "In Media Creator, select Unattended in the Build section. Product selection is skipped because the image uses the mainline installer.",
      ),
      lt(
        "In the Ojuny unattended installers chooser, choose Normal, Discovery, or Offline. The cards under this step explain each choice. Normal is the usual choice, Discovery needs an existing nix-cache-discovery device on your local network, and Offline carries the full system for networks that are unavailable. Click the variant you want to open the settings wizard.",
        "Choose Normal, Discovery, or Offline from the variant list. The cards under this step summarize each option. Clicking a variant opens the settings wizard.",
        "Select Normal, Discovery, or Offline. The cards under this step summarize each variant, and selecting one opens the settings wizard.",
      ),
      lt(
        "The Unattended installer wizard opens. The wizard has these pages in order: Template, Account, Locale and keyboard, Target disk and storage, Home drive, Advanced, and Review. Use Next to move forward and Back to return. Your entries stay when you go back, and nothing is built until you press Build on the Review page.",
        "The wizard pages are Template, Account, Locale and keyboard, Target disk and storage, Home drive, Advanced, and Review. Use Next and Back to navigate; entries stay when you go back, and the build starts only from Build on Review.",
        "The wizard pages are Template, Account, Locale and keyboard, Target disk and storage, Home drive, Advanced, and Review. Next and Back navigate between them, values are retained when you return, and the build starts only from Build on Review.",
      ),
      lt(
        "Leave the wizard open and continue to the next step to fill the Template and Account pages.",
        "Leave the wizard open and continue.",
        "Leave the wizard open and continue to the next step.",
      ),
    ],
    directActions: [
      lt(
        "Direct commands build the same three variants with the make-unattended-iso script. Normal includes prebuilt Ojuny packages that are not in the public cache and downloads the rest during the install. Discovery is smaller and is recommended only when another Ojuny device on the same local network is already running nix-cache-discovery to serve those packages. Offline is the largest and carries the full default system inside the USB stick so a normal install needs no internet. Decide which variant you want now; the build step shows one command per variant in the order Normal, Discovery, Offline.",
        "Direct commands build Normal, Discovery, or Offline. Normal includes prebuilt Ojuny packages that are not in the public cache and downloads the rest during install. Discovery is smaller and requires an existing nix-cache-discovery peer on the local network. Offline carries the full default system so a normal install needs no internet. Choose a variant now; the build step lists one command per variant.",
        "Direct commands build Normal, Discovery, and Offline. Normal includes prebuilt non-public-cache packages and fetches the rest online, Discovery requires a local nix-cache-discovery peer, and Offline embeds the full default system. Choose a variant now; the build step lists one command per variant in that order.",
      ),
      lt(
        "Unattended always uses the mainline Ojuny installer. The build command already includes your template and mode from this guide and sets the remaining values to safe defaults. You can change any default by adding the matching option to that command. The help command below prints every option and default.",
        "Unattended always uses the mainline installer. The build command already includes your template and mode and uses defaults for the remaining values; add options from the help output to change them.",
        "The build command passes your template and mode and uses defaults for the remaining values. Override them with options listed by the help command.",
      ),
      lt(
        "Optional: run the help command below in the prepared terminal to see the full list of options. You do not need to run it if the defaults in the build command are acceptable.",
        "Optional: run the help command below to see every option and default.",
        "You can run the help command below to see all options and defaults.",
      ),
      lt(
        "Leave this guide open and continue to the next step. You will fill in or confirm the template, account, locale, disk, advanced, and home choices before you run the build command.",
        "Continue to decide the template, account, locale, disk, advanced, and home choices before building.",
        "Continue to confirm the template, account, locale, disk, advanced, and home settings before building.",
      ),
    ],
    commands: ["nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- --help"],
    needs: lt(
      "You need the prepared build computer from the Prepare your tools step, an 8 GB or larger USB stick, network access on the build computer, and a wired network connection on the target computer for the Normal and Discovery variants.",
      "You need the prepared build computer, network access, an 8 GB or larger USB stick, and a wired network connection on the target for Normal and Discovery.",
      "You need the prepared build host, network access, an 8 GB or larger USB stick, and a wired target connection for Normal and Discovery.",
    ),
    outcome: lt(
      "In Media Creator the variant is selected and the Unattended installer wizard is open on the Template page. With Direct commands you know which variant to choose at the build step, and the help output is available if you need an option.",
      "The variant is chosen and the wizard is open in Media Creator, or the variant is noted for the direct build command.",
      "The variant is selected and the wizard is open in Media Creator, or the variant is noted for the direct build.",
    ),
    warning: lt(
      "Unattended installs erase the chosen disk without asking later. Use wired Ethernet on the target for Normal and Discovery, because the unattended service does not configure Wi-Fi.",
      "The target disk is erased without later prompts. Normal and Discovery need wired Ethernet on the target; Wi-Fi is not configured.",
      "The target disk is wiped without further prompts. Normal and Discovery require wired Ethernet, and the unattended service does not configure Wi-Fi.",
    ),
    screenshot:
      "Media Creator Build section with the Unattended tile highlighted and the unattended variant chooser open",
    extraScreenshots: [
      "Media Creator unattended variant chooser listing Normal, Discovery, and Offline",
      "Unattended installer wizard opening on the Template page with the sidebar visible",
    ],
    graphic: "wizard",
  },
  {
    id: "account",
    title: lt(
      "Fill the Template and Account pages",
      "Fill the Template and Account pages",
      "Set the template and account values",
    ),
    body: lt(
      "Both paths need the same template and account values. In Media Creator, fill the Template and Account pages of the wizard. With Direct commands, choose the values you will pass or enter at the prompts when you run the build command.",
      "Fill the Template and Account pages in Media Creator, or choose the same values for the direct build command and its password and SSH key prompts.",
      "Set the template and account values in the Media Creator wizard, or pass them to make-unattended-iso as flags and prompts.",
    ),
    mediaActions: [
      lt(
        "On the Template page, open the Base template dropdown and choose the entry that matches {{templateLabel}}. For example, choose Mainline for the standard Ojuny desktop, Minimal for the console-only base, Home server for a server, or Custom template for any repository that is not listed. Entries marked (no template yet) are unfinished and cannot be used. If you choose Custom template, type your repository address in the Custom template repository field that appears. If your template has branches and you want a specific one, type it in Template branch; leave it empty to use the repository default. Press Next.",
        "On the Template page, choose the base template matching {{templateLabel}} from the Base template dropdown. For a repository that is not listed, choose Custom template and enter the repository URL. Fill Template branch only if you need a specific branch; otherwise leave it empty. Entries marked (no template yet) are invalid. Press Next.",
        "On the Template page, select the base template for {{templateLabel}} from the Base template dropdown, or select Custom template and enter the repository URL. Set Template branch if you need a branch, and leave it empty to use the repository default. Entries marked (no template yet) cannot be used. Press Next.",
      ),
      lt(
        "On the Account page, fill in Account name (the login name, which defaults to user; use lowercase letters and no spaces), Full name (the display name shown on login screens and in user details, which defaults to Primary account), and Account password. The password is turned into a secure hash, a one-way scrambled value, before the ISO is built, so the plain password is not stored in the image or shown in the build log. Leaving the password empty keeps the account locked; you can still log in with an SSH key. Press Next when the fields are filled.",
        "On the Account page, fill in Account name, Full name, and Account password. The password is hashed before the build and never shown in the log. An empty password leaves the account locked, so use SSH keys to log in. Press Next.",
        "On the Account page, fill in Account name, Full name, and Account password. The password is hashed before the build and is not written to the log. An empty password leaves the account locked, so rely on SSH keys. Press Next.",
      ),
      lt(
        "Choose Login shell, which is the program that runs terminal commands. Template default lets the template decide: the mainline desktop template uses zsh, while the minimal template leaves the NixOS default bash. You can choose zsh, bash, or fish explicitly if you know which shell you want.",
        "Choose Login shell. Template default lets the template decide: the mainline template uses zsh and the minimal template uses bash. You can also select zsh, bash, or fish explicitly.",
        "For Login shell, Template default uses the template choice, which is zsh for mainline and bash for minimal. You can instead select zsh, bash, or fish.",
      ),
      lt(
        "Optional: click SSH public keys to expand the box and paste one SSH public key per line. An SSH public key is a special login credential that lets you log in over SSH, a secure remote connection, without typing the account password. It is the text starting with ssh-ed25519, ssh-rsa, or ecdsa-sha2- and ending with an optional comment, usually found in your ~/.ssh/id_ed25519.pub file. Leave the box empty if you do not use SSH keys. Press Next to go to Locale and keyboard.",
        "Optional: expand SSH public keys, paste one public key per line, and leave it empty if unused. Press Next to go to Locale and keyboard.",
        "Optionally expand SSH public keys and paste one key per line, or leave it empty. Press Next to continue to Locale and keyboard.",
      ),
    ],
    directActions: [
      lt(
        "Template: the build command in the build step already passes {{templateFlakeRef}} with mode {{unattendedMode}} for {{templateLabel}}, so you do not need to type the template. If your template is a fork or custom repository, the guide supplies its flake reference. To build a specific branch, add the branch option listed in the help output to the build command.",
        "Template: the build command already passes {{templateFlakeRef}} with mode {{unattendedMode}} for {{templateLabel}}. For another branch, add the branch option from the help output.",
        "Template and mode are passed as {{templateFlakeRef}} and {{unattendedMode}} on the build command; add the branch option from the help output if you need another branch.",
      ),
      lt(
        "Account defaults: the build command creates account name user, full name Primary account on host name ojuny, with the template default login shell (zsh for mainline, bash for minimal). The host name is the computer's network name. To use different values, add the matching options from the help output to the build command.",
        "Account defaults are user, Primary account, host ojuny, and the template default shell (zsh for mainline, bash for minimal). Override them with options from the help output; the host name is the computer's network name.",
        "The defaults are username user, full name Primary account, host ojuny, and the template shell. Override them with flags from the help output.",
      ),
      lt(
        "Password prompt: when the build command runs, it asks for Password with hidden typing. Type the password you want, then press Enter. If you leave it empty, the account is locked and an SSH key can still log in. The script hashes the password before building, so the plain password is not stored in the ISO or written to the build log. This happens at the build step, not now.",
        "Password prompt: the build command asks for Password with hidden typing. An empty password locks the account, so use an SSH key to log in. The password is hashed before the build and is not logged.",
        "The script prompts for the password with hidden input at build time, hashes it before the build, and does not log it. An empty password locks the account; use SSH keys to log in.",
      ),
      lt(
        "SSH key prompt: the script then asks for an SSH public key one line at a time. Paste a public key and press Enter, repeat for more keys, or press Enter on an empty line to finish. Public keys let you log in without the password. You can also add keys as options from the help output instead. Continue to the next step when you know what you will enter.",
        "SSH key prompt: paste one public key per line, press Enter after each, and press Enter on an empty line to finish. Keys allow login without the password and can also be passed as options from the help output.",
        "The script prompts for SSH keys one per line, and an empty line ends the list. Keys allow passwordless login and can also be passed as flags from the help output.",
      ),
    ],
    needs: lt(
      "You need the template you want ({{templateLabel}}), your template repository URL only if you chose Custom, the account name and full name you want, a password or SSH public keys, and optionally a branch name.",
      "You need a template choice, a custom repository URL if applicable, an account name and full name, a password or SSH public keys, and an optional branch.",
      "You need a template choice, a custom repository URL and branch if applicable, account details, and a password or SSH keys.",
    ),
    outcome: lt(
      "The template and primary account values are set in the wizard or noted for the direct build command, including the shell and optional SSH keys.",
      "The template and account values are set or noted, including the shell and optional SSH keys.",
      "The template and account settings are captured.",
    ),
    warning: lt(
      "Remember the account password. Ojuny disables users.mutableUsers by default, so changing the password later means editing the configuration and rebuilding rather than using a one-time password reset.",
      "Remember the password. users.mutableUsers is off by default, so changing it later means editing the configuration and rebuilding.",
      "Remember the password; users.mutableUsers is off by default, so changing it requires editing the configuration and rebuilding.",
    ),
    screenshot:
      "Unattended installer Template page with the Base template dropdown and Custom template repository field",
    extraScreenshots: [
      "Unattended installer Template page with the Base template dropdown open",
      "Unattended installer Account page with account name, full name, password, shell, and SSH public keys fields",
    ],
    graphic: "account",
  },
  {
    id: "disk",
    title: lt(
      "Fill the Locale, Disk, and Advanced pages",
      "Fill the Locale, Disk, and Advanced pages",
      "Set the locale, disk, and advanced values",
    ),
    body: lt(
      "These wizard pages set where the system is installed, how the disk is prepared, and how the unattended installer behaves. In Media Creator they are Locale and keyboard, Target disk and storage, and Advanced. With Direct commands, the same values are defaults in the build command and can be changed with options from the help output.",
      "Set locale and keyboard, target disk, firmware, swap, optional LUKS2 root encryption, and advanced values in the wizard. Direct commands use matching defaults and options from the help output.",
      "These pages configure locale and keymap, the target disk, firmware, swap, optional LUKS2 root encryption, and advanced unattended behavior. Direct commands expose the same values as flags.",
    ),
    mediaActions: [
      lt(
        "On the Locale and keyboard page, choose Timezone (your region's time zone, used for the clock; UTC is the default), Locale (the language and formatting rules for dates, numbers, and messages; en_US.UTF-8 is the default), and Console keymap (the keyboard layout used on the text console before the desktop starts; us is the default). Press Next to open Target disk and storage.",
        "On Locale and keyboard, choose Timezone (UTC by default), Locale (en_US.UTF-8 by default), and Console keymap (us by default), then press Next.",
        "On Locale and keyboard, set Timezone to UTC, Locale to en_US.UTF-8, and Console keymap to us, then press Next.",
      ),
      lt(
        "On the Target disk and storage page, find Target disk. Choose Detect automatically at boot to let the installer choose a disk on the target, which is safest when the target has only one internal drive. Or choose Use a fixed device path and type the whole disk in Device path, preferably a stable path starting with /dev/disk/by-id/ such as a name containing the disk model and serial number; a whole disk is the physical drive, not a partition such as /dev/sda1. Automatic detection lists whole internal disks and rejects removable or USB disks, read-only disks, disks smaller than 8 GiB, the live USB medium, and mounted disks or disks with mounted partitions. Existing partitions, including an old ESP, which is the EFI system partition used for boot files, or another system, do not make a disk ineligible because the chosen disk is always wiped. If exactly one eligible disk remains, it is selected after the countdown; if several remain, the installer shows a numbered console menu at boot; if none remain, it fails on tty1, the first text console. A fixed device path skips the menu but is checked against the same rules before wiping.",
        "Under Target disk, choose Detect automatically at boot, the safe default, or Use a fixed device path with a whole-disk path, preferably /dev/disk/by-id/ rather than a partition. Auto detection rejects removable or USB disks, read-only disks, disks under 8 GiB, the live medium, and mounted disks; existing partitions do not disqualify a disk because the target is always wiped. One eligible disk is chosen after the countdown, several show a console menu at boot, and none fails on tty1. A fixed path is still validated.",
        "For Target disk, use automatic detection at boot or an explicit fixed whole-disk path, preferably under /dev/disk/by-id/. Auto detection filters out removable, USB, read-only, under-8-GiB, live-medium, and mounted disks; existing partitions are allowed because the disk is always wiped. One candidate is auto-selected after the countdown, multiple candidates prompt in a console menu, and no candidates fail on tty1. Fixed paths are validated before disko runs.",
      ),
      lt(
        "On the same page, set Firmware, Swap size, and root encryption. Firmware is the boot mode the target uses: choose Auto detect to use UEFI or BIOS depending on how the target boots, UEFI / EFI for modern firmware that uses systemd-boot, or BIOS / legacy for older firmware that uses GRUB. UEFI works on both x86_64 and aarch64; BIOS works only on x86_64 and is rejected for aarch64. The firmware choice is fixed into the ISO, so it must match the target. Swap size adds a swap partition, which is disk space the system can use like extra memory or for hibernation when RAM is full; choose No swap unless you need hibernation or have very little memory, or pick 4G, 8G, 16G, or 32G. Turn on Encrypt the root partition to enable LUKS2, the standard Linux full-disk encryption format. When it is on, type a Root encryption passphrase in the box that appears; you will enter it at every boot. The passphrase is stored on the live ISO with restricted permissions, so keep the USB stick safe. Press Next.",
        "Set Firmware to Auto detect, UEFI / EFI (which uses systemd-boot and works on x86_64 and aarch64), or BIOS / legacy (which uses GRUB and is x86_64 only). The firmware choice is fixed at build time and must match the target. For Swap size, choose No swap or 4G through 32G for hibernation or low RAM. Optional Encrypt the root partition enables LUKS2; enter a Root encryption passphrase, which you type at every boot and which is stored on the ISO with restricted permissions. Press Next.",
        "Firmware is auto, UEFI/EFI with systemd-boot on x86_64 and aarch64, or BIOS/legacy with GRUB on x86_64 only, and it is fixed at build time. Swap is none or 4G, 8G, 16G, or 32G. Optional LUKS2 root encryption takes a boot passphrase that is stored on the ISO with restricted permissions. Press Next.",
      ),
      lt(
        "The wizard has Home drive before Advanced, and Next from Target disk and storage opens Home drive. The next step of this guide covers Home drive, but you can also click Advanced now. On the Advanced page, leave Template path in home at repos/nix-flake unless you want the installed configuration stored at a different relative path inside your home folder; this is where the flake copy lives under /home/<user>. Leave State version at the default 26.11 unless you know your template needs another NixOS state version; it records which NixOS release defaults the generated configuration starts from. Confirmation seconds sets the countdown before the installer wipes the disk (10 by default), giving you a short window to notice the selected disk. Final action chooses what the target does after a successful install: Reboot starts the new system, while Power off shuts the machine down so you can remove the USB stick.",
        "Home drive comes before Advanced in the wizard, and the next step covers it. On Advanced, keep Template path in home at repos/nix-flake, State version at 26.11, and Confirmation seconds at 10 unless you have a reason to change them. Final action is Reboot or Power off after a successful install.",
        "Advanced sets the template path in home, the state version, the wipe countdown, and the final action. The defaults are repos/nix-flake, 26.11, 10 seconds, and Reboot; the alternative final action is Power off. Home drive is covered in the next step.",
      ),
      lt(
        "After checking the Advanced values, click Next or click Review. The Review page summarizes every setting before anything is built. If the Home drive step is still pending, either finish the next step first or continue to the Review step after it.",
        "Click Next or Review to see the summary. Nothing is built yet.",
        "Click Next or Review to view the summary; no build has started yet.",
      ),
    ],
    directActions: [
      lt(
        "Locale defaults: the build command uses time zone UTC, locale en_US.UTF-8, and console keymap us. Time zone sets the clock region, locale sets language and formatting, and console keymap sets the text-console keyboard layout. To change one of them, add the matching option from the help output to the build command.",
        "The locale defaults are UTC, en_US.UTF-8, and keymap us. Override them with the matching options from the help output.",
        "The defaults are UTC, en_US.UTF-8, and keymap us; override them with the matching flags from the help output.",
      ),
      lt(
        "Target disk default: the build command uses automatic disk detection at boot. Auto detection rejects removable or USB disks, read-only disks, disks smaller than 8 GiB, the live medium, and mounted disks or disks with mounted partitions. If exactly one eligible internal disk remains, it is chosen after the countdown; if several remain, the installer shows a numbered console menu at boot; if none remain, it fails on tty1, the first text console. Existing partitions do not disqualify a disk because the target is always wiped. For a fixed disk, add the disk option from the help output with a whole-disk path, preferably /dev/disk/by-id/, and remember it is checked against the same rules before wiping.",
        "The target disk defaults to automatic detection at boot, rejecting removable or USB disks, read-only disks, disks under 8 GiB, the live medium, and mounted disks. One eligible disk auto-selects after the countdown, several show a console menu, and none fails on tty1. Existing partitions are allowed because the disk is wiped. To specify a fixed disk, add the whole-disk path option from the help output; it is still validated.",
        "The default disk setting is auto detection, which filters out removable, USB, read-only, under-8-GiB, live-medium, and mounted disks; one eligible disk auto-selects, multiple prompt, and none fail. Override it with a fixed whole-disk path from the help output, which is validated before disko runs.",
      ),
      lt(
        "Firmware, swap, and encryption defaults: firmware is Auto detect, swap is 0 (no swap partition), and root encryption is off. Firmware sets UEFI with systemd-boot or BIOS with GRUB; BIOS is only valid on x86_64, aarch64 uses UEFI only, and the choice is fixed into the ISO. Swap is optional disk space used like extra memory or for hibernation. LUKS2 is Linux full-disk encryption; add the matching encryption option from the help output to enable it. If you enable root encryption without supplying a passphrase in the same command, the script prompts for the LUKS passphrase when it runs. The passphrase is stored on the live ISO with restricted permissions.",
        "The defaults are firmware auto, swap 0, and root encryption off. UEFI uses systemd-boot and works on x86_64 and aarch64, while BIOS uses GRUB and is x86_64 only. Swap is optional overflow or hibernation space. Enable LUKS2 with the option from the help output; the script prompts for a passphrase if none is supplied, and the passphrase is stored on the ISO with restricted permissions.",
        "The defaults are firmware auto, swap 0, and root encryption off. UEFI uses systemd-boot on x86_64 and aarch64, while BIOS uses GRUB and is x86_64 only, and the choice is fixed at build time. Enable LUKS2 with the help flag; the script prompts for a passphrase if it is absent, and the passphrase is stored on the ISO with restricted permissions.",
      ),
      lt(
        "Advanced defaults: template path in home is repos/nix-flake, state version is 26.11, confirmation countdown is 10 seconds, and final action is reboot (the alternative is power off). These are the values shown in the help output; add the matching options to the build command to change them. Continue when you know which defaults you will keep or change.",
        "The advanced defaults are repos/nix-flake, state version 26.11, a 10-second countdown, and reboot as the final action. Override them with options from the help output.",
        "The defaults are repos/nix-flake, state version 26.11, a 10-second countdown, and reboot as the final action; override them with the help flags.",
      ),
    ],
    needs: lt(
      "You need the target disk path if you use a fixed disk, the firmware type the target uses (UEFI or BIOS), the swap size you want, the root encryption passphrase if you enable LUKS2, and the locale, time zone, and keyboard layout you prefer.",
      "You need an optional fixed whole-disk path, the firmware type, the swap size, a root LUKS2 passphrase if enabled, and your preferred locale, time zone, and keyboard layout.",
      "You need an optional fixed whole-disk path, firmware mode, swap size, an LUKS2 passphrase if enabled, locale, and keymap.",
    ),
    outcome: lt(
      "The wizard has the locale, target disk, firmware, swap, root encryption, and advanced values, or the direct build command has the defaults you intend to keep and the options you will add.",
      "The locale, disk, firmware, swap, root encryption, and advanced values are set or noted for the command.",
      "The locale, disk, firmware, swap, LUKS2, and advanced settings are set.",
    ),
    warning: lt(
      "The whole target disk is wiped without further prompts at boot. Double-check any fixed device path, and remember that a LUKS2 passphrase is stored on the USB image and required at every boot.",
      "The whole target disk is wiped at boot. Verify any fixed device path. A LUKS2 passphrase is stored on the ISO and needed at every boot.",
      "The whole target disk is wiped at boot, so verify any fixed device path. A LUKS2 passphrase is stored on the ISO and required at every boot.",
    ),
    screenshot:
      "Unattended installer Target disk and storage page with automatic disk detection, firmware, swap, and root encryption controls",
    extraScreenshots: [
      "Unattended installer Locale and keyboard page with timezone, locale, and console keymap",
      "Unattended installer Target disk and storage page with a fixed /dev/disk/by-id path and LUKS2 passphrase visible",
      "Unattended installer Advanced page with template path, state version, confirmation seconds, and final action",
    ],
    graphic: "disk",
  },
  {
    id: "home",
    title: lt("Fill the Home drive page", "Fill the Home drive page", "Configure the home drive"),
    body: lt(
      "The Home drive page is optional. It can keep /home, the folder that holds user files, on the same disk as the system, erase a whole second disk for /home, or reuse an existing partition. In Media Creator it is the Home drive page. With Direct commands, the build command keeps /home on the root disk by default, and the same choices are options in the help output.",
      "Set where /home lives: on the root disk by default, on a reformatted second disk, or on an existing supported partition. In Media Creator, use the Home drive page; Direct commands use matching options from the help output.",
      "The optional separate /home layout can stay on the root disk, reformat a whole second disk, or reuse an existing partition. Media Creator exposes it on the Home drive page, and Direct commands expose the same home options.",
    ),
    mediaActions: [
      lt(
        "On the Home drive page, leave Home drive mode set to Keep /home on the root disk if the computer has one disk or you do not need a separate home. /home is the folder that holds user files, settings, downloads, and the installed flake under /home/<user>/repos/nix-flake; keeping it on the root disk is the simplest layout and needs no extra fields.",
        "Keep Home drive mode at Keep /home on the root disk for the simplest setup, especially with one disk. /home holds user files and the installed flake.",
        "For the default layout, leave Home drive mode at Keep /home on the root disk; /home stays on the root filesystem.",
      ),
      lt(
        "To use a second disk for /home, choose Reformat a second disk. The Home disk field appears; type the whole disk path, preferably /dev/disk/by-id/ rather than a short name like /dev/sdb that can change. Choose Home filesystem: ext4 is the safe default, btrfs supports snapshots, xfs is common on servers, and f2fs is for flash storage. Optionally turn on Encrypt the home drive to use LUKS2 on the home disk and enter a Home encryption passphrase. If root encryption is also enabled and you leave the home passphrase empty, the home disk uses the same passphrase as root so one passphrase unlocks both. Reformat destroys the whole selected disk and creates one new partition; the target disk, live USB, and mounted devices are rejected.",
        "Choose Reformat a second disk, enter Home disk with a whole-disk path preferably under /dev/disk/by-id/, and choose ext4, btrfs, xfs, or f2fs. Optionally enable LUKS2 home encryption with a Home encryption passphrase; if root encryption is on and the home passphrase is empty, it reuses the root passphrase. Reformat erases the whole disk and creates one partition; the target disk, live USB, and mounted devices are rejected.",
        "Reformat a second disk requires a whole Home disk path, preferably under /dev/disk/by-id/, and a filesystem of ext4, btrfs, xfs, or f2fs. Optional LUKS2 uses Home encryption passphrase, or reuses the root passphrase when root encryption is on and the home passphrase is empty. Reformat erases the whole disk and creates one GPT partition, and target, live USB, and mounted devices are rejected.",
      ),
      lt(
        "To keep files on a partition you already made, choose Use an existing partition. Type its path in Home partition. Existing mode does not format the partition; it accepts ext4, btrfs, xfs, and f2fs, or a LUKS encrypted partition with a passphrase. vfat and NTFS partitions are rejected. If an existing LUKS home partition has its own passphrase, type it in Home encryption passphrase; when root encryption is also on, the installer adds the root passphrase as a second key so one passphrase can open both.",
        "Choose Use an existing partition and enter Home partition. It keeps the contents and accepts ext4, btrfs, xfs, f2fs, or LUKS with a passphrase; vfat and NTFS are rejected. For an existing LUKS home with a different passphrase, enter it in Home encryption passphrase; when root is encrypted, the root passphrase is added as a second key.",
        "Use an existing partition with the Home partition path. It preserves contents and accepts ext4, btrfs, xfs, f2fs, or LUKS; vfat and NTFS are rejected. A different LUKS passphrase opens the partition, and the root passphrase is added as a second key when root encryption is on.",
      ),
      lt(
        "Click Next to continue to Advanced, then click Next again to open Review, or click Review to go directly there. If you already filled in Advanced in the previous step, you can go straight to Review.",
        "Click Next to open Advanced and then Review, or click Review directly if Advanced is already set.",
        "Click Next to Advanced and then Review, or open Review directly if Advanced is already complete.",
      ),
    ],
    directActions: [
      lt(
        "The build command keeps /home on the root disk by default, which is the simplest choice and needs no extra options. /home holds user files and the installed flake copy.",
        "The build command keeps /home on the root disk by default, and no extra options are needed.",
        "By default the build command keeps /home on the root disk and needs no extra options.",
      ),
      lt(
        "For a separate home disk, add the home reformat, home disk, and optional home filesystem options from the help output to the build command. Reformat deletes the whole selected disk and creates one partition; use a stable whole-disk path and choose ext4, btrfs, xfs, or f2fs. Home LUKS2 encryption is also an option; if root encryption is enabled and no home passphrase is set, the new home disk reuses the root passphrase.",
        "For a separate home disk, add the reformat, home disk, and optional filesystem options from the help output. Reformat erases the whole disk and creates one partition; use a stable whole-disk path and ext4, btrfs, xfs, or f2fs. Optional home LUKS2 reuses the root passphrase if root is encrypted and no home passphrase is set.",
        "For a separate disk, add the reformat, disk, and filesystem flags from the help output. Reformat destroys the whole disk; choose ext4, btrfs, xfs, or f2fs, and optional LUKS2 reuses the root passphrase when root is encrypted and no home passphrase is set.",
      ),
      lt(
        "For an existing partition, add the home existing option and partition path from the help output. It keeps the contents and accepts ext4, btrfs, xfs, f2fs, or LUKS; vfat and NTFS are rejected. If an existing LUKS home has a different passphrase, supply it with the home passphrase option; when root encryption is on, the root passphrase is added as a second key.",
        "For an existing partition, add the existing option and partition path from the help output. It keeps the contents and accepts ext4, btrfs, xfs, f2fs, or LUKS; vfat and NTFS are rejected. Supply a different LUKS passphrase with the home passphrase option; the root passphrase is added as a second key when root encryption is on.",
        "For an existing partition, add the existing and partition flags from the help output. It preserves contents and accepts ext4, btrfs, xfs, f2fs, or LUKS, while vfat and NTFS are rejected; the root passphrase is added as a second key when root encryption is on.",
      ),
      lt(
        "Continue when you know which home choice you will use. If you add no home options, /home stays on the root disk.",
        "Continue once you know the home choice; with no home options, /home stays on the root disk.",
        "Continue once you have chosen the home layout; with no home flags, /home stays on the root disk.",
      ),
    ],
    needs: lt(
      "You need a second whole disk or a supported existing partition only if you want /home separated, plus any home LUKS2 passphrase. Otherwise, keep the default.",
      "You need an optional second whole disk or supported existing partition for a separate /home, plus any home LUKS2 passphrase.",
      "You need an optional second disk or supported partition and an optional home LUKS2 passphrase.",
    ),
    outcome: lt(
      "Home stays on the root disk, or the unattended image carries a separate /home plan with a reformatted disk or an existing partition.",
      "The home plan is set to root, a reformatted disk, or an existing partition.",
      "The home layout is set to none, reformat, or existing.",
    ),
    warning: lt(
      "Reformat erases the whole selected disk. Use an existing partition to keep what is on it. The target disk, live USB, mounted devices, vfat, and NTFS are rejected for home.",
      "Reformat erases the whole selected disk, while Existing preserves contents. Target and live USB devices, mounted devices, vfat, and NTFS are rejected.",
      "Reformat is destructive, while Existing preserves contents. Target and live USB devices, mounted devices, vfat, and NTFS are rejected.",
    ),
    screenshot:
      "Unattended installer Home drive page with Keep /home on the root disk selected",
    extraScreenshots: [
      "Unattended installer Home drive page showing Reformat a second disk with filesystem and encryption fields",
      "Unattended installer Home drive page showing Use an existing partition with the partition and passphrase fields",
    ],
    graphic: "disk",
  },
  {
    id: "build",
    title: lt("Review and build the ISO", "Review and build the ISO", "Review the settings and build the ISO"),
    body: lt(
      "In Media Creator, open Review, check every value, and press Build. With Direct commands, run the build command for your chosen variant in the prepared Nix terminal and watch the output; the finished ISO is copied to result-unattended/.",
      "Review every value and press Build in Media Creator, or run the direct build command for your variant. The ISO is placed in result-unattended/ for Direct commands.",
      "Review the summary and build with Media Creator, or run one make-unattended-iso command for the chosen variant. Direct output goes to result-unattended/.",
    ),
    media: lt(
      "Use the Review page in the Unattended installer wizard and press Build. Media Creator shows live output in the Build and write log.",
      "Use Review in the wizard and press Build; live output appears in the Build and write log.",
      "Use the Review page and press Build; the live log appears in Media Creator.",
    ),
    direct: lt(
      "Direct commands build the same unattended ISO with the make-unattended-iso script on your prepared Nix computer. The script accepts the options for your settings, hashes the password, runs Nix to build the image, and copies the finished file into result-unattended/.",
      "Direct commands run make-unattended-iso on the prepared Nix host. It hashes the password, builds with Nix, and copies the ISO to result-unattended/.",
      "Direct commands run make-unattended-iso on the prepared host, which hashes the password, builds with Nix, and copies the ISO to result-unattended/.",
    ),
    mediaActions: [
      lt(
        "Click Review or press Next from Advanced. The Review page lists the Template, Account, Locale, Target, Home, and Advanced summaries. Check each line against what you intended, especially the target disk choice, firmware, root encryption, home drive mode, and final action. If something is wrong, click that page, change it, and return to Review.",
        "Open Review or press Next from Advanced. Check the Template, Account, Locale, Target, Home, and Advanced summaries, especially the disk, firmware, encryption, home mode, and final action. Fix any page and return to Review.",
        "Open Review and verify the Template, Account, Locale, Target, Home, and Advanced summaries, especially disk, firmware, encryption, home mode, and final action.",
      ),
      lt(
        "Press Build on the Review page; the Next button changes to Build there. Media Creator hashes the password, writes the settings to a temporary flake input, which is a temporary source that Nix uses for the build, and starts the Nix build. The live output appears in the Build and write log. Keep the window open; a build can take many minutes.",
        "Press Build on the Review page. Media Creator hashes the password, writes a temporary settings flake, and starts the build; live output appears in the Build and write log. Keep the window open.",
        "Press Build on Review; Media Creator hashes the password, writes a temporary settings flake, and starts the Nix build. The live log is in the Build and write log.",
      ),
      lt(
        "Wait until the log shows the build finished and a new entry appears in the Write section. The entry name ends in .iso and starts with Ojuny unattended. You do not need to write it yet; the next step covers writing. If the build stops with an error, read the error dialog and the log, correct the setting, and press Build again.",
        "Wait for the finished build to appear as a new .iso entry in the Write section. If it fails, read the dialog and log, fix the value, and press Build again.",
        "Wait for the finished build to appear as a new .iso entry in Write. On failure, read the dialog and log, fix the value, and rebuild.",
      ),
      lt(
        "Continue to the next step with the built image still listed in Media Creator. If the list looks empty, click Refresh.",
        "Continue with the built image listed in Media Creator, and click Refresh if the list looks empty.",
        "Continue with the built image listed in Media Creator, and click Refresh if it is missing.",
      ),
    ],
    directActions: [
      lt(
        "Open the prepared terminal on your build computer and change to the folder where you want result-unattended to be created. The commands below already include your template {{templateFlakeRef}} and mode {{unattendedMode}}, set the target disk to automatic, and use the defaults for the other values: firmware auto, no swap, no root encryption, no separate home drive, UTC timezone, en_US.UTF-8 locale, us keymap, a 10-second wipe countdown, and reboot as the final action. To change any of those, add the matching option from the help output on the first step to the command before running it.",
        "Open the prepared terminal in the folder where result-unattended should appear. The commands include {{templateFlakeRef}} and mode {{unattendedMode}}, automatic disk detection, and the other defaults: firmware auto, no swap, no encryption, no separate home, UTC, en_US.UTF-8, us keymap, a 10-second countdown, and reboot. Override them with options from the help output.",
        "Run the commands from the folder where result-unattended should appear. They pass {{templateFlakeRef}}, mode {{unattendedMode}}, auto disk, and the remaining defaults: firmware auto, swap 0, no encryption, home none, UTC, en_US.UTF-8, keymap us, a 10-second countdown, and reboot. Override them with help flags.",
      ),
      lt(
        "The Commands block below has three commands, in this order: the first builds the Normal variant, the second builds Discovery, and the third builds Offline. Copy only the command for the variant you chose in the first step. If you want to build for a different target system than this computer, add the system option from the help output.",
        "The three commands below build Normal, Discovery, and Offline in that order. Copy only the one matching your chosen variant, and add the system option from the help output to build for a different architecture.",
        "The commands below build Normal, Discovery, and Offline in that order; run only the command for your chosen variant, and add the system option from the help output for a different architecture.",
      ),
      lt(
        "Run the command. It asks for Password with hidden typing; type it and press Enter. It then asks for an SSH public key one line at a time; paste a key and press Enter, or press Enter on an empty line to finish. The script then hashes the password, starts Nix, and prints build output. Keep the terminal open. The built image does not appear in Media Creator when you use Direct commands; it is copied to result-unattended/.",
        "Run the command and enter the hidden Password prompt, then SSH public keys one per line or an empty line to finish. The script hashes the password, builds with Nix, and copies the ISO to result-unattended/; it is not added to Media Creator.",
        "Run the command, enter the hidden password and SSH keys, and finish the key list with an empty line. The script hashes the password, runs Nix, and writes the ISO to result-unattended/, not Media Creator.",
      ),
      lt(
        "Wait for the last lines, which print the path to the ISO file under result-unattended/, its size in bytes, and a SHA-256 checksum, a fingerprint used to check the copy. Offline builds are much larger and take longer. If the build fails, read the last error lines, fix the option or network problem, and run the same command again.",
        "Wait for the final lines with the ISO path under result-unattended/, its size, and a SHA-256 checksum. Offline builds are larger and slower. On failure, read the error, fix the option or network, and rerun the command.",
        "Wait for the final output with the ISO path under result-unattended/, its size, and a SHA-256 checksum. Offline is larger and slower; on failure, fix the option or network and rerun the command.",
      ),
    ],
    commands: [
      "nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- --template {{templateFlakeRef}} --mode {{unattendedMode}} --disk auto --online",
      "nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- --template {{templateFlakeRef}} --mode {{unattendedMode}} --disk auto --discovery",
      "nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- --template {{templateFlakeRef}} --mode {{unattendedMode}} --disk auto --offline",
    ],
    needs: lt(
      "You need a prepared build computer with network access, enough free disk space for the ISO, and time for the build. The wizard must be filled in, or the prepared terminal must be ready.",
      "You need the prepared build computer, network access, disk space for the ISO, and build time.",
      "You need the prepared build host, network access, ISO disk space, and build time.",
    ),
    outcome: lt(
      "The unattended ISO is built and listed in Media Creator Write, or copied under result-unattended/ for Direct commands with its path, size, and SHA-256 checksum printed.",
      "The unattended ISO is built and ready to write, in Media Creator Write or result-unattended/.",
      "The unattended ISO is built in Write or result-unattended/.",
    ),
    warning: lt(
      "Offline images are much larger and take longer to build. Keep Media Creator or the terminal open until the build finishes and the image is listed or copied.",
      "Offline images are larger and slower to build. Keep Media Creator or the terminal open until the build finishes.",
      "Offline images are much larger and slower to build, so keep Media Creator or the terminal open until completion.",
    ),
    screenshot:
      "Unattended installer Review page showing the summary rows and the Build button",
    extraScreenshots: [
      "Media Creator build log showing the unattended ISO build progress",
      "Media Creator Write section listing the finished unattended ISO",
      "Terminal showing the finished ISO path in result-unattended and its SHA-256 checksum",
    ],
    graphic: "build",
  },
  {
    id: "write",
    title: lt(
      "Write the unattended ISO to a USB stick",
      "Write the unattended ISO to a USB stick",
      "Write the unattended USB stick",
    ),
    body: lt(
      "Now copy the finished unattended image, called an ISO, to a USB stick of 8 GB or larger. Media Creator writes it from the Write section; Direct commands write the ISO from result-unattended/ with the commands on this step.",
      "Copy the finished unattended ISO to an 8 GB or larger USB stick from Media Creator Write or with the direct commands on this step.",
      "Flash the unattended ISO from Media Creator Write or with the two commands on this step.",
    ),
    media: lt(
      "Media Creator lists built images in the Write section. Use that list to copy the unattended ISO to the USB stick.",
      "Use the Write section in Media Creator to copy the unattended ISO to the USB stick.",
      "Use the Media Creator Write section to flash the unattended ISO.",
    ),
    direct: lt(
      "Direct commands write the ISO with the two commands below in order. The first lists disks, and the second copies the image to the USB whole disk. Writing erases the whole selected device.",
      "Run the two commands below in order: list disks, then write the ISO from result-unattended/ to the USB whole disk. Writing erases the device.",
      "List block devices, replace /dev/sdX with the USB whole disk, and then copy the ISO from result-unattended/ to that device. Writing erases the selected device.",
    ),
    mediaActions: [
      lt(
        "Plug the USB stick into the build computer. In the Write section, find the unattended image entry you just built, whose name ends in .iso. If it is not listed, click Refresh. Click the Write button on that row.",
        "Plug in the USB stick. In Write, find the built unattended .iso entry and click Write; click Refresh if it is missing.",
        "Plug in the USB stick, select the built unattended .iso entry in Write, and click Write. Click Refresh if the entry is missing.",
      ),
      lt(
        "In the Choose USB device window, select the USB stick by its model and size. This is the whole USB device, not a partition. Check that the size is at least as large as the ISO; if the stick is too small, the write is refused. Unplug any other removable drives if you are unsure.",
        "In Choose USB device, pick the USB stick by model and size as a whole device rather than a partition. It must be at least as large as the ISO. Unplug other removable drives if unsure.",
        "In Choose USB device, select the whole USB device by model and size, not a partition; it must be at least as large as the ISO. Remove other removable drives if unsure.",
      ),
      lt(
        "In the Confirm USB write dialog, check the file name or artifact name and the target device path, model, and size. The dialog warns that all data on the device will be destroyed. Click Write to begin. Watch the Build and write log, and do not remove the stick or close Media Creator until the log says Write complete.",
        "In Confirm USB write, check the file and device details, then click Write. All data on the device is destroyed. Watch the Build and write log and do not remove the stick until it says Write complete.",
        "In Confirm USB write, verify the file and target device, then click Write. This erases the device. Wait for Write complete in the log before removing the stick.",
      ),
      lt(
        "When the write finishes, the USB stick is bootable, meaning the computer can start from it. It is safe to remove once the log is complete. Keep it labeled as the unattended installer for this machine and continue to the next step to boot the target.",
        "Once the log shows Write complete, the USB stick is bootable and safe to remove. Continue to boot the target.",
        "After Write complete, the USB stick is bootable and can be removed. Continue to boot the target.",
      ),
    ],
    directActions: [
      lt(
        "Plug the USB stick into the build computer. Run the first command below to list whole disks with name, size, model, and transport, which shows how the disk is connected. A USB stick normally shows up with tran usb, so confirm by its size and model rather than by the letter alone. The name is the whole disk, such as /dev/sdb; a partition such as /dev/sdb1 is not the write target.",
        "Plug in the USB stick and run the first command to list whole disks with name, size, model, and transport. Identify the stick by size and model, normally with transport usb, as a whole disk such as /dev/sdb rather than a partition such as /dev/sdb1.",
        "Run the first command to list whole disks, and identify the USB stick by size, model, and transport as a whole disk such as /dev/sdb, not a partition.",
      ),
      lt(
        "In the second command below, replace /dev/sdX with the USB whole disk name you found. Double-check that you did not pick an internal drive or the disk that holds your build system. The command needs administrator rights and may ask for your password.",
        "Replace /dev/sdX in the second command with the USB whole disk you found, and verify that it is not an internal or build-system disk. sudo may ask for your password.",
        "Replace /dev/sdX with the USB whole disk and verify that it is not an internal drive. sudo may prompt for a password.",
      ),
      lt(
        "Run the second command. It copies the image with dd, a disk copying tool, shows progress, and flushes the write to the device. Wait until the command returns to the prompt. If you interrupt a raw USB write, the stick is incomplete and must be written again from the start.",
        "Run the second command. dd copies the image, shows progress, and flushes to the device. Wait for the prompt; an interrupted write must be redone from the start.",
        "Run the second command, which copies the image, reports progress, and flushes the write. Wait for it to finish, because an interrupted write must restart from the beginning.",
      ),
      lt(
        "Remove the USB stick when the command has finished and continue to the next step to boot the target computer.",
        "Remove the USB stick after the command returns and continue to boot the target.",
        "Remove the USB stick after completion and continue to boot the target.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo dd if=result-unattended/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
    ],
    needs: lt(
      "You need an 8 GB or larger USB stick and the built unattended ISO from the previous step. Everything on the USB stick will be erased.",
      "You need an 8 GB or larger USB stick and the built unattended ISO; the stick will be erased.",
      "You need an 8 GB or larger USB stick and the built unattended ISO; the contents of the stick will be erased.",
    ),
    outcome: lt(
      "You have one bootable unattended Ojuny USB stick, and the build computer still has Media Creator or the terminal ready.",
      "A bootable unattended Ojuny USB stick is created.",
      "The bootable unattended USB stick is ready.",
    ),
    warning: lt(
      "Writing the USB stick erases everything on it. Pick the USB whole disk, not an internal drive and not a partition such as /dev/sdb1.",
      "Writing erases the USB stick. Pick the whole USB disk, not an internal drive or a partition such as /dev/sdb1.",
      "Writing erases the USB device, so select the whole disk, not an internal drive or a partition.",
    ),
    screenshot:
      "Media Creator Write section with the built unattended ISO listed",
    extraScreenshots: [
      "Media Creator Choose USB device window listing the USB stick by model and size",
      "Media Creator Confirm USB write dialog showing the chosen USB device and data loss warning",
    ],
    graphic: "usb",
  },
  {
    id: "boot",
    title: lt(
      "Boot the target and wait for the unattended install",
      "Boot the target and wait for the unattended install",
      "Boot the target and run the unattended install",
    ),
    body: lt(
      "Plug the USB stick into the target computer and boot from it, meaning start the computer from the USB stick instead of its internal disk. The unattended service, a background program that runs automatically, starts without questions, waits for the target disk, counts down, wipes the disk, and installs the system. Normal and Discovery need a wired network connection on the target; Offline uses the full system on the stick.",
      "Boot the target from the USB stick. The service waits for the target disk, counts down, wipes it, and installs without questions. Normal and Discovery need wired network access.",
      "Boot the target from the USB stick. The service waits for the target disk, wipes it after the countdown, and installs non-interactively; Normal and Discovery require wired networking.",
    ),
    actions: [
      lt(
        "Plug the unattended USB stick into the target computer and connect power. For Normal and Discovery, also plug in a wired Ethernet cable; the unattended service does not configure Wi-Fi. Offline does not need the internet for a normal install, though unusual hardware or patches may still need a network. Unplug any backup drives you do not want touched, and if you built with a fixed target disk, make sure that disk is the one installed.",
        "Plug the USB stick into the target and connect power. Connect wired Ethernet for Normal and Discovery, because Wi-Fi is not configured. Offline needs no network for a normal install. Unplug backup drives and verify any fixed target disk.",
        "Connect the USB stick, power, and wired Ethernet for Normal and Discovery; Wi-Fi is not configured. Offline runs without a network for the default system. Unplug backup drives and verify any fixed disk.",
      ),
      lt(
        "Turn on the target and open its boot menu, a menu that lets you choose which device to start from. The usual keys are F12, F11, Esc, or F8, sometimes shown briefly on screen at power on; on some machines you choose the boot device in the firmware setup. Pick the USB stick entry that says UEFI if the target uses UEFI firmware, the modern boot system, or the legacy or USB entry if you built a BIOS image. If the normal system starts instead, restart and try the boot key again. Some firmware needs Secure Boot turned off to boot this unsigned installer USB.",
        "Open the boot menu with F12, F11, Esc, or F8 and pick the UEFI USB entry for UEFI firmware or the legacy USB entry for a BIOS image. If the normal system starts, retry the boot menu. Disable Secure Boot if the firmware blocks the unsigned installer.",
        "Open the boot menu, typically with F12, F11, Esc, or F8, and select the UEFI USB entry, or the legacy USB entry for a BIOS image. Retry if the boot fails, and disable Secure Boot if the firmware requires it.",
      ),
      lt(
        "The target boots into a text console, a plain text screen with no graphical desktop, and starts the unattended install service without asking questions. It waits for the target disk and checks that it is not mounted. With automatic disk detection, it lists eligible internal disks: removable or USB disks, read-only disks, disks smaller than 8 GiB, the live USB medium, and mounted disks are rejected, while existing partitions on an internal disk are allowed and the disk will be wiped. If exactly one eligible disk remains, it is shown and selected after the countdown; if several remain, a numbered console menu lists each disk with device path, size, and model, so type the number for the disk you want and press Enter. If no disk remains, the installer stops with an error instead of wiping anything. A fixed disk path skips the menu but is checked by the same rules.",
        "A text console service starts and waits for the disk. Auto detection rejects removable or USB disks, read-only disks, disks under 8 GiB, the live medium, and mounted disks; existing partitions are allowed but wiped. One eligible disk auto-selects after the countdown, several show a numbered console menu with device path, size, and model that requires a number and Enter, and none fails. A fixed path skips the menu but is validated.",
        "The console service starts and waits for a non-mounted target. Auto detection filters out removable, USB, read-only, under-8-GiB, live-medium, and mounted disks; existing partitions are allowed and wiped. One disk auto-selects after the countdown, multiple disks prompt with a numbered path, size, and model menu, and zero disks fail. A fixed path skips the menu but is validated.",
      ),
      lt(
        "After the Confirmation seconds countdown, the installer wipes the selected target disk and runs all phases automatically. It creates a GPT partition layout, the standard modern disk partition table, with an EFI system partition, a plain ext4 root partition or a LUKS2 encrypted ext4 root, optional swap, and a BIOS boot partition on x86_64 when using BIOS firmware; when a home drive was configured, it prepares and mounts it at /mnt/home. It copies the template flake, which is the configuration source, to the home folder, regenerates hardware data, writes the disk layout into the installed configuration, initializes git, the version control system, and runs nixos-install, the NixOS installer. With Normal, the remaining packages download over the wired network; with Discovery, it waits for the local nix-cache-discovery device and falls back to normal caches if none answers; with Offline, it uses the full system on the stick. Progress text appears on the console. Do not remove the USB stick or cut power while this runs.",
        "After the countdown, the installer wipes the disk and runs automatically. It creates a GPT layout with an EFI system partition, an ext4 or LUKS2 encrypted ext4 root, optional swap, and, when configured, home at /mnt/home. It copies the flake to home, regenerates hardware data, writes the disk layout, initializes git, and runs nixos-install. Normal downloads remaining packages, Discovery uses the local cache peer with fallback, and Offline uses the full system on the stick. Do not remove the USB stick or cut power.",
        "After the countdown, the installer wipes the disk and proceeds automatically: it creates a GPT layout with an ESP, an ext4 or LUKS2 encrypted ext4 root, optional swap, an optional home at /mnt/home, and a BIOS boot partition on x86_64 BIOS systems; copies the flake, regenerates hardware data, writes the disko module, initializes git, and runs nixos-install. Normal fetches the remaining closure, Discovery uses the LAN cache with fallback, and Offline uses the embedded system. Do not interrupt power or USB access.",
      ),
      lt(
        "Wait for the final message. On success, the machine does exactly what Final action says: it reboots, meaning restarts, or powers off. If it reboots, remove the USB stick so the computer starts from the internal disk instead of the installer again. If it stays powered off, remove the USB stick after it shuts down and turn it on. The next step explains first boot and what to do if the service reports a failure.",
        "Wait for the final message. On success, the machine reboots or powers off according to Final action. Remove the USB stick when it reboots or after it powers off. The next step covers first boot and failure.",
        "Wait for completion; on success, the machine reboots or powers off according to Final action. Remove the USB stick at reboot or after poweroff. The next step covers first boot and failure.",
      ),
    ],
    needs: lt(
      "You need the target computer with power connected, the bootable unattended USB stick, a wired network connection for Normal and Discovery, any firmware password the computer requires, and backup drives unplugged.",
      "You need the target computer, power, the unattended USB stick, wired network for Normal and Discovery, any firmware password, and backup drives unplugged.",
      "You need the target machine, power, the USB stick, wired network for Normal and Discovery, a firmware password if set, and backup drives removed.",
    ),
    outcome: lt(
      "The installer waits for a disk, counts down, wipes the target, and runs all install phases without prompts, ending in a reboot or power off according to Final action.",
      "The unattended install runs without prompts and ends in a reboot or power off.",
      "The unattended install completes, and the target reboots or powers off according to Final action.",
    ),
    warning: lt(
      "Do not remove the USB stick or cut power while the installer is running. The target disk is wiped automatically after the countdown, so unplug backup drives before booting.",
      "Do not remove the USB stick or cut power during installation. The target disk is wiped automatically after the countdown, so unplug backup drives first.",
      "Do not interrupt USB or power during installation. The target disk is wiped after the countdown, so remove backup drives before boot.",
    ),
    screenshot:
      "Target console showing the unattended installer waiting for the target disk with a countdown",
    extraScreenshots: [
      "Firmware boot menu with the UEFI USB stick entry highlighted",
      "Target console showing the eligible disk menu when more than one disk is available",
      "Target console showing unattended install progress",
    ],
    graphic: "boot",
  },
  {
    id: "finish",
    title: lt(
      "Finish the install or handle a failure",
      "Finish the install or handle a failure",
      "Finish the install or handle failure",
    ),
    body: lt(
      "The unattended installer runs to the end without questions. When it succeeds, the machine reboots or powers off according to the final action you chose. If it fails, it stops with an error on tty1, the first text console, instead of rebooting so you can read or copy the message.",
      "On success, the target reboots or powers off. On failure, it stops on tty1 with an error and does not reboot, so you can read the message.",
      "On success, the target reboots or powers off according to Final action. On failure, it stops on tty1 without rebooting so you can diagnose the error.",
    ),
    actions: [
      lt(
        "On success, the console shows that the install completed and the target reboots or powers off according to Final action. If it reboots and returns to the installer menu or installer console, remove the USB stick and restart, then choose the internal disk or Linux Boot Manager in the boot menu. If it powers off, remove the USB stick and turn the computer on.",
        "On success, the target reboots or powers off. If it starts the installer again, remove the USB stick and boot the internal disk or Linux Boot Manager. After power off, remove the USB stick and power on.",
        "On success, the target reboots or powers off according to Final action. If the installer restarts, remove the USB stick and boot the internal disk or Linux Boot Manager. After poweroff, remove the USB stick and start the machine.",
      ),
      lt(
        "The installed Ojuny system starts from the internal disk. Sign in with the account name and password you configured, or with an SSH key if you added one and left the password empty. The template you chose in the guide, {{templateLabel}}, is installed. The installed flake copy, the configuration source, lives at the template path in your home folder (repos/nix-flake by default) with the generated hardware and disk layout modules, and it is initialized as a git repository ready for your changes.",
        "The installed Ojuny system boots from the internal disk. Sign in with your account and password, or an SSH key if you left the password empty. The installed {{templateLabel}} flake copy is at the template path in your home folder, repos/nix-flake by default, initialized as a git repository with generated hardware and disk layout modules.",
        "The system boots from the internal disk; sign in with the configured account and password or an SSH key. The {{templateLabel}} flake copy is at the template path in home, repos/nix-flake by default, initialized as git with generated hardware and disko modules.",
      ),
      lt(
        "If something failed, the service prints the error message and starts a shell, a text prompt where you can run commands, on tty1 instead of rebooting. The machine stays on so you can read or photograph the message; nothing is rebooted automatically. Do not unplug the USB stick before reading it. On a failed run, the error is the first clue: common causes are no eligible target disk, a wrong or changed fixed disk path, a mounted disk, no wired network for Normal or Discovery, BIOS firmware chosen for an aarch64 image, or a wrong LUKS passphrase.",
        "On failure, the service prints the error and opens a shell on tty1 without rebooting. Read or photograph the message before removing the USB stick. Common causes include no eligible disk, a wrong fixed path, a mounted disk, no wired network for Normal or Discovery, BIOS chosen for aarch64, or a wrong LUKS passphrase.",
        "Failure prints the error and starts a tty1 shell without rebooting. Capture the message first. Common causes include no eligible disk, a wrong fixed path, a mounted disk, missing wired network, BIOS on aarch64, or a wrong LUKS passphrase.",
      ),
      lt(
        "To try again, fix the cause. Most settings are baked into the ISO, meaning they were written into the image at build time, so changing disk mode, firmware, encryption, home drive, or account values means rebuilding the ISO and writing the USB stick again, then booting the target. If the failure was only a temporary network problem and the settings are still correct, booting the same USB stick again retries from the start, which wipes the target disk again.",
        "Fix the cause before retrying. Settings are baked into the ISO, so changing disk mode, firmware, encryption, home drive, or account values requires rebuilding and rewriting the USB stick. A temporary network problem can be retried with the same stick, which wipes the target again.",
        "Fix the cause first. Baked settings, including disk mode, firmware, encryption, home, and account values, require rebuilding and rewriting the USB stick. A temporary network failure can retry with the same stick, though the wipe repeats.",
      ),
      lt(
        "After an install reaches the system, the unattended installer writes a timestamped log to ~/ojuny-install.log inside the installed home folder. A log is a text record of what happened. It records the installer phases and the nixos-install output. Copy it off the machine when asking for help or keeping a record. Then continue to the post-install checklist for git, first settings, and template tasks.",
        "The installer writes a timestamped log to ~/ojuny-install.log on the installed system with the installer phases and nixos-install output. Copy it off the machine when troubleshooting, then continue to the post-install checklist.",
        "The installer writes a timestamped ~/ojuny-install.log on the installed system containing the phases and nixos-install output. Copy it off for troubleshooting, then continue to the post-install checklist.",
      ),
    ],
    needs: lt(
      "You need the target left powered until the installer finishes, and a way to note or photograph any error message.",
      "Leave the target powered until the installer finishes, and be ready to note any error message.",
      "Leave the target powered until completion, and be ready to capture any error message.",
    ),
    outcome: lt(
      "The installed Ojuny system starts on the internal disk, or the failure is identified and the cause is corrected before retrying.",
      "The installed Ojuny system starts from the internal disk, or the failure cause is identified before retrying.",
      "Ojuny boots from the internal disk, or the failure cause is identified for retry.",
    ),
    warning: lt(
      "If the service fails, the error stays on tty1 and the machine does not reboot. Read or copy the message before retrying.",
      "If the service fails, the error stays on tty1 and the machine does not reboot. Read it before retrying.",
      "On failure, the error stays on tty1 without rebooting; read it before retrying.",
    ),
    screenshot:
      "Target console showing the unattended install finished message",
    extraScreenshots: [
      "Target console showing an unattended install error and the tty1 shell",
      "Installed Ojuny system login screen after the first boot",
    ],
    graphic: "reboot",
  },
];

export const unattendedFlow: FlowDefinition = {
  id: "unattended",
  title: lt(
    "Unattended install from a prepared USB stick",
    "Unattended install from a prepared USB stick",
    "Unattended install from an ISO",
  ),
  summary: lt(
    "You will configure an unattended installer in Media Creator or with the direct build script, build one USB stick, boot the target computer, and let it install Ojuny and wipe the chosen disk without asking questions.",
    "Configure an unattended ISO with Media Creator or the build script, write it to USB, boot the target, and let it install without prompts.",
    "Build a preconfigured unattended ISO, write it to USB, boot the target, and complete the automated install.",
  ),
  steps,
};
