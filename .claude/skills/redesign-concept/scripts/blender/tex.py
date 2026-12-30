from PIL import Image,ImageDraw,ImageFont
import random,math,os,sys
random.seed(4)
# Запускать из корня репозитория: python3 …/tex.py <папка>
R='public/redesign/medpolyana/'; T=os.path.join(sys.argv[1],'tex'); os.makedirs(T,exist_ok=True)
logo=Image.open(R+'logo.png').convert('RGBA'); bee=Image.open(R+'bee.png').convert('RGBA')
def paper(w,h):
    im=Image.new('RGB',(w,h),'#efe6d3'); d=ImageDraw.Draw(im,'RGBA')
    for _ in range(w*h//150):
        x,y=random.random()*w,random.random()*h; c=(120,85,45,random.randint(8,30)) if random.random()>.5 else (255,255,255,50)
        d.line([x,y,x+random.uniform(-9,9),y+random.uniform(-3,3)],fill=c,width=1)
    return im
F='/System/Library/Fonts/Supplemental/Georgia '
def f(s,k='Bold'): return ImageFont.truetype(F+k+'.ttf',s)
INK='#38231f'
L={'lipovyy':('липовый','мёд'),'lugovoy':('луговой','мёд'),'tsvetochnyy':('цветочный','мёд'),'grechishnyy':('гречишный','мёд'),'tayozhnyy':('таёжный','мёд'),'raznotravye':('мёд','разнотравье'),'mini-soty':('мёд','в сотах')}
for k,(a,b) in L.items():
    S=1400; im=paper(S,S); d=ImageDraw.Draw(im)
    d.ellipse([12,12,S-12,S-12],outline=INK,width=10)
    n=48
    for i in range(n):
        t=i/n*2*math.pi; x=S/2+math.cos(t)*640; y=S/2+math.sin(t)*640; r=27
        s=math.degrees(t); d.arc([x-r,y-r,x+r,y+r],s-130,s+140,fill=INK,width=11); d.ellipse([x-8,y-8,x+8,y+8],fill=INK)
    d.ellipse([110,110,S-110,S-110],outline=INK,width=6)
    d.text((S/2,235),'Семейная пасека',font=f(58,'Italic'),fill=INK,anchor='mm')
    lw=620; lg=logo.resize((lw,int(lw*logo.height/logo.width)),Image.LANCZOS); im.paste(lg,((S-lw)//2,300),lg)
    for t,y,s in(('Башкирский',735,128),(a,880,136),(b,1020,136)): d.text((S/2,y),t,font=f(104 if t=='разнотравье' else s,'Bold Italic'),fill=INK,anchor='mm')
    d.text((S/2,1160),'Караидельский район',font=f(48,'Italic'),fill=INK,anchor='mm')
    im.save(f'{T}/label-{k}.png')
s=paper(200,1000); d=ImageDraw.Draw(s); d.rectangle([0,0,13,1000],fill='#2b1d18'); d.rectangle([186,0,200,1000],fill='#2b1d18'); s.save(T+'/strip.png')
h=paper(700,700); d=ImageDraw.Draw(h); P=[(350+math.cos(math.pi/6+i*math.pi/3)*332,350+math.sin(math.pi/6+i*math.pi/3)*332) for i in range(6)]; d.line(P+P[:2],fill='#2b1d18',width=44,joint='curve')
bee.thumbnail((370,370)); h.paste(bee,(350-bee.width//2,350-bee.height//2),bee); h.save(T+'/hex.png')
