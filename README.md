# folio.STUDIO

**Create anything. Make it yours.**

A lightweight, browser-based creative workspace for video, image, design and print projects.

## Included in this initial release
- Responsive home and editing workspace.
- Canvas design editor with text, shapes, image placement, drag positioning, basic properties and layer list.
- Undo/redo for canvas changes.
- Local project saving in browser storage.
- Portable `.folio.json` project import/export.
- PNG/JPEG export and PDF export when the PDF library loads.
- Video file import, playback, trim-range selection and browser-native MediaRecorder export where supported.

## Publish with GitHub Pages
Open **Settings → Pages** in this repository and select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save. The site will be available at `https://u5kq.github.io/folio-studio/` after GitHub finishes publishing.

## Storage and privacy
Projects are stored in this browser on this device. They do not sync between devices. Export a `.folio.json` backup to transfer projects. Imported media is processed in the browser by this static app; there is no account system or cloud project storage.

## Current limitations
This first release is a practical starter editor, not a full professional nonlinear video editor. Multi-track timelines, transitions, advanced audio mixing, masks, background removal, collaborative editing and cloud sync are not implemented yet. Video export uses browser-native recording and may produce WebM instead of MP4 depending on browser support. PDF export depends on loading the external jsPDF library.

## Product architecture and roadmap
The detailed product structure, 36-item video editing target catalogue, shared project model, responsive workspace requirements and phased delivery plan are documented in [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md).

The current release remains an initial browser editor. The refreshed interface improves the visual hierarchy and editor workspace, but does not turn the current single-source trim workflow into a multi-track nonlinear editor. Multi-track video/audio, transitions, keyframes, advanced audio mixing, proxy media and cloud collaboration remain planned work.

## Browser and device notes
- Desktop and iPad landscape are the primary full editing targets.
- Mobile supports project access and simplified editing; dense multi-track editing requires a larger display.
- Media is processed locally in the browser. Project metadata is stored in browser storage; export backups before clearing site data.
- Video export depends on browser MediaRecorder and available codecs. WebM may be the available output; MP4 is not guaranteed.
