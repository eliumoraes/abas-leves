"""Optional artwork regeneration with Pillow."""
from PIL import Image, ImageDraw
from pathlib import Path
folder = Path(__file__).resolve().parents[1] / 'extension/icons'
im = Image.new('RGBA', (512,512))
d = ImageDraw.Draw(im)
d.rounded_rectangle((0,0,511,511),112,'#00645f')
d.rounded_rectangle((64,112,448,414),50,'#ffffff')
d.rectangle((64,184,448,205),'#00645f')
d.ellipse((112,139,138,165),'#00645f')
d.ellipse((177,220,349,392),'#00645f')
d.ellipse((234,201,367,335),'white')
for n in (16,32,48,128):
    im.resize((n,n),Image.Resampling.LANCZOS).save(folder / f'{n}.png')
