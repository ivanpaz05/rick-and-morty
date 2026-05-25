import { CharacterT } from "@/app/types/Character";
import Link from "next/link";
import "./styles.css";




const CharacterCard = ({personaje} : {personaje: CharacterT}) => {
    return(
        <Link className="LinkCard" href={`/character/${personaje.id}`}>
            <div className="ContainerCard">
                <img src={personaje.image} alt={personaje.name}/>
                <div className="InfoContainer">
                    <h1>{personaje.name}</h1>
                    <p>Estado: {personaje.status}</p>
                    <p>Género: {personaje.gender}</p>
                </div>
            </div>
        </Link>
    )
};

export default CharacterCard;
