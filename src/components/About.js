// import User from "./User";
import UserClass from "./UserClass";
import React from "react";
import UserContext from "../utils/UserContext";
class About extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {}
  render() {
    return (
      <div className="about">
        <h1>About us</h1>
        <h2>This is about us page.</h2>
        <UserContext.Consumer>
          {({ loggedInUser }) => <h3 className="font-bold">{loggedInUser}</h3>}
        </UserContext.Consumer>
        <UserClass username="amitbhardwaj080387" />
      </div>
    );
  }
}

export default About;

/**
 - Parent constructor
 -Parent render
  -First child constructor
  - First child render
  <DOM updates, in batch>
  - First child componentDidMount
  - Second child componentDidMount
- Parent componentdidmount
 */
