{
  description = "Web development environment with Node.js, pnpm, and LSP servers";

  inputs = {
    nixpkgs.url = "https://channels.nixos.org/nixpkgs-unstable/nixexprs.tar.zst";
    codex-cli-nix.url = "github:sadjow/codex-cli-nix";
    antigravity-nix = {
      url = "github:jacopone/antigravity-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    inputs:
    let
      supportedSystems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAllSystems = inputs.nixpkgs.lib.genAttrs supportedSystems;
    in
    {
      devShells = forAllSystems (
        system:
        let
          pkgs = inputs.nixpkgs.legacyPackages.${system};
        in
        {
          default = pkgs.mkShell {
            packages = with pkgs; [
              inputs.antigravity-nix.packages.x86_64-linux.google-antigravity-cli
              inputs.codex-cli-nix.packages.${pkgs.system}.default
              nodejs_22
              pnpm
              vtsls
              vscode-langservers-extracted
              tailwindcss-language-server
              emmet-language-server
              biome
              python3
            ];

            shellHook = ''
              export PATH="$PWD/node_modules/.bin:$PATH"
            '';
          };
        }
      );
    };
}
