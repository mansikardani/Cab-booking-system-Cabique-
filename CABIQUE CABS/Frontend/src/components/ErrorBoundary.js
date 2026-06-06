import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-full items-center justify-center bg-[#F8F8F6]">
          <div className="text-center space-y-4">
            <h1 className="text-6xl">ðŸ¤•</h1>
            <h2 className="text-2xl font-bold text-[#1A1A1A]">Something went wrong.</h2>
            <p className="text-[#8A8A8A]">Cabique Cabs encountered an unexpected error.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-[#5DBE3A] text-white px-6 py-2 rounded-xl"
            >
              Back to Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
