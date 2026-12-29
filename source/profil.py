# profil continu : où faut-il pousser ? tolère 15 m d'écart latéral entre tracé et piste damée
from rel import *
import pickle
from cale import *
for f,k in json.load(open('nv.json')): charge(f,*k)
def ech(P,st=10):
    a=dens(P,1);L=[0]
    for u,v in zip(a,a[1:]):L.append(L[-1]+math.dist(u,v))
    T_=L[-1];n=max(2,int(T_/st)+1);L=np.array(L);A=np.array(a);s=np.linspace(0,T_,n)
    return np.c_[np.interp(s,L,A[:,0]),np.interp(s,L,A[:,1])],T_/(n-1)
OF=np.arange(-15,16,5)
def ligne(P):
    Q,st=ech(P);n=len(Q);d=np.gradient(Q,axis=0);d/=np.hypot(*d.T)[:,None]+1e-9;N=np.c_[-d[:,1],d[:,0]]
    Z=np.array([[alt(Q[i]+o*N[i]) for o in OF] for i in range(n)],float)
    # chemin latéral qui remonte le moins
    c=abs(OF)*.004;bk=[]
    for i in range(1,n):
        M=c[:,None]+np.maximum(Z[i][None,:]-Z[i-1][:,None],0)*3+np.abs(OF[:,None]-OF[None,:])*.05+np.where(np.abs(OF[:,None]-OF[None,:])>5,9,0)
        bk.append(M.argmin(0));c=M.min(0)+abs(OF)*.004
    j=int(c.argmin());r=[j]
    for b in bk[::-1]: j=b[j];r.append(j)
    r=r[::-1];return np.array([Z[i][r[i]] for i in range(n)]),Z[:,3],st
def glisse(z,st,h0=.5,mu=.045,cap=3.):
    h=h0;pous=mont=0;seg=[];deb=None
    for i,(a,b) in enumerate(zip(z,z[1:])):
        h+=a-b-mu*st
        if h<0:
            pous+=st;mont+=max(0,b-a);h=0
            if deb is None: deb=i
        elif deb is not None and h>.6: seg.append((deb*st,i*st));deb=None
        h=min(h,cap)
    if deb is not None: seg.append((deb*st,(len(z)-1)*st))
    return pous,mont,seg
def rise(z):
    m=z[0];r=0
    for v in z: m=min(m,v);r=max(r,v-m)
    return r
if __name__=='__main__':
    R=pickle.load(open('lien.pkl','rb'));o=[]
    for i,(N,E) in R.items():
        for a,b,e in zip(N,N[1:],E):
            if not e or cp0(e[0])<15 if False else (not e or sum(math.dist(x,y) for x,y in zip(e[0],e[0][1:]))<15): continue
            z,zc,st=ligne(e[0]);p,m,s=glisse(z,st);o.append((i,a[0],b[0],round(st*(len(z)-1)),round(z[0]-z[-1]),round(rise(z),1),round(rise(zc),1),round(p),round(m,1),[(round(x),round(y)) for x,y in s]))
    pickle.dump(o,open('profil.pkl','wb'));print(len(o),'tronçons,',round(sum(x[3] for x in o)/1000),'km')
    print('trace nœuds | long dénivelé | remontée max (optimisée, axe) | poussée m, dont montée | zones')
    for x in sorted(o,key=lambda x:-x[8]-x[7]/40):
        if x[7]>=30 or x[5]>=2: print(x[0],G['p'][x[0]]['n'] or '~'+G['p'][x[0]].get('q',''),x[1],x[2],'|',x[3],x[4],'|',x[5],x[6],'|',x[7],x[8],'|',x[9])
