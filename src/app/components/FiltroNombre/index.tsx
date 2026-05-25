"use client";
import { useState } from "react";
import "./styles.css";




const FiltroNombre = ({onBuscar}: {onBuscar: (nombre: string) => void}) => {

    const [texto, setTexto] = useState("");

    const handleBuscar = () => {
        onBuscar(texto);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === "Enter"){
            handleBuscar();
        }
    };

    return (
        <div className="FiltroNombreContainer">
            <input
                type="text"
                placeholder="Buscar por el nombre"
                value={texto}
                onChange={(e)=>setTexto(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleBuscar}>Buscar</button>
        </div>
    )
};

export default FiltroNombre;
