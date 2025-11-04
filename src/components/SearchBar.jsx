import React, { useState } from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./SearchBar.css";

const mockData = [
    { id: 1, type: "projekt", name: "System zarządzania zadaniami" },
    { id: 2, type: "użytkownik", name: "Anna Kowalska" },
    { id: 3, type: "notatka", name: "Spotkanie z klientem – 03.11" },
    { id: 4, type: "projekt", name: "Aplikacja mobilna dla zespołu" },
    { id: 5, type: "użytkownik", name: "Jan Nowak" },
    { id: 6, type: "notatka", name: "Pomysły na Q1 2025" },
];

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (!value.trim()) {
            setResults([]);
            return;
        }

        const filtered = mockData.filter((item) =>
            item.name.toLowerCase().includes(value.toLowerCase())
        );
        setResults(filtered);
    };

    return (
        <div className="searchbar-container">
            <div className="searchbar">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    value={query}
                    onChange={handleSearch}
                    placeholder="Szukaj projektów, użytkowników, notatek..."
                />
            </div>

            <AnimatePresence>
                {results.length > 0 && (
                    <motion.ul
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="results-list"
                    >
                        {results.map((item) => (
                            <li key={item.id} className="result-item">
                                <span className="result-type">{item.type.toUpperCase()}</span>
                                <span className="result-name">{item.name}</span>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
