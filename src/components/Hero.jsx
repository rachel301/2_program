export default function Hero() {
    return (
        <>
            <h5>Complete this program if you want to...</h5>
            <ol className="benefits-list">
                <li>Follow a program with guaranteed results</li>
                <li>Get fit and healthy</li>
                <li>Learn more about gym</li>
            </ol>
            <h3>The Rules</h3>
            <p>To complete the program, you must</p>
            <ul className="rules-list">
                <div className="rule-item">
                    <p><b>Rest</b></p>
                    <p>Ensure you take proper rest</p>
                </div>
                <div className="rule-item">
                    <p><b>Reps</b></p>
                    <p>Every rep is a pause rep following a <abbr 
                    title="2 seconds down - 2 seconds pause - 2 
                    seconds up">2 - 2 - 2 tempo</abbr></p>
                </div>
                <div className="rule-item">
                    <p><b>Weight</b></p>
                    <p>Select the right weight for you</p>
                </div>
            </ul>
            <h3>Training Plan</h3>
            <p><b><i>Push &rarr; Pull &rarr; Legs &rarr; Repeat</i></b></p>
        </>
    )
}