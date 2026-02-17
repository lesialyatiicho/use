import { useEffect, useRef, useState } from "react";

export default function App() {
    const sectionRef = useRef(null);
    const inputRef = useRef(null);

    const [loaded, setLoaded] = useState(false);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    const scroll = () => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const focus = () => {
        inputRef.current?.focus();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    return (
        <div style={{ padding: 20, fontFamily: "Arial" }}>
            <div>
                <span>{loaded ? "Loaded" : "Loading..."}</span>
                <button onClick={scroll} style={{ marginLeft: 10 }}>
                    Scroll
                </button>
            </div>

            <div style={{ height: "120vh" }} />

            <div ref={sectionRef} style={{ padding: 20 }}>
                <button onClick={focus}>Focus</button>

                <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
                    <input
                        ref={inputRef}
                        placeholder="Type something"
                        required
                    />
                    <button type="submit" style={{ marginLeft: 8 }}>
                        Send
                    </button>
                </form>
            </div>

            {showModal && (
                <div
                    onClick={() => setShowModal(false)}
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(0,0,0,0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                >
                    <div
                        style={{
                            background: "white",
                            padding: 20,
                            borderRadius: 8
                        }}
                    >
                        Accepted
                    </div>
                </div>
            )}
        </div>
    );
}
