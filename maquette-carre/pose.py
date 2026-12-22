import sys
p='loginail-app2/modules/accueil-recap.js'
raw=open(p,encoding='utf8',newline='').read(); crlf='\r\n' in raw; s=raw.replace('\r\n','\n')
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
exec(open(sys.argv[1],encoding='utf8').read())
open(p,'w',encoding='utf8',newline='').write(s.replace('\n','\r\n') if crlf else s)
