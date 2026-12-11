import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('lucenay_studio_config_v1');
      window.localStorage.removeItem('lucenay_studio_lang_v1');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F5F2] p-6 text-center text-[#0C0C0E]">
          <h1 className="font-display text-2xl font-bold tracking-tight">
            LUCENAY Studio
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#52525B]">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleResetAndReload}
            className="mt-5 rounded-lg bg-[#0C0C0E] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Reset &amp; Reload Studio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
