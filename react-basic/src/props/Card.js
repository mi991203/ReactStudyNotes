export function Card({ children, title }) {
    return (
        <div className="card">
        <div className="card-content">
            <h1>{title}</h1>
            {children}
        </div>
        </div>
    );
}