import {
  lt,
  type FlowDefinition,
  type FlowStep,
  type LevelText,
  type StepOption,
} from "../install-flow-shared";

const steps: FlowStep[] = [
  {
    id: "build",
    title: lt(
      "Build the terminal installer image",
      "Build the terminal installer image",
      "Build the terminal installer image.",
    ),
    body: lt(
      "First build the installer image. An image is one file that contains the text-only installer and everything it needs to start. Building only creates that file on your build computer; it does not write to the USB stick yet. Use the Media Creator instructions or the Direct commands instructions, depending on the method you chose. The image for this guide is {{isoChoiceName}}.",
      "Build {{isoChoiceName}} on the prepared build computer. Building creates the image file only; the next step writes it to USB. Use Media Creator or Direct commands.",
      "Build the {{isoChoiceName}} image on the prepared build computer. This creates one installer image file and does not write to the USB stick. Use either the Media Creator or Direct commands method.",
    ),
    media: lt(
      "Media Creator has an Attended section for building installer images. Pick the Minimal installer and its variant, press Build, and wait for the finished image to appear in the Write list.",
      "In Media Creator, open Attended, select {{isoChoiceName}}, press Build, and wait for the image to appear in Write.",
      "In Media Creator, open Attended, select {{isoChoiceName}}, and press Build. Wait for the image to appear in the Write list.",
    ),
    mediaActions: [
      lt(
        "Open the Media Creator window from the previous preparation step and click the Attended tile. This section builds installer images that ask questions during install; it is not the persistent live image section.",
        "Click Attended in Media Creator.",
        "Open Media Creator and click the Attended tile, which builds interactive installer images rather than persistent live images.",
      ),
      lt(
        "In the installer and variant choices, select {{isoChoiceName}}. Normal is the standard online image and needs the internet during install. Discovery is smaller but is only recommended when another device on your network already runs nix-cache-discovery and holds the packages; without such a device it falls back to the normal public cache and behaves much like Normal.",
        "Select {{isoChoiceName}}. Normal is the standard online image; Discovery is only for networks that already have a nix-cache-discovery peer.",
        "Select {{isoChoiceName}}. Normal is the standard online image, while Discovery expects an existing nix-cache-discovery peer on the local network and otherwise falls back to the public cache.",
      ),
      lt(
        "Press the Build button. A log appears and scrolls as Nix downloads inputs and builds the image. Building needs network access and can take several minutes to tens of minutes; let it run without closing the window. If the build fails, check the network connection, read the error in the log, and press Build again.",
        "Press Build and wait for the log to finish. The build needs network access and may take several minutes.",
        "Press Build and wait for the log to finish. The build requires network access and may take several minutes.",
      ),
      lt(
        "Wait until the new terminal installer image appears in the Write list on the same Media Creator window. That entry is the finished image you will write in the next step. Do not start the next step until the build has completely finished.",
        "Wait for the finished image to appear in Write; use that entry in the next step.",
        "Wait for the completed image to appear in the Write list before starting the next step.",
      ),
    ],
    direct: lt(
      "The build command below creates the same image on your build computer and leaves the finished ISO file in a folder named result/iso/ under the current directory. It does not touch the USB stick. Run it on the prepared x86_64 build computer with Nix flakes enabled.",
      "Run the build command below; it writes the ISO under result/iso/ and does not touch the USB stick. Skip it if you already built this exact image.",
      "The build command creates the same image and writes the finished ISO file to result/iso/ under the current directory without touching the USB stick. Run it on the prepared x86_64 build computer with Nix flakes enabled.",
    ),
    directActions: [
      lt(
        "Open a terminal on the build computer from the preparation step and change to the folder where you want the result directory to appear. The build computer must be x86_64 with Nix flakes enabled, because the terminal installer image only works on x86_64 machines.",
        "Open a terminal on the prepared x86_64 build host; Nix flakes are required.",
        "Open a terminal on the prepared x86_64 build computer and change to the directory where the result directory should appear.",
      ),
      lt(
        "Run the build command below. It builds {{isoChoiceName}} and places the finished ISO in result/iso/ in the current directory. The build needs network access and can take several minutes to tens of minutes. Skip this command only if you already built this exact image and still have the file in result/iso/.",
        "Run the build command to create {{isoChoiceName}} under result/iso/; skip it only if that ISO already exists.",
        "Run the build command to build {{isoChoiceName}} and place the ISO in result/iso/. The build requires network access and may take several minutes.",
      ),
      lt(
        "Wait until the command finishes without an error message. Note the path and filename of the ISO in result/iso/; you will write that file to the USB stick in the next step. No USB stick is needed yet.",
        "Wait for completion and note the ISO in result/iso/; the next step writes it to USB.",
        "Wait for the command to finish without errors and note the ISO path for the next step.",
      ),
    ],
    commands: ["nix build {{isoRef}}"],
    needs: lt(
      "The prepared x86_64 build computer from the preparation step, a connection to the internet during the build, and free space for the ISO file. No USB stick is needed until the next step.",
      "The prepared x86_64 build computer, network access, and space for the ISO file.",
      "You need the prepared x86_64 build computer, internet access during the build, and enough free space for the ISO file.",
    ),
    outcome: lt(
      "The terminal installer image is built and listed in Media Creator's Write section, or the finished ISO file is under result/iso/ for Direct commands.",
      "The terminal installer image is built and ready to write.",
      "The terminal installer image is built and listed in Media Creator's Write section, or the finished ISO file is in result/iso/ when using Direct commands.",
    ),
    screenshot:
      "Media Creator Attended section with the Minimal terminal installer and Normal variant selected and the Build button visible",
    extraScreenshots: [
      "Media Creator build log or Write list showing the finished terminal installer image",
      "Terminal showing the completed nix build command and the resulting ISO file under result/iso",
    ],
    graphic: "build",
  },
  {
    id: "write",
    title: lt(
      "Write the installer to the USB stick",
      "Write the installer to the USB stick",
      "Write the terminal installer to the USB stick.",
    ),
    body: lt(
      "Now copy the finished installer image onto the USB stick. Writing replaces the whole stick with the installer and makes it bootable, so anything already on the stick is lost. Use Media Creator or Direct commands, matching the choice you used to build. When this step finishes, you will have one bootable terminal installer USB stick.",
      "Write the built terminal installer image to the whole USB stick. Writing erases the stick. Use Media Creator or Direct commands.",
      "Write the built terminal installer image to the USB stick, which replaces the entire stick and makes it bootable. Use either Media Creator or Direct commands matching the build method.",
    ),
    media: lt(
      "Media Creator's Write section lists finished images. Select the terminal installer image you built, choose the USB whole disk, confirm, and wait for the write to finish.",
      "In Media Creator Write, select the new terminal installer image, press Write, choose the USB whole disk, and confirm.",
      "In Media Creator, open Write, select the terminal installer image you built, choose the USB whole disk, confirm, and wait for the write to finish.",
    ),
    mediaActions: [
      lt(
        "In the Write section of Media Creator, find the terminal installer image you built in the previous step and select it. The list entry shows the image name and variant; make sure it is the Minimal terminal installer you just built, not an older image or a different installer.",
        "Select the terminal installer image you built in the Write section.",
        "In the Write section, select the terminal installer image you built in the previous step.",
      ),
      lt(
        "Press the Write button. If the computer asks you to authenticate, enter your login password so Media Creator's helper can open the raw USB device. Authentication is needed because writing directly to a disk requires administrator permission.",
        "Press Write and authenticate when prompted; raw disk access needs administrator permission.",
        "Press Write and authenticate when prompted, because writing to a raw disk requires administrator permission.",
      ),
      lt(
        "In the device list, choose the USB stick as a whole disk. A whole disk is the entire stick shown as one device with its own size and model, for example /dev/sdb. Do not choose a partition such as /dev/sdb1, and do not choose an internal drive or the drive holding your installed system. Use the size and model to identify the right stick.",
        "Choose the USB whole disk, such as /dev/sdb, not a partition like /dev/sdb1 and not an internal drive.",
        "Choose the USB stick as a whole disk rather than a partition or an internal drive, and use its size and model to confirm the correct device.",
      ),
      lt(
        "Confirm the write. Media Creator erases the chosen stick and copies the image. Wait until it reports that writing is complete before removing the USB stick. If you interrupt the write, the stick will not boot and you will need to write it again from the beginning.",
        "Confirm and wait for Media Creator to report the write finished; an interrupted write must be redone.",
        "Confirm the write and wait for completion before removing the USB stick. An interrupted write must be restarted.",
      ),
    ],
    direct: lt(
      "The commands below list your disks and then copy the ISO to the USB whole disk. First run the disk list and identify the USB stick by its size, model, and usb connection type. Replace /dev/sdX in the second command with that whole-disk name, such as /dev/sdb, then run the write command.",
      "List disks, replace /dev/sdX in the second command with the USB whole disk such as /dev/sdb, and run dd to write result/iso/*.iso.",
      "The commands list the disks and then copy the ISO to the USB whole disk. Run the disk list first, identify the USB stick by its size, model, and usb connection type, replace /dev/sdX in the write command with that whole-disk name such as /dev/sdb, and then run the write command.",
    ),
    directActions: [
      lt(
        "Plug the USB stick into the build computer and run the disk list command below in a terminal. It lists whole disks with their device name, size, model, and connection type. The connection type column, labeled TRAN, shows usb for a USB stick.",
        "Plug in the USB stick and run the disk list command below; note the name, size, model, and usb transport.",
        "Plug the USB stick into the build computer and run the disk list command. The output shows each disk's device name, size, model, and connection type, with usb in the TRAN column for a USB stick.",
      ),
      lt(
        "Find your USB stick in the output using its size, model, and tran usb. Its device name is the USB whole disk, such as /dev/sdb, with no number at the end. Replace /dev/sdX in the second command below with that name. Never use a partition such as /dev/sdb1 or an internal disk; the write command writes to the entire device you name.",
        "Identify the USB whole disk, such as /dev/sdb, and replace /dev/sdX in the second command. Do not use a partition or internal disk.",
        "Identify the USB whole disk by its size, model, and usb transport, then replace /dev/sdX in the second command with its name. Do not use a partition such as /dev/sdb1 or an internal disk.",
      ),
      lt(
        "Read the second command once more to confirm the device name is right, then run it. Enter your password if sudo asks. The dd command copies the ISO byte for byte to the device; status=progress shows how far it has gone, and conv=fsync makes sure all data is written out before the command returns. Writing needs administrator permission.",
        "Run the dd command after checking /dev/sdX; dd copies the image byte for byte, status=progress shows progress, and conv=fsync flushes data.",
        "Check the device name once more and run the write command. Enter your password if sudo asks; the command copies the image byte for byte, reports progress, and flushes data before returning.",
      ),
      lt(
        "Wait until the command returns to the terminal prompt without an error. You can then remove the USB stick. If you interrupt the command or it reports an error, the stick will not be bootable and you must run the write again.",
        "Wait for dd to finish without errors, then remove the USB stick; an interrupted write must be repeated.",
        "Wait for the command to return to the prompt without errors, then remove the USB stick. If it is interrupted or fails, write the stick again.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo dd if=result/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
    ],
    needs: lt(
      "An 8 GB USB stick and the terminal installer image built in the previous step. The USB stick can be blank or contain old files, but everything on it will be erased.",
      "An 8 GB USB stick and the built terminal installer image.",
      "You need an 8 GB USB stick and the terminal installer image built in the previous step. Everything on the stick will be erased.",
    ),
    outcome: lt(
      "You have one bootable USB stick with the Minimal terminal installer on it. Keep it for the next step.",
      "You have a bootable terminal installer USB stick.",
      "You have one bootable USB stick containing the Minimal terminal installer.",
    ),
    warning: lt(
      "Writing the USB stick erases everything on it. Choose the USB whole disk, such as /dev/sdb, not an internal drive and not a partition such as /dev/sdb1.",
      "Writing erases the whole USB stick. Choose the USB whole disk, not an internal drive or a partition.",
      "Writing erases everything on the USB stick. Select the USB whole disk such as /dev/sdb rather than an internal drive or a partition such as /dev/sdb1.",
    ),
    screenshot:
      "Media Creator Write section with the new terminal installer image selected",
    extraScreenshots: [
      "Media Creator USB whole disk selection or write confirmation dialog",
      "Terminal showing lsblk output and the dd progress line while writing the USB stick",
    ],
    graphic: "usb",
  },
  {
    id: "boot",
    title: lt(
      "Boot the target computer from the USB stick",
      "Boot the target computer from the USB stick",
      "Boot the target computer from the USB stick.",
    ),
    body: lt(
      "Take the USB stick to the target computer and start the installer. The installer runs as text on a plain console screen, not as a desktop program. There is no mouse pointer and no windows. Once the Welcome screen appears, every screen is operated with the keyboard using the keys explained below.",
      "Boot the target computer from the UEFI USB entry. The installer starts as a text console interface with no desktop or mouse; use arrow keys or Tab to move, Enter to confirm, Space to toggle, and Esc to cancel.",
      "Boot the target computer from the USB stick. The installer runs as a text console interface with no desktop or mouse, so every screen is controlled from the keyboard.",
    ),
    actions: [
      lt(
        "With the target computer turned off, plug the installer USB stick into it directly, not through a hub if possible. If you have backup drives or other USB storage connected, unplug them now so they cannot be erased by mistake later. Connect a keyboard, a screen, and a wired Ethernet cable to the target.",
        "With the target off, plug in the installer USB stick and unplug other removable drives. Connect keyboard, display, and wired Ethernet.",
        "With the target computer off, plug in the installer USB stick and disconnect other removable drives. Connect a keyboard, display, and wired Ethernet cable.",
      ),
      lt(
        "Turn on the computer and immediately press its boot menu key repeatedly until a boot selection menu appears. Common keys are F12, F11, F10, F9, Esc, and F8; the start-up screen usually shows which key opens the boot menu for that computer. If the normal system starts instead, restart the computer and try the key again or look up the boot menu key in the computer's manual.",
        "Turn on the target and press its boot menu key (often F12, F11, F10, F9, Esc, or F8) until the boot menu appears.",
        "Turn on the computer and press its boot menu key repeatedly until the boot menu appears. The key is usually F12, F11, F10, F9, Esc, or F8 and is often shown on the start-up screen.",
      ),
      lt(
        "Choose the USB stick entry from the boot menu. Prefer the entry marked UEFI, because the installer uses UEFI/EFI mode by default on modern machines. UEFI is the modern firmware mode that starts the boot loader from the ESP. If the computer refuses to boot the stick or says the boot image is not allowed, Secure Boot may be blocking this unsigned installer: enter the firmware settings, turn Secure Boot off, save, and try again.",
        "Choose the UEFI USB entry. If the firmware blocks the unsigned installer, disable Secure Boot in firmware settings and retry.",
        "Choose the UEFI USB entry from the boot menu. If Secure Boot blocks the unsigned installer, disable Secure Boot in firmware settings, save, and try again.",
      ),
      lt(
        "Wait for the installer's Welcome screen. It shows the machine model, firmware mode, memory, CPU count, network state, and how many eligible disks it found. Check that Network says reachable; if it says not reachable, connect a wired Ethernet cable and choose retry. Wi-Fi is not configured. The installer needs at least 3.5 GiB of memory and will stop if there is less.",
        "On the Welcome screen, check machine, firmware, memory, network reachable, and eligible disks. If the network is unreachable, connect Ethernet and retry.",
        "Wait for the Welcome screen and verify the machine, firmware mode, memory, network reachability, and eligible disks. If the network is unreachable, connect a wired Ethernet cable and retry; Wi-Fi is not configured.",
      ),
      lt(
        "Press Enter on the Welcome message to continue to the Template screen. Here is how every form screen works: the arrow keys or Tab and Shift+Tab move the highlight between rows and the button bar; left and right move between buttons when the button bar is highlighted; Enter edits a text field, opens a selection list, toggles a checkbox, or presses the highlighted button; Space also toggles a checkbox or presses a button; Esc cancels a text edit or closes a list; typing while a long list is open filters it; Ctrl+U clears the text field you are editing. Each form screen has Back, Continue, and Quit buttons; choose Continue to move forward and Back to return. Quit or q leaves the installer for a text shell.",
        "Press Enter on Welcome to reach Template. Controls on every screen: arrows or Tab and Shift+Tab move focus, left and right move between buttons, Enter edits or opens or toggles or presses, Space toggles or presses, Esc cancels an edit or list, typing filters long lists, and Ctrl+U clears an edit. Choose Continue, Back, or Quit in the button bar.",
        "Press Enter on the Welcome screen to continue to the Template screen. On form screens, use the arrow keys or Tab and Shift+Tab to move between rows and buttons, left and right to switch buttons, Enter to edit or activate, Space to toggle, Esc to cancel or close a list, typing to filter long lists, and Ctrl+U to clear an edit. Use Continue to move forward, Back to return, and Quit to leave the installer for a text shell.",
      ),
    ],
    needs: lt(
      "The target computer, the bootable USB stick, a keyboard, a screen, a wired network connection, and power connected. Remove other removable drives first.",
      "Target computer, bootable USB stick, keyboard, display, wired network, and power.",
      "You need the target computer, bootable USB stick, keyboard, display, wired network connection, and power. Remove other removable drives first.",
    ),
    outcome: lt(
      "The installer Welcome screen is displayed and the network is reachable. Press Enter to start the Template screen.",
      "The Welcome screen appears and the network is reachable.",
      "The Welcome screen is displayed and the network is reachable. Press Enter to continue to the Template screen.",
    ),
    screenshot:
      "Terminal installer Welcome screen showing machine model, firmware, memory, network reachable, and eligible disks",
    extraScreenshots: [
      "Target computer boot menu with the UEFI USB stick entry highlighted",
      "Firmware settings screen showing where Secure Boot is turned off if needed",
    ],
    graphic: "boot",
  },
  {
    id: "template",
    title: lt(
      "Choose the template on the Template screen",
      "Choose the template on the Template screen",
      "Choose the template on the Template screen.",
    ),
    body: lt(
      "The Template screen tells the installer which starting system setup, called a template, to install. This guide is set to install {{templateLabel}}. The installer has the Minimal template built into its image, or it can download another template from a git repository using a web address. A git repository is a project folder with stored history; a branch is a named line of development inside it. The installer always generates the computer name, user account, and configuration from your later answers, even when a template is downloaded.",
      "The Template screen chooses the starting configuration. This guide targets {{templateLabel}} (repository {{templateRepoUrl}}, flake reference {{templateFlakeRef}}). {{terminalTemplateInstruction}} The account and host values from the System screen still apply when a repository URL is used.",
      "The Template screen selects the starting configuration, or template, to install. This guide targets {{templateLabel}}. {{terminalTemplateInstruction}} The installer can use the Minimal template built into the image or download another template from a git repository. The generated computer name, user account, and configuration come from later screens regardless of the template source.",
    ),
    actions: [
      lt(
        "Read the three fields: Repository URL, Access token, and Branch. Repository URL is the web address of a template git repository; if it is empty, the installer uses the Minimal template built into the USB image. Access token is an optional password-like string for a private HTTP or HTTPS repository, saved for git on the installed system with private file permissions. Branch is the named branch to use; if it is empty, the repository default branch is used.",
        "Template fields: Repository URL (empty uses embedded Minimal), Access token (optional, HTTP or HTTPS only), Branch (empty uses repository default).",
        "Repository URL is the address of a template git repository; leave it empty to use the embedded Minimal template. Access token is optional for a private HTTP or HTTPS repository and is saved for git on the installed system with private file permissions. Branch names the branch to use; leave it empty to use the repository default branch.",
      ),
      lt(
        "Use the arrow keys or Tab to highlight Repository URL and press Enter to edit it. On the Template screen, {{terminalTemplateInstruction}} If you are typing a URL, type or paste it and press Enter to accept it. If the field should stay empty, leave it blank. While editing, Backspace and Delete remove characters, Ctrl+U clears the whole field, Enter accepts, and Esc cancels and restores the previous value.",
        "Highlight Repository URL, press Enter, and follow this instruction: {{terminalTemplateInstruction}} Press Enter to accept, or Esc to cancel the edit.",
        "Highlight Repository URL, press Enter, and follow this instruction: {{terminalTemplateInstruction}} Press Enter to accept the value or Esc to cancel the edit.",
      ),
      lt(
        "If you entered a Repository URL and left Branch empty, the installer may fetch that repository's branch names and open a selection list. Use Up and Down to highlight the branch you want and press Enter to select it, or select other to return and type a branch name. If the repository cannot be read or has no branches, the field stays empty and the repository default branch is used. Access token is only valid with an HTTP or HTTPS URL, not an SSH address.",
        "When a repository URL is set and Branch is empty, the installer may list remote branches; select one with arrows and Enter, or choose other to type one. Tokens require an HTTP(S) URL.",
        "When Repository URL is set and Branch is empty, the installer may list remote branches to select or offer other so you can type a branch name. If the repository cannot be read or has no branches, the field stays empty and the repository default branch is used. An access token requires an HTTP or HTTPS URL rather than an SSH address.",
      ),
      lt(
        "If you use a private HTTP or HTTPS repository, move to Access token, press Enter, type or paste the token, and press Enter to accept it. Otherwise leave Access token empty. Move to Branch only if you want a branch other than the default, press Enter, type the name, and press Enter to accept it.",
        "Enter Access token only for a private HTTP(S) repository, and Branch only if you need a non-default branch.",
        "Enter an Access token only for a private HTTP or HTTPS repository. Set Branch only when using a branch other than the repository default.",
      ),
      lt(
        "Check the three values, then move to the Back, Continue, and Quit buttons and select Continue with the arrow keys or Tab and press Enter. If a value is invalid, the installer shows an error for that field and moves the highlight there; correct it and select Continue again. The next screen is Git origin.",
        "Review the fields, then select Continue and press Enter. Validation errors appear on the invalid field. Next is Git origin.",
        "Review the values and select Continue. Validation errors are reported for the invalid field, and Continue opens the Git origin screen.",
      ),
    ],
    needs: lt(
      "Your template choice. If you are installing {{templateLabel}} from a repository rather than the built-in Minimal template, keep {{templateRepoUrl}} or its git URL, optional branch, and optional access token ready, plus network access. The flake reference for this template is {{templateFlakeRef}}.",
      "The template repository URL for {{templateLabel}} ({{templateFlakeRef}}) unless using embedded Minimal, optional branch and access token, and network access for a repository URL.",
      "You need the template source for {{templateLabel}}, which is {{templateRepoUrl}} or its git URL, and the flake reference {{templateFlakeRef}}. If installing from a repository, keep the optional branch and access token ready and ensure network access.",
    ),
    outcome: lt(
      "The installer knows whether to use the built-in Minimal template or which repository, branch, and access token to use. Continue opens the Git origin screen.",
      "The installer knows the template repository, branch, and optional token. Continue opens Git origin.",
      "The installer has the template source, branch, and optional access token. Continue opens the Git origin screen.",
    ),
    screenshot:
      "Terminal installer Template screen with Repository URL, Access token, and Branch fields and the Back, Continue, and Quit button bar",
    extraScreenshots: [
      "Branch selection list shown after entering a template repository URL",
      "Template screen showing a validation message next to the invalid field",
    ],
    graphic: "template",
  },
  {
    id: "git",
    title: lt(
      "Set an optional git origin on the Git origin screen",
      "Set an optional git origin on the Git origin screen",
      "Set an optional git origin on the Git origin screen.",
    ),
    body: lt(
      "The Git origin screen asks where to push the installed configuration later. The installer always commits the generated configuration for {{templateLabel}} to a local git repository at /home/<user>/repos/nix-flake, even if you leave this screen empty. An origin is an optional remote copy of that repository, usually your own fork on a code hosting site, so you can keep and share changes. You can skip it now and add a remote after installation.",
      "Git origin sets an optional remote for the installed configuration of {{templateLabel}}. The configuration is committed locally to /home/<user>/repos/nix-flake regardless. Leave both fields empty to skip the origin and add a remote later.",
      "The Git origin screen sets an optional remote where the installed configuration can be pushed later. The installer always commits the generated configuration for {{templateLabel}} to a local git repository at /home/<user>/repos/nix-flake, even when both fields are empty. An origin is optional and can be added after installation.",
    ),
    actions: [
      lt(
        "Look at the two optional fields: Origin URL and Origin token. Origin URL is the repository address where you want to push the installed configuration later, usually your own fork of the template repository. Origin token is an optional password-like access token used when that address is an HTTP or HTTPS URL. If both fields are empty, the installed configuration has no remote.",
        "Git origin has optional Origin URL and Origin token fields. Empty Origin URL means the installed configuration has no remote.",
        "Origin URL is the repository address for pushing the installed configuration later, usually your fork of the template repository. Origin token is an optional access token for an HTTP or HTTPS Origin URL. Leave both fields empty to install without a remote.",
      ),
      lt(
        "If you have a fork or repository you want to use, move to Origin URL with the arrow keys or Tab, press Enter to edit, type or paste the URL, and press Enter to accept it. If you do not have one, leave it empty; you can add a remote after installation. Esc cancels the edit, and Ctrl+U clears the field.",
        "If you want a remote, edit Origin URL with your fork address and press Enter. Leave it empty to skip; Esc cancels and Ctrl+U clears.",
        "If you want a remote, edit Origin URL, enter your fork address, and press Enter. Otherwise leave it empty and add a remote after installation.",
      ),
      lt(
        "If your Origin URL starts with http:// or https:// and needs an access token, move to Origin token, press Enter, type or paste the token, and press Enter to accept it. Otherwise leave Origin token empty. An access token is a password-like string that lets git access a hosted repository; it only works with an HTTP or HTTPS URL, not an SSH address.",
        "Enter Origin token only for an authenticated HTTP(S) Origin URL. Otherwise leave it empty.",
        "Enter Origin token only when the Origin URL uses HTTP or HTTPS and requires authentication. Leave it empty otherwise, because tokens do not work with SSH addresses.",
      ),
      lt(
        "Review the fields, then select Continue with the arrow keys or Tab and press Enter. If you entered a token without an HTTP or HTTPS URL, the installer shows an error on that field and moves the highlight there; fix the URL or clear the token. Continue opens the System screen, Back returns to Template, and Quit leaves the installer.",
        "Select Continue. A token without an HTTP(S) URL is rejected and focuses the field. Next is System; Back returns to Template.",
        "Review the fields and select Continue. A token without an HTTP or HTTPS URL is rejected and focuses the Origin token field. Continue opens the System screen, and Back returns to the Template screen.",
      ),
    ],
    needs: lt(
      "Only your fork URL and, if needed, an access token, if you want to push the installed configuration later. Otherwise nothing is needed for this screen.",
      "Optional fork URL and access token if you intend to push the configuration later.",
      "You need an optional fork URL and access token only if you intend to push the configuration later. Otherwise this screen requires no input.",
    ),
    outcome: lt(
      "The installed configuration will be committed to git with your origin remote, or with no remote if you left the fields empty. Continue opens the System screen.",
      "Git origin is set or skipped. Continue opens System.",
      "The installed configuration will be committed to git with your origin remote, or without a remote if you left the fields empty. Continue opens the System screen.",
    ),
    screenshot:
      "Terminal installer Git origin screen with Origin URL and Origin token fields and the Back, Continue, and Quit button bar",
    extraScreenshots: [
      "Git origin screen showing a validation message under Origin token when a token is entered without an HTTP or HTTPS URL",
    ],
    graphic: "git",
  },
  {
    id: "system",
    title: lt(
      "Fill in the System screen",
      "Fill in the System screen",
      "Fill in the System screen.",
    ),
    body: lt(
      "The System screen sets the installed machine's language, console keyboard layout, time zone, computer name, and your login account. The login shell for this account is fixed to bash, the standard text command shell that starts after you log in; there is no field to change it. Every value on this screen is written into the installed system, so read it back before continuing.",
      "On the System screen set locale, console keymap, timezone, hostname, username, full name, and password twice. The login shell is fixed to bash. Validation errors appear on the field that caused them.",
      "The System screen sets the locale, console keymap, time zone, hostname, and login account for the installed machine. The login shell is fixed to bash and cannot be changed here. Every value is written to the installed system, so verify each one before continuing.",
    ),
    actions: [
      lt(
        "Move to Locale with the arrow keys or Tab, press Enter to edit, and type the locale code for the language and formatting you want. A locale looks like language_COUNTRY.encoding, for example en_US.UTF-8 or de_DE.UTF-8. It controls messages, dates, numbers, and other regional formatting. Press Enter to accept the value; if it does not match the expected form, the installer reports an error when you continue.",
        "Set Locale, for example en_US.UTF-8 or de_DE.UTF-8. It controls language and regional formatting and must match the expected pattern.",
        "Set Locale to a locale code in the form language_COUNTRY.encoding, such as en_US.UTF-8 or de_DE.UTF-8, which controls language and regional formatting.",
      ),
      lt(
        "Move to Console keymap, press Enter, and type the keyboard name for the text console, such as us for a US keyboard or de for a German keyboard. This changes which characters the keyboard produces on the text console; it is not a desktop keyboard setting. Press Enter to accept it. Move to Timezone and press Enter to open a long selection list, type part of a city or region name to filter it, use Up and Down to highlight the correct zone, and press Enter to select it. A time zone is a region name such as Europe/Berlin or America/New_York that sets the system clock. Press Esc to close the list without changing it.",
        "Set Console keymap (for example us or de). Open Timezone, type to filter the list, choose the zone with arrows and Enter; Esc cancels.",
        "Set Console keymap to the text-console keyboard name, such as us or de, and choose Timezone from the filtered list. Typing filters the time zone list, and Esc closes it without changing the value.",
      ),
      lt(
        "Set Hostname to the name this computer uses on the network, using letters, digits, and hyphens and starting and ending with a letter or digit. Set Username to the short login name: lowercase letters, digits, underscore, and hyphen, starting with a lowercase letter or underscore. Set Full name to the display name shown for the account; if left empty it defaults to the username. Press Enter to edit each text field and Enter again to accept it.",
        "Set Hostname (letters, digits, hyphens), Username (lowercase login name), and Full name (display name; defaults to username). Enter edits and accepts text fields.",
        "Set Hostname to the computer name on the network, Username to the lowercase login name, and Full name to the display name. Enter edits and accepts each text field.",
      ),
      lt(
        "Set Password and Repeat password to the same secret. Use a password you will remember, because changing it later requires editing the configuration and rebuilding the system. Both password fields show asterisks while you type; the actual text is not displayed. Press Enter to accept each field. If the two entries do not match, the installer shows an error for Repeat password when you continue.",
        "Enter the same password in Password and Repeat password. Passwords display as asterisks and must match; changing the password later needs a configuration edit and rebuild.",
        "Enter the same password in Password and Repeat password. Password input is masked, and changing the password later requires a configuration edit and rebuild.",
      ),
      lt(
        "Check every value, then select Continue and press Enter. Continue validates the screen and, if something is wrong, shows the error for the field and moves focus there; fix the field and continue again. Continue opens the Disk screen, Back returns to Git origin, and Quit leaves the installer.",
        "Select Continue. Validation errors appear on the offending field. Next is Disk; Back returns to Git origin.",
        "Review every value and select Continue. Validation errors are reported for the invalid field. Continue opens the Disk screen and Back returns to the Git origin screen.",
      ),
    ],
    needs: lt(
      "The hostname, login name, display name, and password you want on the installed system, plus a locale code and console keymap if the defaults do not fit your region.",
      "Desired hostname, username, full name, password, and any non-default locale or keymap.",
      "You need the hostname, login name, display name, and password for the installed system, plus a locale code and console keymap if the defaults do not fit your region.",
    ),
    outcome: lt(
      "The installer has your locale, keyboard, time zone, hostname, and login account. Continue opens the Disk screen.",
      "Locale and account values are set. Continue opens Disk.",
      "The installer has the locale, keyboard, time zone, hostname, and login account. Continue opens the Disk screen.",
    ),
    warning: lt(
      "Remember the password you enter here. Changing it later needs a configuration edit and rebuild. The account always uses bash as its login shell.",
      "Remember the password; changing it later requires editing the configuration and rebuilding. The shell is fixed to bash.",
      "Remember the password entered here, because changing it later requires a configuration edit and rebuild. The account always uses bash as its login shell.",
    ),
    screenshot:
      "Terminal installer System screen showing Locale, Console keymap, Timezone, Hostname, Username, Full name, Password, and Repeat password fields",
    extraScreenshots: [
      "Timezone selection list with a filter typed into it",
      "System screen showing a validation message under a field",
    ],
    graphic: "account",
  },
  {
    id: "disk",
    title: lt(
      "Set the target disk, filesystem, and encryption on the Disk screen",
      "Set the target disk, filesystem, and encryption on the Disk screen",
      "Set the target disk, filesystem, and encryption on the Disk screen.",
    ),
    body: lt(
      "The Disk screen is the most important screen in the installer. It decides which drive is used or erased, how it is divided, which filesystem it gets, and whether it is encrypted. A disk is a whole physical drive. A partition is a named section of a disk; the installer creates its own partitions instead of asking you to make them by hand. Read every row carefully. Do not select Continue yet, because the next guide step covers the optional Home drive row on this same screen.",
      "Disk screen sets Firmware, Target disk, Disk mode, Filesystem, Swap, and optional LUKS2 root encryption. The installer creates its own partitions: a 4 GiB ESP on UEFI, a small BIOS boot partition on BIOS if needed, optional swap, and root. Leave Continue for the next step, which covers the optional Home drive row on this screen.",
      "The Disk screen determines which drive is used or erased, how it is partitioned, which filesystem it receives, and whether it is encrypted. The installer creates its own partitions rather than asking you to create them manually. The next guide step covers the optional Home drive row on this screen before you select Continue.",
    ),
    actions: [
      lt(
        "Check Firmware first. Firmware is the computer's built-in start-up software: UEFI, shown as EFI, is the modern mode and BIOS is the older mode. The installer shows the mode it booted in and accepts the matching choice; leave it as detected unless you know your machine needs the other mode. Next open Target disk and choose the internal drive where Ojuny should live. Each choice shows a device path, size in GiB, and model; only internal disks of at least 30 GiB are listed. Do not choose a drive with data you need unless you mean to erase it.",
        "Leave Firmware at the detected EFI/UEFI or BIOS value. Open Target disk and choose the internal disk (at least 30 GiB) for Ojuny.",
        "Confirm that Firmware matches the mode the installer booted in, usually EFI for UEFI, and change it only if the machine requires the other mode. Choose Target disk from the listed internal disks of at least 30 GiB, checking the device path, size, and model.",
      ),
      lt(
        "Set Disk mode. erase wipes the entire target disk and gives all of it to Ojuny. free keeps existing systems on the disk and uses only the largest unused region, called unallocated space, which must be at least 30 GiB. The Free space row is read-only and shows the region free mode would use. Free mode never shrinks or resizes an existing partition and never resizes NTFS, the filesystem used by Windows; to install beside Windows, shrink the Windows partition first in Windows Disk Management, then boot this installer again. In both modes the installer creates its own new 4 GiB EFI System Partition (ESP, the boot partition UEFI reads) and never reuses an existing Windows ESP or writes next to EFI/Microsoft.",
        "Disk mode erase wipes the whole target disk; free uses only the largest unallocated region of at least 30 GiB and never shrinks or resizes NTFS, so shrink Windows partitions first. Free space is informational. The installer always creates a new 4 GiB ESP and never reuses an existing ESP.",
        "Choose Disk mode. erase wipes the entire target disk, while free uses the largest unallocated region of at least 30 GiB and never shrinks existing partitions or resizes NTFS. To install beside Windows, shrink the Windows partition first in Windows Disk Management, then boot this installer again. In both modes the installer creates its own 4 GiB EFI System Partition and never reuses an existing ESP.",
      ),
      lt(
        "Choose Filesystem. A filesystem is the method used to organize and store files and folders on the root partition. ext4 is the default and a good choice for most people. btrfs supports snapshots, which are saved point-in-time copies, and is created with three subvolumes named @, @home, and @nix for root, home, and the Nix store. xfs and f2fs are alternatives for specific needs; xfs is common on larger systems and f2fs is designed for flash storage. If you are unsure, keep ext4.",
        "Filesystem: ext4 is the default for most installs. btrfs creates @, @home, and @nix subvolumes and supports snapshots. xfs and f2fs are alternatives. Keep ext4 if unsure.",
        "Choose Filesystem. ext4 is the default and a good choice for most systems. btrfs supports snapshots and creates @, @home, and @nix subvolumes for root, home, and the Nix store. xfs and f2fs are available for specific needs; keep ext4 if unsure.",
      ),
      lt(
        "Set Swap, an optional area on disk used like extra memory when RAM fills up and sometimes for hibernation. none creates no swap partition. small creates a 4 GiB swap partition. suspend creates a swap partition about the size of RAM rounded up to whole GiB, intended for suspend-to-disk; this installer does not configure resume for hibernation, so it is still ordinary swap space. Swap is never encrypted. Next toggle Encrypt root with Enter or Space. When enabled, the root partition is wrapped in LUKS2, a standard disk encryption format, and the Passphrase row appears. Enter a passphrase you will remember: it is required at every boot, and if you forget it the data cannot be recovered. When Encrypt root is off, leave Passphrase empty.",
        "Swap: none, small (4 GiB), or suspend (swap about RAM size for suspend-to-disk; resume is not configured). Swap is not encrypted. Toggle Encrypt root to wrap root in LUKS2 and enter a Passphrase required at boot; leave Passphrase empty when encryption is off.",
        "Set Swap to none, small for a 4 GiB swap partition, or suspend for a swap partition of about RAM size; resume from hibernation is not configured, and swap is never encrypted. Toggle Encrypt root to wrap the root partition in LUKS2 and enter a passphrase required at every boot, because a forgotten passphrase makes the data unrecoverable.",
      ),
      lt(
        "Check the last two rows. Serial console is off by default; it only adds a text login on ttyS0, a serial port used by headless servers with a serial cable, so leave it off on a normal desktop or laptop. When finished sets what happens after installation: reboot restarts the computer and poweroff shuts it down. Reboot is the usual choice. Do not select Continue yet. The next guide step covers the optional Home drive row on this same Disk screen, and then you will finish the screen.",
        "Leave Serial console off unless using a serial-port headless server. Set When finished to reboot or poweroff; reboot is usual. The next step covers the optional Home drive row before continuing.",
        "Leave Serial console off unless the machine uses a serial-port headless console. Set When finished to reboot or poweroff; reboot is the usual choice. The next guide step covers the optional Home drive row before you select Continue.",
      ),
    ],
    needs: lt(
      "The target disk (at least 30 GiB), its firmware mode, your filesystem, swap, and encryption choices, and an encryption passphrase if you enable root encryption. Unplug backup drives first.",
      "Target disk of at least 30 GiB, firmware mode, filesystem, swap, encryption settings, and passphrase if encryption is enabled. Disconnect backup drives first.",
      "You need the target disk of at least 30 GiB, its firmware mode, filesystem, swap, and encryption choices, and an encryption passphrase if root encryption is enabled. Disconnect backup drives first.",
    ),
    outcome: lt(
      "The installer has a target disk, disk mode, filesystem, swap size, encryption choice, and final action. The optional Home drive row is still to review on the next step.",
      "Target, mode, filesystem, swap, encryption, and final action are set. Review optional Home drive next.",
      "The installer has the target disk, disk mode, filesystem, swap size, encryption choice, and final action. The optional Home drive row is reviewed in the next step.",
    ),
    warning: lt(
      "Disk mode erase destroys every partition on the target disk, and free mode still overwrites the region it uses. This installer never reuses an existing ESP and never resizes NTFS. If you enable encryption, forgetting the passphrase means the data cannot be recovered.",
      "erase destroys the target disk; the installer never reuses an existing ESP and never resizes NTFS. A lost encryption passphrase cannot be recovered.",
      "erase destroys every partition on the target disk, and free overwrites the region it uses. The installer never reuses an existing ESP or resizes NTFS. A lost encryption passphrase cannot be recovered.",
    ),
    screenshot:
      "Terminal installer Disk screen showing Firmware, Target disk, Disk mode, Free space, Filesystem, Swap, and Encrypt root rows",
    extraScreenshots: [
      "Target disk selection list showing internal disks with size and model",
      "Filesystem selection list showing ext4, btrfs, xfs, and f2fs",
      "Disk screen with Encrypt root enabled and the Passphrase row visible",
    ],
    graphic: "disk",
  },
  {
    id: "home",
    title: lt(
      "Optional: choose a separate home drive",
      "Optional: choose a separate home drive",
      "Optional: choose a separate home drive.",
    ),
    body: lt(
      "The same Disk screen has one more optional row called Home drive. It decides where /home, the folder that holds your personal files, lives. Leave Home drive as none to keep personal files on the main root filesystem; this is the default and the right choice for most installs. reformat and existing are only for a second disk or a prepared partition. After this row, you will review the Disk screen and press Continue to reach the Summary.",
      "The Disk screen's optional Home drive row selects where /home lives: none keeps /home on root; reformat erases a whole second disk with ext4, btrfs, xfs, or f2fs and optional LUKS2; existing mounts a supported existing partition without formatting.",
      "The Home drive row on the Disk screen selects where /home lives. Leave it as none to keep personal files on the root filesystem, which is the default. Use reformat or existing only for a second disk or a prepared partition. Reviewing the rest of the Disk screen and selecting Continue opens the Summary screen.",
    ),
    actions: [
      lt(
        "Move to Home drive, press Enter to open its list, and review the three choices: none, reformat, and existing. Leave it as none unless you have a second drive or partition for /home and want to use it. With none, no extra home rows appear and /home stays on the root filesystem on the main disk.",
        "Open Home drive and leave none unless you have a second drive or partition for /home. none keeps /home on root.",
        "Home drive can be none, reformat, or existing. Leave it as none unless you have a separate device for /home, because none keeps /home on the root filesystem.",
      ),
      lt(
        "Choose reformat only for a whole second disk that can be completely erased. A Home disk row appears; choose that second disk. The installer refuses the target disk, the live installer USB, mounted devices, the ESP, and removable or USB disks for this role. Then choose Home filesystem: ext4, btrfs, xfs, or f2fs. Toggle Encrypt home with Enter or Space if you want the home partition wrapped in LUKS2 encryption. Reformat destroys the whole selected disk, writes one new partition, and formats it.",
        "reformat erases a whole second disk as one partition with ext4, btrfs, xfs, or f2fs. Select Home disk and Home filesystem, and optionally toggle Encrypt home for LUKS2. Target disk, live USB, mounted devices, ESP, and removable disks are refused.",
        "Choose reformat only for a whole second disk that can be erased. Select the Home disk, then Home filesystem from ext4, btrfs, xfs, or f2fs, and optionally enable Encrypt home for LUKS2. Reformat creates one new partition and destroys the entire selected disk. The installer refuses the target disk, live USB, mounted devices, ESP, and removable disks for this role.",
      ),
      lt(
        "If Encrypt home is on and the root filesystem is also encrypted, the Home key note says the home partition uses the root passphrase; one passphrase unlocks both. If Encrypt home is on and root is not encrypted, a Home passphrase row appears and requires at least 8 characters. Type the passphrase you want to enter at boot. If Encrypt home is off, no home passphrase is needed.",
        "Encrypted home with encrypted root reuses the root passphrase. Encrypted home with plain root requires a Home passphrase of at least 8 characters.",
        "When Encrypt home is enabled with encrypted root, the home partition uses the root passphrase. If root is not encrypted, set a Home passphrase of at least 8 characters. Leave the home passphrase empty when encryption is off.",
      ),
      lt(
        "Choose existing to use a partition that already has data on it without formatting it. A Home partition row appears listing unmounted ext4, btrfs, xfs, and f2fs partitions; an encrypted one is marked LUKS. The installer refuses vfat, NTFS, and other filesystems that cannot store Linux file ownership, as well as the target disk, ESP, live USB, and mounted partitions. A plain existing partition needs no passphrase. An existing LUKS partition asks for Home passphrase; if root is also encrypted, an empty Home passphrase uses the root passphrase, and a different passphrase opens the partition and adds the root key so one unlock works. Existing never formats the partition and keeps its contents.",
        "existing mounts an unmounted ext4, btrfs, xfs, or f2fs partition without formatting. LUKS partitions are marked LUKS and need Home passphrase; with encrypted root, empty uses the root passphrase. vfat, NTFS, target disk, ESP, live USB, and mounted partitions are refused.",
        "Choose existing to mount an unmounted ext4, btrfs, xfs, or f2fs partition without formatting it. Encrypted partitions are marked LUKS and require a Home passphrase; with encrypted root, an empty Home passphrase reuses the root passphrase, and a different passphrase adds the root key so one unlock works. Existing preserves the partition contents. The installer refuses vfat, NTFS, the target disk, ESP, live USB, and mounted partitions.",
      ),
      lt(
        "Check the Home rows you chose, then review the rest of the Disk screen one last time: Firmware, Target disk, Disk mode, Filesystem, Swap, Encrypt root, Serial console, and When finished. When everything is right, select Continue and press Enter. Continue validates every Disk value; any error appears for the row that needs fixing. Continue opens the Summary screen, Back returns to System, and Quit leaves the installer.",
        "Review the Home rows and the rest of Disk, then select Continue. Validation errors appear on the offending row. Continue opens Summary.",
        "Review the Home rows and the rest of the Disk screen, then select Continue. Validation errors are reported for the row that needs fixing, and Continue opens the Summary screen.",
      ),
    ],
    needs: lt(
      "A second disk or a supported existing partition only if you want /home on a separate device. Otherwise you only need to leave Home drive as none and continue.",
      "A second non-target disk or supported unmounted partition only for a separate /home; otherwise leave none.",
      "You need a second non-target disk or supported unmounted partition only if you want /home on a separate device. Otherwise leave Home drive as none.",
    ),
    outcome: lt(
      "Home drive is set to none, reformat, or existing, and the Disk screen is ready. Continue opens the Summary screen.",
      "Home drive plan is set (none, reformat, or existing). Continue opens Summary.",
      "Home drive is set to none, reformat, or existing. Continue opens the Summary screen.",
    ),
    warning: lt(
      "Choosing reformat erases the whole selected home disk. Choosing existing keeps its contents. The target disk, live USB, mounted devices, ESP, vfat, and NTFS are refused for a separate home.",
      "reformat erases the selected home disk; existing preserves its contents. Target disk, live USB, mounted devices, ESP, vfat, and NTFS are rejected.",
      "reformat erases the selected home disk, while existing preserves its contents. The target disk, live USB, mounted devices, ESP, vfat, and NTFS are refused for a separate home.",
    ),
    screenshot:
      "Terminal installer Disk screen showing the Home drive row with none, reformat, and existing choices",
    extraScreenshots: [
      "Disk screen showing Home disk, Home filesystem, Encrypt home, and Home passphrase rows for reformat",
      "Disk screen showing the Home partition list with an encrypted partition marked LUKS",
    ],
    graphic: "disk",
  },
  {
    id: "install",
    title: lt(
      "Review the Summary and run the install",
      "Review the Summary and run the install",
      "Review the Summary and run the install.",
    ),
    body: lt(
      "The Summary screen is a read-only recap of every value that will be written to the disk. Read it like a checklist before anything is changed. The install does not begin until you confirm twice: first Continue on the Summary screen, then choose install in the final confirmation. Once the Progress screen starts, the installer cannot be cancelled; wait for it to report Finished.",
      "Summary is a read-only checklist of every install value. Confirm twice to start: Continue on Summary, then choose install in the final dialog. Progress cannot be cancelled; wait for Finished.",
      "The Summary screen is a read-only checklist of every value that will be written to disk. The install starts only after two confirmations: Continue on the Summary screen and then install in the final confirmation. The Progress screen cannot be cancelled, so wait until it reports Finished.",
    ),
    actions: [
      lt(
        "Read each row on the Summary screen: Template and Branch, Origin, Locale, Keymap, Timezone, Hostname, User and Shell, Firmware, Disk, Disk mode, Region, Filesystem, any Home rows, Swap, Encryption, Serial console, and Finished. The Region row shows the whole disk for erase mode or the exact free-space region for free mode. Passwords and passphrases are never displayed. If a value is wrong, it cannot be edited on this screen; you will go back in the next action.",
        "Check every Summary row: template and branch, origin, locale, keymap, timezone, hostname, user and shell, firmware, disk, mode, region, filesystem, home rows, swap, encryption, serial console, and final action. Secrets are not shown.",
        "Check each Summary row: Template and Branch, Origin, Locale, Keymap, Timezone, Hostname, User and Shell, Firmware, Disk, Disk mode, Region, Filesystem, any Home rows, Swap, Encryption, Serial console, and Finished. The Region row shows the whole disk for erase mode or the exact free-space region for free mode, and passwords and passphrases are never displayed.",
      ),
      lt(
        "If something is wrong, select Back and press Enter. Back returns to the Disk screen, and from there to System and earlier screens, keeping the answers you already entered. If everything looks right, select Continue with the arrow keys or Tab and press Enter. The Summary cannot change values directly; Continue only moves to the final confirmation.",
        "If anything is wrong, choose Back to reach earlier screens with your answers kept. Otherwise select Continue to open the final confirmation.",
        "If a value is wrong, choose Back to return to earlier screens with your answers kept. Otherwise select Continue to open the final confirmation, since Summary cannot edit values directly.",
      ),
      lt(
        "A final confirmation asks whether to install the template to the chosen disk, with three choices: install, go back, and quit. Use the arrow keys to highlight install deliberately, because the starting highlight is on quit, and press Enter. go back returns to the Summary; quit exits to a shell without installing anything. Nothing on the disk is written before you choose install.",
        "In the final confirmation choose install; the default highlight is quit. go back returns to Summary; quit exits to a shell without writing the disk.",
        "In the final confirmation choose install. The starting highlight is on quit; go back returns to the Summary, and quit exits to a shell without writing to the disk.",
      ),
      lt(
        "The Progress screen starts and shows the current phase, phases already completed, a rolling tail of the install log, and a counter of Nix store activity lines. Phases include checking the target, preparing the template, partitioning and formatting, preparing /home if you configured it, generating hardware, installing with nixos-install (the program that builds and copies the system onto the disk), writing the log and flake, and unmounting. Progress is not an item counter: some phases on a slow network or low-memory machine can stay on one line for a long time. The installer cannot be cancelled while it runs.",
        "Progress shows the current phase, completed phases, a rolling log tail, and a store activity counter. It runs target checks, template preparation, partitioning and formatting, optional /home setup, hardware generation, nixos-install, log and flake writing, and unmounting. It cannot be cancelled; slow networks or low memory can make phases take a long time.",
        "The Progress screen shows the current phase, completed phases, a rolling log tail, and a Nix store activity counter. Phases cover target checks, template preparation, partitioning and formatting, optional /home setup, hardware generation, nixos-install, log and flake writing, and unmounting. A slow network or low memory can leave a phase running for a long time, and the installer cannot be cancelled while it runs.",
      ),
      lt(
        "Keep the target powered and leave the USB stick inserted until the Progress screen finishes and the Installation finished message appears. That message shows the configuration path (/home/<user>/repos/nix-flake) and the install log location (~/ojuny-install.log); the install log and report are also copied into the installed system. Press Enter when you see that message to continue to the final step. If the install fails, a Failure screen shows the error and log path and offers a root shell with the target still mounted for inspection.",
        "Do not remove power or the USB stick. Wait for the Installation finished message, which shows the configuration and log paths, then press Enter for the final step. On failure, the Failure screen shows the error and log path and offers a root shell.",
        "Keep power connected and leave the USB stick inserted until the Installation finished message appears. The message shows the configuration path /home/<user>/repos/nix-flake and the install log path ~/ojuny-install.log; press Enter to continue to the final step. If the install fails, the Failure screen shows the error and log path and offers a root shell with the target still mounted.",
      ),
    ],
    needs: lt(
      "Power connected to the target, the USB stick still inserted, a working internet connection for the online installer, and enough time for all phases to finish. Do not start if the computer might lose power.",
      "Connected power, USB stick still inserted, network access, and time for all phases to complete.",
      "You need connected power, the USB stick still inserted, network access for the online installer, and enough time for all phases to finish.",
    ),
    outcome: lt(
      "Ojuny is installed on the disk and the generated configuration is committed at /home/<user>/repos/nix-flake. The Installation finished message is displayed.",
      "Ojuny is installed and the configuration is committed in /home/<user>/repos/nix-flake; the Installation finished message is shown.",
      "Ojuny is installed on the disk and the generated configuration is committed at /home/<user>/repos/nix-flake. The Installation finished message is displayed.",
    ),
    screenshot:
      "Terminal installer Summary screen listing template, account, disk, filesystem, home, swap, encryption, and final action values with Back, Continue, and Quit buttons",
    extraScreenshots: [
      "Final confirmation dialog asking Install template to disk with install, go back, and quit choices",
      "Progress screen showing current phase, completed phases, rolling log tail, and store path counter",
      "Installation finished message showing the configuration path and log location",
    ],
    graphic: "progress",
  },
  {
    id: "reboot",
    title: lt(
      "Finish and reboot into Ojuny",
      "Finish and reboot into Ojuny",
      "Finish and reboot into Ojuny.",
    ),
    body: lt(
      "The installation is complete. The last step is to let the installer run its final action, remove the USB stick, and start the new system from the internal disk. The Minimal system boots to a text login with no desktop, which is expected. Log in with the account you created on the System screen.",
      "On the Installation finished message press Enter to run the chosen final action, remove the USB stick, and boot the installed system to a text login using the account you created.",
      "The installation is complete. On the Installation finished message, press Enter to run the selected final action, remove the USB stick, and boot the installed system from the internal disk. The Minimal system boots to a text login with no desktop, where you log in with the account created on the System screen.",
    ),
    actions: [
      lt(
        "On the Installation finished message, press Enter. The installer syncs the disks and performs the When finished action you chose on the Disk screen: reboot restarts the computer, and poweroff shuts it down. If you chose poweroff, wait until the computer is fully off, remove the USB stick, and turn the computer back on.",
        "Press Enter on Installation finished. The installer syncs and runs the chosen action: reboot restarts, poweroff shuts down. If powered off, remove the USB stick and power on.",
        "Press Enter on the Installation finished message. The installer syncs the disks and runs the selected When finished action: reboot restarts the computer, while poweroff shuts it down.",
      ),
      lt(
        "Remove the USB stick before the computer restarts or before you turn it back on. If the installer starts again, the computer booted from the stick instead of the internal disk: remove the stick, restart, and choose the internal disk or Linux Boot Manager entry in the boot menu, or change the boot order in firmware settings.",
        "Remove the USB stick before restart or power-on. If the installer starts again, remove the stick and choose the internal disk or Linux Boot Manager in the boot menu.",
        "Remove the USB stick before the computer restarts or before you turn it back on. If the installer starts again, remove the stick and choose the internal disk or Linux Boot Manager entry in the boot menu.",
      ),
      lt(
        "The installed Ojuny system starts at a text login prompt. If you enabled root encryption on the Disk screen, the boot process first asks for the LUKS2 passphrase; type it and press Enter. Then at the login prompt, type your username and press Enter, type your password and press Enter. The password does not appear on screen while you type; that is normal.",
        "At boot, enter the LUKS2 passphrase if root is encrypted. At the text login prompt, type your username and password, pressing Enter after each; password input is hidden.",
        "Enter the LUKS2 passphrase at boot if root encryption was enabled, then log in at the text login prompt with the account created on the System screen. Password input is hidden while you type.",
      ),
      lt(
        "After you log in, the generated setup is in ~/repos/nix-flake, the install log is ~/ojuny-install.log, and the machine-readable report is ~/install-report.json. The account uses bash. There is no desktop on the Minimal template; follow the post-install checklist on this site for the next configuration and git steps.",
        "After login, the configuration is in ~/repos/nix-flake and the install log and report are ~/ojuny-install.log and ~/install-report.json. Continue with the post-install checklist.",
        "After login, the generated configuration is in ~/repos/nix-flake, the install log is ~/ojuny-install.log, and the machine-readable report is ~/install-report.json. The account uses bash and the Minimal template has no desktop. Continue with the post-install checklist.",
      ),
      lt(
        "If the computer does not boot the installed system, check that the USB stick is removed and that firmware boot order prefers the internal disk. If you installed beside another system with free mode, the installer created its own ESP and boot entry rather than changing the existing one. When the text login works, this install is finished.",
        "If the system does not start, remove the USB stick and check firmware boot order. Free mode creates its own ESP and boot entry. A working text login completes the install.",
        "If the system does not boot, check that the USB stick is removed and that firmware boot order prefers the internal disk. Free mode creates its own ESP and boot entry without changing the existing one. A working text login completes the install.",
      ),
    ],
    needs: lt(
      "The finished install, the USB stick to remove, your account password, and the encryption passphrase if you enabled root encryption. Keep the computer connected to power during the final action.",
      "Finished install, USB stick to remove, account password, and LUKS2 passphrase if encryption was enabled.",
      "You need the finished install, the USB stick to remove, your account password, and the encryption passphrase if root encryption was enabled.",
    ),
    outcome: lt(
      "The installed system starts from the internal disk and reaches a text login. You can log in with the account you created.",
      "The installed system boots to a text login and accepts your account.",
      "The installed system starts from the internal disk and reaches a text login. You can log in with the account you created.",
    ),
    screenshot:
      "Terminal installer Installation finished message showing configuration and log paths",
    extraScreenshots: [
      "Installed Ojuny system at a console login prompt",
      "Installed system boot screen asking for the LUKS2 passphrase if root encryption was enabled",
    ],
    graphic: "reboot",
  },
];

export const attendedTerminalFlow: FlowDefinition = {
  id: "attended-terminal",
  title: lt(
    "Attended install with the terminal installer",
    "Attended install with the terminal installer",
    "Install Ojuny with the attended terminal installer.",
  ),
  summary: lt(
    "You will build a small text-only USB stick, boot the target computer, answer the installer screens with the keyboard, and reboot into Ojuny.",
    "Build a text-mode USB stick, boot it, answer the console installer screens, and reboot into Ojuny.",
    "Build a text-mode USB stick, boot it, complete the console installer screens, and reboot into Ojuny.",
  ),
  steps,
};
