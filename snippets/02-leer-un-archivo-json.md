# Leer un archivo JSON

Lenguaje: Python  
Etiquetas: archivos, json  
Favorito: no

```Python
import json
from pathlib import Path

def leer_json(ruta):
    texto = Path(ruta).read_text(encoding="utf-8")
    return json.loads(texto)
```
