r=require('fs');[n]=r.readdirSync('/input')
r.writeFileSync('/output/'+n.replace('.in','.out'),r.readFileSync('/input/'+n,'utf8').split('\n').slice(1).map(t=>t.replace(/(.)\1*/g,(g,c)=>g.length+c)).join('\n'))
