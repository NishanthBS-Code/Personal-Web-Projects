export default function Prices({oldPrice, newPrice}) {
    let root = {backgroundColor: "#e0c367",
        borderBottomLeftRadius: "15px",
        borderBottomRightRadius: "15px",
        height:"25px",paddingTop:"3px"
    }
    return(
        <div style={root}>
            <span style={{textDecoration:"line-through"}}>{oldPrice}</span>
            &nbsp; &nbsp;
            <span>{newPrice}</span>
        </div>
    )
}