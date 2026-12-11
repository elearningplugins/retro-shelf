# Builds arcade-controls.json (players, buttons, control type, joystick ways) for every arcade driver archive.org's emulation items use, from MAME 0.239's machine list: unzip https://github.com/mamedev/mame/releases/download/mame0239/mame0239lx.zip and run python3 scripts/build-arcade-controls.py mame0239.xml
import json, sys, urllib.parse, urllib.request, xml.etree.ElementTree as ET

seen = set()
cursor = None
while True:
    q = [('q', 'collection:emulation AND emulator:*'), ('fields', 'identifier,emulator'), ('count', '10000')]
    if cursor:
        q.append(('cursor', cursor))
    page = json.load(urllib.request.urlopen('https://archive.org/services/search/v1/scrape?' + urllib.parse.urlencode(q)))
    for item in page.get('items', []):
        e = item.get('emulator')
        e = e[0] if isinstance(e, list) else e
        if e:
            seen.add(e.lower())
    cursor = page.get('cursor')
    if not cursor:
        break

out = {}
for _, el in ET.iterparse(sys.argv[1], events=('end',)):
    if el.tag != 'machine':
        continue
    inp = el.find('input')
    if el.get('name') in seen and inp is not None and inp.get('coins'):
        controls = inp.findall('control')
        buttons = max([int(c.get('buttons') or 0) for c in controls] or [0])
        kind = controls[0].get('type') if controls else 'buttons'
        ways = next((c.get('ways') for c in controls if c.get('ways')), '')
        out[el.get('name')] = [int(inp.get('players') or 1), buttons, kind, ways]
    el.clear()
json.dump(out, open('arcade-controls.json', 'w'), separators=(',', ':'), sort_keys=True)
print(len(out), 'arcade drivers')
