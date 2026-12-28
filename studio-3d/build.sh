#!/bin/bash
cd "$(dirname "$0")"; mkdir -p build out
ls episodes/{ep,m}0*.js | sed 's#.*/\(.*\).js#import \1 from "./\1.js";#' > episodes/index.js
echo "export default [$(ls episodes/{ep,m}0*.js | sed 's#.*/\(.*\).js#\1#' | paste -sd,)];" >> episodes/index.js
npx esbuild entry.js --bundle --format=iife --outfile=build/bundle.js --log-level=error || exit 1
python3 - <<'P'
import base64
d='node_modules/@fontsource/';css=''
for fam,w,f,u in(('BH',400,'black-han-sans/files/black-han-sans-korean-400-normal','U+1100-11FF,U+3130-318F,U+AC00-D7A3'),('BH',400,'black-han-sans/files/black-han-sans-latin-400-normal','U+0000-00FF,U+2000-206F'),('NS',800,'noto-sans-kr/files/noto-sans-kr-korean-800-normal','U+1100-11FF,U+AC00-D7A3'),('NS',800,'noto-sans-kr/files/noto-sans-kr-latin-800-normal','U+0000-00FF,U+2000-206F')):
  css+="@font-face{font-family:%s;font-weight:%d;src:url(data:font/woff2;base64,%s);unicode-range:%s}"%(fam,w,base64.b64encode(open(d+f+'.woff2','rb').read()).decode(),u)
open('build/index.html','w').write('<!doctype html><meta charset=utf8><style>'+css+'</style><canvas id=c></canvas><script src=bundle.js></script>')
P
