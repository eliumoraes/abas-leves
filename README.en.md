# Abas Leves

[Português](README.md) · [Download](https://github.com/eliumoraes/abas-leves/releases/latest)

Discard tabs on demand in Brave for desktop. Tabs stay open and reload when revisited. **Save your work first.** Unsaved edits, calls and sessions can be lost.

Batch mode keeps the active tab and skips pinned, audible, non-auto-discardable and visible split companions. Individual actions in the popup and context menu can discard pinned or audible tabs. The extension checks browser state after requests. Pending means the result was still unconfirmed. The last action summary is separate from the current counts.

Download the release ZIP, check its SHA-256 and extract it to a permanent directory. Open `brave://extensions`, enable developer mode and choose **Load unpacked**. Select the folder containing the manifest, or `extension/` from a checkout. Replace files in place and click **Reload** for updates.

Tested in Brave on Windows. Only the contextMenus permission is requested. No telemetry or remote code. Run `python tests/build.py` with Python 3.9+ and Node.js 20+ for tests and packaging.

[Privacy](docs/privacy.md) · [MIT](LICENSE) · [Roadmap](ROADMAP.md)
