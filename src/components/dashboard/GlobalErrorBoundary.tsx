
import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class GlobalErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("AvendCrest application error:", error);
    console.error("Component error details:", errorInfo.componentStack);

    // TODO: Connect an error-monitoring service here.
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-[#15181e] px-5 py-16 text-white">
          <div className="w-full max-w-xl text-center">

            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#D91222]/10">
              <AlertTriangle className="h-10 w-10 text-[#D91222]" />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D91222]">
              AvendCrest
            </p>

            <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
              Something Went Wrong
            </h1>

            <p className="mx-auto mb-9 max-w-md text-base leading-7 text-[#ADAEB0]">
              An unexpected application error occurred. Your experience
              has been interrupted, but you can try reloading the application
              or return to the homepage.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">

              <button
                onClick={this.handleRetry}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D91222] px-6 py-3 font-semibold text-white transition hover:bg-[#b80f1d]"
              >
                <RefreshCw size={18} />
                Reload Application
              </button>

              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Home size={18} />
                Back to Home
              </a>

            </div>

          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default GlobalErrorBoundary;
