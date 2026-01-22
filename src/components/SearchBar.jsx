import React from "react";

export default function SearchBar({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Search games"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
                width: "100%",
                padding: "14px 16px",
                fontSize: "15px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                outline: "none",
                marginBottom: "24px",
            }}
        />
    );
}
