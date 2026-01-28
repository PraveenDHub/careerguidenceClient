import { useRouteError, Link } from "react-router-dom";
const styles = {
    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f9f9f9, #ffe5d0)",
    },
    card: {
        textAlign: "center",
        background: "#fff",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        maxWidth: "400px",
    },
    code: {
        fontSize: "48px",
        marginBottom: "10px",
    },
    title: {
        fontSize: "24px",
        marginBottom: "10px",
    },
    message: {
        color: "#555",
        marginBottom: "20px",
    },
    button: {
        textDecoration: "none",
        padding: "10px 20px",
        background: "#ff8c42",
        color: "#fff",
        borderRadius: "8px",
        fontWeight: "bold",
    },
};

function ErrorPage() {
    const error = useRouteError();

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.code}>😵 Oops!</h1>
                <h2 style={styles.title}>Something went wrong</h2>

                <p style={styles.message}>
                    {error?.statusText || error?.message || "Page not found"}
                </p>

                <Link to="/" style={styles.button}>
                    Go Back Home
                </Link>
            </div>
        </div>
    );
}

export default ErrorPage;
