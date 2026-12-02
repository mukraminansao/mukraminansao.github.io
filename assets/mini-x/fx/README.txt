Kirin dragon VFX

The default Kirin is a target-facing 3D lightning field built by
runtime/src/kirin-energy.js. The anatomy from kirin-dragon.js is used as a
hidden scaffold: solid skin, neck, palms and mouth surfaces are not rendered.
Moving discharge ribbons, traveling ions and streaming facial contours form
the visible dragon. The portable ../kirin.glb remains an anatomy study.

kirin-2d.webp is the existing generated art copied unchanged for the new 2D
comparison option. Its shader animates UV flow and revolving brightness,
preserves the face/eyes, and adds traveling charges. Only selecting the 2D
option loads this texture. Both versions share the target, timeline and audio.

Earlier flat-art references are retained in mini-x-3d/review/:
kirin-dragon-master.png and kirin-flat-reference.webp.
That art was created with the built-in image-generation tool using the user's first
Kirin reference (kirin_by_mcashe_dfee3f4-fullview.jpg, credited in the reference
to MCaShe) as the main design reference: branching horns, red eyes, open jaws,
white/cyan lightning contours and serpentine energy body.

Animation and clouds: mini-x-3d/runtime/src/kirin-fx.js
Choreography and combat: mini-x-3d/runtime/src/director/kirin.js
Audio cue times: mini-x-3d/runtime/src/kirin-timing.js

The supplied kirin.mp3 is copied unchanged to ../sfx/kirin.mp3.
SHA256: bdbbe8d4511d586f4bad1c675c1f1474754734efc6d1442bf7abe0fbb560c6d5
No paid service or API is called during playback.
