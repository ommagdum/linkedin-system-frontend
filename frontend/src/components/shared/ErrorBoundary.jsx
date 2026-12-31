import { Component } from "react";
import { ErrorState } from "@/components/shared/ErrorState";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected error occurred.",
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, message: "" });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          message={this.state.message}
          onRetry={this.handleReset}
          className="min-h-[240px]"
        />
      );
    }
    return this.props.children;
  }
}
