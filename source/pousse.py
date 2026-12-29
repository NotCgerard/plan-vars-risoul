# zones où il faut pousser -> avertissements dans les étapes, en position sur le plan
from profil import *
R=pickle.load(open('lien.pkl','rb'));o={}
ARR={(67,'R8T'),(73,'TT'),(29,'FT')};DEP={(31,'FT'),(114,'HP'),(37,'VT'),(2,'CC')}
for i,(N,E) in R.items():
    for a,b,e in zip(N,N[1:],E):
        if not e: continue
        L=sum(math.dist(x,y) for x,y in zip(e[0],e[0][1:]))
        if L<25: continue
        z,_,st=ligne(e[0]);T_=st*(len(z)-1)
        for x,y in glisse(z,st)[2]:
            k=z[int(round(x/st)):int(round(y/st))+1];m=float(np.maximum(np.diff(k),0).sum());l=y-x
            if m<2 and l<45: continue
            s=lambda v:round(a[1]+(b[1]-a[1])*v/T_,1)
            q='A' if (i,b[0]) in ARR and y>T_-30 else 'D' if (i,a[0]) in DEP and x<30 else ''
            o.setdefault(i,[]).append([s(x),s(y),max(10,round(l/10)*10),round(m),q])
            print(i,G['p'][i]['n'] or G['p'][i].get('q'),a[0],b[0],'à',round(x),'m sur',round(T_),'| plat',round(l),'m, montée',round(m,1),q)
json.dump(o,open('pousse.json','w'))
