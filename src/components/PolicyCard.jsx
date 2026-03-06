import { useState } from "react";
import caretDown from "../assets/caret-down.svg";
import "./PolicyCard.css";

export default function PolicyCard({ policy }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="policy-card">
            <div className="policy-card-data">
                <p><strong>{policy.cliente}</strong></p>
                <p><strong>Seguro de: </strong>{policy.tipo}</p>
                <p><strong>Estado: </strong>{policy.estado}</p>

                {expanded && (
                    <div className="policy-card-expanded-content">
                        <p><strong>Prima: </strong>${policy.prima}</p>
                        <p><strong>Inicio: </strong>{policy.inicio}</p>
                        <p><strong>Vencimiento: </strong>{policy.vencimiento}</p>
                        <p><strong>Cobertura: </strong>{policy.cobertura}</p>
                        <p><strong>Descripción: </strong>{policy.descripcion}</p>
                    </div>
                )}
            </div>

            <button 
                className="expand-btn"
                onClick={() => setExpanded(prev => !prev)}
            >
                <img 
                    src={caretDown}
                    className={expanded ? "caret expanded" : "caret"}
                    alt={expanded ? "Contraer póliza" : "Expandir póliza"}
                />
            </button>
        </div>
    );
}