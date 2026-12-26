import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + readdirSync(process.env.MAKEFUN_INPUT_DIR)[0].slice(0, -2) + 'out', readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + readdirSync(process.env.MAKEFUN_INPUT_DIR)[0], 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
