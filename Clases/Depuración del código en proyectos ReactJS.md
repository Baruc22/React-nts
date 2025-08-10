___

La depuración hace referencia a la solución de errores, ir paso a paso en la ejecución del código para entender el error y atenderlo, mientras que el testing se basa en la búsqueda de errores, asegurando que el código es suficientemente robusto para atender cualquier situación y se aplica mediante la búsqueda y prueba de diferentes acciones que pudieran hacer fallar el código.
### Depuración en el navegador.

1. Ir a las <code style="color: #0ad1b8">herramientas de desarrollador</code> o seleccionar <code style="color: #0ad1b8">inspeccionar</code> sobre la aplicación dentro del navegador.
2. Después ir a la pestaña de <code style="color: #0ad1b8">components</code> y de lado derecho se tienen algunas opciones. ![Baruc Cisneros Cruz](img/opciones-depuracion.png)
	1. El primero sirve para inspeccionar en elemento. Permite buscar dentro del DOM cual es el elemento.
	2. El segundo es <code style="color: #0ad1b8">Log</code> del componente. Lo que hace es que en la consola se muestra la información de cualquier cambio que haya ocurrido.
	3. La tercera opción es para encontrar el origen del componente, es decir, el código fuente. En la pestaña <code style="color: #0ad1b8">Sources</code> o <code style="color: #0ad1b8">Fuentes</code>, se tiene la estructura de archivos fuentes que conforman la aplicación, específicamente en la ruta de `localhost:3000 -> "ruta local del proyecto" -> src` (la ruta anterior se sigue para encontrarlo de forma manual, pero es más rápido con la tercera opción que aparece en la imagen).
3. Una vez dentro en la vista del código fuente (pestaña <code style="color: #0ad1b8">Sources</code>) de lado derecho se tiene una lista de elementos u opciones que se pueden manejar en la depuración. ![Baruc Cisneros Cruz](img/lista-depuracion.png)
	1. <code style="color: #0ad1b8">Supervisión</code>: sirve para inspeccionar una variable y estar pendiente de los valores que va tomando. Se pueden hacer expresiones para observar ciertos valores, por ejemplo, ver la longitud de algún arreglo, esta longitud no aparece en las variables pero con esta opción la podemos escribir y consultar el valor.  ![Baruc Cisneros Cruz](img/supervisor.png)  
	2. <code style="color: #0ad1b8">Alcance -> local</code>: se pueden observar todas las variables del archivo actual o del entorno actual donde se esta ejecutando.
4. Cada elemento de la lista proporciona información durante el proceso de depuración.
5. En la parte superior se tienen más opciones para ir llevando el proceso de depuración. ![Baruc Cisneros Cruz](img/opciones-procesoDepuracion.png)
	1. La primera permite pausar la depuración del código.
	2. La segunda opción es pasa al siguiente instrucción.
	3. La tercera opción es para ir dentro de la función.
	4. La cuarta es para salir de la función actual.
	5. La quinta opción es para avanzar al breakpoint (punto de ruptura).
	6. La sexta opción es para deshabilitar todos los breakpoints.
6. Ejemplo de breakpoint al hacer click a un lado de la linea de código ![Baruc Cisneros Cruz](img/puntoDeRuptura.png)
7. Una depuración se lleva a cabo mientras la aplicación esta en ejecución o montada.
### Proceso de depuración

![Baruc Cisneros Cruz](img/procesoDepuracion.png)
### Depuración en VS.

Minuto 40 del vídeo de esta clase para configurar VS y poder hacer la depuración.

> [!INFO]
>  Conceptos generales: [[Clase 10]]
