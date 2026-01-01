export default function Die(props) {
    const styles = {
        backgroundColor: props.isHeld ? "#59E391" : "white",
        border: "1px solid black",
        padding: "15px",
        fontSize: "1.5rem",
        cursor: "pointer"
    }

    return (
        <div style={styles} onClick={props.hold}>
            {props.value}
        </div>
    )
}
