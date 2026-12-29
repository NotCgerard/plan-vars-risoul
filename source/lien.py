# trace du plan -> tracés OpenStreetMap (numéro dans cale.W), saisi à la main
from cale import *
import heapq,pickle
from scipy.spatial import cKDTree
M={0:[35,9,176],1:[174,9],2:[149,7,38,37,9,176],3:[150],4:[112],5:[3,4],6:[5,155],7:[63],8:[6,9,176],9:[21,8,163],10:[44],11:[216,43,195],13:[160,161],14:[161],15:[43,195],16:[13],17:[59],18:[64,146,24],19:[64],20:[131,24,195],
21:[10,9],22:[97,98,99,27],23:[40],24:[41,208],25:[28,187],26:[225,12],27:[90],28:[31,46,45],29:[142,186,0,144],30:[88,89],31:[0,144,1,193],32:[30,1,49],33:[57,2],34:[2],35:[48],36:[143],37:[33],38:[51,52],40:[51],
41:[61],42:[177,167,166,14,55,17],43:[16],44:[14],45:[70,86],46:[69],47:[95],48:[77],49:[130],50:[74],51:[72],52:[84],53:[222,119,83],54:[190,25,109],55:[19,171,180],56:[82],57:[65],58:[67,110],59:[67],60:[68],61:[120,79],62:[16,15,81],63:[121],64:[58,79],
65:[58],66:[109,94,29,19],67:[75,157,76,18],68:[47],69:[164],70:[28,209],71:[212],72:[23],73:[211,8,38,37,163,9,176,162,165],74:[22,44],76:[214,42,22],77:[213,140,139],78:[214,42],79:[28,163],80:[9,176],81:[169],82:[200],83:[27,12],84:[73,59,13],85:[91],87:[131,50,173],88:[113],89:[11],
90:[142,186,2,1],91:[92],92:[138,136,135,137,122,54],94:[122,158],95:[177,167,60,133,134,115],97:[139,134],98:[140,139,115,114,189,141,106],99:[123],100:[153,152],101:[53,159],102:[106],103:[177,167,166,105,106,26],104:[126,26],105:[32],106:[151],107:[16,20,81,78,26],
108:[81,20,80,180],109:[71,96],110:[66,18],111:[18,224,96,117,116,111,188,223],112:[56,157,156],113:[18,19],114:[217,83],115:[18],116:[87],117:[42,214],118:[215],120:[187,206,207,147,12],121:[13],122:[59],123:[158,122],124:[213]}
def posn(p,s):
    a=p['pts'];c=0
    for u,v in zip(a,a[1:]):
        L=math.dist(u,v)
        if L and s<=c+L+1e-6: t=max(0,(s-c)/L);return (u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t)
        c+=L
    return tuple(a[-1])
f=RBFInterpolator(src,np.array(dst),kernel='thin_plate_spline',smoothing=5)
D={k:np.array(dens(w['a'],6)) for k,w in enumerate(W)}
U={i:cKDTree(np.concatenate([D[k] for k in v])) for i,v in M.items()}
inc={}
for i,p in enumerate(G['p']):
    for n,s in p.get('r',[]):
        if n[0]!='@': inc.setdefault(n,set()).add(i)
def reel(i,n,s,extra=()):
    C=U[i].data;c=np.zeros(len(C));dd={}
    for j in inc[n]-{i}:
        if j in M: d=U[j].query(C)[0];dd[j]=d;c+=np.minimum(d,300)*(1 if len(M[j])<4 else .6)
    if n in anc: c+=np.minimum(np.hypot(*(C-np.mean(anc[n],0)).T),600)*1.0
    c+=.06*np.hypot(*(C-f(np.array([posn(G['p'][i],s)]))[0]).T)
    b=int(np.argmin(c));return C[b],{j:round(float(d[b])) for j,d in dd.items()},round(float(math.dist(C[b],np.mean(anc[n],0)))) if n in anc else None
def chemin(i,u,v):
    P=U[i].data;own=np.concatenate([[k]*len(D[k]) for k in M[i]]);o=np.concatenate([np.arange(len(D[k])) for k in M[i]])
    s=U[i].query(u)[1];t=U[i].query(v)[1];H=[(0,s)];B={s:0};pr={}
    while H:
        d,x=heapq.heappop(H)
        if x==t:break
        if d>B[x]:continue
        for y in U[i].query_ball_point(P[x],30):
            if y==x: continue
            L=math.dist(P[x],P[y]);same=own[x]==own[y]
            if same and abs(o[x]-o[y])!=1: continue
            z=d+(L*(1 if o[y]>o[x] else 1.15) if same else L*3+1)
            if z<B.get(y,1e9):B[y]=z;pr[y]=x;heapq.heappush(H,(z,y))
    if t not in B:return None
    r=[t]
    while r[-1]!=s:r.append(pr[r[-1]])
    r.reverse();up=0;tot=1e-6
    for a,b in zip(r,r[1:]):
        if own[a]==own[b]:
            L=math.dist(P[a],P[b]);tot+=L;up+=L*(o[b]<o[a])
    return [tuple(P[k]) for k in r],up/tot,[int(own[k]) for k in r]
def tout():
    R={}
    for i in M:
        r=[x for x in G['p'][i].get('r',[]) if x[0][0]!='@']
        if not r:continue
        N=[(n,s)+reel(i,n,s) for n,s in r];E=[]
        for a,b in zip(N,N[1:]): E.append(chemin(i,a[2],b[2]))
        R[i]=(N,E)
    return R
if __name__=='__main__':
    R=tout();pickle.dump(R,open('lien.pkl','wb'))
    for i,(N,E) in R.items():
        p=G['p'][i];print(i,p['n'] or '~'+p.get('q','')[:30])
        for a in N:
            bad={j:d for j,d in a[3].items() if d>35}
            if bad or (a[4] or 0)>90: print('    nœud',a[0],'loin de',{f"{j} {G['p'][j]['n']}":d for j,d in bad.items()},'remontée',a[4])
        for a,b,e in zip(N,N[1:],E):
            if not e: print('    XX pas de chemin',a[0],b[0]);continue
            L=sum(math.dist(x,y) for x,y in zip(e[0],e[0][1:]))
            if e[1]>.3 and L>40 or L<12: print('    ->',a[0],b[0],round(L),'m contre-sens %.2f'%e[1])
