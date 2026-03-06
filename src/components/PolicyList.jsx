import { useState } from "react";
import { policies } from "../data/policies";
import PolicyCard from "./PolicyCard";
import "./PolicyList.css"
import FilterBar from "./FilterBar";
import Stats from "./Stats";

const normalizeText = (text) => {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
} 

export default function PolicyList() {
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("Todos");
    const [statusFilter, setStatusFilter] = useState("Todos")


    const handleChange = (type, value) => {
        switch(type){
            case "search": 
                setSearchTerm(value);
                break;
            case "type": 
                setTypeFilter(value);
                break;
            case "status": 
                setStatusFilter(value);
                break;
        }
    }

    const normalizedSearchTerm = normalizeText(searchTerm);

    const filteredPolicies = policies.filter(policy => {
        const matchesSearch = normalizeText(policy.cliente).includes(normalizedSearchTerm);
        const matchesType = typeFilter === "Todos" || policy.tipo === typeFilter;
        const matchesStatus = statusFilter === "Todos" || policy.estado === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
    })

    const totalCount = filteredPolicies.length;
    const activeCount = filteredPolicies.filter(policy => policy.estado === "Activa").length;

    return (
        <div className="policy-list-overlay">
            <Stats 
                totalCount={totalCount} 
                activeCount={activeCount}
            />

            <FilterBar
                searchTerm = {searchTerm}
                typeFilter = {typeFilter}
                statusFilter = {statusFilter}
                handleChange = {handleChange}
            />
            
            <div className="policy-list">
                {filteredPolicies.length === 0 ? (
                    <p className="no-results">No se encontraron pólizas con los filtros actuales.</p>
                ) : (
                    filteredPolicies.map((p) => (
                        <PolicyCard 
                            key={p.id}
                            policy={p}
                        />
                    ))
                )}
            </div>
        </div>
    );
}