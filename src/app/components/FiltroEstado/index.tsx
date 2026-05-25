"use client";
import { EstadoT } from "@/app/types/Character";
import "./styles.css";




const estados: EstadoT[] = ["alive", "dead", "unknown"];


const FiltroEstado = ({estado, setEstado}: {
    estado: EstadoT,
    setEstado: (e: EstadoT) => void
}) => {

    const cambiarEstado = () => {
        const indice = estados.indexOf(estado);
        const siguiente = (indice + 1) % estados.length;
        setEstado(estados[siguiente]);
    };

    return (
        <div className="FiltroEstadoContainer" onClick={cambiarEstado}>
            <p>Estado: <b>{estado}</b></p>
        </div>
    )
};

export default FiltroEstado;
