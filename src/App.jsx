import React from "react";
import SearchBar from "./components/SearchBar";

function App() {
    return (
        <div style={styles.container}>
            <h1 style={styles.header}>🔍 Wyszukiwanie w projekcie</h1>
            <SearchBar />
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        backgroundColor: "#f7f7f7",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
    },
    header: {
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "20px",
        color: "#333",
    },
};

export default App;
