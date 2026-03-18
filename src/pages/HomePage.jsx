import { Title } from "../components/title/Title"
import { Timer } from "../components/timer/Timer"
import "./styles.css"

export function HomePage() {
    return(
        <div className="pomodoro-container">
            <Title />
            <Timer />
        </div>
    )
}