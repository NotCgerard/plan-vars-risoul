# altitude haute et basse de chaque piste (même nom, même station), arrondie à 10 m
from profil import *
R=pickle.load(open('lien.pkl','rb'));K={}
for i,(N,E) in R.items():
    if i==86: continue # Caribou : fin réelle inconnue
    p=G['p'][i];k=p['s']+'|'+(p['n'] or p.get('q',''))
    for e in E:
        if e and len(e[0])>3: z=ligne(e[0])[0];h,b=K.get(k,(0,9e9));K[k]=(max(h,z[0],z[-1]),min(b,z[0],z[-1]))
o={}
for i,p in enumerate(G['p']):
    k=p['s']+'|'+(p['n'] or p.get('q',''))
    if k in K and p['n']!='Caribou': o[i]=[int(round(v/10)*10) for v in K[k]]
json.dump(o,open('altp.json','w'));print(len(o),[ (p['n'] or p.get('q')) for i,p in enumerate(G['p']) if i not in o])
