{
  description = "ojuny-site - GitHub Pages site for ojuny";

  inputs.nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];

      outputsForSystem =
        system:
        let
          pkgs = import nixpkgs { inherit system; };

          npmDeps = pkgs.fetchNpmDeps {
            name = "ojuny-site-npm-deps";
            src = ./.;
            hash = "sha256-6bck8Dho094cnnNjfKzyDTGWEPkRUM64OCCBrhRlL1Q=";
          };

          site = pkgs.buildNpmPackage {
            pname = "ojuny-site";
            version = "0.1.0";

            src = ./.;

            nodejs = pkgs.nodejs_24;

            inherit npmDeps;

            installPhase = ''
              runHook preInstall
              mkdir -p $out
              cp -r dist/. $out/
              runHook postInstall
            '';
          };

          inventory = pkgs.buildNpmPackage {
            pname = "ojuny-site-inventory";
            version = "0.1.0";

            src = ./.;

            nodejs = pkgs.nodejs_24;

            inherit npmDeps;

            buildPhase = ''
              runHook preBuild
              node --test tests/compiler-builder/*.test.js
              runHook postBuild
            '';

            installPhase = ''
              runHook preInstall
              mkdir -p $out
              touch $out/check-inventory
              runHook postInstall
            '';
          };
        in
        {
          packages.default = site;

          checks = {
            inventory = inventory;
          };

          devShells.default = pkgs.mkShell {
            packages = with pkgs; [
              git
              nodejs_24
              python3
              nixfmt
            ];

            shellHook = ''
              export PATH="$PWD/node_modules/.bin:$PATH"
              if [ -f package.json ] && [ ! -d node_modules ]; then
                npm ci
              fi
            '';
          };

          apps = {
            default = {
              type = "app";
              program = "${
                pkgs.writeShellApplication {
                  name = "ojuny-site-dev";
                  runtimeInputs = [ pkgs.nodejs_24 ];
                  text = ''
                    if [ ! -f package.json ]; then
                      echo "ojuny-site: run this app from the repository root" >&2
                      exit 1
                    fi
                    if [ ! -d node_modules ]; then
                      npm ci
                    fi
                    exec npm run start -- "$@"
                  '';
                }
              }/bin/ojuny-site-dev";
            };

            production = {
              type = "app";
              program = "${
                pkgs.writeShellApplication {
                  name = "ojuny-site-production";
                  runtimeInputs = [ pkgs.darkhttpd ];
                  text = ''
                    exec darkhttpd ${
                      self.packages.${system}.default
                    } --port "''${PORT:-4321}" --no-listing --no-server-id "$@"
                  '';
                }
              }/bin/ojuny-site-production";
            };

            ci = {
              type = "app";
              program = "${
                pkgs.writeShellApplication {
                  name = "ci";
                  runtimeInputs = [
                    pkgs.nix
                    pkgs.git
                  ];
                  text = ''
                    exec nix develop -c bash -c '
                      if [ ! -d node_modules ]; then npm ci; fi
                      npm run check
                      node scripts/check-docs.mjs
                      node scripts/docs-metrics.mjs --json
                      SITE_URL=https://ojuny-project.github.io SITE_BASE=/ npm run build
                    '
                  '';
                }
              }/bin/ci";
            };
          };

          formatter = pkgs.nixfmt;
        };

      perSystem = nixpkgs.lib.genAttrs systems outputsForSystem;
    in
    {
      packages = nixpkgs.lib.mapAttrs (_: value: value.packages) perSystem;
      checks = nixpkgs.lib.mapAttrs (_: value: value.checks) perSystem;
      devShells = nixpkgs.lib.mapAttrs (_: value: value.devShells) perSystem;
      apps = nixpkgs.lib.mapAttrs (_: value: value.apps) perSystem;
      formatter = nixpkgs.lib.mapAttrs (_: value: value.formatter) perSystem;
    };
}
