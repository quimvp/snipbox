# Listar archivos grandes

Lenguaje: PowerShell  
Etiquetas: archivos, disco  
Favorito: no

```PowerShell
Get-ChildItem -File -Recurse |
    Sort-Object Length -Descending |
    Select-Object -First 10 Name, Length
```
