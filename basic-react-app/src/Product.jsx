import Prices from './Prices.jsx'
import './Product.css'
let base = {alignItems: "baseline"};
function Product({title, idx}) {
    let desc = [["8000 DPI","Very Fast & Movable"], ["RGB Lighting","Multi-Color"], ["Ergonomic Design","Swift-Movement"],[ "Wireless and Light-Weight","Dual Connection"]];
    let oldPrices = ["1560", "750", "1200", "1000"];
    let newPrices = ["1499", "699", "999", "899"];
    return(
        <div className="Product">
            <h2>{title}</h2>
            <p>{desc[idx][0]}</p>
            <p>{desc[idx][1]}</p>
            <Prices oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} style={base}/>
        </div>
    )
}

export default Product;














































// import './Product.css'
// // let maps = ["Iron", "Copper", "Platinium"];
// // let mapped = maps.map((item) => <li>{item}</li>)
// function Product({price, title}) {
//     // let signal = {backgroundColor: price > 25000? "green": ""};
//     // let isDiscount = price > 25000 ? (price)-((price)*(5/100)) : price;

//     return(
//         <div className='Product' style={signal}>

//         </div>
//     )

//     // if(price > 25000) {
//     //     return (
//     //         <div className='Product'>
//     //             <h1>{title}</h1>
//     //             <p>Actual Price:{price}</p>
//     //             <p>Discount Applied Price:{(price)-((price)*(5/100))}</p>
//     //         </div>

//     //     )
//     // }
//     // else{
//     //     return(
//     //         <div className="Product">
//     //             <h1>{title}</h1>
//     //             {/* <p>{props.array}</p>
//     //             <p>{props.objec?.a}</p>
//     //             <p>{mapped}</p> */}
//     //             <p>Price:{price}</p>
//     //         </div>
//     //     )
//     // }   
// }
// export default Product;