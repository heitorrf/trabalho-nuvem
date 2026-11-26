const fs=require('node:fs');const path=require('node:path');const dir=path.join(__dirname,'data');if(!fs.existsSync(dir))fs.mkdirSync(dir,{recursive:true});
const app=require('./app');const port=process.env.PORT||3000;app.listen(port,'0.0.0.0',()=>console.log(`Veloz em operação na porta ${port}`));
