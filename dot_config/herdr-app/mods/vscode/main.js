import { View, div } from "gpui-kit";
import { exec, spaces, panes, props, closeOverlay, notify, checking } from "herdr";

// Opens the shown space's checkout (repo or worktree root, else its folder) in VS Code, then closes itself.
// Run as an overlay: `mod.open {name: "vscode"}` from a key or the palette.

// Where a space is now: its first terminal's live folder, else where it was made.
function place(s) {
  const tabs = new Set(s.tabs.map((t) => t.id));
  return panes().find((p) => tabs.has(p.tab) && p.cwd)?.cwd || s.folder;
}

export default class VSCode extends View {
  init(_props, cx) {
    if (checking()) return;
    cx.spawn(async () => {
      try {
        const space = spaces().find((s) => s.active);
        if (!space) return;
        if (space.machine) return notify({ title: "VS Code", body: `${space.name} is on ${space.machine}, not this computer.`, level: "warning" });
        const folder = place(space);
        const top = await exec("git", ["rev-parse", "--show-toplevel"], { cwd: folder }).catch(() => null);
        const r = await exec("code", [top?.code === 0 ? top.stdout.trim() : folder]);
        if (r.code !== 0) notify({ title: "VS Code", body: r.stderr.trim() || `code exited ${r.code}`, level: "error" });
      } catch (e) {
        notify({ title: "VS Code", body: String(e), level: "error" });
      } finally {
        closeOverlay(props()?.overlay);
      }
    });
  }

  render() {
    return div();
  }
}
