"use client";
import "./style.css";
import { useEffect, useState } from "react";
import { CharacterT, EstadoT, GeneroT, ResultCharactersT } from "./types/Character";
import api from "@/api/api";
import CharacterCard from "./components/CharacterCard";
import Paginador from "./components/Paginador";
import FiltroEstado from "./components/FiltroEstado";
import FiltroGenero from "./components/FiltroGenero";
import FiltroNombre from "./components/FiltroNombre";




const HomePage = () => {

    const [personajes, setPersonajes] = useState<CharacterT[]>([]);
    const [totalPaginas, setTotalPaginas] = useState(0);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const [estado, setEstado] = useState<EstadoT>("alive");
    const [genero, setGenero] = useState<GeneroT>("male");
    const [nombre, setNombre] = useState<string>("");


    const fetchPersonajes = () => {
        setLoading(true);

        let url = `/character?page=${page}`;
        if(estado) url += `&status=${estado}`;
        if(genero) url += `&gender=${genero}`;
        if(nombre) url += `&name=${nombre}`;

        try{
            api.get(url).then((e)=>{
                const data : ResultCharactersT = e.data;
                setPersonajes(data.results);
                setTotalPaginas(data.info.pages);
            }).catch(()=>{
                setPersonajes([]);
                setTotalPaginas(0);
            }).finally(()=>{
                setLoading(false);
            });
        }catch(e){
            alert(String(e));
            setLoading(false);
        }
    };


    useEffect(()=>{
        fetchPersonajes();
    },[page, estado, genero, nombre]);


    const cambiarEstado = (nuevo: EstadoT) => {
        setEstado(nuevo);
        setPage(1);
    };

    const cambiarGenero = (nuevo: GeneroT) => {
        setGenero(nuevo);
        setPage(1);
    };

    const buscarPorNombre = (nuevo: string) => {
        setNombre(nuevo);
        setPage(1);
    };


    return (
        <div className="HomeContainer">

            <div className="FiltrosContainer">
                <FiltroEstado estado={estado} setEstado={cambiarEstado}/>
                <FiltroGenero genero={genero} setGenero={cambiarGenero}/>
                <FiltroNombre onBuscar={buscarPorNombre}/>
            </div>

            {loading && <h1 className="MensajeInfo">Loading...</h1>}

            {!loading && personajes.length === 0 && (
                <h2 className="MensajeInfo">No se han encontrado personajes con esos filtros</h2>
            )}

            {!loading && personajes.length > 0 && (
                <div className="ListadoContainer">
                    {personajes.map((p)=>(
                        <CharacterCard key={p.id} personaje={p}/>
                    ))}
                </div>
            )}

            {!loading && totalPaginas > 0 && (
                <Paginador totalPages={totalPaginas} page={page} setPage={setPage}/>
            )}

        </div>
    )
};


export default HomePage;
