import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function build(watch = false) {
  const outdir = path.join(root, 'dist'); fs.mkdirSync(outdir, { recursive: true });
  fs.cpSync(path.join(root, 'public'), outdir, { recursive: true });
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
    .replace('/src/main.js', '/assets/app.js')
    .replace('</head>', '  <link rel="stylesheet" href="/assets/app.css" />\n  </head>');
  fs.writeFileSync(path.join(outdir, 'index.html'), html);
  const options = { absWorkingDir: root, entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: 'es2022', outfile: path.join(outdir, 'assets/app.js'), external: ['/assets/*'], minify: !watch, sourcemap: watch, logLevel: 'info' };
  if (watch) { const context = await esbuild.context(options); await context.rebuild(); await context.watch(); return context; }
  await esbuild.build(options);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await build();
