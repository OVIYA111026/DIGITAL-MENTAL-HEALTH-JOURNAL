import React, { Component } from 'react'

export class Lifecycle extends Component {
    constructor(state){
        super(state);
        this.state={
            value:0
        }
    }
    componentDidMount(){
        console.log("React Component Intialization");
    }
    componentDidUpdate(){
        console.log("State value updated"+this.state.value);
    }
    componentWillUnmount(){
        console.log("Remove the dom");
    }

  render() {
    return (
      <div>
       <h1>{this.state.value}</h1>
       <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
      </div>
    )
  }
}

export default Lifecycle


