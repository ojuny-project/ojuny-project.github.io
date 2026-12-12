{
  pkgs,
  lib,
  self,
  source,
}:
let
  system = pkgs.stdenv.hostPlatform.system;
  formatter = self.formatter.${system};
  devShellPackages = self.devShells.${system}.default.nativeBuildInputs;
  devShellNames = map (package: package.name) devShellPackages;
  nodePackage = lib.findFirst (package: lib.hasPrefix "nodejs-" package.name) null devShellPackages;
  nvmrc = lib.removeSuffix "\n" (builtins.readFile (source + "/.nvmrc"));

  test =
    name: script:
    pkgs.runCommand "light-nix-${name}" {
      nativeBuildInputs = with pkgs; [
        bash
        coreutils
        diffutils
        findutils
        gawk
        gnugrep
        gnused
      ];
    } script;

  pass =
    name:
    test name ''
      touch $out
    '';
in
{
  # INVENTORY: build.1.1
  light-nix-build-1-1 =
    assert lib.all (prefix: lib.any (name: lib.hasPrefix prefix name) devShellNames) [
      "git-"
      "nodejs-24."
      "python3-"
      "nixfmt-"
    ];
    pass "build-1-1";

  # INVENTORY: build.1.3
  light-nix-build-1-3 =
    assert nodePackage != null;
    assert lib.versions.major nodePackage.version == "24";
    assert lib.versions.major nvmrc == "24";
    pass "build-1-3";

  # INVENTORY: build.1.4
  light-nix-build-1-4 =
    assert builtins.length devShellNames == 4;
    assert lib.all (prefix: lib.any (name: lib.hasPrefix prefix name) devShellNames) [
      "git-"
      "nodejs-"
      "python3-"
      "nixfmt-"
    ];
    pass "build-1-4";

  # INVENTORY: build.2.4
  light-nix-build-2-4 = test "build-2-4" ''
    bash ${./ci-errexit.sh} ${self.apps.${system}.ci.program} ${pkgs.bash}/bin/bash
    touch $out
  '';

  # INVENTORY: build.3.1
  light-nix-build-3-1 = test "build-3-1" ''
    work=$(mktemp -d)
    cd "$work"
    printf '{pkgs}:{a=1;}\n' > sample.nix
    cp sample.nix original.nix
    ${lib.getExe formatter} sample.nix
    if cmp -s sample.nix original.nix; then
      echo "build.3.1: the formatter left a misformatted file unchanged" >&2
      exit 1
    fi
    cp sample.nix first-pass.nix
    ${lib.getExe formatter} sample.nix
    cmp sample.nix first-pass.nix
    touch $out
  '';

  # INVENTORY: build.3.2
  light-nix-build-3-2 =
    assert builtins.attrNames self.formatter == [ "aarch64-linux" "x86_64-linux" ];
    pass "build-3-2";

  # INVENTORY: build.3.3
  light-nix-build-3-3 = test "build-3-3" ''
    work=$(mktemp -d)
    cd "$work"
    printf '{b=2;}\n' > sample.nix
    ${lib.getExe formatter} sample.nix
    cp sample.nix formatted.nix
    ${lib.getExe formatter} sample.nix
    cmp sample.nix formatted.nix
    touch $out
  '';
}
