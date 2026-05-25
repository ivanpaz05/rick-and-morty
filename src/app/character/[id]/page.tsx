"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { CharacterT } from "@/app/types/Character";
import api from "@/api/api";
import { useParams } from "next/navigation";
import Link from "next/link";




const CharacterDetailPage = () => {

    const params = useParams();
    const id = params.id as string;

    const [personaje, setPersonaje] = useState<CharacterT |  null>(null);
    const [loading, setLoading] = useState(true);
    const [hayError, setHayError] = useState(false);


    useEffect(()=>{
        try{
            api.get(`/character/${id}`).then((e)=>{
                setPersonaje(e.data);
            }).catch(()=>{
                setHayError(true);
            }).finally(()=>{
                setLoading(false);
            });
        }catch(e){
            alert(String(e));
            setLoading(false);
        }
    },[id]);


    if(loading) return (<h1 className="MensajeDetalle">Loading...</h1>);

    if(hayError || !personaje) return (
        <div className="DetalleContainer">
            <Link className="VolverLink" href="/">{"<--"} Volver</Link>
            <h2 className="MensajeDetalle">Personaje no encontrado</h2>
        </div>
    );


    return (
        <div className="DetalleContainer">

            <Link className="VolverLink" href="/">{"<--"} Volver</Link>

            <div className="DetalleCard">
                <img src={personaje.image} alt={personaje.name}/>
                <div className="DetalleInfo">
                    <h1>{personaje.name}</h1>
                    <p><b>Género:</b> {personaje.gender}</p>
                    <p><b>Estado:</b> {personaje.status}</p>
                    <p><b>Especie:</b> {personaje.species}</p>
                    <p><b>ID:</b> {personaje.id}</p>
                    <p><b>Origen:</b> {personaje.origin.name}</p>
                    <p><b>Location:</b> {personaje.location.name}</p>
                </div>
            </div>

        </div>
    )
};


export default CharacterDetailPage;
