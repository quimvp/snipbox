# Diferencia Horas

Lenguaje: JavaScript  
Etiquetas: tiempo  
Favorito: no

```JavaScript
function diferenciaHoras(inicio, fin, { cruzaMedianoche = true } = {}) {
  const aSegundos = (hora) => {
    const [h = 0, m = 0, s = 0] = hora.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  };

  let diff = aSegundos(fin) - aSegundos(inicio);

  if (cruzaMedianoche && diff < 0) {
    diff += 24 * 3600;
  }

  const negativo = diff < 0;
  const absDiff = Math.abs(diff);

  const horas = Math.floor(absDiff / 3600);
  const minutos = Math.floor((absDiff % 3600) / 60);
  const segundos = absDiff % 60;
  const pad = (n) => String(n).padStart(2, '0');

  return {
    segundosTotales: negativo ? -absDiff : absDiff,
    minutosTotales: Number(((negativo ? -absDiff : absDiff) / 60).toFixed(2)),
    horasDecimales: Number(((negativo ? -absDiff : absDiff) / 3600).toFixed(2)),
    formato: `${negativo ? '-' : ''}${pad(horas)}:${pad(minutos)}:${pad(segundos)}`,
  };
}

// Ejemplos:
console.log(diferenciaHoras('08:30', '14:15'));        // { ..., formato: '05:45:00' }
console.log(diferenciaHoras('22:30:00', '06:15:00')); // { ..., formato: '07:45:00' }
```
