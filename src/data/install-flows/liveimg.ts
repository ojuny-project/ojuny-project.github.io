import {
  lt,
  type FlowDefinition,
  type FlowStep,
  type LevelText,
  type StepOption,
} from "../install-flow-shared";

const steps: FlowStep[] = [
  {
    id: "open",
    title: lt(
      "Open Media Creator and choose the Live image option",
      "Open Media Creator and choose Live image",
      "Select Live image in Media Creator",
    ),
    body: lt(
      "This step starts the live image builder, the tool that creates the USB system, and chooses the template, which is the Ojuny configuration the image is built from. You can use Media Creator, the graphical app described in the actions for this step, or choose Direct commands to use a terminal, which is a text window where you type commands.",
      "This step starts the live image workflow and selects the template, which defines the Ojuny system the image is built from. Use Media Creator as described in the actions, or choose Direct commands to work in a terminal instead.",
      "This step starts the live image builder and selects the template that defines the Ojuny image. Use Media Creator as described in the actions, or select Direct commands to build with the terminal.",
    ),
    media: lt(
      "Open the Build section in Media Creator. Media Creator is the Ojuny app used to build and write USB media, and it should already be open from Prepare your tools.",
      "In Media Creator, open the Build section.",
      "Use Media Creator's Build section.",
    ),
    mediaActions: [
      lt(
        "Bring the Media Creator window to the front of the screen. It should already be open from Prepare your tools. If you closed it, open it again the same way, or download it from {{base}}downloads/ if needed.",
        "Bring Media Creator to the front. If it is closed, reopen it from Prepare your tools or download it from {{base}}downloads/.",
        "Bring Media Creator forward, reopening it from Prepare your tools or downloading it from {{base}}downloads/.",
      ),
      lt(
        "In the Build section, click the Live image tile. The other tiles create installer USB sticks that erase a disk. Live image creates a USB system that keeps your files instead, so do not choose Attended, Unattended, or Deploytarget here.",
        "In the Build section, click Live image. It creates a persistent USB system rather than an installer that erases a disk.",
        "In the Build section, select Live image. This creates a persistent USB system rather than a disk installer.",
      ),
      lt(
        "On the Template page, open the Template control, which lists the available choices, and choose the template for this guide, {{templateLabel}}. Mainline is the standard desktop system, and Console is the living-room system that starts Steam Big Picture. Both support live images. Pro and Obunny appear as unavailable because their template repositories are still drafts, so you cannot continue with them. Choose Custom template only if you have your own template repository, meaning an online project folder, that provides the module flake.modules.nixos.liveimg-base, a required piece of configuration. For this guide that repository address is {{templateRepoUrl}}.",
        "On the Template page, choose {{templateLabel}} from the Template control. Mainline and Console support live images. Pro and Obunny appear as unavailable because their template repositories are still drafts and cannot continue. Choose Custom template only for your own repository such as {{templateRepoUrl}}, which must provide the module flake.modules.nixos.liveimg-base.",
        "On the Template page, select {{templateLabel}} from the Template control. Mainline and Console provide live image support. Pro and Obunny are unavailable because their template repositories are still drafts. Select Custom template only for a repository such as {{templateRepoUrl}} that provides the module flake.modules.nixos.liveimg-base.",
      ),
      lt(
        "Click Next to open the Account page. You can click Back at any time before starting the build to change a choice.",
        "Click Next to open the Account page. You can click Back before the build starts to change a choice.",
        "Select Next to open the Account page. Use Back before starting the build to revise any choice.",
      ),
    ],
    direct: lt(
      "Use a terminal on the build computer, which is the computer where you create the image. The direct workflow runs the same ojuny-liveimg builder and saves the image as a file that you write to the USB stick in a later step.",
      "Use a terminal on the build computer. The direct workflow builds the same ojuny-liveimg image file, which you write to the USB stick in a later step.",
      "Use a terminal on the build computer to build the same ojuny-liveimg image file for a later USB write.",
    ),
    directActions: [
      lt(
        "Open a terminal window on the build computer. Remember the folder, also called a directory, where you want the image file saved, because the build command on the Review and build step writes ojuny-liveimg.img into the folder where you run it.",
        "Open a terminal in the folder where you want ojuny-liveimg.img written.",
        "Open a terminal in the output folder.",
      ),
      lt(
        "Confirm the template you are building. This guide is set to {{templateLabel}}. With Mainline, the built-in template is used and no template reference is needed. With Console or a Custom template, the build command on the Review and build step includes the template reference {{liveimgTemplateRef}}.",
        "Confirm that the template is {{templateLabel}}. Mainline uses the built-in template, while Console and Custom templates use {{liveimgTemplateRef}} in the build command on the Review and build step.",
        "Confirm the template is {{templateLabel}}. Mainline is built in, while other templates pass {{liveimgTemplateRef}}.",
      ),
      lt(
        "If you chose a Custom template, make sure its repository is reachable on the network and provides the module flake.modules.nixos.liveimg-base. Mainline and Console already provide it. Pro and Obunny are not available for live images yet, so do not use them.",
        "For a Custom template, confirm that the repository is reachable on the network and provides the module flake.modules.nixos.liveimg-base. Mainline and Console already provide it, while Pro and Obunny are unavailable for live images.",
        "For a Custom template, confirm that the repository is reachable on the network and provides the module flake.modules.nixos.liveimg-base. Mainline and Console already provide it, while Pro and Obunny are unavailable.",
      ),
      lt(
        "Continue to the next step to prepare the account. You do not run the build command until the Review and build step, after you choose the account, sizes, and options.",
        "Continue to the account step. The build command runs in the Review and build step, after the account and sizes are set.",
        "Continue to the account step, because the build command runs later in the Review and build step.",
      ),
    ],
    needs: lt(
      "Media Creator open from Prepare your tools, or a terminal with Nix and flakes. Nix is the build tool, and flakes are the configuration format it uses. You also need network access for the build later and a USB stick of at least 16 GB.",
      "A prepared build computer with Media Creator open or a terminal with Nix and flakes, network access for the build, and a USB stick of at least 16 GB.",
      "You need a prepared build computer with Media Creator or a terminal with Nix and flakes, network access, and a USB stick of at least 16 GB.",
    ),
    outcome: lt(
      "Media Creator is on the Template page with Live image selected, or the terminal is ready and the template is confirmed.",
      "The Live image template is chosen in Media Creator or confirmed for the direct build.",
      "The template is selected in Media Creator or confirmed for the direct build.",
    ),
    warning: lt(
      "A live image is not a disk installer, meaning a program that copies Ojuny onto an internal disk. It runs from the USB stick and keeps your files on a separate home partition, a section of the stick for your personal files. It does not write Ojuny to your computer's internal disk.",
      "A live image is not a disk installer. It runs from the USB stick and keeps your files on a separate home partition, and it does not touch the computer's internal disks.",
      "A live image is not a disk installer. It runs from the USB stick with a separate home partition and leaves internal disks untouched.",
    ),
    screenshot:
      "Media Creator Build section with the Live image tile visible for the selected template",
    extraScreenshots: [
      "Live image wizard Template page with the template dropdown open showing Mainline, Console, and the unavailable Pro and Obunny entries",
    ],
    graphic: "liveimg",
  },
  {
    id: "account",
    title: lt(
      "Fill in the template details and account information",
      "Fill in the template and account details",
      "Fill in template and account",
    ),
    body: lt(
      "Tell the builder which template details and account to write into the image. The account is your login identity, and the host name is the name the computer uses on a network. Both are built into the image when it is created, so there is no neutral first-boot account unless your template adds its own setup wizard, meaning an initial setup screen.",
      "Enter the template details and the account that the builder writes into the image. The account and host name are fixed when the image is built, so there is no neutral first-boot account unless the template provides its own setup wizard.",
      "Enter the template details and the account to embed in the image. The builder fixes the account and host name at build time, so there is no neutral first-boot account unless the template provides its own setup wizard.",
    ),
    media: lt(
      "Use the Template page first, then the Account page of the Live image wizard to enter details.",
      "Use the Template page first, then the Account page of the Live image wizard.",
      "Use the Template page, then the Account page of the Live image wizard.",
    ),
    mediaActions: [
      lt(
        "On the Template page, check that the Template control still shows {{templateLabel}}. If you chose Custom template, a Custom template repository box appears; paste the repository address, which for this guide is {{templateRepoUrl}}. A Template branch box also appears for Console and Custom. A branch is a separate version of the repository; leave it empty to use the repository's default branch, or type a branch name to build a specific branch.",
        "On the Template page, confirm that the Template control shows {{templateLabel}}. For Custom template, paste the repository address, which is {{templateRepoUrl}} for this guide. For Console and Custom, the Template branch field is optional; leave it empty to use the default branch or enter a branch name to build a specific branch.",
        "On the Template page, confirm that the Template control shows {{templateLabel}}. If you chose Custom template, paste {{templateRepoUrl}} into the Custom template repository field. For Console and Custom, the Template branch field is optional; leave it empty to use the default branch or enter a branch name for a specific branch.",
      ),
      lt(
        "Click Next to open the Account page. The built-in Mainline template always needs an account name and password because its default account has no password. Console and Custom templates are built with their own configuration unless you also fill in the password, so for those templates you can keep or change the defaults and only Host name is required.",
        "Click Next to open the Account page. Mainline requires an account name and password because its default account has no password. Console and Custom templates keep their own configuration unless you fill in a password, while Host name is required for every template.",
        "Select Next to open the Account page. Mainline requires an account name and password because its default account has no password. Console and Custom templates keep their own configuration unless you supply a password, and Host name is required for every template.",
      ),
      lt(
        "Fill in the Account page fields. Account name is your login name, with user as the default. Full name is the display name shown on screen. Password is your login password; the builder scrambles it into a hash, a one-way form, before the build so the real password never appears in the build log. Host name is the computer name on the network, with ojuny as the default. Remember the password, because changing it later means rebuilding the image or editing the template configuration, not resetting it on the running stick.",
        "Fill in Account name, which is the login name and defaults to user, Full name, Password, and Host name, which is the computer name on the network and defaults to ojuny. The builder hashes the password before building so it never appears in the build log. Remember the password, because changing it later requires a rebuild or a template edit rather than a reset on the running stick.",
        "Fill in Account name, which is the login name and defaults to user, Full name, Password, and Host name, which is the computer name on the network and defaults to ojuny. The builder hashes the password before the build so it never appears in the build log. Record the password, because changing it later requires a rebuild or a template edit rather than a reset on the running stick.",
      ),
      lt(
        "Click Next to go to the Storage page, where you choose the USB sizes.",
        "Click Next to open the Storage page.",
        "Select Next to open Storage.",
      ),
    ],
    direct: lt(
      "With Direct commands, template details go into the build command on the Review and build step, and the built-in Mainline account is entered when that command prompts you in the terminal.",
      "With Direct commands, the build command on the Review and build step sets template details, and Mainline asks for the account in the terminal.",
      "The build command passes template details and prompts for the Mainline account in the terminal.",
    ),
    directActions: [
      lt(
        "If you selected Custom template, your template is {{liveimgTemplateRef}} and its repository address is {{templateRepoUrl}}. The build command on the Review and build step adds that template reference. For Mainline, the built-in template is used without a reference. Console uses its own template reference.",
        "For Custom template, the build command on the Review and build step passes {{liveimgTemplateRef}} from repository {{templateRepoUrl}}. Mainline uses the built-in template without a reference, while Console uses its own template reference.",
        "A Custom template passes {{liveimgTemplateRef}} from {{templateRepoUrl}} in the build command. Mainline is built in, and Console uses its own reference.",
      ),
      lt(
        "Console and custom templates are built as they are in their repositories. If the template already defines your account, no account question appears. If the template keeps its own user, keep using the template's password; fill in an account here only when you intend to replace it during the build.",
        "Console and Custom templates build as they are in their repositories and keep their own account unless an account is passed. Mainline always prompts for an account.",
        "Console and Custom templates keep their own account unless one is passed, while Mainline always prompts.",
      ),
      lt(
        "For Mainline, be ready to type an Account name, Full name, and Password when the build command runs on the Review and build step. The command asks for the password twice and hashes it before building. The Host name is set to ojuny in that command; change that value in the command if you want a different computer name.",
        "For Mainline, the build command on the Review and build step prompts for an account name, full name, and password twice, then hashes the password. Host name is ojuny in the command; edit that value for a different computer name.",
        "Mainline builds prompt for an account name, full name, and password twice, then hash the password. Edit the ojuny Host name in the command if needed.",
      ),
      lt(
        "Write down the account name and password you plan to use, then continue to choose the USB sizes. You do not run any command on this step.",
        "Note the account name and password, then continue to choose the USB sizes. No command runs in this step.",
        "Record the account values and continue to the USB sizes step. No command runs now.",
      ),
    ],
    needs: lt(
      "The account name, full name, password, and host name you want, plus the template repository address and optional branch if you chose Custom or Console, so you have them ready.",
      "The account name, full name, password, host name, and the template repository address and optional branch if applicable.",
      "You need the account values, host name, and any custom template repository URL or branch.",
    ),
    outcome: lt(
      "The wizard is on the Storage page with the account filled in, or the account and template values are decided for the direct build command.",
      "The template and account values are set for Media Creator or the direct build.",
      "The account and template values are ready for the build.",
    ),
    screenshot:
      "Live image wizard Account page with Account name, Full name, Password, and Host name fields",
    extraScreenshots: [
      "Live image wizard Template page showing the Custom template repository and Template branch fields",
    ],
    graphic: "account",
  },
  {
    id: "sizes",
    title: lt(
      "Choose the USB stick sizes",
      "Choose the USB sizes",
      "Choose USB sizes",
    ),
    body: lt(
      "Set how much of the USB stick the image uses. The stick is divided into a small boot area that the computer reads at startup, an OS root partition that holds the read-only operating system, and a home partition for your files. A partition is a separate section of the stick. The total must be at least 16 GB, and the OS root size is fixed once the image is written.",
      "Choose the total size and, optionally, the split between the OS root partition, which holds the read-only system, and the home partition, which holds your files. The minimum total is 16 GB, and the OS root size is fixed once written.",
      "Set the total size and, optionally, the split between the OS root and home partitions. The minimum total is 16 GB, and the OS root size is fixed once written.",
    ),
    media: lt(
      "Use the Storage page to enter sizes or let Media Creator calculate them from a plugged-in USB stick.",
      "Use the Storage page to enter sizes or let Media Creator calculate them from a connected USB stick.",
      "Use the Storage page to set sizes or to calculate them from a connected USB stick.",
    ),
    mediaActions: [
      lt(
        "On the Storage page, find the Auto-size from USB device control. If your USB stick is already plugged in, choose it there. Media Creator reads its capacity and fills Total size, Root size, and Home size with values that fit. The device list shows the path, model, and size so you can pick the right stick.",
        "On the Storage page, optionally choose your connected stick in the Auto-size from USB device control. Media Creator fills Total size, Root size, and Home size with values that fit its capacity, and the list shows each device path, model, and size.",
        "On the Storage page, choose your connected stick in the Auto-size from USB device control. Media Creator reads its capacity and fills Total size, Root size, and Home size with values that fit, and the device list shows each path, model, and size.",
      ),
      lt(
        "If you prefer to type sizes, leave the Auto-size from USB device control on its empty choice and edit Total size, Root size, and Home size. Total size must be at least 16G. Without explicit root and home sizes, the builder takes the space left after the 4G ESP and 1M BIOS boot partitions, gives root half of that with an 8G minimum, and gives home the rest with a 2G minimum. ESP means EFI System Partition, the small startup partition, and BIOS boot is a partition used by older startup firmware. Explicit root and home sizes must fit inside the total. For example, a 32G total leaves about 28G after boot and ESP, so the default split is 14G root and 14G home.",
        "To enter sizes manually, leave the Auto-size from USB device control empty and edit Total size, Root size, and Home size. Total size must be at least 16G. Without explicit root and home sizes, the builder gives root half of the space left after the 4G ESP and 1M BIOS boot partitions with an 8G minimum, and gives home the remainder with a 2G minimum. Explicit sizes must fit inside the total, and a 32G total leaves about 28G after boot and ESP, yielding 14G root and 14G home by default.",
        "To enter sizes manually, clear the Auto-size from USB device control and edit Total size, Root size, and Home size. Total size must be at least 16G. Without explicit sizes, the builder gives root half of the space left after the 4G ESP and 1M BIOS boot partitions with an 8G minimum, and gives home the remainder with a 2G minimum. A 32G total yields 14G root and 14G home by default.",
      ),
      lt(
        "Pick a total that fits your stick and leaves room for files in home. 16G is the minimum and works for a small test stick, but 32G or larger is much more comfortable. Root holds the operating system and installed programs, and home holds your documents, downloads, and settings that survive updates. If you are not sure, choose your stick in the Auto-size from USB device control and accept the calculated values.",
        "Choose a total that fits the stick and leaves space for files in home. The minimum is 16G, while 32G or larger is more comfortable. Root holds the operating system and packages, and home holds persistent documents, downloads, and settings. If you are unsure, use the Auto-size from USB device control and keep the calculated values.",
        "Choose a total that fits the stick and leaves space for files in home. Root holds the operating system and packages, while home holds persistent documents, downloads, and settings. If you are unsure, use the Auto-size from USB device control and accept the calculated values.",
      ),
      lt(
        "Click Next to open the Review page, which shows the resulting sizes before anything is built. Write down the total size and root size shown there. You will need the root size again when you update the stick later, because an update must use the same root size.",
        "Click Next to open the Review page and record the total and root sizes shown there. A later update must reuse the same root size.",
        "Select Next to open the Review page and record the total and root sizes for later updates.",
      ),
    ],
    direct: lt(
      "With Direct commands, sizing is part of the build command on the Review and build step. Decide the values here so the command has the right ones before you run it.",
      "With Direct commands, sizing is passed to the build command on the Review and build step. Decide the values here before running it.",
      "With Direct commands, sizing is passed to the build command on the Review and build step, so decide the values before running it.",
    ),
    directActions: [
      lt(
        "Look at the build command you will run on the Review and build step. It uses a total size of 32G as the example in this guide. That total leaves about 28G after the 4G ESP and 1M BIOS boot partitions and gives the default split of 14G root and 14G home.",
        "The build command on the Review and build step uses a 32G total in this guide. That total leaves about 28G after the 4G ESP and 1M BIOS boot partitions and gives the default split of 14G root and 14G home.",
        "The build command on the Review and build step uses a 32G total in this guide. That total leaves about 28G after the 4G ESP and 1M BIOS boot partitions and yields 14G root and 14G home by default.",
      ),
      lt(
        "Remember the sizing rules if you change the numbers in the command. Total must be at least 16G, root has an 8G minimum, and home has a 2G minimum. When you do not set root or home, root is half of the usable space with the 8G floor and home gets the rest with the 2G floor. Any explicit sizes must fit inside the total. The 16G minimum, 32G example, and 2G home floor all come from the same rule.",
        "If you edit the command, remember that total must be at least 16G, root has an 8G minimum, home has a 2G minimum, and explicit sizes must fit. Without explicit root or home values, root takes half of usable space with the 8G floor and home takes the remainder with the 2G floor.",
        "If you edit the command, keep total at least 16G, root at least 8G, and home at least 2G. Without explicit root or home values, root takes half of usable space with the 8G floor and home takes the rest with the 2G floor.",
      ),
      lt(
        "If your USB stick is smaller or larger than 32G, edit the total size number in the build command on the Review and build step before running it. The build command also has size options for root and home if you want an explicit split; use the same numbers you write down here. The write step on the USB stick uses the matching layout values.",
        "If your stick is not 32G, edit the total size value in the build command on the Review and build step. Use the root and home size options for an explicit split, and record the numbers for the write step.",
        "For another stick size, edit the total size in the build command. Use the root and home options for an explicit split, and record the values for the write and update steps.",
      ),
      lt(
        "Write down the total and root sizes you will build with. You will need the same root size later when you update the stick, and the write command in the next steps uses the same size and root values as this example.",
        "Record the total and root values, because the update later must reuse the same root size and the write step uses the same layout.",
        "Record the total and root sizes, because the update and write steps must reuse the same layout.",
      ),
    ],
    needs: lt(
      "Your USB stick and its capacity, or size values that fit it, and the stick must be at least 16 GB, which is the smallest total size the builder allows.",
      "Your USB stick and its capacity, or size values that fit it, and the stick must be at least 16 GB.",
      "You need a USB stick of at least 16 GB and size values that fit it.",
    ),
    outcome: lt(
      "The partition sizes are set and shown on the Review page, or written down for the direct build command.",
      "The total, root, and home sizes are set for the live image before the build starts.",
      "The total, root, and home sizes are fixed for the build.",
    ),
    warning: lt(
      "The OS root size is fixed when the USB stick is written. Later updates must use the same root size, so write it down now. You cannot grow it by updating.",
      "The OS root size is fixed at install. Later updates must reuse the exact same root size, so record it now.",
      "Updates must reuse the exact OS root size fixed at install, because the root cannot grow.",
    ),
    screenshot:
      "Live image wizard Storage page showing Auto-size from USB device, Total size, Root size, and Home size fields",
    extraScreenshots: [
      "Live image wizard Review page showing the calculated partition sizes",
    ],
    graphic: "disk",
  },
  {
    id: "build",
    title: lt(
      "Review all settings and build the live image",
      "Review settings and build the live image",
      "Review and build the image",
    ),
    body: lt(
      "Check every value on the Review page, then start the build. Building reads the template, prepares the account, and creates the disk image, a file containing the system, on your build computer. Nothing is written to the USB stick yet.",
      "Review the settings and click Build. The build creates the live image file on the build computer, and it does not write to the USB stick yet.",
      "Check the Review page and start the build. The build creates the disk image file without touching the USB stick.",
    ),
    media: lt(
      "Use the Review page of the Live image wizard to confirm settings and click Build.",
      "Confirm the settings on the Review page and click Build.",
      "Confirm settings on the Review page, then select Build.",
    ),
    mediaActions: [
      lt(
        "On the Review page, check the four summary rows: Template, which shows the template and repository or branch; Account, which shows account name, full name, and host name; Storage, which shows total, root, and home sizes with auto shown if left unset; and Auto-size device. If anything is wrong, click Back to fix it before building.",
        "On the Review page, check Template, Account, Storage, and Auto-size device. Use Back to correct anything wrong before building.",
        "On the Review page, verify the Template, Account, Storage, and Auto-size device summaries, and use Back to correct anything.",
      ),
      lt(
        "Click Build in the wizard. The wizard closes and the build starts in Media Creator's build log, which streams progress lines while Nix fetches packages and ojuny-liveimg builds the image.",
        "Click Build. The wizard closes and build progress streams in Media Creator's build log while Nix and ojuny-liveimg build the image.",
        "Select Build. The wizard closes and Media Creator's build log streams progress while Nix and ojuny-liveimg build.",
      ),
      lt(
        "Wait for the build to finish. On a first build this can take 10 to 30 minutes or more depending on network and CPU, meaning the processor, and later builds with cached packages are faster. Keep the computer awake and connected to the network. If the log stops with an error, read the last lines. A missing flake.modules.nixos.liveimg-base module means the template does not support live images, and an error about sizes means the split does not fit the total.",
        "Wait for the build to finish, which often takes 10 to 30 minutes or more the first time and is faster when packages are cached. Keep network and power connected. A missing flake.modules.nixos.liveimg-base error means the template does not support live images, while a size error means the split does not fit the total.",
        "Wait for the build to finish; a first build can take 10 to 30 minutes or more depending on network and CPU. Missing flake.modules.nixos.liveimg-base means the template lacks live image support, and a size error means the split does not fit.",
      ),
      lt(
        "When it finishes, the new live image appears in the Write section list with its layout, meaning its partition sizes, saved. You do not need to copy the file yourself; the next step writes it to the USB stick.",
        "When the build finishes, the new live image appears in the Write section with its layout saved. Continue to write it to the USB stick.",
        "When the build finishes, the live image appears in the Write section with its layout saved, ready for the next step.",
      ),
    ],
    direct: lt(
      "Run the build command from a terminal on the build computer. It writes ojuny-liveimg.img into the current folder when it succeeds.",
      "Run the build command from a terminal on the build computer, and it writes ojuny-liveimg.img into the current folder.",
      "Run the build command in a terminal, and it writes ojuny-liveimg.img into the current folder.",
    ),
    directActions: [
      lt(
        "In the terminal, go to the folder where you want the image file. The command on this step builds the template selected for this guide, uses a 32G total layout, sets the host name to ojuny, and saves the result as ojuny-liveimg.img.",
        "Open the output folder. The build command builds {{templateLabel}} with a 32G total layout, host name ojuny, and output ojuny-liveimg.img.",
        "Go to the output folder. The command builds {{templateLabel}} with a 32G layout and host name ojuny.",
      ),
      lt(
        "Run the build command for this step. If you changed your mind about sizes, edit the size numbers in the command before running it; for another host name, change the ojuny value after the host name option. If you use the built-in Mainline template, the command prompts in the terminal for username, full name, and password twice. For Console or a Custom template, it builds the template as-is without asking for an account.",
        "Run the build command for this step and edit its size numbers or host name value first if needed. Mainline prompts in the terminal for username, full name, and password twice, while Console and Custom templates build as they are.",
        "Run the build command, editing sizes or host name if needed. Mainline prompts for username, full name, and password twice, while other templates build as they are.",
      ),
      lt(
        "Watch the Nix build output and wait for the command to finish and return to the prompt. On a first build this can take 10 to 30 minutes or more, and cached packages make later builds faster. If it stops with an error about flake.modules.nixos.liveimg-base, the template does not support live images. If it complains about sizes, check the rules in the previous step.",
        "Wait for the build to finish, which often takes 10 to 30 minutes or more the first time and is faster when cached. A missing flake.modules.nixos.liveimg-base error means the template is unsupported, while a size error means an invalid split.",
        "Wait for the build to finish; a first build can take 10 to 30 minutes or more. A missing flake.modules.nixos.liveimg-base error means the template is unsupported, and a size error means the split is invalid.",
      ),
      lt(
        "Confirm that ojuny-liveimg.img exists in the folder where you ran the command. Write down the total and root sizes used by the build; for the 32G example they are 14G root and 14G home. The next step writes this image to the USB stick with the same layout.",
        "Confirm that ojuny-liveimg.img exists in the output folder and record the layout; the 32G example gives 14G root and 14G home. The next step writes the image to the USB stick with the same layout.",
        "Confirm ojuny-liveimg.img exists and record the layout; the 32G example uses 14G root and 14G home.",
      ),
    ],
    commands: [
      "nix run github:ojuny-project/ojuny-liveimg#build -- {{liveimgTemplateArgs}} --size 32G --hostname ojuny --output ojuny-liveimg.img",
    ],
    needs: lt(
      "Media Creator ready, or a terminal with Nix and flakes, where Nix is the build tool and flakes are its configuration format, plus network access, power connected, and enough time for the build to finish.",
      "A prepared build computer with Media Creator or Nix and flakes, network access, power connected, and time for the build.",
      "You need Media Creator or a terminal with Nix and flakes, network access, power, and build time.",
    ),
    outcome: lt(
      "The live image is built and ready to write in Media Creator Write, or it exists as ojuny-liveimg.img for Direct commands.",
      "The live image is built and ready to write from Media Creator or Direct commands.",
      "The live image is built and ready to write.",
    ),
    screenshot:
      "Live image wizard Review page with the Build button visible",
    extraScreenshots: [
      "Media Creator build log showing ojuny-liveimg progress and the new entry in the Write section",
    ],
    graphic: "build",
  },
  {
    id: "write",
    title: lt(
      "Write the live image file to the USB stick",
      "Write the live image to the USB stick",
      "Write the live image to USB",
    ),
    body: lt(
      "Copy the live image to the USB stick and create its home partition. This erases everything already on the stick. The OS image file itself does not contain the home partition; the writer creates and formats it, meaning prepares it to store files, on the stick using the sizes you chose.",
      "Write the live image to the USB whole disk. This erases the stick and creates the home partition using the layout saved at build time.",
      "Write the live image to the USB stick, which erases the stick and creates ojuny-home with the saved layout.",
    ),
    media: lt(
      "Use the Write section in Media Creator with the live image you just built.",
      "Use the Media Creator Write section with the new live image.",
      "Use Media Creator's Write section.",
    ),
    mediaActions: [
      lt(
        "Plug the USB stick into the build computer. It must be at least 16 GB and fit the layout you built. If it contains anything you want to keep, copy it off now; the next actions erase it completely.",
        "Plug in the USB stick. It must be at least 16 GB and large enough for the layout. Copy off anything you want to keep, because it will be erased completely.",
        "Connect the USB stick to the build computer and copy off anything you want to keep, because writing erases it.",
      ),
      lt(
        "In the Write section of Media Creator, find the new live image entry, the one with the template and layout saved from the build. Click its Write button. If you built several images, check the template and sizes so you pick the right one.",
        "In Write, select the new live image entry and click Write. Confirm that the template and layout match your build.",
        "In the Write section, select the new live image entry and select Write.",
      ),
      lt(
        "In the Choose USB device dialog, pick the USB stick's whole disk, meaning the entire stick rather than one partition, shown by its path, model, and size. The path is the device name, such as /dev/sdb. Do not pick a partition or an internal drive. The helper refuses internal disks, read-only disks, mounted devices, and the disk holding the running system, but still read the model and size before choosing.",
        "In the Choose USB device dialog, select the USB whole disk by path, model, and size, not a partition or an internal drive. Protected devices are refused, but verify the model and size.",
        "In the Choose USB device dialog, select the USB whole disk by path, model, and size. The helper refuses protected devices, but verify the model and size.",
      ),
      lt(
        "Click Write in the confirmation dialog. Writing may ask for administrator approval through polkit, the system service that manages permissions; enter your password if prompted. Media Creator then writes the OS image and runs the ojuny-liveimg install applet, a small helper program, to create and format the ojuny-home partition with the saved layout. Do not unplug the stick or close Media Creator while the log shows progress.",
        "Confirm Write and authenticate through polkit when prompted. Media Creator writes the OS image and runs the ojuny-liveimg install applet to create and format ojuny-home with the saved layout. Do not unplug the stick or close Media Creator during progress.",
        "Select Write and authenticate through polkit if prompted. Media Creator writes the OS image and runs the ojuny-liveimg install applet to create ojuny-home with the saved layout. Do not unplug the stick while the log shows progress.",
      ),
      lt(
        "Wait until the log says Write complete and the Write button is no longer busy, then close Media Creator or unplug the USB stick. The stick is now a bootable Ojuny system with its own home partition.",
        "Wait for Write complete and the busy indicator to stop, then remove the stick. It is now a bootable Ojuny system.",
        "Wait for Write complete with the Write button idle, then unplug the stick. It is a bootable Ojuny system.",
      ),
    ],
    direct: lt(
      "Run the disk list command to show disks, identify the USB whole disk, replace /dev/sdX in the install command with that device name, and run the install command. It erases the stick.",
      "Run the disk list command, identify the USB whole disk, replace /dev/sdX in the install command, and run it. It erases the stick.",
      "Run the disk list command, identify the USB whole disk, replace /dev/sdX in the install command, and run it.",
    ),
    directActions: [
      lt(
        "Plug the USB stick into the build computer and run the disk list command for this step. The output lists whole disks with NAME, SIZE, MODEL, and TRAN, which is the connection type such as usb. Find the USB stick by its size and model; it will look like /dev/sdb or /dev/sdc.",
        "Plug in the USB stick and run the disk list command. Find the USB whole disk by size, model, and usb transport, such as /dev/sdb.",
        "Connect the stick and run the disk list command. Find the USB whole disk by size, model, and usb transport, such as /dev/sdb.",
      ),
      lt(
        "In the install command for this step, replace /dev/sdX with that whole-disk name. Use /dev/sdb, not /dev/sdb1; the command needs the entire disk, not a partition. Check that the size values match your build: this guide uses 32G total with 14G root. The command includes the final confirmation option that skips a second prompt, so double-check the device name before pressing Enter.",
        "Replace /dev/sdX in the install command with the USB whole disk, such as /dev/sdb and not /dev/sdb1. Match your build layout, which is 32G total with 14G root here. The command skips a second prompt, so verify the device.",
        "Replace /dev/sdX with the USB whole disk such as /dev/sdb, not a partition, and match the 32G total with 14G root layout. Verify the device because the command skips confirmation.",
      ),
      lt(
        "Run the install command for this step and enter your password if the system asks for administrator approval. The installer writes the OS image to the stick and applies the same layout to create and format the ojuny-home partition and its liveimg marker, a small record that identifies the partition. Everything on the stick is erased.",
        "Run the install command and authenticate when asked. It writes the OS image and creates and formats ojuny-home with the liveimg marker on the same layout, erasing everything on the stick.",
        "Run the install command and authenticate if asked. It writes the OS image and creates and formats ojuny-home, erasing the stick.",
      ),
      lt(
        "Wait until the command prints installed and the root and home byte sizes, meaning the storage sizes measured in bytes, then returns to the command prompt. Do not unplug the stick while it is writing. After it returns, unplug the stick; it is ready to boot.",
        "Wait for the installed message, the root and home sizes, and the prompt to return. Unplug the stick only after it finishes.",
        "Wait for the installed message and the prompt to return, then unplug the stick.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo nix run github:ojuny-project/ojuny-liveimg#install -- --device /dev/sdX --image ojuny-liveimg.img --size 32G --root-size 14G --yes",
    ],
    needs: lt(
      "The USB stick of at least 16 GB, the built live image in Media Creator Write or as ojuny-liveimg.img, and a backup of anything on the stick.",
      "A USB stick of at least 16 GB, the built live image with its layout, and a backup of anything on the stick.",
      "You need a USB stick of at least 16 GB, the built live image, and a backup of the stick's contents.",
    ),
    outcome: lt(
      "You have a bootable persistent Ojuny USB stick with an OS root partition and a home partition.",
      "You have a bootable persistent Ojuny USB stick with OS root and home partitions.",
      "The stick is a bootable persistent Ojuny system.",
    ),
    warning: lt(
      "Writing erases everything on the USB stick. Pick the USB whole disk, never an internal drive or a partition such as /dev/sdb1, and do not unplug the stick while writing.",
      "Writing erases the USB stick completely. Choose the USB whole disk, not an internal drive or partition, and do not unplug it during the write.",
      "Writing erases the USB stick. Select the whole disk rather than an internal drive or partition, and do not unplug it during the write.",
    ),
    screenshot:
      "Media Creator Write section with the new live image entry selected",
    extraScreenshots: [
      "Choose USB device dialog and confirmation dialog warning that all data on the device will be destroyed",
    ],
    graphic: "usb",
  },
  {
    id: "boot",
    title: lt(
      "Boot the computer from the USB stick and sign in",
      "Boot the computer from the USB stick",
      "Boot the USB stick",
    ),
    body: lt(
      "Restart the computer you want to use with the USB stick plugged in, and choose the stick in the boot menu, the startup list shown by the computer's firmware, the built-in startup software. Ojuny starts from the stick and mounts the home partition, which attaches your personal files section to the system, so changes in your home folder stay on the stick for next time.",
      "Boot the computer from the USB stick and sign in. The system runs from the stick and mounts the persistent home partition.",
      "Restart the computer and boot from the USB stick. Ojuny mounts the home partition, so changes in home persist.",
    ),
    actions: [
      lt(
        "Plug the USB stick into the computer you want to run Ojuny on. Keep it plugged in while the computer is running, because both the operating system and your home folder live on it. Turn the computer on or restart it.",
        "Insert the USB stick into the target computer and turn it on. Keep it plugged in while using the system.",
        "Connect the USB stick to the target computer, turn it on, and leave the stick connected.",
      ),
      lt(
        "Open the boot menu using the key shown during startup, often F12, F11, Esc, or F8, and choose the entry for your USB stick that says UEFI, the modern firmware mode. If the computer starts its normal system instead, restart and try the boot menu key again. Some firmware, the built-in startup software, also needs Secure Boot turned off because Secure Boot is a firmware check that blocks this unsigned USB stick.",
        "Open the boot menu, often F12, F11, Esc, or F8, and choose the UEFI USB entry. If the normal system starts, retry the boot key, and disable Secure Boot if firmware blocks the stick.",
        "Open the boot menu, select the UEFI USB entry, and disable Secure Boot if firmware blocks the stick.",
      ),
      lt(
        "Wait for Ojuny to start. Mainline shows the graphical login and desktop; sign in with the account you put in the image. Console boots straight into Steam Big Picture. A custom template starts however its configuration says. Use the same password you entered when building the image.",
        "Wait for startup and sign in with the account embedded in the image if prompted. Mainline shows the desktop, Console starts Steam Big Picture, and custom templates follow their own configuration.",
        "Wait for Ojuny to start and sign in. Mainline shows the desktop, Console starts Steam Big Picture, and custom templates follow their configuration.",
      ),
      lt(
        "Check that persistence works. Open the Files app or a terminal, create a small test file in your home folder, then restart the computer and boot from the stick again. The file should still be there. Files in /home and the state in /var/lib/nixos stay, while other changes to the running system outside those folders are temporary and are lost on reboot.",
        "Verify persistence by creating a file in /home, rebooting from the stick, and confirming it is still there. Files in /home and state in /var/lib/nixos persist, while other runtime changes are transient.",
        "Create a file in /home, reboot the stick, and confirm the file remains. Only /home and /var/lib/nixos persist across reboots.",
      ),
      lt(
        "Shut down the computer properly from its system menu before unplugging the USB stick. Do not pull the stick out while the system is running, because that can lose recent writes to the home partition.",
        "Shut down before unplugging the USB stick. Removing it while the system runs can lose recent writes to the home partition.",
        "Shut down before unplugging the USB stick, because removing it while running can lose recent writes.",
      ),
    ],
    needs: lt(
      "The written USB stick, a computer that can boot from USB, and the account password you entered when building the image.",
      "A written USB stick, a computer that can boot from USB, and the account password from the image.",
      "You need the written USB stick, a USB-bootable computer, and the account password.",
    ),
    outcome: lt(
      "Ojuny runs from the USB stick, signs in with your account, and a test file in home survives a reboot.",
      "Ojuny runs from the USB stick and the test file in home survives a reboot.",
      "Ojuny runs from the USB stick and the test file persists.",
    ),
    screenshot: "Ojuny desktop booted from the persistent USB stick",
    extraScreenshots: [
      "Firmware boot menu with the live USB UEFI entry highlighted",
      "Terminal in the booted system showing a test file in /home still present after reboot",
    ],
    graphic: "boot",
  },
  {
    id: "update",
    title: lt(
      "Update the USB stick later when needed",
      "Update the USB stick later",
      "Update the stick later",
    ),
    body: lt(
      "When you want a newer Ojuny image, build a new live image on another computer or from a second live medium, such as another USB stick, then write only the OS parts to the USB stick with the update path. The update keeps the home partition and its files. You cannot update the stick from the system that is currently booted from it.",
      "Build a new image on another computer or a second live medium, then update only the BIOS boot, ESP, and OS root partitions with the same root size. The home partition is preserved, and the currently booted stick cannot update itself.",
      "Build a new image on another computer or live medium, then run update to write only the BIOS boot, ESP, and OS root partitions while keeping home.",
    ),
    media: lt(
      "Media Creator can build the new image, but it has no separate update action. Its Write section uses the install applet, which creates and formats the home partition. To preserve your home files, use the Direct commands update path on another computer.",
      "Media Creator can build the new image, but its Write section runs install and recreates the home partition. Use the Direct commands update path on another computer to preserve your files.",
      "Media Creator can build the new image, but its Write section runs install and recreates home. Use the Direct commands update path on another computer.",
    ),
    mediaActions: [
      lt(
        "On a different computer, or booted from a second live medium, build a new live image with the same template and the same total and root sizes as the stick. In Media Creator, use Build, Live image, enter the same size numbers you wrote down when you first built, and click Build. You can also change the Build with toggle to Direct commands and use the build command from the Review and build step.",
        "On another computer or a second live medium, build a new image in Media Creator with the same template, total size, and root size as the stick. You can also change the Build with toggle to Direct commands and use the build command from the Review and build step.",
        "On another computer or second live medium, build a new image in Media Creator with the same template and layout as the stick. You can also switch the Build with toggle to Direct commands and use the build command.",
      ),
      lt(
        "Do not use Media Creator's Write section to update the stick, because that write path runs install and formats a new home partition, which erases your files. Instead, change the Build with toggle to Direct commands to show the update commands, or open a terminal on the other computer yourself. The update command preserves the home partition.",
        "Do not use Media Creator Write for updates, because it runs install and recreates the home partition. Switch the Build with toggle to Direct commands for the update commands, or use a terminal on the other computer.",
        "Do not use Media Creator Write for updates, because it runs install and recreates home. Switch the Build with toggle to Direct commands, or use a terminal on another computer.",
      ),
      lt(
        "Plug the USB stick into the other computer, not the one booted from it. Switch to Direct commands and follow the disk list and update steps there: identify the USB whole disk, replace /dev/sdX with its name, and run the update command with the same total and root sizes as the stick.",
        "Plug the stick into the other computer and follow the disk list and update commands in Direct commands with the same total and root sizes.",
        "Connect the stick to another computer and run the Direct commands update steps with the same layout.",
      ),
      lt(
        "The updater checks the ojuny-os and ojuny-home layout and the home marker, a small record on the home partition, then writes only the BIOS boot, ESP, and OS root partitions from the new image. The partition table, the record that describes all partitions, and the home partition are untouched. Wait for the updated message, then unplug and boot the stick. Your files in /home remain.",
        "The updater verifies the ojuny-os and ojuny-home layout and the home marker, then writes only BIOS boot, ESP, and OS root while leaving the GPT partition table and home partition untouched. Wait for the updated message, then boot the stick; files in /home remain.",
        "The updater verifies the layout and home marker, then writes only BIOS boot, ESP, and OS root while leaving the GPT and home untouched. Wait for updated, then boot the stick.",
      ),
    ],
    direct: lt(
      "Run the update commands from a terminal on another computer or second live medium. Build a new image with the same template and root size first.",
      "Run the update commands from a terminal on another computer or second live medium, and build a matching image first.",
      "Run the update commands from another computer and build a new image with the same template and root size first.",
    ),
    directActions: [
      lt(
        "If you have not built the new image yet, build it on this other computer using the build command from the Review and build step with the same template and total and root sizes as the installed stick. For this guide's 32G layout, that means 32G total and 14G root. Do not boot the stick you are updating.",
        "If needed, build a new image on this other computer with the build command from the Review and build step, keeping the same template and 32G total with 14G root layout. Do not update the stick you booted from.",
        "Build the new image on this computer with the same template and layout as the stick; the 32G example is 14G root and 14G home. Never boot the stick you update.",
      ),
      lt(
        "Plug the USB stick into this computer and run the disk list command for this step. Identify the USB whole disk by size, model, and usb transport, such as /dev/sdb. Do not use a partition name.",
        "Plug in the stick and run the disk list command for this step. Identify the USB whole disk by size, model, and usb transport, such as /dev/sdb, not a partition.",
        "Run the disk list command and identify the USB whole disk by size, model, and usb transport, such as /dev/sdb.",
      ),
      lt(
        "In the update command for this step, replace /dev/sdX with the whole-disk name and keep the size and root size identical to the installed stick: 32G total and 14G root for the example. The updater refuses a layout mismatch, which protects the wrong partition from being overwritten. The command includes the final confirmation option that skips a second prompt, so verify the device name carefully.",
        "Replace /dev/sdX in the update command with the whole disk and keep the installed layout, 32G total with 14G root here. The updater refuses a layout mismatch, and the command skips a second prompt, so verify the device.",
        "Replace /dev/sdX with the whole disk and keep the installed layout, which is 32G total and 14G root here. Verify the device because the command skips confirmation.",
      ),
      lt(
        "Run the update command and enter your password if the system asks for administrator approval. The updater verifies the stick's ojuny-os and ojuny-home layout and the marker on the home partition, then copies only the BIOS boot, ESP, and OS root partitions from the new image. The GPT partition table, which is the record that maps all partitions, and the home partition are left untouched.",
        "Run the update command and authenticate when asked. It verifies the ojuny-os and ojuny-home layout and home marker, then writes only BIOS boot, ESP, and OS root while GPT and home remain untouched.",
        "Run the update command and authenticate if asked. It verifies the layout and home marker, then writes only BIOS boot, ESP, and OS root.",
      ),
      lt(
        "Wait until the command prints updated and returns to the prompt, then unplug the stick and boot it. The new OS starts and your files in /home are still there. Keep the same root size for future updates as well.",
        "Wait for the updated message and the prompt to return, then unplug and boot the stick. The new OS keeps files in /home, and future updates must reuse the same root size.",
        "Wait for updated, unplug the stick, and boot it. Your files in /home remain, and future updates must reuse the root size.",
      ),
    ],
    commands: [
      "lsblk -d -o NAME,SIZE,MODEL,TRAN",
      "sudo nix run github:ojuny-project/ojuny-liveimg#update -- --device /dev/sdX --image ojuny-liveimg.img --size 32G --root-size 14G --yes",
    ],
    needs: lt(
      "The USB stick, another computer or second live medium with Media Creator or Nix, the build tool, and a new image built with the same template and root size.",
      "The USB stick, another computer or second live medium, and a new image with the same template and root size.",
      "You need the USB stick, another computer with Media Creator or Nix, and a matching new image.",
    ),
    outcome: lt(
      "The OS on the USB stick is updated and files in /home are preserved.",
      "The OS on the USB stick is updated and /home is preserved.",
      "The stick's OS is updated and /home remains.",
    ),
    warning: lt(
      "You cannot update the USB stick you are currently booted from. Do not use Media Creator Write or the install path to update, because they recreate the home partition and erase your files. Run the update command from another computer or a second live medium to keep /home.",
      "You cannot update the currently booted stick. Media Creator Write and the install path recreate /home; use the update command from another computer or second live medium to keep your files.",
      "You cannot update the currently booted stick. Media Creator Write and install recreate home, so run update from another computer to keep /home.",
    ),
    screenshot:
      "Terminal showing the live image update command output with the updated message",
    extraScreenshots: [
      "Folder listing after booting the updated USB stick showing files from /home still present",
    ],
    graphic: "progress",
  },
];

export const liveimgFlow: FlowDefinition = {
  id: "liveimg",
  title: lt(
    "Build a persistent live USB system with liveIMG",
    "Persistent live USB with liveIMG",
    "Build a live USB with liveIMG",
  ),
  summary: lt(
    "You will build a USB system with a separate home partition, write it to a USB stick, boot it without installing to an internal disk, and update it later.",
    "Build a persistent USB image, write it to a stick, boot with a persistent /home, and update it later.",
    "Build a persistent ojuny-liveimg image, write it to a USB stick, boot it, and update it later.",
  ),
  steps,
};
