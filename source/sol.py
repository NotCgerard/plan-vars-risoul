# premier plan : pentes ombrées et sapins, sous le domaine (aucune piste à cet endroit)
import random,math
def sol():
    R=random.Random(7)
    def houle(y,a,ph,creux=0):
        pts=[(x,y+a*math.sin(x/430+ph)+a*.45*math.sin(x/190+ph*2.3)+creux*math.exp(-((x-950)/700)**2)) for x in range(-3000,5001,125)]
        d=f"M{pts[0][0]} {pts[0][1]:.0f}"
        for i in range(1,len(pts)-1):
            q=pts[i];n=pts[i+1];d+=f"Q{q[0]} {q[1]:.0f} {(q[0]+n[0])/2:.0f} {(q[1]+n[1])/2:.0f}"
        return d+"L5000 4900 -3000 4900Z",lambda x:y+a*math.sin(x/430+ph)+a*.45*math.sin(x/190+ph*2.3)+creux*math.exp(-((x-950)/700)**2)
    def sapin(x,y,h):
        w=h*.36;a=b=n=''
        for k,(t,l,bas) in enumerate(((0,.55,.42),(.24,.78,.7),(.48,1,1))):
            ty=y-h+h*t*.9;by=y-h+h*bas*.93;hw=w*l
            a+=f"M{x:.0f} {ty:.0f}L{x-hw:.0f} {by:.0f}L{x+hw:.0f} {by:.0f}Z"
            b+=f"M{x:.0f} {ty:.0f}L{x+hw:.0f} {by:.0f}L{x+hw*.1:.0f} {by:.0f}Z"
            n+=f"M{x:.0f} {ty:.0f}L{x-hw*.62:.0f} {by-h*.1:.0f}L{x-hw*.2:.0f} {by-h*.15:.0f}L{x+hw*.1:.0f} {by-h*.09:.0f}L{x+hw*.38:.0f} {by-h*.16:.0f}Z"
        t=f"M{x-h*.035:.0f} {y-h*.08:.0f}h{h*.07:.0f}v{h*.09:.0f}h-{h*.07:.0f}z"
        return a,b,n,t
    o=''
    for i,(y,am,ph,cr,n,h0,h1) in enumerate(((930,34,.6,40,0,0,0),(1190,46,2.1,50,30,95,150),(1520,60,3.7,70,30,170,250),(1930,70,5.2,60,26,290,420))):
        d,f=houle(y,am,ph,cr);o+=f'<path d="{d}" style="fill:var(--n{i+1})"/>'
        if not n:continue
        A=B=N=T='';xs=[]
        for _ in range(900):
            if len(xs)>=n:break
            # bouquets : plus de sapins sur les côtés, une clairière au milieu
            x=R.uniform(-900,2800)
            if abs(x-950)<{1:330,2:420,3:300}[i]*R.random()**.4:continue
            h=R.uniform(h0,h1)
            if any(abs(x-u)<h*.42 for u in xs):continue
            xs.append(x);a,b,c,t=sapin(x,f(x)+R.uniform(8,h*.22),h);A+=a;B+=b;N+=c;T+=t
        o+=f'<path d="{T}" style="fill:#5b4636"/><path d="{A}" style="fill:var(--s{i})"/><path d="{B}" style="fill:#0b1f2b" opacity=".16"/><path d="{N}" style="fill:var(--sn)" opacity=".92"/>'
    return o
if __name__=='__main__':print(len(sol()))
