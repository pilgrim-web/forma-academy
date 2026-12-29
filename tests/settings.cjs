const fs=require('fs');
const source=fs.readFileSync('publication.js','utf8');
const config=JSON.parse(source.slice(source.indexOf('{'),source.lastIndexOf('}')+1));
const visible=Object.keys(config).filter(k=>config[k].status==='published');
module.exports={config,visible};
