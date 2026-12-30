# décors : A aplats, B facettes, C panorama illustré
import random,math,json
import numpy as np
from scipy.spatial import cKDTree
g=json.load(open('geo.json'))
pis=np.array([q for p in g['p']+g['l'] for a,b in zip(p['pts'],p['pts'][1:]) for q in [(a[0]+(b[0]-a[0])*t/6,a[1]+(b[1]-a[1])*t/6) for t in range(7)]]);KT=cKDTree(pis)
FG=[(-900,480),(-200,400),(40,366),(100,368),(200,310),(330,230),(440,175),(555,205),(700,158),(812,116),(900,108),(970,140),(1040,170),(1122,138),(1200,220),(1262,292),(1330,288),(1395,276),(1480,300),(1560,300),(1675,278),(1760,300),(1880,380),(2900,500)]
f=lambda v:f'{v:.0f}'
def P(a,z=True): return 'M'+' '.join(f'{f(x)} {f(y)}' for x,y in a)+('Z' if z else '')
def el(d,fill,op=None): return f'<path d="{d}" style="fill:{fill}{";opacity:"+str(op) if op else ""}"/>'
def yat(R,x):
    for (a,b),(c,d) in zip(R,R[1:]):
        if a<=x<=c: return b+(d-b)*(x-a)/(c-a or 1)
    return R[-1][1]
def crete(pics,seed,j=7,pas=26):
    # ligne de crête dentelée passant par les sommets et cols donnés
    r=random.Random(seed);o=[]
    for (a,b),(c,d) in zip(pics,pics[1:]):
        n=max(2,int(abs(c-a)/pas));o.append((a,b))
        for k in range(1,n):
            t=k/n;o.append((a+(c-a)*t+r.uniform(-5,5),b+(d-b)*t**(1.12 if d>b else .9)+r.uniform(-j,j)))
    return o+[pics[-1]]
def nappe(R,b=1500): return P(R+[(R[-1][0],b),(R[0][0],b)])
def arete(x,y,L,r,dx=0,amp=16):
    # arête descendante en zigzag
    o=[(x,y)];h=0;d=0;s=r.choice((-1,1))
    while h<L:
        k=r.uniform(12,62);h+=k;s=-s if r.random()<.78 else s;d+=s*r.uniform(.15,1)*amp*min(1,h/70)*(k/38);d*=.8;o.append((x+dx*h/L+d,y+h))
    return o
def faces(R,pics,seed,L=620,k=1.):
    # faces à l'ombre : à droite de chaque arête, soleil à gauche
    r=random.Random(seed);S=[];D=[];C=[]
    for i,(x,y) in enumerate(pics):
        if 0<i<len(pics)-1 and y<pics[i-1][1] and y<pics[i+1][1]:
            col=pics[i+1];A=arete(x,y,L,r,dx=r.uniform(-30,10))
            dr=[q for q in R if x<q[0]<=col[0]];B=arete(col[0],col[1],max(40,L-(col[1]-y)),r,dx=r.uniform(-60,-15))
            S.append(P([(x,y)]+dr+B[1:]+A[:0:-1]))
            # nervures de la face éclairée et de la face à l'ombre
            for side,n in((-1,3),(1,3)):
                w=(x-pics[i-1][0]) if side<0 else (col[0]-x)
                for m in range(1,n+1):
                    u=x+side*w*(m/(n+1)+r.uniform(-.06,.06));v=yat(R,u)
                    if side<0:
                        v+=r.uniform(6,22);h=r.uniform(60,150)*k;e=arete(u,v,h,r,dx=-r.uniform(5,35),amp=9);D.append(P(e+[(a+r.uniform(13,24)*math.sin(math.pi*t/(len(e)-1)),b+r.uniform(0,8)) for t,(a,b) in list(enumerate(e))[::-1][1:-1]]))
                    else:
                        v+=r.uniform(8,24);h=r.uniform(60,140)*k;e=arete(u,v,h,r,dx=r.uniform(5,35),amp=9);C.append(P(e+[(a-r.uniform(11,19)*math.sin(math.pi*t/(len(e)-1)),b+r.uniform(0,8)) for t,(a,b) in list(enumerate(e))[::-1][1:-1]]))
    return S,D,C
LOIN=[(-900,170),(-700,40),(-560,120),(-380,-20),(-200,90),(-60,10),(60,100),(210,-50),(350,60),(470,-10),(590,70),(740,-70),(880,40),(1010,-30),(1120,60),(1270,-80),(1420,50),(1560,0),(1690,90),(1850,-20),(2010,80),(2200,-10),(2400,100),(2900,60)]
PRES=[(-900,230),(-640,110),(-470,220),(-290,70),(-100,210),(110,40),(250,170),(390,20),(520,130),(640,35),(760,110),(900,-10),(1030,100),(1190,-45),(1330,150),(1460,70),(1580,190),(1720,60),(1870,200),(2060,90),(2260,220),(2500,110),(2900,220)]
defs=lambda a,b,c:f'<defs><linearGradient id="ci" gradientUnits="userSpaceOnUse" x1="0" y1="-700" x2="0" y2="230"><stop offset="0" stop-color="{a}"/><stop offset=".6" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></linearGradient></defs><rect x="-3000" y="-3000" width="8000" height="4500" fill="url(#ci)"/>'
sol='<rect x="-3000" y="900" width="8000" height="4000" fill="#fff"/>'
LACS=''.join(f'<ellipse cx="{a}" cy="{b}" rx="{c}" ry="{d}" fill="#8fdcea"/>' for a,b,c,d in((558,292,16,5),(757,497,19,7),(87,356,14,5),(1518,411,7,3)))
HF=[(-900,480)]+[q for q in crete(FG,5,0,40)[1:]]
def A():
    L=crete(LOIN,1,5);R=crete(PRES,2,5);M=crete([(-900,300),(-560,190),(-330,290),(-20,170),(190,280),(330,130),(450,205),(585,110),(760,200),(985,60),(1110,170),(1290,110),(1420,250),(1610,150),(1800,270),(1980,170),(2300,280),(2900,200)],3,5)
    return defs('#bcd9ee','#dcebf5','#f4f9fc')+el(nappe(L),'#d3e3ee')+el(nappe(R),'#b9d0e0')+el(nappe(M),'#9dbacd')+sol+el(nappe(FG),'#fff')+LACS
def B(sky=('#a9cfec','#d3e7f5','#f3f9fd')):
    L=crete(LOIN,1,5);R=crete(PRES,2,7);S1,D1,C1=faces(L,LOIN,11,420,.8);S,D,C=faces(R,PRES,12)
    return defs(*sky)+el(nappe(L),'#eaf2f8')+el(''.join(S1),'#d3e2ed')+el(''.join(D1),'#dde9f1')+el(nappe(R),'#fbfdff')+el(''.join(S),'#aec5d6')+el(''.join(D),'#c9d9e5')+el(''.join(C),'#8fabc0')+sol+el(nappe(FG),'#fff')+LACS
def Cc():
    r=random.Random(4);o=B(('#8fc3ea','#c6e1f4','#f6fbfe')).replace(el(nappe(FG),'#fff')+LACS,'')
    nu=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="#fff" opacity=".75"/>' for X,Y in((-80,-150),(520,-210),(1080,-190),(1640,-140),(2150,-200)) for x,y,w,h in((X,Y,95,15),(X-35,Y-13,48,17),(X+28,Y-17,58,22),(X+75,Y-5,45,13)))
    o=o.replace(sol,'').replace('fill="url(#ci)"/>','fill="url(#ci)"/>'+nu,1)
    # replis très pâles du premier plan
    pl=''
    for x,y in((200,312),(440,177),(700,160),(812,118),(900,110),(1122,140),(1395,278),(1675,280),(330,232),(1560,302)):
        a=arete(x,y,r.uniform(230,330),r,dx=r.uniform(-50,20),amp=20);n=len(a);b=[(u+(r.uniform(60,95))*math.sin(math.pi*min(1,(k+.6)/n)),v+10) for k,(u,v) in enumerate(a)][::-1]
        b=[(u,max(v,yat(FG,u)+4)) for u,v in b];pl+=P(a+b[:-1])
    sap=''
    for _ in range(5200):
        x=r.uniform(-350,2150);y=440+r.random()**1.5*620
        lim=yat(FG,max(-900,min(2900,x)))+170+60*math.sin(x/140)
        if y<lim or KT.query((x,y))[0]<15 or r.random()>min(1,(y-lim)/150+.12)*.34*min(1,max(0,(1060-y)/260)): continue
        h=r.uniform(9,15);w=h*.36;sap+=f'M{x:.0f} {y-h:.0f}L{x+w:.0f} {y:.0f}H{x-w:.0f}Z'
    return o+sol+el(nappe(FG),'#fff')+el(pl,'#eef5fa')+el(sap,'#c6d9d2')+LACS
def final():
    # B + nuages de C ; crêtes prolongées en miroir pour les grands écrans
    global LOIN,PRES,FG
    mir=lambda R:[(-1800-x,y) for x,y in R[::-1] if -900<x<=1200]+R+[(5800-x,y) for x,y in R[::-1] if 800<=x<2900]
    LOIN=mir(LOIN);PRES=mir(PRES);FG=[(-3000,900)]+FG+[(5000,900)]
    nu=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="#fff" opacity=".8"/>' for X,Y in((-620,-190),(-80,-150),(520,-210),(1080,-190),(1640,-140),(2150,-200),(2700,-160)) for x,y,w,h in((X,Y,95,15),(X-35,Y-13,48,17),(X+28,Y-17,58,22),(X+75,Y-5,45,13)))
    o=B()
    # ciel : jour en clair, bleu nuit en sombre ; montagnes identiques
    for j,n in(('#a9cfec','#0b1830'),('#d3e7f5','#1b3355'),('#f3f9fd','#3f6189')):
        k=f'stop-color="{j}"';assert o.count(k)==1;o=o.replace(k,f'style="stop-color:light-dark({j},{n})"')
    return o.replace('fill="url(#ci)"/>','fill="url(#ci)"/><g class="nu">'+nu+'</g>',1)
if __name__=='__main__':
    o=final();json.dump(dict(F=o),open('decor.json','w'));print(len(o))
