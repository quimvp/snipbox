const fs=require("node:fs"),{execFileSync}=require("node:child_process");
const {parseMarkdown}=require("./markdown.js");
// Solo se distribuyen la interfaz y el catálogo generado a partir de Git.
const catalog=fs.readdirSync("snippets").filter(n=>n.endsWith(".md")).map(name=>{
  const path="snippets/"+name;
  const sha=execFileSync("git",["hash-object",path],{encoding:"utf8"}).trim();
  return {...parseMarkdown(fs.readFileSync(path,"utf8")),path,sha};
});
fs.mkdirSync("dist",{recursive:true});
for(const f of ["index.html","markdown.js"])fs.copyFileSync(f,"dist/"+f);
fs.writeFileSync("dist/catalog.json",JSON.stringify(catalog));
