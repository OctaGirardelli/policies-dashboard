import "./Stats.css";

export default function Stats ({ totalCount, activeCount }) {
    const expiredCount = totalCount - activeCount;

    return (
        <div className="stats">
            <div className="stat stat-total">
                <h2>Total</h2>
                <h3>{totalCount}</h3>
            </div>
            <div className="stat stat-active">
                <h2>Activas</h2>
                <h3>{activeCount}</h3>
            </div>
            <div className="stat stat-expired">
                <h2>Vencidas</h2>
                <h3>{expiredCount}</h3>
            </div>
        </div>
    );
}