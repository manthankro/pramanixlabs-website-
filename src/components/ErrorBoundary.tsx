import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-white">
          <div className="max-w-md rounded-xl border border-obsidian-border bg-obsidian-card p-8">
            <p className="font-mono text-xs text-cyan-glow">Recovery notice</p>
            <h1 className="mt-2 font-display text-2xl font-medium">Something went wrong</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              We hit an unexpected issue while rendering the page. Reloading usually resolves it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-cyan-glow px-6 text-xs font-semibold text-obsidian hover:bg-cyan-ice"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
