# SNIP//BOX

[Gestor de fragmentos](https://quimvp.github.io/snipbox/) con un Markdown por fragmento en la carpeta snippets. El contenido y el historial de Git son públicos. No guardes contraseñas ni claves.

## Edición

Pulsa GitHub y crea un token de acceso específico para quimvp/snipbox con Contents en Read and write y caducidad breve. Cada cambio, incluidos los favoritos, actualiza main. Los visitantes pueden consultar, copiar y exportar sin identificarse.

En Duración de la sesión, «No recordar» mantiene el token en memoria. «Recordar en esta pestaña» usa sessionStorage para reconectar al recargar. «Recordar en este navegador» permite reconectar tras reiniciar el navegador mediante IndexedDB y AES-GCM con una clave no exportable almacenada en el mismo perfil. Los scripts del mismo origen pueden usar esa clave. Cualquiera que use el perfil podrá editar. Activa esta opción solo en un perfil personal de confianza.

Salir elimina las credenciales guardadas y avisa a las otras pestañas abiertas. Si falla la reconexión, abre GitHub y pulsa Borrar sesión guardada. El token seguirá sujeto a la caducidad y revocación en GitHub. Borrar los datos del sitio también elimina la sesión.

Para migrar una colección local, expórtala en JSON e impórtala en Pages tras comprobar que puede hacerse pública. Cada fichero se guarda por separado. Una importación interrumpida puede retomarse importando de nuevo el JSON.

## Formato y publicación

Para editar desde GitHub, conserva el formato de los ejemplos de snippets, con título, lenguaje, etiquetas, favorito (sí o no) y un bloque delimitado por acentos graves. Para añadir un archivo usa un nombre nuevo con extensión .md. El delimitador debe ser más largo que cualquier secuencia de acentos graves en el código.

GitHub Actions ejecuta node build.cjs en cada cambio de main y publica dist en Pages. Si el formato falla, revisa Actions. La sesión de edición admite hasta 999 archivos en snippets. Los cambios pueden tardar unos minutos en aparecer.

Abrir index.html mediante file:// activa el modo local independiente con almacenamiento del navegador.
