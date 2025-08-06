// import React, { useState,memo } from "react";
import React, { Component, memo } from "react";
                                              // Functional Component 
// const MemoChild=memo(Child);

// function Counter(){
//     const[value,setVAlue]=useState(0);
//     return(
//         <div>
//             <p>{value}</p>
//             <button onClick={()=>setVAlue(value+1)}>Increase</button>
//             {/* <Child/> */}
//             <MemoChild/>
//         </div>
//     )
// }

// function Child(){
//     console.log("Am From Child");
// }

                                             // USing Class Components 
                                             
const MemoChild = memo(function Child() {
  console.log("Am From Child");
 return<p>I Am Child</p>;
});
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      value: 0
    };
  }
  handleIncrease = () => {
    this.setState({ value: this.state.value + 1 });
  };

  render() {
    return (
      <>
        <p>{this.state.value}</p>
        <button onClick={this.handleIncrease}>Increase</button>
        {/* <MemoChild /> */}
        <Child/>
      </>
    );
  }
}
class Child extends Component{
    shouldComponentUpdate(nextProps){
        return false;
    }
    render(){
        return(
            console.log("am from child")
        )
    }
}
export default Counter;