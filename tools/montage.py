import sys; from PIL import Image
out,h,*fs=sys.argv[1:]; h=int(h); ims=[Image.open(f).convert('RGB') for f in fs]; ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]
m=Image.new('RGB',(sum(i.width+6 for i in ims),h),'#333'); x=0
for i in ims: m.paste(i,(x,0)); x+=i.width+6
m.save(out)
