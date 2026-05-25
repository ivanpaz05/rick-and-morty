"use client";
import "./styles.css";




const Paginador = ({totalPages, page, setPage}: {
    totalPages: number,
    page: number,
    setPage: (p: number) => void
}) => {


    const construirPaginas = () => {
        const paginas = new Set<number>();

        for(let i = 1; i <= 3 && i <= totalPages; i++){
            paginas.add(i);
        }

        if(page >= 1 && page <= totalPages){
            paginas.add(page);
        }

        for(let i = Math.max(1, totalPages - 2); i <= totalPages; i++){
            paginas.add(i);
        }

        return Array.from(paginas).sort((a, b) => a - b);
    };


    const paginas = construirPaginas();
    const hayAnterior = page > 1;
    const haySiguiente = page < totalPages;


    return(
        <div className="PaginadorContainer">

            {hayAnterior && <div className="arrowContainer" onClick={()=>{
                setPage(page - 1);
            }}><p>{"<"}</p></div>}

            {paginas.map((p)=>(
                <div
                    key={p}
                    className={p === page ? "pageItem pageItemActive" : "pageItem"}
                    onClick={()=>{
                        setPage(p);
                    }}
                >
                    <p>{p}</p>
                </div>
            ))}

            {haySiguiente && <div className="arrowContainer" onClick={()=>{
                setPage(page + 1);
            }}><p>{">"}</p></div>}

        </div>
    )
};

export default Paginador;
