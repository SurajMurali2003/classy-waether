import React from "react";

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 5 };
    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleIncremnet = this.handleIncremnet.bind(this);
  }

  handleDecrement() {
    this.setState((curState) => {
      return { count: curState.count - 1 };
    });
  }

  handleIncremnet() {
    this.setState((curState) => {
      return { count: curState.count + 1 };
    });
  }

  render() {
    return (
      <>
        <button onClick={this.handleDecrement}>-</button>
        <span> {this.state.count} </span>
        <button onClick={this.handleIncremnet}>+</button>
      </>
    );
  }
}

export default Counter;
