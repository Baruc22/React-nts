____
![Baruc Cisneros Cruz](img/modelo-MVC.png)

1. En el <code style="color: #0ad1b8">Modelo-Vista-Controlador (MVC)</code>, el controlador interactúa entre el modelo (datos, información) y la vista, que es la forma en que representamos la información.
2. En un modelo Vista-Controlador puro se tiene una vista, un controlado y un modelo.
3. En el <code style="color: #0ad1b8">Modelo-Vista-Controlador de la vista (MVCV)</code>, que es el que se esta utilizando, se tiene un pequeño controlador para cada una de las pequeñas vistas, en cada componente.
4. El modelo de datos contiene las información con la que trabaja la aplicación.
5. El controlador recibe datos del modelo y a su vez actualiza el modelo.
6. Dentro de este paradigma de React, cada uno de los archivos .jsx están compuestos por:
	1. El controlador, que básicamente es la clase o la función. Es el JavaScript puro dentro de la función. Envía información los datos a la vista.
	2. La vista que es el render o el return de la función. Es realmente el HTML o jsx.
	3. El modelo que es el estado de los datos que se están pintando en la vista. Es el estado del componente o de la aplicación.
7. El controlador envía los datos a la vista.
10. El usuario solicita datos al controlador a través de la vista y luego el controlador interactúa con el modelo para proporcionar dichos datos.
11. Lo que se debe buscar siempre es que la lógica de la aplicación se maneje en los componentes más altos de la jerarquía en el árbol de componentes.
12. Los componentes hijos deben contener procesos muy básicos, con la idea únicamente de interactuar con los componentes contenedores o padres, quienes controlan todo el modelo y la vista.
13. Jerarquía de componentes: 
	1. <code style="color: #0ad1b8">Componentes vista y páginas (pages)</code>.
	2. <code style="color: #0ad1b8">Componentes contenedores</code>.
	3. <code style="color: #0ad1b8">Componentes puros (pure)</code>.
14. La diferencia entre una vista y un componente contenedor es que la vista puede tener varios componentes contenedores y un contendedor engloba un componente puro para interactuar con el mediante la comunicación de información. Las operaciones complejas están asociadas con el componente contenedor mientras que la vista sirve únicamente para pintarlos.
15. El modelo de datos, o los datos que se van a gestionar, por ejemplo, las clases que están asociados con los estados de los componentes. El modelo esta asociado a los datos que se tienen que representar en la vista a través del controlador.
16. El modelo puede ser muy privado a nivel de componente o ser global.