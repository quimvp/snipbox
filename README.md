# SNIP//BOX

[Gestor de fragmentos](https://quimvp.github.io/snipbox/) con un Markdown por fragmento en la carpeta snippets. El contenido y el historial de Git son públicos. No guardes contraseñas ni claves.

## Edición

Pulsa GitHub y crea un token de acceso específico para quimvp/snipbox con Contents en Read and write y caducidad breve. Cada cambio, incluidos los favoritos, actualiza main. Los visitantes pueden consultar, copiar y exportar sin identificarse.

Marca «Recordar en esta pestaña» para reconectar al recargar. Sin marcar, el token solo permanece en memoria. Al activar la opción se guarda en sessionStorage, accesible a scripts del mismo origen en la pestaña. Usa esta opción solo en equipos de confianza. Pulsa Salir para borrar el token antes de abandonar la sesión. Restaurar pestañas puede recuperar también su almacenamiento.

Para migrar una colección local, expórtala en JSON e impórtala en Pages tras comprobar que puede hacerse pública. Cada fichero se guarda por separado. Una importación interrumpida puede retomarse importando de nuevo el JSON.

## Formato y publicación

Para editar desde GitHub, conserva el formato de los ejemplos de snippets, con título, lenguaje, etiquetas, favorito (sí o no) y un bloque delimitado por acentos graves. Para añadir un archivo usa un nombre nuevo con extensión .md. El delimitador debe ser más largo que cualquier secuencia de acentos graves en el código.

GitHub Actions ejecuta node build.cjs en cada cambio de main y publica dist en Pages. Si el formato falla, revisa Actions. La sesión de edición admite hasta 999 archivos en snippets. Los cambios pueden tardar unos minutos en aparecer.

Abrir index.html mediante file:// activa el modo local independiente con almacenamiento del navegador.
