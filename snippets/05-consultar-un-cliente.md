# Consultar un cliente

Lenguaje: X++  
Etiquetas: axapta, clientes  
Favorito: no

```X++
CustTable cliente;
select firstOnly cliente
    where cliente.AccountNum == "1000";

if (cliente) {
    info(cliente.AccountNum);
}
```
