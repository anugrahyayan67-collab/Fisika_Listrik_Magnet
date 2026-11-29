# Menulis src/scenes/index.ts dan scripts/scene-files.ts dari src/script.ts.
# Adegan yang berkasnya belum ada dipetakan ke Stub.  python3 scripts/gen-index.py
import json, os
s = open('src/script.ts').read()
b = s.index('= [', s.index('export const SCRIPT')) + 2
ids = [x['id'] for x in json.loads(s[b:s.rindex(']') + 1])]
NAME = {'ev': 'EV', 'microR': 'MicroR', 'conductorE': 'ConductorE'}
names = {i: NAME.get(i, i[0].upper() + i[1:]) for i in ids}
have = [i for i in ids if os.path.exists(f'src/scenes/{names[i]}.tsx')]
imp = '\n'.join(f"import {{{names[i]}}} from './{names[i]}';" for i in have)
body = '\n'.join(f"  {i}: {names[i] if i in have else 'Stub'}," for i in ids)
open('src/scenes/index.ts', 'w').write(f"""import type React from 'react';
{imp}
{"import {Stub} from './Stub';" if len(have) < len(ids) else ''}

// Pemetaan id adegan di naskah → komponen visual (ditulis scripts/gen-index.py; Stub = belum dibuat).
export const SCENES: Record<string, React.FC> = {{
{body}
}};
""")
open('scripts/scene-files.ts', 'w').write("// id adegan → nama berkas komponen (untuk scripts/check-cues.ts)\nexport const SCENES_FILE: Record<string, string> = {\n" + '\n'.join(f"  {i}: '{names[i]}'," for i in ids) + "\n};\n")
print(len(ids), 'adegan; sudah ada:', have)
