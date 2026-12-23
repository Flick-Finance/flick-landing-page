# Packs the frames into public/landing/3d-*.webp. Run: python sheets.py out ../../public/landing
import sys,os
from PIL import Image
out,dst=sys.argv[1:3]
for n in 'swap bell cash hourglass plane landed pin pot phone basket bag flip'.split():
    fr=[Image.open(f'{out}/{n}-{i:02d}.png').convert('RGBA') for i in range(16)]
    o=Image.new('RGBA',(1600,1600))
    for i,f in enumerate(fr): 
        b=f.getbbox(); 
        if b[0]<1 or b[1]<1 or b[2]>399 or b[3]>399: print('clipped',n,i,b)
        o.paste(f,(i%4*400,i//4*400))
    p=f'{dst}/3d-{n}.webp'; o.save(p,quality=80,alpha_quality=85,method=6); print(n,os.path.getsize(p)//1024,'KB')
f=Image.open(f'{out}/cross-07.png').convert('RGBA'); f=f.crop(f.getbbox()); f.save(f'{dst}/3d-cross.webp',quality=88); print('cross',f.size,os.path.getsize(f'{dst}/3d-cross.webp')//1024,'KB')
f=Image.open(f'{out}/flat-00.png').convert('RGBA'); f=f.crop(f.getbbox()); f.save(f'{dst}/3d-flat.webp',quality=88)
o=Image.new('RGBA',(1280,320))
for i in range(4): o.paste(Image.open(f'{out}/cookie-0{i}.png').convert('RGBA'),(i*320,0))
o.save(f'{dst}/3d-cookie.webp',quality=82,method=6)
