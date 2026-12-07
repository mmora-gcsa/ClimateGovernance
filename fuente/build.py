# Regenera ../index.html a partir de los archivos fuente.
# Uso (desde esta carpeta):  python3 build.py
import json, os
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(here, f), encoding='utf-8').read()
idir = json.loads(rd('idir.json'))
js = ('const GRAD={forest:""};\n' + rd('data.js') + '\n' + rd('reads.js') +
      '\nwindow.CG_IDIR=' + json.dumps(idir['idir'], ensure_ascii=False) +
      ';\nwindow.CG_NOTES=' + json.dumps(idir['notes'], ensure_ascii=False) + ';\n' + rd('app.js'))
js = js.replace('</script', '<\\/script')
out = rd('template.html').replace('/*CSS*/', rd('styles.css')).replace('/*JS*/', js)
open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html regenerado:', len(out), 'caracteres')
