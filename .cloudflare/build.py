"""Cloudflare Pages build command: python3 .cloudflare/build.py, output: dist."""
import shutil
from pathlib import Path
from urllib.parse import quote

origin = 'https://tariknian-bit.github.io/tk-creative-universe/'
out = Path('dist')
out.mkdir(exist_ok=False)
rules = []
for name in ('index.html', 'favicon.svg', 'favicon.png', 'google551b884d5bba0aaa.html', 'robots.txt', 'sitemap.xml', 'Space.webp', 'desk.jpg', 'morning.webp', 'daylight.js', 'fonts', 'intro', 'work', 'downloads'):
    root = Path(name)
    for file in sorted(root.rglob('*')) if root.is_dir() else [root]:
        if file.is_dir() or file.name.startswith('.'):
            continue
        if file.stat().st_size > 25 * 1024**2:
            if file.suffix not in ('.mp4', '.pdf'):
                raise ValueError(file)
            url = quote(file.as_posix())
            rules.append(f'/{url} {origin}{url} 302')
            continue
        target = out / file
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, target)
(out / '_redirects').write_text('\n'.join(rules) + '\n')
print(f'{len(rules)} large assets served by GitHub Pages')
