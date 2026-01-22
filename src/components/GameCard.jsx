import React from "react";

export default function GameCard({ game }) {
    return (
        <div
            style={{
                background: "#ffffff",
                borderRadius: "14px",
                padding: "12px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
            }}
        >
            {game.discount_percent && (
                <div
                    style={{
                        alignSelf: "flex-start",
                        background: "#ff4747",
                        color: "#fff",
                        padding: "4px 8px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: "600",
                    }}
                >
                    -{game.discount_percent}%
                </div>
            )}

            <img
                src={game.image}
                alt={game.title}
                style={{
                    width: "100%",
                    borderRadius: "10px",
                    objectFit: "cover",
                }}
            />

            <h3
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    margin: "0",
                    minHeight: "38px",
                }}
            >
                {game.title}
            </h3>

            <span
                style={{
                    fontSize: "12px",
                    color: "#777",
                }}
            >
        {game.platform} · {game.region}
      </span>

            <div
                style={{
                    marginTop: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {game.old_price && (
                    <span
                        style={{
                            fontSize: "12px",
                            textDecoration: "line-through",
                            color: "#999",
                        }}
                    >
            €{game.old_price.toFixed(2)}
          </span>
                )}

                <strong
                    style={{
                        fontSize: "18px",
                        color: "#111",
                    }}
                >
                    €{game.price.toFixed(2)}
                </strong>
            </div>
        </div>
    );
}
