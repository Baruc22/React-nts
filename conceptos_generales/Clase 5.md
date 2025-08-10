___

1. <code style="color: #0ad1b8">Ciclo de vida de un componente:</code> métodos o funciones que se ejecutan de forma automática, cuando el componente va aparecer, cuando a sufrido algún cambio o cuando desaparece de la vista. ==Todos ellos conllevan alguna ejecución de una función==.
	1. **Primera fase**: montaje (<code style="color: #0ad1b8">Mounting</code>).
	2. **Segunda fase**: actualización (<code style="color: #0ad1b8">Updating</code>). Cuando el componente sufre algún cambio el estado, cuando recibe nuevas <code style="color: #0ad1b8">props</code>.
	3. **Tercera fase**: desmontaje o desaparición del componente (<code style="color: #0ad1b8">Unmounting</code>). Cuando desaparece el componente de la vista.
2. Cuando se hace la instancia de un componente, lo que se hace es llamar al constructor o ejecutar una función concreta, es decir, ==iniciar el montaje de ese componente==. (Esto es dentro de la fase de renderización).
3. Fase de <code style="color: #0ad1b8">commit</code>: donde básicamente se ejecutan determinadas funciones.
	1. <code style="color: #0ad1b8">componentDidMount</code>: es la primera de las funciones que se ejecuta en el ciclo de vida. El componente ya esta montado y ha sido renderizado.
	2. <code style="color: #0ad1b8">componentDidUpdate</code>: tener controlada la actualización del componente.
	3. <code style="color: #0ad1b8">componentWillUnmount</code>: se ejecuta un instante antes de desaparecer el componente de la vista.


![Ciclo-de-vida-de-los-componentes](img/ciclo_de_vida.png)

>[!INFO]
>Características del <code style="color: #0ad1b8">Ciclo de vida</code> en componente de tipo clase y tipo función: [[lifecycle_hooks]].





 