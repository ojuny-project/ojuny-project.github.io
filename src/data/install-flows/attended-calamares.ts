import {
  lt,
  type FlowDefinition,
  type FlowStep,
  type StepOption,
} from "../install-flow-shared";

const steps: FlowStep[] = [
  {
    id: "build",
    title: lt("Build the installer image", "Build the installer image", "Build the installer image"),
    body: lt(
      "This step creates the installer image. An installer image is a single file called an ISO, and it contains a complete bootable copy of the Ojuny installer, which is a copy the computer can start from. You make the image with Media Creator, the Ojuny desktop app that has a Build section for making images and a Write section for copying them to USB. Media Creator is already open from the preparation step. The build downloads or prepares packages with Nix, the tool that assembles Ojuny, so keep the computer connected to the internet and wait for the build to finish. Do not write to the USB stick yet; that happens in the next step.",
      "Build {{isoChoiceName}}. An ISO is a single bootable installer file. Media Creator is the Ojuny desktop app whose Build section makes images and whose Write section copies them to USB. The build uses Nix to download or build packages, so keep the computer online and wait for it to finish; writing to USB is the next step.",
      "Build {{isoChoiceName}} in the Media Creator Build section. Media Creator produces a single bootable installer image, called an ISO, and its Write section copies that image to USB.",
    ),
    media: lt(
      "Use the Build section of Media Creator. This step makes the image only; the next step writes the image to the USB stick.",
      "Use the Build section in Media Creator to create the image. The next step writes the image to USB.",
      "Use the Media Creator Build section to create the image. The next step writes the image to the USB stick.",
    ),
    mediaActions: [
      lt(
        "In the Media Creator window, open the Build section and click the Attended tile. Attended means the installer starts a live system, which is a temporary Ojuny desktop running from the USB stick, and asks you questions on screen with a mouse and keyboard.",
        "In Media Creator's Build section, click Attended. This builds the interactive installer that asks questions on screen during installation.",
        "In the Media Creator Build section, select the Attended tile to build an interactive installer.",
      ),
      lt(
        "Select {{isoChoiceName}} from the installer and variant choices. This is the installer and variant you chose earlier in the guide. Normal needs an internet connection and downloads Ojuny packages during installation. Discovery is smaller and expects another Ojuny device running nix-cache-discovery on your network to provide packages. Offline is the largest and carries the full default system so it can install without internet.",
        "Choose {{isoChoiceName}} from the installer and variant choices. Normal downloads the remaining packages over the network, Discovery uses a local nix-cache-discovery peer, and Offline carries the full default system.",
        "Select {{isoChoiceName}}. Normal downloads packages during installation, Discovery expects a local nix-cache-discovery peer, and Offline carries the full default system.",
      ),
      lt(
        "Press the Build button. The terminal area inside Media Creator shows progress as Nix downloads or builds the packages and creates the image. The first build can take a while. Wait until the build finishes and the new image appears in the Write section list.",
        "Press Build and wait for the build to finish. Nix downloads or builds packages, and the finished image appears in the Write section.",
        "Select Build and wait for the build to complete. The finished image appears in the Write section.",
      ),
    ],
    direct: lt(
      "Run the build command below in a terminal, which is a text window where you type commands. It creates the ISO under result/iso/. Skip the command if the image is already built.",
      "Run the build command below to create the ISO under result/iso/. Skip the command if the image is already built.",
      "Run the build command below in a terminal to create the ISO under result/iso/. Skip the command if the image is already built.",
    ),
    directActions: [
      lt(
        "Open a terminal on the build computer and go to the folder where you want the build output. The command below writes the image under result/iso/ in that folder.",
        "Open a terminal on the build computer and go to the folder where you want result/iso/ to appear.",
        "Open a terminal on the build computer and change to the directory where the build should write result/iso/.",
      ),
      lt(
        "Run the build command below. Nix reads {{isoRef}} and downloads or builds the installer image. If the image is already built, you can skip this command.",
        "Run the build command below to build the image from {{isoRef}}. Skip the command if the ISO is already built.",
        "Run the build command below to build the image from {{isoRef}}. Skip the command if the ISO is already built.",
      ),
      lt(
        "Wait until the command finishes and returns to the prompt, which means the command is complete and the terminal is ready for another command. The finished ISO file is now under result/iso/ and is ready for the next step.",
        "Wait for the command to finish and return to the prompt. The finished ISO is under result/iso/ and is ready for the next step.",
        "Wait for the command to finish and return to the prompt. The finished ISO is under result/iso/ and is ready for the next step.",
      ),
    ],
    commands: ["nix build {{isoRef}}"],
    needs: lt(
      "You need the build computer from the preparation step, an internet connection, several GB of free disk space, and either Media Creator open or Nix with flakes enabled for Direct commands.",
      "You need the prepared build computer, internet access, disk space for the ISO, and Media Creator or Nix with flakes.",
      "The build requires the prepared build computer, network access, disk space for the ISO, and either Media Creator or Nix with flakes.",
    ),
    outcome: lt(
      "The installer image for {{isoChoiceName}} is built and appears in Media Creator's Write list, or it exists under result/iso/ when you use Direct commands.",
      "The installer image for {{isoChoiceName}} is built and ready to write from Media Creator or result/iso/.",
      "The installer image for {{isoChoiceName}} is built and ready to write.",
    ),
    screenshot: "Media Creator Build section with the Attended tile selected and the installer and variant choices visible",
    extraScreenshots: [
      "Media Creator embedded terminal showing a finished build",
      "Media Creator Write section with the new installer image listed",
    ],
    graphic: "build",
  },
  {
    id: "write",
    title: lt("Write the installer to the USB stick", "Write the installer to the USB stick", "Write the installer to the USB stick"),
    body: lt(
      "Writing copies the installer image directly onto the USB stick so the target computer can start from it instead of from its internal disk. Writing replaces everything already on the USB stick, so do not keep important files on it. Media Creator has a Write section for this. With Direct commands, you find the USB disk name first and then run the write command.",
      "Write the built installer image to the whole USB disk. Writing replaces everything on the stick. Use Media Creator's Write section or the direct disk list and write commands.",
      "Write the installer image to the whole USB disk. Writing replaces all data on the stick. Use the Media Creator Write section or the direct commands.",
    ),
    media: lt(
      "Use the Write section in Media Creator to select the new image, choose the USB whole disk, and confirm the write.",
      "In Media Creator's Write section, select the new image, choose the USB whole disk, and confirm the write.",
      "Use the Media Creator Write section to select the new image, choose the USB whole disk, and confirm the write.",
    ),
    mediaActions: [
      lt(
        "In Media Creator, open the Write section and select the installer image you just built for {{isoChoiceName}}. It is the entry that appeared when the build finished.",
        "Select the newly built installer image for {{isoChoiceName}} in the Write section.",
        "Select the newly built installer image for {{isoChoiceName}} in the Write section.",
      ),
      lt(
        "Press Write. A list of USB devices opens. Choose the whole disk for your USB stick, not a partition on it. A partition is one section of a disk, while the whole disk is the entire USB stick. Media Creator's write helper refuses internal disks, read-only disks, mounted devices, and the disk holding the running system, which protects your computer's drives.",
        "Press Write and choose the USB stick's whole disk, not a partition. Media Creator refuses internal disks, mounted devices, and the running system disk.",
        "Press Write and choose the USB stick's whole disk rather than a partition. Media Creator refuses internal disks, mounted devices, and the disk holding the running system.",
      ),
      lt(
        "Confirm the write. Type the confirmation if you are asked and enter your password when the system asks for permission. Wait until the progress finishes and Media Creator reports success. Do not unplug the stick while it is writing.",
        "Confirm the write and authenticate when asked. Wait for the write to finish and do not unplug the stick while it is writing.",
        "Confirm the write and authenticate when prompted. Wait for the write to finish, and do not unplug the stick while it is writing.",
      ),
    ],
    direct: lt(
      "Run the disk list command below, find the USB whole disk, replace /dev/sdX in the write command with that disk name, and run the write command.",
      "Run the disk list command below, find the USB whole disk such as /dev/sdb, replace /dev/sdX in the write command with that name, and run the write command.",
      "Run the disk list command below, replace /dev/sdX in the write command with the USB whole disk, and run the write command.",
    ),
    directActions: [
      lt(
        "Plug the USB stick into the build computer. Run the disk list command below. It lists whole disks with their name, size, model, and connection type.",
        "Plug the USB stick into the build computer and run the disk list command below, which lists whole disks with their name, size, model, and connection type.",
        "Plug the USB stick into the build computer and run the disk list command below. It lists whole disks with their name, size, model, and connection type.",
      ),
      lt(
        "Find your USB stick by its size and model and look for usb in the TRAN column, which shows how each disk is connected. Its whole-disk name looks like /dev/sdb. Do not pick an internal disk such as /dev/nvme0n1 or /dev/sda, and do not pick a partition such as /dev/sdb1. Replace /dev/sdX in the write command with the USB whole-disk name.",
        "Identify the USB whole disk by its size, model, and usb transport in the TRAN column, such as /dev/sdb. Replace /dev/sdX with that name; never use an internal disk or a partition such as /dev/sdb1.",
        "Identify the USB whole disk by its size, model, and usb transport type, such as /dev/sdb. Replace /dev/sdX with that disk name, and do not use an internal disk or a partition such as /dev/sdb1.",
      ),
      lt(
        "Run the write command below with /dev/sdX replaced by your USB disk. Enter your password when the system asks for administrator permission. Wait until the command finishes and returns to the prompt. Do not unplug the stick while it is writing.",
        "Run the write command with the USB disk substituted for /dev/sdX and authenticate when prompted. Wait for the command to finish and do not unplug the stick while it is writing.",
        "Run the write command with /dev/sdX replaced by the USB disk and authenticate when prompted. Wait for the command to finish, and do not unplug the stick while it is writing.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo dd if=result/iso/*.iso of=/dev/sdX bs=4M status=progress conv=fsync",
    ],
    needs: lt(
      "You need an 8 GB or larger USB stick and the installer image you built in the previous step of this guide.",
      "You need an 8 GB or larger USB stick and the installer image built in the previous step.",
      "An 8 GB or larger USB stick and the installer image from the previous step are required.",
    ),
    outcome: lt(
      "You have one bootable Ojuny USB stick with the installer you chose.",
      "The bootable Ojuny installer USB stick is ready for the target computer.",
      "The bootable Ojuny installer USB stick is ready.",
    ),
    warning: lt(
      "Writing the USB stick erases everything on it. Choose the USB whole disk, not an internal drive and not a partition such as /dev/sdb1. If the write is interrupted, the stick may be unusable until you write it again.",
      "Writing the USB stick erases everything on it. Choose the USB whole disk, not an internal drive or a partition. If the write is interrupted, you must write the stick again.",
      "Writing the USB stick erases everything on it. Choose the USB whole disk, not an internal drive or a partition such as /dev/sdb1. An interrupted write leaves the stick unusable until you write it again.",
    ),
    screenshot: "Media Creator Write section with the new installer image selected",
    extraScreenshots: [
      "Media Creator USB device selection showing the USB whole disk",
      "Media Creator write confirmation or progress dialog",
    ],
    graphic: "usb",
  },
  {
    id: "boot",
    title: lt("Boot the target computer from the USB stick", "Boot the target computer from the USB stick", "Boot the target computer from the USB stick"),
    body: lt(
      "Now start the target computer from the USB stick instead of its internal disk. The Ojuny installer runs a live desktop, which is a temporary desktop environment loaded from the USB stick into memory, with a graphical installer app called Calamares. Calamares shows a series of windows with Back and Next buttons that you click with the mouse or activate with the keyboard. This step ends when the Calamares Welcome window appears.",
      "Boot the target computer from the installer USB stick. The live system opens the Calamares graphical installer, which asks questions in windows with Back and Next buttons.",
      "Boot the target computer from the installer USB stick. The live system starts Calamares, the graphical installer, which presents the installation questions in a sequence of pages.",
    ),
    actions: [
      lt(
        "Plug the USB stick into the target computer, connect power, and turn the computer on. If the computer has a firmware or BIOS password, which is a password set in the computer's built-in startup settings, have it ready.",
        "Insert the USB stick into the target computer, connect power, and turn it on.",
        "Insert the USB stick into the target computer, connect power, and turn it on.",
      ),
      lt(
        "As the computer starts, press its boot menu key repeatedly. The boot menu key opens a list of devices the computer can start from. Common keys are F12, F11, Esc, F8, or F9; watch the first screen for a message such as Press F12 for boot menu. If you miss it, restart and try again.",
        "Press the boot menu key as the computer starts, usually F12, F11, Esc, F8, or F9. Restart and try again if you miss it.",
        "Press the boot menu key during startup. Common keys are F12, F11, Esc, F8, and F9; if you miss the prompt, restart and try again.",
      ),
      lt(
        "In the boot menu, choose the entry for your USB stick that begins with UEFI, for example UEFI: SanDisk. UEFI is the modern startup mode; if there are two entries for the stick, choose the UEFI one. If no boot menu appears, enter the firmware settings and put USB or removable devices first in the boot order.",
        "Choose the UEFI USB stick entry. If no boot menu appears, enter the firmware settings and put USB or removable devices first in the boot order.",
        "Choose the UEFI entry for the USB stick. If the boot menu does not appear, enter firmware settings and put USB or removable devices first in the boot order.",
      ),
      lt(
        "Wait for the Ojuny live desktop to load and the Calamares Welcome window to open. Keep the USB stick plugged in. Click Next in the Welcome window to begin the installer questions; the next step of this guide starts there.",
        "Wait for the live desktop and the Calamares Welcome window, then click Next. Keep the USB stick plugged in.",
        "Wait for the live desktop and the Calamares Welcome window, then click Next. Keep the USB stick plugged in.",
      ),
    ],
    needs: lt(
      "You need the target computer with power connected, the USB stick, and any firmware password the computer requires to start.",
      "You need the target computer with power connected, the USB stick, and any firmware password the computer requires.",
      "You need the target computer with power connected, the USB stick, and any required firmware password.",
    ),
    outcome: lt(
      "The Ojuny live desktop is running, and the Calamares Welcome window is open for the installer.",
      "The Ojuny live desktop is running, and the Calamares Welcome window is open.",
      "The Calamares Welcome window is open on the Ojuny live desktop.",
    ),
    warning: lt(
      "If the computer starts its normal system instead, restart the computer and try the boot menu key again. Some firmware needs Secure Boot turned off in its security settings to start this unsigned installer USB. Secure Boot is a firmware feature that only allows signed startup software.",
      "If the normal system starts, restart and try the boot menu key again. Some firmware needs Secure Boot turned off in its security settings to start the unsigned installer USB.",
      "If the normal system starts, restart and retry the boot menu key. Some firmware requires Secure Boot to be disabled for the unsigned installer USB.",
    ),
    screenshot: "Firmware boot menu with the UEFI USB stick entry highlighted",
    extraScreenshots: ["Ojuny live desktop with the Calamares Welcome window open"],
    graphic: "boot",
  },
  {
    id: "template",
    title: lt("Choose your template", "Choose your template", "Choose your template"),
    body: lt(
      "The Template page asks which Ojuny configuration to install. A template is the starting system configuration: it decides the desktop, apps, and defaults, and the installer copies it to the new system. Bundled means the installer uses the template already built into the ISO, so nothing is downloaded from a repository. A repository is an online storage location for project files; here it holds the template files. Custom means the installer clones a template repository from a link you paste, and then writes your new user, hostname, and hardware into that copy. Cloning means copying the repository files onto the computer. {{templateChoice}} For this guide the template is {{templateLabel}}; its repository is {{templateRepoUrl}} and its flake reference is {{templateFlakeRef}}. A flake reference is the name Nix uses to find the template configuration. If the guide says Bundled, the ISO already contains the template and you do not need the link.",
      "A template is the starting Ojuny configuration that the installer copies. Bundled uses the template built into the ISO. Custom clones a repository link you paste and adds your user, hostname, and hardware. {{templateChoice}} The repository for {{templateLabel}} is {{templateRepoUrl}}.",
      "The Template page selects the Ojuny template that the installer copies. Bundled uses the template built into the ISO, while Custom clones the repository you enter and writes your user, hostname, and hardware into the clone. {{templateChoice}} The template is {{templateLabel}} at {{templateRepoUrl}}, with flake reference {{templateFlakeRef}}.",
    ),
    actions: [
      lt(
        "If you are on the Welcome window, click Next. The Template page opens with the template choices.",
        "Click Next on the Welcome window to open the Template page.",
        "Click Next on the Welcome window to open the Template page.",
      ),
      lt(
        "{{templateChoice}} Bundled uses the template built into the ISO, while Custom shows extra fields for a repository link.",
        "{{templateChoice}} Bundled uses the template built into the ISO, while Custom adds fields for a repository URL.",
        "{{templateChoice}} Bundled uses the template built into the ISO, while Custom clones the repository you enter.",
      ),
      lt(
        "If you chose Custom, paste {{templateRepoUrl}} in the repository URL field. Leave the branch field empty to use the repository's default branch, or enter a branch name if you need one. A branch is a separate line of development in the repository. For a private repository, enter an access token if you have one; an access token is a secret code that lets the installer read a private repository. Otherwise leave the token field empty. The installer clones the repository and adapts your user, hostname, and hardware during installation.",
        "If you chose Custom, paste {{templateRepoUrl}} in the repository URL field. Set a branch if you need a specific one; otherwise leave it empty to use the repository default. Enter an access token only for a private HTTPS repository. The installer clones the repository and writes your user, hostname, and hardware into the copy.",
        "For Custom, enter {{templateRepoUrl}} in the repository URL field. Leave the branch field empty for the repository default, or enter a branch name. Enter an access token only when required for a private HTTPS repository. The installer clones the repository and writes your user, hostname, and hardware into the copy.",
      ),
      lt(
        "Click Next to save the template choice. If the clone fails later during installation, the installer stops with an error and lets you return to this page to correct the link, branch, or token.",
        "Click Next to save the template choice. If the clone fails later during installation, the installer stops with an error and lets you return to this page to correct the URL, branch, or token.",
        "Click Next to save the template choice. If the clone fails during installation, the installer stops with an error and lets you return to this page to correct the URL, branch, or token.",
      ),
    ],
    needs: lt(
      "You need your template choice. If you use Custom, you also need the repository URL {{templateRepoUrl}} and optionally a branch and an access token for a private repository.",
      "You need the template choice and, for Custom, the repository URL {{templateRepoUrl}} plus an optional branch and token.",
      "The template mode is required, and Custom also requires the repository URL {{templateRepoUrl}} with its optional branch and token.",
    ),
    outcome: lt(
      "Calamares knows which template to copy: either the bundled template inside the ISO or your custom repository.",
      "Calamares has the template target set to either the bundled template inside the ISO or your custom repository.",
      "Calamares has the template target set.",
    ),
    screenshot: "Calamares Template page with Bundled and Custom choices",
    extraScreenshots: [
      "Calamares Template page with Custom selected and the repository URL, branch, and token fields visible",
    ],
    graphic: "template",
  },
  {
    id: "locale-keyboard",
    title: lt("Set language and keyboard", "Set language and keyboard", "Set the language and keyboard"),
    body: lt(
      "Next Calamares asks for language and keyboard. Locale means the language and regional formatting settings. Locale sets the language used by the installed system and how numbers, dates, and currency are formatted. Keyboard layout tells the system which characters each physical key produces. Both pages have Back and Next buttons.",
      "Calamares asks for the locale, which sets language and number and date formats, and the keyboard layout, which must match your physical keyboard.",
      "Calamares asks for the system locale and keyboard layout. The locale sets the language and regional formatting, and the keyboard layout maps each physical key to a character.",
    ),
    actions: [
      lt(
        "On the Locale page, choose your language in the language list, then choose your region or country, such as English and United States. The page shows an example of the number and date format for that choice. Click Next.",
        "On the Locale page, choose your language and region in the lists, check the example format, and click Next.",
        "On the Locale page, select your language and region, then click Next.",
      ),
      lt(
        "On the Keyboard page, choose the keyboard model if you know it; otherwise leave the generic default. Choose the layout that matches the labels on your physical keyboard. Type in the test field to check that letters and symbols appear where expected. Click Next.",
        "On the Keyboard page, choose the layout that matches your physical keyboard, test it in the test field, and click Next.",
        "On the Keyboard page, select the layout that matches your keyboard, verify it in the test field, and click Next.",
      ),
    ],
    needs: lt(
      "You need the language, region, and keyboard layout you prefer for the installed system.",
      "You need your preferred language, region, and keyboard layout.",
      "You need your preferred language, region, and keyboard layout.",
    ),
    outcome: lt(
      "Calamares has recorded the locale and keyboard settings for the installed system.",
      "Calamares has the locale and keyboard settings for the installed system.",
      "The locale and keyboard settings are set.",
    ),
    screenshot: "Calamares Locale page with language and region selectors",
    extraScreenshots: ["Calamares Keyboard page with layout list and test field"],
    graphic: "account",
  },
  {
    id: "account-git",
    title: lt("Create your account and set git origin", "Create your account and set git origin", "Create the account and set the Git origin"),
    body: lt(
      "The Users page creates the main login account for the installed system. Your user name is the short login name you type to sign in, the hostname is the name your computer uses on a network, and the password protects your account. The Git origin page is optional. The installer stores your Ojuny configuration, which is the set of files that describes how the system is built, in a git repository at /home/<user>/repos/nix-flake. A git repository is a folder that keeps a history of changes. This page can connect that repository to your own fork, which is your personal copy of the repository on a service such as GitHub, so you can upload or push changes later.",
      "Create the primary account, password, and hostname on the Users page. The installer stores your configuration in the git repository at /home/<user>/repos/nix-flake. On the optional Git origin page, connect that repository to your fork, or leave the fields blank to add a remote later.",
      "The Users page creates the primary account. The optional Git origin page connects the configuration repository at /home/<user>/repos/nix-flake to your fork so you can push changes later.",
    ),
    actions: [
      lt(
        "On the Users page, enter your full name, a short lowercase user name such as your first name, and a hostname for the computer such as ojuny-laptop. Enter the password twice. If the Users page has a login shell option, leave the default unless you specifically want another shell. A login shell is the command-line program that starts when you sign in at a text screen.",
        "On the Users page, enter your full name, user name, hostname, and the password twice. Leave any shell option at its default unless you want another shell.",
        "On the Users page, enter the full name, user name, hostname, and password twice. Leave the shell option at its default unless you need another shell.",
      ),
      lt(
        "Click Next to open the Git origin page. If you want to push your configuration to your own git repository later, enter the fork repository URL, which is its web address, and optionally a branch, which is a named line of development in the repository. For a private HTTPS repository you can enter an access token, which is a secret code that grants access to a private repository; SSH links do not need a token. The installer keeps HTTPS tokens in a private credentials file. If you do not have a fork ready, leave the fields empty and add a remote after installation; a remote is the saved address the git repository uses to communicate with your fork.",
        "On the Git origin page, enter your fork URL and an optional branch. Enter a token only for a private HTTPS repository; SSH links do not need a token. If you do not have a fork ready, leave the fields empty and add a remote after installation.",
        "On the Git origin page, enter the fork repository URL and an optional branch. Enter a token only for a private HTTPS repository, since SSH links do not need one. Leave the fields empty to add a remote after installation.",
      ),
      lt(
        "Click Next to save the account and git settings. The installer sets up the configuration repository during installation, called initializing it, and does not push anything until you do.",
        "Click Next to save the account and git settings. The installer initializes the local configuration repository during installation and does not push anything.",
        "Click Next to save the account and Git settings. The installer initializes the local configuration repository during installation and does not push anything.",
      ),
    ],
    needs: lt(
      "You need the full name, username, hostname, and password you want on the installed system, and optionally your fork URL, branch, and token.",
      "You need the full name, username, hostname, password, and optionally the fork URL, branch, and token.",
      "The full name, username, hostname, and password are required; the Git origin settings are optional.",
    ),
    outcome: lt(
      "Calamares has recorded your account, hostname, and optional git origin settings for installation.",
      "Calamares has the account, hostname, and optional Git origin settings.",
      "Calamares has the account and Git origin settings.",
    ),
    warning: lt(
      "Remember your password. Ojuny keeps a setting called users.mutableUsers off by default. That means changing the password later requires editing the configuration and rebuilding the system, not using a separate password reset flow.",
      "Remember the password. users.mutableUsers is off by default, so changing the password later requires editing the configuration and rebuilding the system.",
      "Remember the password. Ojuny disables users.mutableUsers by default, so changing the password later requires editing the configuration and rebuilding.",
    ),
    screenshot: "Calamares Users page with full name, username, hostname, and password fields",
    extraScreenshots: [
      "Calamares Git origin page with repository URL, branch, and token fields",
    ],
    graphic: "account",
  },
  {
    id: "disk",
    title: lt("Choose the disk and partitioning", "Choose the disk and partitioning", "Choose the target disk and partitioning"),
    body: lt(
      "The Partition page decides where Ojuny is installed and how the disk is prepared. A disk is the physical drive inside the computer, and a partition is a named section of that disk. A filesystem is the way files are organized and stored on a partition. Swap is optional space on the disk used like extra memory or to save your open work when the computer hibernates. You can also turn on LUKS2 encryption, which locks the root filesystem, the main part of the system, and asks for a passphrase, a secret phrase you type, at boot when the computer starts.",
      "On the Partition page, choose the target disk, partitioning mode, filesystem, swap, and optional LUKS2 encryption. LUKS2 encryption locks the root filesystem and requires a passphrase at boot.",
      "The Partition page chooses the target disk, partitioning mode, filesystem, swap, and optional LUKS2 encryption.",
    ),
    actions: [
      lt(
        "Decide the disk mode. Choose Erase disk if the computer has no system you need to keep; this is the simplest choice and wipes the whole selected disk. Choose Replace a partition or Install alongside if you want to keep another system on the same disk. For Windows, install Windows first, shrink its partition in Windows Disk Management, and keep the BitLocker recovery key; Ojuny never resizes NTFS. NTFS is the filesystem Windows normally uses, and BitLocker is a Windows disk encryption feature.",
        "Choose Erase disk for a computer with nothing to keep, or Replace a partition or Install alongside to keep another system. For Windows, install Windows first, shrink its partition in Windows Disk Management, and keep the BitLocker recovery key. Ojuny never resizes NTFS.",
        "Choose Erase disk to wipe the target disk, or choose Replace a partition or Install alongside to keep another system. For Windows, install Windows first, shrink its partition in Windows Disk Management, and keep the BitLocker recovery key, because Ojuny never resizes NTFS.",
      ),
      lt(
        "Choose the target disk from the disk list. Make sure it is the internal drive you want to install on. If you chose Replace a partition or Install alongside, pick the partition or free space to use. On UEFI, the installer creates its own 4 GiB Ojuny ESP instead of reusing the Windows ESP. UEFI is the modern startup firmware, an ESP is a small EFI System Partition that holds startup files, and GiB means gibibytes, which are roughly gigabytes.",
        "Pick the target disk, or the partition or free space when keeping another system. On UEFI, the installer creates its own 4 GiB Ojuny ESP and does not reuse the Windows ESP.",
        "Select the target disk, or select a partition or free space when keeping another system. On UEFI, the installer creates its own 4 GiB Ojuny ESP rather than reusing the Windows ESP.",
      ),
      lt(
        "Choose a filesystem. ext4 is the safe default for most people. btrfs supports snapshots, which are saved point-in-time copies of the filesystem; xfs and f2fs are alternatives. Choose swap: none for no swap, swap without hibernate for extra memory, or swap with hibernate to also support suspend-to-disk, which saves your open work to disk and powers the computer off.",
        "Pick ext4 as the default, or btrfs, which supports snapshots, xfs, or f2fs. Choose swap as none, swap without hibernate, or swap with hibernate.",
        "Select ext4, btrfs, xfs, or f2fs, and choose swap as none, swap without hibernate, or swap with hibernate.",
      ),
      lt(
        "Optionally turn on encryption and enter a passphrase twice. With encryption on, you type the passphrase every time the computer starts. If you leave encryption off, the disk is not encrypted. Click Next when the disk plan is ready.",
        "Optionally enable LUKS2 encryption and enter a passphrase twice. You will enter the passphrase at boot. Click Next when the disk plan is ready.",
        "Optionally enable LUKS2 encryption and enter a passphrase twice; you will enter the passphrase at boot. Click Next when the disk plan is ready.",
      ),
    ],
    needs: lt(
      "You need the target disk with backup drives disconnected, the firmware type, which is whether the computer starts in UEFI or legacy BIOS mode, and the encryption passphrase if you turn encryption on.",
      "You need the target disk with backup drives disconnected, the firmware type, and the encryption passphrase if you enable encryption.",
      "The target disk, firmware type, and optional encryption passphrase are required.",
    ),
    outcome: lt(
      "Calamares has recorded the disk mode, target disk, filesystem, swap, and optional encryption plan.",
      "Calamares has the disk mode, target disk, filesystem, swap, and optional encryption plan.",
      "Calamares has the disk and encryption plan.",
    ),
    warning: lt(
      "Erase disk wipes the selected disk completely, which means all data on it is lost. Ojuny never resizes NTFS, so shrink Windows partitions in Windows Disk Management first and keep the BitLocker recovery key. If you turn on encryption, remember the passphrase: losing it makes the data unreadable.",
      "Erase disk wipes the selected disk completely. Ojuny never resizes NTFS, so shrink Windows partitions in Windows Disk Management first and keep the BitLocker recovery key. If you enable encryption, remember the passphrase, because losing it makes the data unreadable.",
      "Erase disk wipes the selected disk completely. Ojuny never resizes NTFS, so shrink Windows partitions from Windows first and keep the BitLocker recovery key. Remember the encryption passphrase, since losing it makes the data unreadable.",
    ),
    screenshot: "Calamares Partition page with Erase disk selected and filesystem, swap, and encryption controls visible",
    extraScreenshots: [
      "Calamares partition layout preview showing the Ojuny ESP and root partition",
    ],
    graphic: "disk",
  },
  {
    id: "home",
    title: lt("Optional: use a separate home drive", "Optional: use a separate home drive", "Configure an optional separate home drive"),
    body: lt(
      "The Home page is optional and only matters if you want your personal files in /home to live on a different disk or partition from the system. /home is the folder that holds each user's personal files and settings. Keeping home on the root disk is the simplest setup and works well on a single-drive computer. If you have a second disk or an existing data partition, you can use it for /home.",
      "You can optionally put /home on a different disk or partition. Keep home on the root disk for the simplest setup, or choose Reformat or Existing for a second drive.",
      "The Home page optionally places /home on a separate disk or partition. Keeping /home on the root disk is the simplest setup. Reformat and Existing configure a second drive.",
    ),
    actions: [
      lt(
        "If you have one disk, or you want the simplest setup, keep the default choice that leaves /home on the root disk. Click Next to skip the rest of this page.",
        "Keep /home on the root disk for the simplest setup and click Next.",
        "Keep /home on the root disk for the simplest setup and click Next.",
      ),
      lt(
        "If you want a separate home drive, choose Reformat to erase a whole second disk and create one partition for /home. Pick ext4, btrfs, xfs, or f2fs, and optionally turn on encryption with a passphrase. This erases the selected disk.",
        "Choose Reformat to erase a whole second disk for /home. Pick ext4, btrfs, xfs, or f2fs and optionally enable encryption with a passphrase.",
        "Choose Reformat to erase an entire second disk and create one /home partition, then select ext4, btrfs, xfs, or f2fs and optional LUKS2 encryption.",
      ),
      lt(
        "Or choose Existing to reuse a partition without formatting it. The partition must be ext4, btrfs, xfs, or f2fs, or LUKS with a passphrase; vfat and NTFS are rejected. Formatting erases a partition, while Existing mode keeps its contents. The target disk, the live USB, mounted devices, vfat, and NTFS are not accepted. vfat and NTFS are filesystems commonly used by Windows, and LUKS is an encrypted partition format. If the partition already has one user folder, the installer renames it to your new account and gives it to your user. Click Next when the home plan is set.",
        "Choose Existing to mount a supported ext4, btrfs, xfs, f2fs, or LUKS partition without formatting and keep its contents. The target disk, the live USB, mounted devices, vfat, and NTFS are rejected. Click Next when the home plan is ready.",
        "Choose Existing to mount an ext4, btrfs, xfs, f2fs, or LUKS partition without formatting and keep its contents. The target disk, live USB, mounted devices, vfat, and NTFS are rejected. Click Next when the home plan is ready.",
      ),
    ],
    needs: lt(
      "You need a second disk or a supported existing partition only if you want a separate /home. Otherwise, keep home on the root disk.",
      "You need a second disk or a supported existing partition only for a separate /home; otherwise keep home on the root disk.",
      "A second disk or supported existing partition is needed only for a separate /home.",
    ),
    outcome: lt(
      "Home stays on the root disk, or Calamares has a separate /home disk or partition plan.",
      "The home plan is set to the root disk, a reformatted second disk, or an existing partition.",
      "Calamares has the home plan set.",
    ),
    warning: lt(
      "Reformat erases everything on the selected whole disk, while Existing keeps the partition contents unchanged. vfat and NTFS partitions are rejected for /home.",
      "Reformat erases the selected whole disk, while Existing keeps the partition contents. vfat and NTFS partitions are rejected for /home.",
      "Reformat erases the selected whole disk, Existing preserves contents, and vfat and NTFS are rejected for /home.",
    ),
    screenshot: "Calamares Home page with keep home on root disk selected",
    extraScreenshots: [
      "Calamares Home page with Reformat and Existing options and a second disk selected",
    ],
    graphic: "disk",
  },
  {
    id: "review-install",
    title: lt("Review the summary and install", "Review the summary and install", "Review the summary and install"),
    body: lt(
      "The Summary page recaps every choice before anything is written to the disk. Read it carefully. The Install page then writes Ojuny to the disk, copies the template to /home/<user>/repos/nix-flake, generates the hardware and account files, and runs the NixOS installer. NixOS is the Linux system that Ojuny is built on. The progress bar shows how many steps are finished, not how much time has passed, so a single large package can hold it in place for a while.",
      "Check the summary carefully, then start the install and wait for Finished. The installer writes Ojuny to the disk, copies the template to /home/<user>/repos/nix-flake, and runs the NixOS installer. The progress bar counts completed items, so it can pause during one large build or download.",
      "The Summary page reviews all choices before the installer writes to the disk. The Install page writes Ojuny, copies the template to /home/<user>/repos/nix-flake, generates the hardware and account files, and runs the NixOS installer. The progress bar counts completed items rather than elapsed time, so one large package can hold it in place.",
    ),
    actions: [
      lt(
        "On the Summary page, check the sections for location, keyboard, account, hostname, bootloader, template and repository, disk layout, home drive, and encryption. The Ojuny configuration section names the template and repository. If something is wrong, click Back to fix it; otherwise click Next or Install.",
        "On the Summary page, check location, keyboard, account, hostname, bootloader, template and repository, disk layout, home drive, and encryption. The Ojuny configuration section names the template and repository. Click Back to fix anything wrong; otherwise click Next or Install.",
        "On the Summary page, review the location, keyboard, account, hostname, bootloader, template and repository, disk layout, home drive, and encryption sections. The Ojuny configuration section names the template and repository. Click Back to correct anything wrong, or click Next or Install to continue.",
      ),
      lt(
        "Press Install and confirm any final warning. The installer begins working and shows progress with a rotating status line and elapsed time. Online variants need the internet during this step; Offline uses the full system carried on the USB stick.",
        "Press Install and confirm any warning. Online variants need network access during installation; Offline uses the full system on the USB stick. Watch the status line and elapsed time.",
        "Click Install and confirm any warning. Online variants need network access during installation, while Offline uses the full system carried on the USB stick.",
      ),
      lt(
        "Wait until the installer shows Finished or installation complete. Do not unplug the power or remove the USB stick while it is running. Continue to the next step when it is done.",
        "Wait for Finished without unplugging power or removing the USB stick, then continue to the next step.",
        "Wait for Finished without unplugging power or removing the USB stick, then continue to the next step.",
      ),
    ],
    needs: lt(
      "You need power connected to the target computer, the USB stick still inserted, and enough time for the install to finish. Online variants also need network access.",
      "You need power connected, the USB stick inserted, enough time for the install, and network access for online variants.",
      "Power, the inserted USB stick, and time for the installation are required, and online variants also need network access.",
    ),
    outcome: lt(
      "Ojuny is installed on the disk, and the installer shows the Finished page to confirm completion.",
      "Ojuny is installed on the disk and the installer shows Finished.",
      "Ojuny is installed on the disk.",
    ),
    warning: lt(
      "Do not unplug power or remove the USB stick while the install is running. Removing either can leave the system incomplete.",
      "Do not remove power or the USB stick while the installation is running, because that can leave the system incomplete.",
      "Do not remove power or the USB stick while the installation is running.",
    ),
    screenshot: "Calamares Summary page showing the Ojuny configuration section and partition plan",
    extraScreenshots: [
      "Calamares install progress page with percentage and rotating status line",
      "Calamares Finished page after the install completes",
    ],
    graphic: "review",
  },
  {
    id: "finish-reboot",
    title: lt("Remove the USB stick and reboot", "Remove the USB stick and reboot", "Remove the USB stick and reboot"),
    body: lt(
      "The Finished page means the install is complete. Remove the USB stick and restart the computer so it starts from the internal disk instead of the installer USB. Then sign in with the account you created. Your configuration is in /home/<user>/repos/nix-flake, and the installer log, which is a record of what happened during installation, is in ~/ojuny-install.log.",
      "Remove the USB stick, reboot from the internal disk, and sign in with the account you created. Your configuration is in /home/<user>/repos/nix-flake and the installer log is in ~/ojuny-install.log.",
      "The Finished page marks the end of the installation. Remove the USB stick, reboot from the internal disk, and sign in with the account you created. Your configuration is in /home/<user>/repos/nix-flake, and the installer log is in ~/ojuny-install.log.",
    ),
    actions: [
      lt(
        "When the Finished page appears, remove the USB stick from the target computer.",
        "When the Finished page appears, remove the USB stick from the target computer.",
        "When the Finished page appears, remove the USB stick from the target computer.",
      ),
      lt(
        "Click Reboot on the Finished page. If the computer starts the installer again, remove the USB stick and use the boot menu to choose the internal disk or Linux Boot Manager.",
        "Click Reboot on the Finished page. If the installer starts again, remove the USB stick and choose the internal disk or Linux Boot Manager in the boot menu.",
        "Click Reboot on the Finished page. If the installer starts again, remove the USB stick and select the internal disk or Linux Boot Manager in the boot menu.",
      ),
      lt(
        "Wait for the installed Ojuny system to start. Sign in with the user name and password you created. The next screen is the post-install checklist.",
        "Wait for the installed Ojuny system to start and sign in with your account. The post-install checklist comes next.",
        "Wait for the installed Ojuny system to start, then sign in with your account. The post-install checklist comes next.",
      ),
    ],
    needs: lt(
      "You need the USB stick to stay inserted until the Finished page appears.",
      "The USB stick must stay inserted until the Finished page appears.",
      "Keep the USB stick inserted until Finished appears.",
    ),
    outcome: lt(
      "The installed Ojuny system starts and you can sign in with the account you created.",
      "The installed Ojuny system starts and you can sign in with your account.",
      "The installed Ojuny system starts.",
    ),
    warning: lt(
      "If the computer starts the installer again, remove the USB stick and choose the internal disk or Linux Boot Manager in the boot menu.",
      "If the installer starts again, remove the USB stick and choose the internal disk or Linux Boot Manager in the boot menu.",
      "If the installer starts again, remove the USB stick and select the internal disk or Linux Boot Manager in the boot menu.",
    ),
    screenshot: "Calamares Finished page with the Reboot button",
    extraScreenshots: ["Ojuny login screen on the installed system"],
    graphic: "reboot",
  },
];

export const attendedCalamaresFlow: FlowDefinition = {
  id: "attended-calamares",
  title: lt(
    "Attended install with the graphical installer",
    "Attended install with the graphical installer",
    "Install Ojuny with the attended graphical installer",
  ),
  summary: lt(
    "You will build one USB stick, start the target computer from it, answer the Calamares installer screens, and then restart into Ojuny.",
    "Build a USB stick, boot the target computer from it, follow the Calamares pages, and reboot into Ojuny.",
    "Build an attended installer USB stick, boot the target computer from it, complete the Calamares pages, and reboot into Ojuny.",
  ),
  steps,
};
