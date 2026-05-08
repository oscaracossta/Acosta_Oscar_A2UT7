import comunidades from '../data/comunidades.js';

const MarcoImagen = ({comunidadSeleccionada}) => {
    if (!comunidadSeleccionada) {
        return <p>
            Di el nombre de una comunidad autónoma
        </p>
    }

    const comunidad = comunidades.find(
        (c) => c.nombre.toLowerCase() === comunidadSeleccionada.toLowerCase()
    ) 

    if (!comunidad) {
        return <p>
            No se ha encontrado la comunidad autónoma "{comunidadSeleccionada}"
        </p>
    } 

    return (
        <div className="marco-imagen">
            <img src={comunidad.imagen} alt ={comunidad.nombre} />
        </div>
    )
} 

export default MarcoImagen