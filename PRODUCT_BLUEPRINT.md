# folio.STUDIO — Product Blueprint

**Product:** folio.STUDIO by folio.  
**Positioning:** A video-first creative studio for beginners through advanced creators, with image, design and print tools sharing one coherent project workspace.

## Product principles
- Video editing is the primary product; other creation modes support it rather than competing with it.
- Clear, restrained folio visual language: warm white surfaces, graphite editing environment, muted sage accent, generous spacing and precise hierarchy.
- Desktop and iPad landscape are first-class editing environments. Mobile should support project review, simple trims and touch-friendly controls without pretending to offer a desktop-sized timeline.
- Reliability and predictable media handling take priority over decorative features.
- Local-first media handling in the current static app. Never imply cloud storage, collaboration or server-side processing until implemented.
- Explicitly show supported formats and browser limitations before export.

## Information architecture
### Home / Project Library
- Create video, image, design or print project
- Recent projects, search, filter, sort, duplicate, rename and delete
- Import and export project packages
- Storage usage and backup status
- Templates and learning/help area (future)

### Editing workspace
- Global top bar: project name, save status, undo/redo, export
- Media bin: import, inspect, organise and relink source assets
- Source monitor and program preview
- Timeline: track headers, ruler, clips, playhead, snapping and zoom
- Inspector: transform, crop, opacity, speed, audio and effect properties
- Tool rail: selection, trim, razor, text, shape, captions and transitions
- Export manager: format, resolution, frame rate, quality and estimated output

## Video editing feature target
### Core editing
1. Multi-track video timeline
2. Multi-track audio timeline
3. Clip split / razor
4. Ripple, roll and slip trim
5. Clip move, duplicate and delete
6. Timeline snapping and magnetic alignment
7. Track lock, mute, solo and visibility
8. Frame-accurate navigation and timecode
9. Sequence settings and aspect ratios
10. Non-destructive edit history and autosave

### Visual and motion
11. Transform, position, scale and rotation
12. Crop, fit, fill and anchor controls
13. Opacity and blend modes
14. Transitions and duration controls
15. Titles and text templates
16. Captions and subtitle tracks
17. Keyframes for supported properties
18. Color correction and simple grading
19. Masks and basic compositing
20. Thumbnail and still-frame capture

### Audio
21. Clip gain and master level
22. Fade in/out
23. Volume keyframes
24. Audio waveform display
25. Basic EQ / dynamics only when supported by the chosen processing pipeline
26. Voiceover recording only after permission and device support are handled clearly

### Media and delivery
27. Media bin folders, labels and metadata
28. Missing-media relink workflow
29. Proxy workflow for large media
30. Project package import/export
31. WebM export where browser-supported
32. MP4 export only where a compatible encoder is available; never promise universal MP4
33. Export presets for common social and landscape formats
34. Export progress, cancellation and error recovery
35. Local backup and restore
36. Performance diagnostics and browser compatibility checks

## Supporting creation modes
- Image editor: crop, resize, layers, text, shapes and PNG/JPEG export.
- Design studio: canvas presets, alignment, guides, reusable styles and templates.
- Print studio: A4/A3/card dimensions, bleed and safe-area guides, PDF export and print preview.
- Shared project model and asset library across modes where formats are compatible.

## Target data model
- Project, Sequence, Track, Clip, Asset, Effect, Transition, Keyframe
- TextLayer, CaptionTrack, AudioMix, ExportPreset, ExportJob
- ProjectHistory, AutosaveSnapshot, MediaRelink, ProxyAsset
- Each project and asset has a stable ID, schema version, timestamps and local ownership.

Large media belongs in IndexedDB or file-system-backed storage where supported; localStorage is for small preferences and metadata only. Avoid serializing large video blobs into localStorage. Use workers for expensive operations where feasible and provide graceful fallbacks.

## Delivery phases
- **P0 — workspace foundation:** premium responsive UI, clear editor layout, accessible controls, project backup/import validation, storage messaging and browser capability checks.
- **P1 — editing reliability:** stable media import, preview, trim, split, seek, frame stepping, save/reopen and export status.
- **P2 — multi-track timeline:** multiple video/audio tracks, clip operations, snapping, track controls and undo/redo.
- **P3 — creative controls:** titles, captions, transforms, transitions, keyframes and audio fades.
- **P4 — delivery pipeline:** export presets, quality controls, supported codecs, cancellation and robust error recovery.
- **P5 — advanced workflow:** proxy media, color tools, masks, reusable templates and performance optimisation.

## Current implementation boundary
The current release is an initial browser editor: canvas-based image/design/print tools, local project management, video preview, single-source trim, playback controls, frame capture and browser-native MediaRecorder export. It is not yet a full nonlinear editor. Multi-track editing, advanced audio mixing, transitions, keyframes, masks, collaboration and cloud sync remain roadmap items. Browser-native export may produce WebM; MP4 depends on actual encoder support.
