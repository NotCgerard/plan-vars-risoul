# Réseau skiable : chaque raccord est écrit à la main (plan officiel 26-27 + OpenSnowMap + altitudes)
import json,math,sys
g=json.load(open('geo_v1.json')); P=[dict(p) for p in g['p']]
Y=98
def ab(p): return [[x,y+Y] for x,y in p]
T=[dict(n=p['n'],s=p['s'],c=p['c'],a=ab(p['pts'])) for p in P]
# --- corrections de tracé
T[68]['a'][0:1]=[[782,424.5]]                                   # Lièvre part de Sagnes
i=[k for k,q in enumerate(T[68]['a']) if q[0]<779][0]; T[68]['a']=[[782,424.5]]+T[68]['a'][i:]
a=T[87]['a']; T[87]['a']=[q for q in a if q[1]<=501]+[[1050,505],[1055,512],[1061.5,518],[1061,523],[1053.5,527]]
a=T[101]['a']; T[101]['a']=[[1108,382],[1104,383.5],[1112,387.5]]+[q for q in a if q[0]>1115]
# --- sens de descente réel
for i in (27,76,78,89,98,101,105): T[i]['a'].reverse()
T[76]['a'].insert(0,[868,384])
# --- Heureux : Peyrol est le point haut, deux branches
h=T[77]['a']; k=min(range(len(h)),key=lambda j:math.dist(h[j],(917,385)))
new=[]
def add(n,s,c,a): T.append(dict(n=n,s=s,c=c,a=a)); return len(T)-1
W=add(T[77]['n'],'Vars','bleue',[[917,385]]+[q for q in reversed(h) if q[0]<915])
T[77]['a']=[[917,385]]+[q for q in h if q[0]>919]
a=T[53]['a']; T[53]['a']=[[1512,538]]+[q for q in a if q[0]<1505]
a=T[91]['a']; T[91]['a']=[q for q in a if q[0]<1092 or q[1]<360]+[[1096,365]]
# --- passage du col des Saluces : à prendre dans les deux sens vers l'est
e=T[75]['a']; T[75]['a']=[[940,363]]+[q for q in e if q[0]>941]
CW=add('','Vars','bleue',[[940,363],[922,364]])
CE=add('','Vars','bleue',list(reversed(T[75]['a'])))
IT=add('Chemin des Italiens','Vars','verte',[[267,462],[270,465],[268.5,472.4],[272.6,478],[287.8,489.4],[298.9,488.5],[304,494],[312.2,501.7],[308.1,505],[317,512]])
gv=T[84]['a']; j1=min(range(len(gv)),key=lambda j:math.dist(gv[j],(613,762))); j0=min(range(len(gv)),key=lambda j:math.dist(gv[j],(714,761)))
OL=add('Olympique inférieure','Vars','rouge',[[613,761]]+[q for q in gv[j1:] if q[0]<610])
BO=add('Bouisset','Vars','bleue',[[714,761]]+[q for q in gv[j0:j1+1] if 616<q[0]<711]+[[613,762]])
RR=add('','Risoul','bleue',list(reversed(T[94]['a'])))
RK=add('','Risoul','bleue',[[951,365],[958,371],[967,380]])
# altitudes IGN (29/12/2026) : du sommet du R2 la piste descend vers les Chardons, jamais l'inverse
_l=T[53]['a'];_k=min(range(len(_l)),key=lambda j:math.dist(_l[j],(1485,535)))
# sens confirmés par les altitudes (29/12/2026)
T[51]['a'].reverse(); T[96]['a'].reverse()
LB=add('Lapins','Risoul','verte',list(reversed(_l[_k+1:]))+[[1485,535]]); T[53]['a']=_l[:_k]+[[1485,535]] if _k else _l
N=dict(CL=(316,514),SB=(275,476),ET=(458,314),S=(447,290),EB=(527,379),CB=(503,411),CT=(664,322),TT=(577,409),VB=(590,416),VT=(816,234),CC=(695,262),
 HE=(612,447),CS=(548,484),PT=(443,544),PB=(272,582),PK=(119,477),FT=(178,491),FB=(242,514),BN=(338,773),SM=(562,786),LP=(720,576),
 M=(868,384),P=(917,385),K=(967,380),J2=(986,365),A=(973,360),A2=(977,361),C=(940,363),HJ=(921,364),ST=(1008,388),TR=(1080,389),
 W1=(1106,368),RB16=(1108,381),W2=(1155,382),W3=(1172,384),B=(1236,406),V=(1223,429),CT9=(1122,251),D=(1339,550),R5B=(1369,584),R2T=(1391,510),
 R4T=(1114,504),R12T=(1119,524),GS=(1144,517),R13T=(1239,608),R13B=(1321,667),RB=(1398,625),R1T=(1440,593),R14T=(1571,595),R14B=(1476,651),
 PF=(1397,389),R8T=(1427,462),HP=(1673,404),R15B=(1839,497),X=(1512,538),L=(1485,535),Y1=(1551,558),Y2=(1551,567),MC=(1492,500),LA=(1512,505),
 CB2=(1412,630),S2=(633,393),CP=(1508,598))
# trace -> suite de nœuds dans le sens de la descente ; (nom,x,y) crée ou précise un point
E={0:['S',('e2',516,395),'CB'],1:[('S',455,299),'ET'],2:['CC',('ba',619,280),('ev',632,305),('b2',615,307),'EB',('e2',516,395)],3:[('ba',619,280),('b2',615,307)],4:['CC',('ev',632,305)],
5:['VT',('co',755,247),'CC'],6:['CC','CT'],7:[('co',755,247),('cj',686,320)],8:['CT',('cx',552,402)],9:['C',('jb',872,352),'S2','TT'],
10:['CS',('ce',541,485),('li',504,522),'PT'],11:['M',('lv',782,424),('sg',714,496),'LP'],12:[('sn',804,480),('sg',714,496)],13:['M',('sn',805,479)],14:[('bl',899,383),('bo',866,429)],
15:[('ol',912,385),('bo',866,429),('sn',804,480),'LP'],16:['LP',('bu',684,672),('sf',613,761)],17:[('bu',684,672),('gb',714,761)],18:['P',('cs',830,559)],19:['P',('cr',1029,507)],
20:[('v0',993,401),('mv',998,438),('cr',1029,507),('bv',1052,527),('gv',845,560),('cs',830,559),('LP',729,577)],21:['ET',('es',454,427)],22:['ET',('gu',434,356),('te',326,495)],23:['S',('zk',355,362),('si',302,436)],
24:[('zk',355,362),('fa',348,362),('za',259,457)],25:[('i0',478,446),('es',437,436),('tt',430,438),('gb2',381,434),('ec',324,433),('si',302,436),('za',258,459),('it',267,462)],
26:[('ec',323,435),('pu',328,484),('te',326,495),'CL'],27:['PT','CL'],28:['PT',('PB',287,588)],29:['PK','FT'],30:['FT',('fs',235,504),'FB'],31:['FT',('cm',245,556),('eu',257,571),'PB'],
32:[('ew',126,504),('eu',257,571)],33:[('ey',152,546),('d3',192,597),('d4',191,612),('c5',193,672),('re',261,716),'BN'],34:[('d1',191,558),('d4',191,612)],35:[('d3',192,597),('c5',193,672)],36:[('re',261,716),'BN'],
37:['VT',('cn',1001,312)],38:['CT9',('c9',1100,304),('c4',1156,355),'B'],39:[('p3',1079,285),('c9',1100,304)],40:[('c4',1156,355),'W2'],41:['TR',('al',1061,522)],
42:['TR',('pi',1090,448),('pn',1140,483),('go',1156,488),('gp',1280,549)],43:[('pi',1090,448),'R4T'],44:['TR',('me',1105,424),('m2',1134,473),('pn',1140,483)],45:[('me',1105,424),('m2',1134,473)],
46:[('go',1156,488),('gq',1235,547)],47:[('pe',1257,469),('pf',1325,532)],48:['PF',('gn',1292,404),'V'],49:[('ep',1385,400),('ef',1365,495)],51:[('cv',1413.6,462.3),('ck',1399.4,460.3)],96:['K',('SV',1008,388)],50:[('cq',1410,393),('cq2',1441,417),('ck',1399.4,460.3),('ef',1365,495),'D'],
52:[('k1',1586,424),('k2',1527,464)],53:['X','L'],54:['R2T','D','R5B','RB'],55:['L','R5B'],56:['HP','Y1'],57:['HP','Y1'],58:['HP','Y2'],59:['HP','R15B'],60:['HP','R15B'],
61:['R12T',('RB',1381,625)],62:['R4T','R12T',('fc',1141,553),'R13T'],63:[('fc',1141,553),'R13T'],64:['R13T',('or',1310,630),'RB'],65:[('or',1310,632),'R13B'],66:['D',('RB',1385,624)],
67:['PF',('cq',1410,393),('ep',1385,400),('cq2',1441,418),'R8T',('cv',1414.9,462.9),('cd',1426,476)],68:[('lv',782,424),('li',504,522)],69:['S2',('he',594,422)],70:['TT','VB',('he',594,422),('ja',598,426),('hm',648,445)],
71:[('jb',872,352),('ja',598,426)],72:['S2',('hm',648,446)],73:[('CT',673,325),('cj',666,331),'S2','TT',('cx',549,404),'CB'],74:['HJ',('hm',648,446),'HE','CS'],75:['C','A'],76:['M',('cb3',917,368),'HJ'],77:['P',('mv0',961,383),'K','J2'],
78:['M','C'],79:['TT',('i0',478,446)],80:['CB',('es',437,436)],81:[('gu',434,357),('gb2',381,434)],82:[('gb2',381,434),('pu',328,484)],83:[('tt',430,440),('te',325,494)],84:[('gv',845,560),('gb',714,761),('sf',613,762),'SM'],
85:[('fa',348,362),('cu',187,428),('fs',234,503)],86:[('cu',187,428),('za',256,459)],87:[('SV',1008,388),('al',1061,522),('bv',1053,527)],88:[('mv0',964,384),('mv',998,438)],89:['HE',('i0',478,446)],
90:['PK',('ew',127,504),('ey',152,546),('d1',191,558),('cm',244,556)],91:['CT9',('c0',1094,275),('p3',1079,285),('cn',1004,312),('sa',1096,365)],
92:['J2','A2','A',('sa',1096,365),'W1','W2','W3','B'],93:['W3','B'],94:['W1',('be',1104,371),'RB16'],95:['TR','ST','J2'],97:[('SV',1008,388),('v0',993,400)],98:['K',('SV',994,379),('ST',1006,378),('q',1106,388)],99:['A2',('be',1104,371)],
100:[('va',1099,390),('vb',1190,494)],101:['V','RB16'],102:[('q',1108,390),('ca',1149,413)],103:[('TR',1097,386),('va',1099,390),('le',1144,411),('ca',1150,413),'V',('ge',1257,464),('pe',1257,469),('pf',1325,533),'D'],
104:[('le',1144,411),('vb',1190,494),'D'],105:['V','B'],106:[('gn',1292,404),('ge',1257,464)],107:['R4T','GS',('gq',1235,548),('gp',1280,550),'D'],108:['R12T','GS','R5B'],109:['X',('pl',1467,594)],
110:['Y2','CP','CB2','RB'],111:['X','Y1','Y2','R14T','CP',('pl',1467,594),'R1T','CB2','R14B'],112:['PF','MC',('p5',1490,505)],113:['R8T',('p5',1489,505),'L'],114:['HP',('k1',1586,424),('k2',1527,464),'LA','L'],
115:[('cd',1426,476),'MC','LA','X'],116:[('cb3',917,368),('ce',541,484)],
W:['P',('ol',912,385),('bl',899,383),'M'],CW:['C','HJ'],CE:['A','C'],IT:[('it',267,462),'SB','CL'],RK:['R16T','K'],LB:['R2T','L'],OL:[('sf',613,761),'SM'],BO:[('gb',714,761),('sf',613,762)],RR:['RB16','W1']}
N['R16T']=(951,365); E[38][0]=('c0',1094,275); E[111][-1:]=['R14B']
LF={'Télémix de Chabrières':('CL','TT'),'Mayt':('CL','M'),'Escondus':('CL','ET'),'Sibières':('SB','S'),'Écrins':('SB','ec'),'Eyssina':('EB','S'),'Crévoux 1 et 2':('CB','CT'),'Vars Speed Master':('VB','VT'),
'Fontbonne':('FB','FT'),'Peynier':('PB','PK'),'Plans':('PB','PT'),'Bois Noir':('BN','PK'),'Sainte-Marie':('SM','LP'),'Peyrol':('LP','P'),'R1 Télépulsé':('RB','R1T'),'R2 Clos du Vallon':('RB','R2T'),'R3 Homme de Pierre':('RB','HP'),
'R4 Mélézet':('RB','R4T'),'R5 Plate de la Nonne':('R5B','TR'),'R6 Peyrefolle':('D','PF'),'R7 Razis':('B','TR'),'R8 Pré du Bois':('RB','R8T'),'R9 Clos Chardon':('B','CT9'),'R12 Mélézet':('RB','R12T'),'R13 Orée du Bois':('R13B','R13T'),
'R14 Pélinche':('R14B','R14T'),'R15 Combals':('R15B','HP'),'R16 Bergerie':('RB16','R16T')}
# lieux : (nœud) ou (trace,x,y) ; None = hors piste
PO={'Le Barjo':'CB','Le Chal’heureux':(74,592,455),'L’Horizon':'LP','Skitchen':'SM','Restaurant non nommé':'BN','Le Panoramique':'TR','Le Pra Rond':(92,1164,383),'Le Valbelle':'B','Le Tétras':'D','Le K2':'D','Le Clos Fournier':'R1T','L’Auberge de l’Homme de Pierre':'HP',
'Lac de Peynier':None,'Le Fournet':(86,230,455),'Sommet de l’Eyssina':'S','Sommet du Vars Speed Master':'VT','Piste Clapier':(73,634,372),'Lac de Crévoux':(9,592,396),'Pied des téléskis de Crévoux':'CB','Sommet du télémix de Chabrières':'TT','Sommet de la Mayt':'M','Lac de Peyrol':'LP','Sommet de Peyrol':'P','Bas du vallon':'bv',
'Sommet de la Plate de la Nonne':'TR','Razis':(101,1176,401),'Col de Valbelle':'B','Boardercross et airbag':(112,1496,452),'Sommet du Pré du Bois':'R8T','Label’aire':(115,1526,506),'Espace débutants':'R1T'}
TW={'Vars les Claux (front de neige)':['CL',312,524],'Vars les Claux (Point Show, pied de Sibières)':['SB',275,478],'Vars, pied de Peynier et des Plans':['PB',270,583],'Vars Sainte-Marie':['SM',560,791],'Vars Sainte-Marie (pied du Bois Noir)':['BN',339,774],'Risoul 1850 (front de neige)':['RB',1398,625]}
Q={1:'Liaison Eyssina vers les Escondus',34:'Liaison Cembros vers Eyrette',39:'Liaison Pra Rond vers Clos Chardon',40:'Liaison Clos Chardon vers Saluces',46:'Liaison Cimbros vers Goupil',47:'Liaison rouge sous la Grande Bleue',51:'Liaison Coqs et Chardons',
65:'Liaison vers le R13 Orée du Bois',66:'Liaison bleue vers Risoul 1850',75:'Passage du col des Saluces',CW:'Passage du col des Saluces',CE:'Passage du col des Saluces',76:'Liaison Mayt vers les Heureux',93:'Liaison Saluces vers le R7 Razis',94:'Liaison entre Saluces et le départ du R16',RR:'Liaison entre Saluces et le départ du R16',96:'Liaison du col du Vallon',97:'Départ du Vallon',102:'Route à Carlos',RK:'Liaison du sommet du R16 vers le col du Vallon'}
def proj(a,q):
    best=(1e9,0,None);s=0
    for u,v in zip(a,a[1:]):
        L=math.dist(u,v)
        if L==0: continue
        t=max(0,min(1,((q[0]-u[0])*(v[0]-u[0])+(q[1]-u[1])*(v[1]-u[1]))/L/L)); p=(u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])); d=math.dist(p,q)
        yield d,s+t*L,p; s+=L
def main():
    bad=0;out=[];R={}
    for i,ns in E.items():
        a=T[i]['a'];Lt=sum(math.dist(u,v) for u,v in zip(a,a[1:]));last=-1;r=[]
        poi=[(n,v[1:]) for n,v in PO.items() if isinstance(v,tuple) and v[0]==i]
        for k,q in enumerate(ns):
            nm,xy=(q,N[q]) if isinstance(q,str) else (q[0],q[1:])
            c=sorted(proj(a,xy)); dm=c[0][0]; s=min(x[1] for x in c if x[0]<=dm+1.5 and x[1]>last+.0) if any(x[0]<=dm+1.5 and x[1]>last for x in c) else c[0][1]
            if k==0: s0=min(x[1] for x in c if x[0]<=dm+3); s=0 if s0<14 else s0
            if k==len(ns)-1: s=Lt if Lt-max(x[1] for x in c if x[0]<=dm+3)<14 else s
            if dm>9 or s<=last: print('!!',i,T[i]['n'],nm,'écart',round(dm,1),'pos',round(s),'<=',round(last)); bad+=1
            r.append([nm,round(s,1)]); last=s
        if r[0][1]!=0 : print('  début hors tracé',i,T[i]['n'],r[0])
        if abs(r[-1][1]-Lt)>.2: print('  fin hors tracé',i,T[i]['n'],r[-1],round(Lt))
        for n,xy in poi:
            d,s,p=min(proj(a,xy)); print('  lieu',n,'sur',T[i]['n'],'écart',round(d,1)); r.append(['@'+n,round(s,1)])
        r.sort(key=lambda z:z[1]); R[i]=r
    for i,t in enumerate(T):
        p=dict(n=t['n'],s=t['s'],c=t['c'],pts=[[round(x,1),round(y-Y,1)] for x,y in t['a']])
        if i in R: p['r']=R[i]
        else: print('  exclu du calcul',i,t['n'] or '(sans nom)'); p['x']=1
        if i in Q: p['q']=Q[i]
        if i in (RK,CE,OL,BO,RR): p['h']=1   # non redessiné
        out.append(p)
    if __import__('os').path.exists('pousse.json'):
        for i,v in json.load(open('pousse.json')).items(): out[int(i)]['d']=v
    if __import__('os').path.exists('altp.json'):
        for i,v in json.load(open('altp.json')).items(): out[int(i)]['z']=v
    G=dict(p=out,l=g['l'])
    for l in G['l']: l['r']=LF[l['n']]
    G['poi']={n:('@'+n if isinstance(v,tuple) else v) for n,v in PO.items()}; G['tw']={n:[v[0],v[1],v[2]-Y] for n,v in TW.items()}
    json.dump(G,open('geo.json','w'),ensure_ascii=False)
    return bad
if __name__=='__main__': print('anomalies',main())
