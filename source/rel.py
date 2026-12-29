import glob,os,json,math,numpy as np
from PIL import Image
from cale import LA0,LO0,KX,KY
Tl={}
def charge(f,x,y):
    im=Image.open(f);a=np.asarray(im.convert('RGB')).astype(float);Tl[x,y]=(a[194:706,44:556,0]*256+a[194:706,44:556,1]+a[194:706,44:556,2]/256-32768)
def alt(q):
    lo=LO0+q[0]/KX;la=LA0+q[1]/KY;n=2**14;r=math.radians(la);X=(lo+180)/360*n*512-.5;Y=(1-math.asinh(math.tan(r))/math.pi)/2*n*512-.5
    x0,y0=int(X),int(Y);fx,fy=X-x0,Y-y0;s=0
    for i,wx in((0,1-fx),(1,fx)):
        for j,wy in((0,1-fy),(1,fy)):
            t=Tl.get(((x0+i)//512,(y0+j)//512))
            if t is None: return None
            s+=wx*wy*t[(y0+j)%512,(x0+i)%512]
    return s
S=['5pxs4i','17bifm','so8348','746s15','35f70q','69i5g4','7xpw5h','4jb54b','lv05ko','ozmn2w','11rg1u','1numot','rz2xth','s7ndza','uq31vd']
K=[(8495,5918),(8492,5917),(8492,5918),(8493,5917),(8493,5918),(8493,5919),(8493,5920),(8494,5917),(8494,5921),(8494,5922),(8495,5919),(8495,5920),(8495,5921),(8495,5922),(8496,5919)]
D0=glob.glob('/tmp/claude-tool-results/*/')[0]
for a,k in zip(S,K): charge(glob.glob(D0+f'*-{a}-*.png')[0],*k)
nv=[f for f in sorted(glob.glob(D0+'*.png'),key=lambda f:(os.path.basename(f).split('-')[4],os.path.getmtime(f))) if not any(f'-{a}-' in f for a in S)]
