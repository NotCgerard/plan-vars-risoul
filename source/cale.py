# Calage : nœuds et tronçons du plan -> coordonnées réelles (OpenStreetMap, ODbL)
import json,math,re,unicodedata,sys
import numpy as np
from scipy.interpolate import RBFInterpolator
G=json.load(open('geo.json'));O=json.load(open('osm.json'))['elements']
LA0,LO0=44.590,6.655;KX=111320*math.cos(math.radians(LA0));KY=111195
xy=lambda q:((q['lon']-LO0)*KX,(q['lat']-LA0)*KY)
def nz(s): s=unicodedata.normalize('NFD',s.lower().replace('œ','oe'));s=''.join(c for c in s if c.isalnum() or c==' ');return re.sub(r'^(les|le|la|l) ?(?=[a-z]{3})','',s).strip()
W=[]
for e in O:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('piste:type') in('downhill','connection'):
        a=[xy(q) for q in e['geometry']]; W.append(dict(id=e['id'],n=t.get('piste:name') or t.get('name') or '',c=t.get('piste:difficulty'),t=t['piste:type'],a=a,cl=a[0]==a[-1] and len(a)>8,area=t.get('area')))
LI={'Télémix de Chabrières':21482324,'Mayt':21103728,'Escondus':21103735,'Sibières':30099870,'Écrins':48922502,'Eyssina':30099869,'Crévoux 1 et 2':21103732,'Vars Speed Master':1021425081,'Fontbonne':47699869,'Peynier':671141935,'Plans':21103740,'Bois Noir':844661364,'Sainte-Marie':21103725,'Peyrol':21103726,'R1 Télépulsé':208084659,'R2 Clos du Vallon':21103722,'R3 Homme de Pierre':1328442175,'R4 Mélézet':30116491,'R5 Plate de la Nonne':21103717,'R6 Peyrefolle':30168284,'R7 Razis':30099895,'R8 Pré du Bois':21103721,'R9 Clos Chardon':30099874,'R12 Mélézet':21103724,'R13 Orée du Bois':30116488,'R14 Pélinche':203454466,'R15 Combals':30136474,'R16 Bergerie':30099872}
id2={e['id']:e for e in O};LG={k:[xy(q) for q in id2[v]['geometry']] for k,v in LI.items()}
src=[];dst=[];anc={}
for l in G['l']:
    a=LG[l['n']]
    for p,q,n in((l['pts'][0],a[0],l['r'][0]),(l['pts'][-1],a[-1],l['r'][1])): src.append(p);dst.append(q);anc.setdefault(n,[]).append(q)
src=np.array(src)+np.random.default_rng(1).normal(0,.01,(len(src),2))
def dens(a,st=8):
    r=[a[0]]
    for u,v in zip(a,a[1:]):
        k=max(1,int(math.dist(u,v)//st)); r+=[(u[0]+(v[0]-u[0])*i/k,u[1]+(v[1]-u[1])*i/k) for i in range(1,k+1)]
    return r
