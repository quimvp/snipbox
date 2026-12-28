"use strict";
// Reconoce variantes del nombre de ObjectScript y conserva el lenguaje original en los metadatos.
function isObjectScript(lang){
  return /^(?:(?:InterSystems\s+)?IRIS\s+)?Object\s*Script(?:\s*\(?(?:InterSystems\s+)?IRIS\)?)?$/i.test(lang.trim());
}
// Markdown legible y delimitadores que admiten bloques de código anidados.
function toMarkdown(x){
  const fence="`".repeat(Math.max(3,...(x.code.match(/`+/g)||[]).map(s=>s.length+1)));
  const hint=isObjectScript(x.lang)?"objectscript":x.lang.replace(/[^a-zA-Z0-9+#.-]/g,"");
  return "# "+x.title+"\n\nLenguaje: "+x.lang+"  \nEtiquetas: "+x.tags+"  \nFavorito: "+(x.fav?"sí":"no")+"\n\n"+fence+hint+"\n"+x.code+"\n"+fence+"\n";
}
function parseMarkdown(md){
  const m=md.replace(/\r\n/g,"\n").match(/^# (.+)\n\nLenguaje: (.+)\nEtiquetas: (.*)\nFavorito: (sí|no) *\n\n(`{3,})[^\n]*\n([\s\S]*)\n\5\s*$/);
  if(!m)throw Error("Formato Markdown incorrecto");
  return {title:m[1].trim(),lang:m[2].trim(),tags:m[3].trim(),fav:m[4]==="sí",code:m[6]};
}
if(typeof module!=="undefined")module.exports={toMarkdown,parseMarkdown};
