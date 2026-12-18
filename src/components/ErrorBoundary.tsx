import React from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Something went wrong while communicating with the camp booking service.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.error) {
          friendlyMessage = `Access or connection issue: ${parsed.error}`;
        }
      } catch {
        if (this.state.errorMessage) {
          friendlyMessage = this.state.errorMessage;
        }
      }

      return (
        <div className="min-h-screen bg-[#F7F4EC] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#D8DCD4] rounded-2xl p-8">
            <div className="flex items-center gap-3 text-[#54341E] mb-4">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h2 className="text-xl font-semibold text-[#16241B]">
                Unable to Complete Request
              </h2>
            </div>
            <p className="text-sm text-[#4A594F] leading-relaxed mb-6">
              {friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.reload();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-medium hover:bg-[#163320] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Camp Portal
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
