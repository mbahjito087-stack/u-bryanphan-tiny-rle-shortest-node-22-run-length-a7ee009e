f=require('fs'),[a]=f.readdirSync(p='/input/')
f.writeFileSync('/output/'+a.slice(0,-2)+'out',`${f.readFileSync(p+a)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))