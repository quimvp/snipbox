const fs=require("node:fs"),{execFileSync}=require("node:child_process");
const {parseMarkdown}=require("./markdown.js");
// Solo se distribuyen la interfaz y el catálogo generado a partir de Git.
const catalog=fs.readdirSync("snippets").filter(n=>n.endsWith(".md")).map(name=>{
  const path="snippets/"+name;
  const sha=execFileSync("git",["hash-object",path],{encoding:"utf8"}).trim();
  return {...parseMarkdown(fs.readFileSync(path,"utf8")),path,sha};
});
fs.mkdirSync("dist",{recursive:true});
// Publica una página autónoma. La caché no puede mezclar el visor con otro lector Markdown.
const json=JSON.stringify(catalog);
const markdown=fs.readFileSync("markdown.js","utf8");
// Escapa las etiquetas que pudieran cerrar el bloque JSON dentro de un snippet.
const safeJson=json.replaceAll("<","\\u003c");
const html=fs.readFileSync("index.html","utf8").replace('<script src="markdown.js"></script>',
  ()=>'<script type="application/json" id="catalog">'+safeJson+'</script>\n<script>'+markdown+'</script>');
fs.writeFileSync("dist/index.html",html);
// Mantén los recursos independientes para los clientes que aún conservan el HTML antiguo.
fs.writeFileSync("dist/markdown.js",markdown);
fs.writeFileSync("dist/catalog.json",json);
