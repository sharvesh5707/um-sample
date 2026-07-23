import { useEffect, useState } from "react";
import ThemeService from "../../services/ThemeService";

export default function Footer() {

    const [theme, setTheme] = useState(ThemeService.getTheme());

    useEffect(() => {

        ThemeService.attach(setTheme);

        return () => ThemeService.detach(setTheme);

    }, []);

    return (

        <div
            style={{
                background: theme === "Light" ? "#ddd" : "#333",
                color: theme === "Light" ? "black" : "white",
                padding: "20px"
            }}
        >
            Footer - {theme} Theme
        </div>

    );
}