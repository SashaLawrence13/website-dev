import { Component } from "react";
import { ORG } from "../config";

// If anything throws while rendering, show a short message instead of a blank page.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("MedSensei page error:", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="error-fallback">
        <h1>Something went wrong</h1>
        <p>Please reload the page. If it keeps happening, email us at {ORG.email}.</p>
        <a className="signup-button" href={import.meta.env.BASE_URL}>Back to the home page</a>
      </div>
    );
  }
}
