MINI-X CUSTOM SOUNDS
====================
Mini-X makes all of his sounds himself (synthesized in the browser). To use your own audio files instead,
put MP3/WAV/OGG files in this folder and list them in sounds.json, for example:

{
  "charge":     "beam-charge.mp3",
  "blast":      "beam-fire.mp3",
  "boltCharge": "lightning-charge.mp3",
  "bolt":       "lightning-strike.mp3",
  "enemyFire":  "enemy-laser.mp3",
  "teleport":   "teleport.mp3",
  "fire":       "palm-shot.mp3",
  "dodge":      "dodge.mp3",
  "hit":        "hit.mp3"
}

Names used by the current skills: charge (Kamehameha chant), boltCharge (Chidori), rasengan, rasenganVoice, swap (Amenotejikara),
teleport, amaterasu, katonSeal (hand seals), katonShout (the shouted name + fire roar), killDouble, killTriple, killUltra, killRampage, virusDie (a virus is destroyed), chibaku (the call + gravity rumble), chibakuBoom (the sphere exploding),
odamaVoice (Odama Rasengan call), shurikenVoice ("Fuuton: Rasenshuriken!", the name ends ~2.25 s in), shuriken (the spinning wind loop).
The Katon timing assumes the shout clip's fire roar starts about 3.2 s in (KATON_ROAR in mini-x-3d/runtime/src/main.js).

Any sound not listed keeps the built-in version. Refresh with Ctrl+F5 after changing files.
Kage Bunshin uses bunshin (kage-bunshin.mp3, original supplied call),
cloneSummon (clone-summon.mp3, appearance) and clonePop (clone-pop.mp3, dispersal).
All three supplied recordings are copied unchanged. Kirin uses kirin.mp3 unchanged.
I Am Atomic uses atomic (i-am-atomic.mp3), copied unchanged from the supplied
i-am-atomic-resound.mp3. The 14.6166 s clip releases an expanding purple light blast at 7.5 s.
Captions use the playing audio clock: I at playback start, Am at 1.56 s, Atomic at 3.72 s.
The spoken word ends around 4.72 s, followed by inward contraction at 4.82-5.36 s
and sword lowering at 5.55-5.83 s. The cutting transient at 6.68-7.12 s is replayed
at the earlier cut, with the surrounding glint at 5.67 s. That isolated sound is
muted in its old position; the voice and final blast stay at their original times.
atomicSlice synthesizes a fallback only when the supplied sample is unavailable.
The original MP3 file stays unchanged and all audio stops on cancellation.
Only use sounds you have the right to publish (your own recordings, or royalty-free / licensed clips).
Clips taken from anime, games or films are copyrighted and should not go on a public site.
