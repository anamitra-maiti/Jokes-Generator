import { Component } from "react";
import Joke from "./components/Joke";

export default class App extends Component {
  render() {
    return (
      <div className="App">
        <h1>Joke Generator Using React and Joke API</h1>
        <Joke></Joke>
      </div>
    );
  }
}
