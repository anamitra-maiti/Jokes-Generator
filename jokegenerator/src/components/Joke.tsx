import { Component } from "react";
import Button from "./Button";
import "./Button.css";
import "../App.css";

interface IState {
  joke: string;
}

export default class Joke extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      joke: "",
    };
  }

  private fetchApi = () => {
    fetch("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
      .then((res) => res.json())
      .then((data) => {
        this.setState({ joke: data.joke });
      })
      .catch(() => this.setState({ joke: "Failed to load joke." }));
  };

  public render() {
    return (
      <div className="joke">
        {/* Button component must receive callApi prop */}
        <Button callApi={this.fetchApi} />
        <p>{this.state.joke}</p>
      </div>
    );
  }
}
