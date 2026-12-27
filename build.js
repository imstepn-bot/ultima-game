import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
await build({entryPoints:['client.jsx'],outdir:'dist',bundle:true,jsx:'automatic',minify:true,loader:{'.woff2':'file'},define:{'process.env.NODE_ENV':'"production"'}})
writeFileSync('dist/index.html','<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ultima Card Game</title><link rel="stylesheet" href="/client.css"><body><div id="game"></div><script src="/client.js"></script></body></html>')
