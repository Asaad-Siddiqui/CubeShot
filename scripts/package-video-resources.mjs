import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve('video-resources');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'capture-manifest.json'), 'utf8'));
if (manifest.failure || !manifest.video) throw new Error('Capture must finish successfully before exporting.');
const execute = (program, args) => {
  const result = spawnSync(program, args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`${program} failed: ${result.stderr || result.stdout}`);
  return result.stdout;
};
const exported = [];
for (const shot of manifest.shots) {
  const selections = shot.name.includes('combat') || shot.name.includes('movement')
    ? [{ suffix: '-cut-a', offset: 1, duration: Math.min(9, shot.duration - 1) },
      { suffix: '-cut-b', offset: Math.max(2, shot.duration - 10), duration: 8 }]
    : [{ suffix: '', offset: 0, duration: shot.duration }];
  for (const selection of selections) {
    const name = shot.name + selection.suffix;
    const start = shot.start + selection.offset;
    const duration = Math.min(selection.duration, shot.end - start);
    const destination = `clips/${name}.mp4`;
    console.log('Exporting', name, duration.toFixed(1) + 's');
    const args = ['-y', '-v', 'error', '-ss', String(start), '-i', path.join(root, manifest.video)];
    const hasAudio = manifest.audio && start >= manifest.audio.start;
    if (hasAudio) args.push('-ss', String(start - manifest.audio.start), '-i', path.join(root, manifest.audio.file));
    else args.push('-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000');
    args.push('-t', String(duration), '-map', '0:v:0', '-map', '1:a:0', '-vf', 'fps=25,setsar=1',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', path.join(root, destination));
    execute('ffmpeg', args);
    const probe = JSON.parse(execute('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', path.join(root, destination)]));
    const video = probe.streams.find(stream => stream.codec_type === 'video');
    if (video.width !== 1920 || video.height !== 1080 || Number(probe.format.duration) < duration - 0.3) throw new Error('Invalid export: ' + name);
    exported.push({ name, file: destination, duration: Number(probe.format.duration), width: video.width, height: video.height,
      fps: video.avg_frame_rate, audio: hasAudio ? 'Captured in-game audio' : 'Silent AAC track', bytes: Number(probe.format.size) });
  }
}
// A concise assembled reel is a convenience; individual clips stay clean for editing.
const reelNames = ['01-main-menu', '02-class-selection', '05-create-custom-room-with-bots',
  '06-match-scoreboard-with-bots', '07-cubetown-combat-cut-a', '09-temple-team-combat-cut-a', '03-global-leaderboard'];
const reelParts = [];
for (let index = 0; index < reelNames.length; index++) {
  const clip = exported.find(item => item.name === reelNames[index]);
  if (!clip) continue;
  const length = clip.name.includes('create') ? Math.min(clip.duration, 18) : clip.name.includes('class') ? 8 : Math.min(clip.duration, 6);
  const part = path.join(root, 'raw', `reel-part-${index}.mp4`);
  execute('ffmpeg', ['-y', '-v', 'error', '-i', path.join(root, clip.file), '-t', String(length),
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '19', '-c:a', 'aac', '-ar', '48000', '-ac', '2', part]);
  reelParts.push(part);
}
const concatFile = path.join(root, 'raw', 'reel-concat.txt');
fs.writeFileSync(concatFile, reelParts.map(file => `file '${file.replaceAll('\\', '/').replaceAll("'", "'\\''")}'`).join('\n'));
execute('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', concatFile, '-c', 'copy', '-movflags', '+faststart', path.join(root, 'preview-reel.mp4')]);
for (const file of reelParts) fs.rmSync(file);
fs.rmSync(concatFile);
fs.cpSync('public/sound', path.join(root, 'audio', 'game-sound-effects'), { recursive: true });
fs.copyFileSync('CREDITS.md', path.join(root, 'ASSET-CREDITS.md'));
if (manifest.audio) execute('ffmpeg', ['-y','-v','error','-i',path.join(root,manifest.audio.file),'-c:a','pcm_s16le',path.join(root,'audio','captured-game-session.wav')]);
const csv = ['Clip,File,Duration_seconds,Resolution,FPS,Audio', ...exported.map(item =>
  `${item.name},${item.file},${item.duration.toFixed(2)},1920x1080,25,${item.audio}`)].join('\n');
fs.writeFileSync(path.join(root, 'SHOT-LIST.csv'), csv);
manifest.exports = exported;
fs.writeFileSync(path.join(root, 'capture-manifest.json'), JSON.stringify(manifest, null, 2));
const readme = `# CubeShot video resource pack

Captured from ${manifest.source} on ${manifest.capturedAt.slice(0,10)}.

## Start here

- **preview-reel.mp4** — A short assembled reel showing the main menu, classes, room creation with bots, match scoreboard, gameplay, and global leaderboard.
- **clips/** — ${exported.length} separate MP4 clips, 1920×1080, 16:9, H.264, 25fps, with AAC audio. Import these into your video editor.
- **screenshots/** — ${manifest.screenshots.length} PNG images: the main page, all six classes, global leaderboard, settings, server browser, bot-room setup, match scoreboards, and gameplay. Full viewport captures are 1920×1080; the leaderboard detail is an additional crop.
- **SHOT-LIST.csv** — Every clip with its duration and audio status.
- **audio/captured-game-session.wav** — Actual recorded game audio, when available.
- **audio/game-sound-effects/** — Separate game effects and ambience for editing. See ASSET-CREDITS.md for asset provenance.
- **raw/** — The full browser recording and original audio capture for making additional cuts.

## Capture notes

The footage shows the actual live app, using automated clicks and camera/gameplay inputs in private rooms with AI bots. The room-creation clip shows the real bot-fill and private-room checkboxes being enabled. The bot match is separate from public players. No leaderboard entries, kills, scores, or player counts were fabricated. Class selection includes Soldier, Hitman, Fighter, Gunner, Shotty, and Pirate. Both CubeTown FFA and Temple TDM are included.

The gameplay MP4s are short cuts rather than a full match. Original game audio is included where captured; menu clips have a silent AAC track. There is no added music, voiceover, title card, watermark, or burned-in subtitle. The capture frame rate is 25fps; animation smoothness depends on the original browser capture. Audio is captured separately from video and aligned approximately, so fine sync adjustment may be useful for a final edit.

## Suggested edit order

1. Main menu: 3–5 seconds.
2. Room creation: show the bot checkbox and Create Room action.
3. Match scoreboard: reveal the filled bot slots.
4. Class selection: use 1–2 seconds per class, or use the individual class PNGs.
5. Alternate CubeTown and Temple action cuts.
6. Finish on the global leaderboard or menu.

See capture-manifest.json for capture times, room information, file details, and any browser errors.
`;
fs.writeFileSync(path.join(root, 'README.md'), readme);
console.log(`Exported ${exported.length} clips and ${manifest.screenshots.length} screenshots.`);
