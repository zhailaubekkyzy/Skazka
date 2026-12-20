import sys,glob
from PIL import Image,ImageDraw
out_=sys.argv[1]; fs=sys.argv[2:]; W=360;H=640
ims=[Image.open(f).resize((W,H)) for f in fs]
out=Image.new('RGB',(W*4,H*((len(ims)+3)//4)),'white')
for i,im in enumerate(ims):
  out.paste(im,((i%4)*W,(i//4)*H)); ImageDraw.Draw(out).text(((i%4)*W+5,(i//4)*H+5),fs[i].split('/')[-1],fill='red')
out.save(out_)
