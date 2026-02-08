import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: "20px",
            margin: "20px",
            border: "2px solid red",
            backgroundColor: "#ffe6e6",
          }}
        >
          <h1>Something went wrong!</h1>
          <p style={{ color: "red", whiteSpace: "pre-wrap" }}>
            {this.state.error?.toString()}
          </p>
          <details>
            <summary>Stack trace:</summary>
            <pre style={{ fontSize: "12px", overflow: "auto" }}>
              {this.state.error?.stack}
            </pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
