import Product from './Product.jsx'
let styles = {display:"flex", 
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center"
}
function ProductTab() {
    return(
        <div style={styles}>
        <Product title=" Veda Mouse" idx={0}/>
        <Product title="LED kit" idx={1}/>
        <Product title="Arduino-156" idx={2}/>
        <Product title="Twin Earbuds" idx={3}/>
        </div>
    )
}

export default ProductTab;
















































// import Product from './product.jsx'
// import Msg from './Msg.jsx'
// // let arr = ["Wheat", "Corn", "Rice"];
// // console.log(arr);
// // let obj = {a : "Nishanth", b: "25", c: "India"};
// // console.log(obj);
// function ProductTab() {
//     return(


//         // <>
//         //     <Product title="Farming Simulator 1" array = {arr} objec = {obj}/>
//         //     <Product title="Farming Simulator 2" />
//         //     <Product title="Farming Simulator 3"/>
//         // </>
//         // <>
//         // {/* <Product price={15000} title={"F3"}/>
//         // <Product price={17000} title={"F2"}/>
//         // <Product price={30000} title={"F1"}/> */}
//         // <Msg text = "Hello Maran" color="red"/>
//         // <Msg text = "Hello Mara" color="green"/>
//         // <Msg text = "Hello Mar" color="blue"/>
//         // </>
//     )
// }
// export default ProductTab;