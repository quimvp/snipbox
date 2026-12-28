# Ventas por cliente

Lenguaje: SQL  
Etiquetas: ventas, informes  
Favorito: sí

```SQL
SELECT cliente, SUM(importe) AS total
FROM ventas
GROUP BY cliente
ORDER BY total DESC;
```
