"use client";
import { GeneroT } from "@/app/types/Character";
import "./styles.css";




const generos: GeneroT[] = ["female", "male", "genderless", "unknown"];


const FiltroGenero = ({genero, setGenero}: {
    genero: GeneroT,
    setGenero: (g: GeneroT) => void
}) => {

    const cambiarGenero = () => {
        const indice = generos.indexOf(genero);
        const siguiente = (indice + 1) % generos.length;
        setGenero(generos[siguiente]);
    };

    return (
        <div className="FiltroGeneroContainer" onClick={cambiarGenero}>
            <p>Género: <b>{genero}</b></p>
        </div>
    )
};

export default FiltroGenero;
