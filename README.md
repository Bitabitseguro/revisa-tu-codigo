# Revisa tu código con IA: 9 fallas, sus pruebas y el pedido listo

Haz las pruebas en una copia de tu página, marca qué falló y copia un pedido para tu IA. **Ábrelo aquí: https://bitabitseguro.github.io/revisa-tu-codigo/**

![Bit y el inspector en la biblioteca](img/portada.jpg)

## Qué hay

- **Las pruebas:** nueve fallas y dos de regalo. Cada una dice qué es, cómo probarla en tu página, la línea mala y la arreglada
- **Cada orden, pieza por pieza:** qué hace `curl`, qué es `-H`, qué quiere decir un 403…
- **El armador de pedidos:** según tus pruebas, arma un pedido para revisar, otro para arreglar una falla y otro para comprobarla
- **La práctica:** un programa con las fallas y el mismo ya arreglado, para ejecutar todo sin riesgo

Lo que escribes se queda en tu navegador.

## Practicar en tu computadora

Necesitas Python 3.10 o más nuevo. En Mac o Linux escribe `python3` en vez de `python`, y para entrar en el entorno usa `source entorno/bin/activate`.

```
git clone https://github.com/Bitabitseguro/revisa-tu-codigo.git
cd revisa-tu-codigo/practica
python -m venv entorno
.\entorno\Scripts\activate
pip install -r requirements.txt
python prueba.py con-fallas
python prueba.py arreglado
```

La primera prueba debe decir «ENTRA» en los once ataques, y la segunda «frenado». Para hacerlos a mano, sigue los pasos del sitio.

**El programa con fallas es solo para tu computadora.** No lo subas a internet. Haz estas pruebas solo en páginas tuyas o con permiso.

## Las nueve fallas

| | Falla | El arreglo |
|---|---|---|
| 1 | Inyección SQL | Mandar el dato aparte de la orden |
| 2 | Registrarse como administrador | Leer solo los campos permitidos |
| 3 | Ver lo que es de otra persona | Buscar también por dueño |
| 4 | Cambiarle la clave a otra persona | Comparar el dueño con quien entró |
| 5 | Página de pruebas y claves a la vista | Borrar la página y guardar un hash |
| 6 | El secreto escrito en el código | Una variable de entorno |
| 7 | La entrada delata quién tiene cuenta | Un solo mensaje |
| 8 | Nada frena a quien prueba claves | Contar los errores y hacer esperar |
| 9 | Un texto que traba la página | Un máximo de letras y preguntas simples |

## Qué probamos y qué no

- Los once ataques en las dos copias, con Python 3.12 en Windows y 3.14 en Linux, y cada orden de `curl` en PowerShell y en Bash
- Con Gemini 3.8 Flash, el 29 de diciembre de 2026: el pedido de revisar halló 6 de las 9 fallas (no vio la 7, la 8 ni la 9), y el de arreglar corrigió la inyección SQL
- **No medimos con una IA** lo que el armador agrega según tus pruebas ni el pedido para comprobar. Los arreglos de la práctica los escribimos aparte
- Esto baja el riesgo, no lo borra: hay más fallas que estas

## Para cambiar algo

El contenido está en `datos.js` y los pedidos en `pedido.js`. Después de editar: `node prueba.mjs`

## Licencia

MIT. La carpeta `practica` es una versión modificada de [VAmPI](https://github.com/erev0s/VAmPI), de erev0s, también MIT ([su licencia](practica/LICENSE-VAmPI)). Le quitamos las pistas, la dejamos abierta solo en tu computadora y le agregamos una copia arreglada.

No es un proyecto oficial de Google ni de OpenCode. Hecho con ayuda de Claude, de Anthropic.

Video: [No le pidas a Gemini «revisa mi código»: pídeselo así](https://youtu.be/36hGLAWRv8E) · Canal: [Bit a Bit Seguro](https://www.youtube.com/@bitabitseguro)
