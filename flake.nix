{
  description = "ojuny-site - GitHub Pages site for ojuny";

  inputs.nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      system = "x86_64-linux";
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
      packages.${system}.default = site;

      checks.${system} = {
        hydra-jobs =
          assert builtins.attrNames self.hydraJobs == [ "x86_64-linux" ];
          assert self.hydraJobs.x86_64-linux ? full;
          pkgs.runCommand "check-hydra-jobs" { } ''
            touch $out
          '';
        inventory = inventory;
      }
      // import ./tests/light-nix/checks.nix {
        inherit pkgs self;
        lib = pkgs.lib;
        source = ./.;
      };

      hydraJobs = {
        x86_64-linux =
          pkgs.lib.filterAttrs (_: pkgs.lib.isDerivation) self.packages.${system}
          // {
            full = pkgs.linkFarm "ojuny-site-full" (
              map (name: {
                name = "package-${name}";
                path = self.packages.${system}.${name};
              }) (builtins.attrNames (pkgs.lib.filterAttrs (_: pkgs.lib.isDerivation) self.packages.${system}))
            );
            checks = self.checks.x86_64-linux;
          };
      };

      devShells.${system}.default = pkgs.mkShell {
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

      apps.${system} = {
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

      formatter.${system} = pkgs.nixfmt;
    };
}
