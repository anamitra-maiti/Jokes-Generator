import { Component } from "react";
import "./Button.css";

interface IButtonProps {
  callApi: () => void;
}

export default class Button extends Component<IButtonProps> {
  render() {
    return (
      <button onClick={this.props.callApi}>Click to generate a joke.</button>
    );
  }
}
