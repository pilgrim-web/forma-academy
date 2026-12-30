const fs=require('fs'),vm=require('vm');
const read=f=>fs.readFileSync(f+'.js','utf8');
function run(f,stop,test){return vm.runInNewContext(read(f).split(stop)[0]+'\n'+test,{},{timeout:20000})}
const math=run('math','const paperKinds=',`Array.from({length:156},(_,j)=>[1,2,3,4].map(level=>pack8(j,level,5,21)))`);
const physics=run('physics','function displayModel',`content.map(x=>[x[0],examples(x),visual(x,2).g.length])`);
const eco=run('economy-locales','const unused','economyTranslations');
console.log(JSON.stringify({math,physics,eco}))
