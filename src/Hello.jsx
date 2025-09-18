import React from 'react';
import './Hello.css'
import { useLocation, useParams } from 'react-router-dom';
export default function Hello(props) {
    const {n} = useParams();
    const urlstring = new URLSearchParams(useLocation().search);
    const name = urlstring.get('name') ;
    const surename = urlstring.get('surename');
    //let name = 'sutee chaosamut'
    return (<>
        <h1>Hello {n} {name} {surename}</h1>
    </>

    );

}
// function Item({ name,isPack }) {
    
//         return <li>{isPack ? ` ${name} ✅` : name}</li>

    

// }

// export default function Hello(props) {
//     const [count, setCount] = React.useState(0)
//     const [value, setValue] = React.useState('')
//     const onTextChange = (e) => {
//         setValue(e.target.value)
//     }
//     return (<>

//         <ol>
//             <Item name="FlashLight" isPack={true} />
//             <Item name="Tent" />
//             <Item name="towel" />
//         </ol>
//         <button onClick={() => setCount(count + 1)}>Click to Plus</button>
//         <button onClick={() => setCount(count - 1)}>Click to Del</button>
//         <button onClick={() => setCount(0)}>Click to Reset</button>
//         <p>your click {count} times</p>
//         <h1>Change the centimeter value</h1>
//         <h3>input cm</h3>
//         <input type='text' value={value} onChange={onTextChange} />
//         <p>{value} cm = {value / 100} meter </p>
//         <p>{value} cm = {value * 10} milli </p>

//         <p onMouseDown={() => console.log('Mouse Down')}
//             onMouseUp={() => console.log('Mouse Up')
//             }>your click {count} times</p>
//     </>

//     );

// }

