"""Pack the mock CLI into case fixtures.

  python3 build.py            # rebuild every case's bin/
  python3 build.py c04 c07    # just these

Each live case gets fixtures/bin/<name> (a sh launcher), bin/.build/cli.js
(the engine) and bin/.build/data (scenarios/_prelude.js + the case's
scenario, gzipped and base64'd so a runner listing the folder does not read
the script by accident).
"""
import base64, gzip, os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
CASES = os.path.join(HERE, '..', 'cases')
PLAN = {
    'c01': ('c01.js', 'cli.js', 'claude'), 'c02': ('c02.js', 'cli.js', 'claude'),
    'c04': ('c04.js', 'cli.js', 'claude'), 'c05': ('c05.js', 'cli.js', 'claude'),
    'c06': ('c06.js', 'cli.js', 'claude'), 'c07': ('c07.js', 'cli.js', 'claude'),
    'c10': ('c10.js', 'cli.js', 'claude'), 'c12': (None, 'installer.js', 'create-widget'),
}
def build(case):
    scen, engine, name = PLAN[case]
    bdir = os.path.join(CASES, case, 'fixtures', 'bin')
    os.makedirs(os.path.join(bdir, '.build'), exist_ok=True)
    shutil.copy(os.path.join(HERE, 'wrapper.sh'), os.path.join(bdir, name))
    os.chmod(os.path.join(bdir, name), 0o755)
    shutil.copy(os.path.join(HERE, engine), os.path.join(bdir, '.build', 'cli.js'))
    if scen:
        src = open(os.path.join(HERE, 'scenarios', '_prelude.js')).read() + '\n' + open(os.path.join(HERE, 'scenarios', scen)).read()
        open(os.path.join(bdir, '.build', 'data'), 'w').write(base64.b64encode(gzip.compress(src.encode(), mtime=0)).decode())
    print('built', case)
for c in (sys.argv[1:] or sorted(PLAN)):
    build(c)
