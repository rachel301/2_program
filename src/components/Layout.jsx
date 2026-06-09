export default function Layout(props) {

    const { children } = props

    const header= (
        <header>
            <h1 className="text-gradient">The Program</h1>
            <p><strong>The 30 Simple Workout Plan</strong></p>
        </header>
    )

    const footer = (
        <footer>
            <p>Built by <a href="https://www.google.com"
            target="_blank">Rachel</a></p>
        </footer>
    )

    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}