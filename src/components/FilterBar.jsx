import "./FilterBar.css"

export default function FilterBar({ searchTerm, typeFilter, statusFilter, handleChange }){
    return (
        <div className="filter-bar">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleChange("search", e.target.value)}
                className="filter search-bar"
                placeholder="Buscar cliente..."
            />
            <select
                value={typeFilter}
                onChange={(e) => handleChange("type", e.target.value)}
                className="filter type-filter"
            >
                <option value="Todos">Todos</option>
                <option value="Hogar">Seguro de hogar</option>
                <option value="Vida">Seguro de vida</option>
                <option value="Auto">Seguro de auto</option>
            </select>
            <select
                value={statusFilter}
                onChange={(e) => handleChange("status", e.target.value)}
                className="filter status-filter"
            >
                <option value="Todos">Todos</option>
                <option value="Activa">Activas</option>
                <option value="Vencida">Vencidas</option>
            </select>
        </div>

    );
}