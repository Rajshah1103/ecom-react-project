import { Component } from 'react';

class ErrorBoundary extends Component {
    state = { hasError: false, error: null };

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        console.error('[ErrorBoundary]', error, info.componentStack);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div
                    role='alert'
                    className='flex items-center justify-center min-h-[60vh] px-4'
                >
                    <div className='text-center max-w-md'>
                        <p className='text-5xl mb-4'>⚠️</p>
                        <h2 className='text-xl font-bold text-gray-900 mb-2'>
                            Something went wrong
                        </h2>
                        <p className='text-sm text-gray-500 mb-6'>
                            {this.state.error?.message ?? 'An unexpected error occurred.'}
                        </p>
                        <button
                            onClick={this.handleReset}
                            className='px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors'
                        >
                            Try again
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
