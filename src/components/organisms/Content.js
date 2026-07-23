import { useEffect, useState } from "react";
import ThemeService from "../../services/ThemeService";

export default function Content() {

    const [theme, setTheme] = useState(ThemeService.getTheme());

    useEffect(() => {

        ThemeService.attach(setTheme);

        return () => ThemeService.detach(setTheme);

    }, []);

    return (

        <div
            style={{
                padding: "50px",
                background: theme === "Light" ? "white" : "black",
                color: theme === "Light" ? "black" : "white"
            }}
        >

            <h2>Content Area</h2>

            <p>This content changes according to the selected theme.</p>

        </div>

    );
}