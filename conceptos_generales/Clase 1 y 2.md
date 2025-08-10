### Clase 1: [[Introducción a React JS]]

1. Se puede instalar una extensión en el navegador (Chrome) llamada <code style="color: #0ad1b8">react devtools</code> para apoyarnos en la jerarquía de componentes mientras se esta en modo desarrollador dentro del navegador.
2. El archivo <code style="color: #0ad1b8">package.json</code> contiene toda la **información/configuración** del proyecto. (en el 57' se explican las secciones del archivo).
3. ¿Cómo corregir errores de instalación o dependencias? (59' del vídeo).

### Clase 2: [[Componentes de React]]

1. <code style="color: #0ad1b8">Componente:</code> es un elemento reutilizable, la idea es que cada componente sea reactivo, es decir que puedan mostrar contenido variable y que sean dinámicos.
2. Un componente puede tener relaciones con otros componentes (Se puede montar una jerarquía de componentes) 
3. Un <code style="color: #0ad1b8">componente puro</code> debe ser sencillo, sin mucha lógica o complejidad.
4. Un <code style="color: #0ad1b8">componente React</code> es básicamente una combinación de contenido `JavaScript` con contenido `HTML`. 
	1. Permite también renderizar determinadas variables dentro del proyecto a través de una serie de anotaciones con llaves dentro del `HTML`.
	2. Trabajar con renderizados condicionales.
	3. Hacer ciclos y todo dentro del `HTML`.
5. <code style="color: #0ad1b8">propTypes:</code> es el contenido que se le puede pasar a un componente desde un componente de orden superior. Sirven para especificar el tipo de dato que se esta pasando al componente.
6. En un <code style="color: #0ad1b8">componente React</code> no se puede renderizar más de un elemento.
7. Los comentarios de ponen entre <code style="color: #0ad1b8">{}</code>  dentro de `HTML`.
8. Componentes de tipo clase se diferencian de los componentes de tipo función porque contienen **constructores**, **métodos** y **propiedades de clase**. Mientras que los componentes de tipo <code style="color: #0ad1b8">funsión</code>  son funciones que deben regresar algo, se le pueden definir funciones propias y propiedades.
9. La diferencia entre un <code style="color: #0ad1b8">componente clase</code> y un componente <code style="color: #0ad1b8">función</code> es que el de tipo clase contiene **constructores**, **estado privado**, tiene **props**, requiere de **setState** para actualizar el estado del componente, etc. El <code style="color: #0ad1b8">componente función</code> puede ser más ágil ya que en cualquier momento pueden regresar un elemento `HTML`.
10. Los componentes tienen su propio <code style="color: #0ad1b8">constructor</code> y se le puede pasar información.
11. <code style="color: #0ad1b8">props</code> son las propiedades que puede recibir un componente, es decir, cualquier elemento `HTML`. Son las propiedades o atributos que podrá tener cualquier etiqueta de `HTML`.
12. Función <code style="color: #0ad1b8">setState</code> (para componentes de tipo clase) sirve para generar un nuevo estado y actualizar la vista.
13. <code style="color: #0ad1b8">prevState</code> es el estado previo.
14. Un <code style="color: #0ad1b8">nuevo estado</code> genera una nueva renderización en el componente.
13. <code style="color: #0ad1b8">useState</code> (también llamado "hook") permite crear un estado privado para componentes de tipo función.

>[!NOTE]
>Al usar unicamente <code style="color: #0ad1b8">export</code> en la definición de un componente se pueden declarar más de un componente en un solo archivo, se se utiliza el <code style="color: #0ad1b8">export default</code> solo se debe tener un solo componente dentro del archivo.


