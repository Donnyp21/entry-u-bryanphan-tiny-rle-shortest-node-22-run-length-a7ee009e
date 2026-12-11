f=require('fs');[i]=f.readdirSync('/input');
f.writeFileSync('/output/'+i.replace('.in','.out'),f.readFileSync('/input/'+i,'utf8').split('\n').slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
