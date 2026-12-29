# données de position : tracés réels (mètres locaux) + position correspondante sur le plan
import json,pickle
from lien2 import *
R=pickle.load(open('lien.pkl','rb'))
def dp(a,e=3.5):
    if len(a)<3: return a
    (x0,y0),(x1,y1)=a[0][:2],a[-1][:2];L=math.hypot(x1-x0,y1-y0) or 1e-9;b=(0,0)
    for k in range(1,len(a)-1):
        x,y=a[k][:2];t=max(0,min(1,((x-x0)*(x1-x0)+(y-y0)*(y1-y0))/L/L));d=math.hypot(x0+t*(x1-x0)-x,y0+t*(y1-y0)-y)
        if d>b[0]: b=(d,k)
    return dp(a[:b[1]+1],e)[:-1]+dp(a[b[1]:],e) if b[0]>e else [a[0],a[-1]]
T=[]
for i,(N,E) in R.items():
    o=[]
    for a,b,e in zip(N,N[1:],E):
        P=e[0] if e else [a[2],b[2]];L=cp(P) or 1;c=0;q=[(P[0][0],P[0][1],a[1])]
        for u,v in zip(P,P[1:]): c+=math.dist(u,v);q.append((v[0],v[1],a[1]+(b[1]-a[1])*c/L))
        q=dp(q);o+=q if not o else q[1:]
    if i==86: # Caribou : la fin réelle du tracé n'est pas connue
        f_=lambda x:x[0]; m=max(z[2] for z in o);o=[(x,y,z*.7) for x,y,z in o]
    T.append([i,[v for x,y,z in o for v in(round(x),round(y),round(z,1))]])
# tracés 51 et 96 : affichés, sans itinéraire
for i,k in((51,72),(96,21)):
    p=G['p'][i];P=W[k]['a'][:1+min(range(len(W[k]['a'])),key=lambda j:math.dist(W[k]['a'][j],en(137)))] if k==21 else W[k]['a'];L=cp(P);S=sum(math.dist(u,v) for u,v in zip(p['pts'],p['pts'][1:]))
    if math.dist(f(np.array([p['pts'][0]]))[0],P[0])>math.dist(f(np.array([p['pts'][-1]]))[0],P[0]): sg=(S,-S)
    else: sg=(0,S)
    c=0;o=[(P[0][0],P[0][1],sg[0])]
    for u,v in zip(P,P[1:]): c+=math.dist(u,v);o.append((v[0],v[1],sg[0]+sg[1]*c/L))
    T.append([i,[v for x,y,z in dp(o) for v in(round(x),round(y),round(z,1))]])
Lf=[[k,[round(v) for q in LG[l['n']] for v in q]] for k,l in enumerate(G['l'])]
# pistes réelles absentes du plan
X=[]
pt=[]
for i,o in T:
    q=[(o[k],o[k+1]) for k in range(0,len(o),3)];pt+=dens(q,6) if len(q)>1 else q
K=cKDTree(np.array(pt));tot=0
for k,w in enumerate(W):
    if w['a'][0][1]<-5000: continue
    a=D[k];far=K.query(a)[0]>28;run=[]
    for j in range(len(a)+1):
        if j<len(a) and far[j]: run.append(tuple(a[j]))
        else:
            if len(run)>5: X.append([w['n'] if k not in(184,) else 'Sibières',[round(v) for q in dp(run,5) for v in q]]);tot+=len(run)*6
            run=[]
J=dict(o=[LA0,LO0,round(KX,2),KY],p=T,l=Lf,x=X)
json.dump(J,open('reel.json','w'),ensure_ascii=False,separators=(',',':'))
print('traces',len(T),'sans tracé réel',[f"{i} {p['n'] or p.get('q')}" for i,p in enumerate(G['p']) if i not in {t[0] for t in T}])
print('hors plan',[(n,len(a)//2,round(cp(list(zip(a[::2],a[1::2]))))) for n,a in X]);import os;print(os.path.getsize('reel.json'))
for i,o in T:
    z=o[2::3]
    if any(b<a-.05 for a,b in zip(z,z[1:])) and i not in(51,96): print('non croissant',i)
