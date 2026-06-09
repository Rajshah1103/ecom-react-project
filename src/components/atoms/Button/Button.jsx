import Spinner from '../Spinner';

const VARIANT_CLASSES = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white border border-blue-600',
    outline: 'bg-transparent hover:bg-blue-50 text-blue-600 border border-blue-600',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 border border-transparent',
};

const SIZE_CLASSES = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
};

const Button = ({ children, variant = 'primary', size = 'md', isLoading = false, isDisabled = false, className = '', ...rest }) => {
    const disabled = isLoading || isDisabled;

    return (
        <button
            disabled={disabled}
            className={`
                inline-flex items-center justify-center gap-2 rounded-md font-medium
                transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
                disabled:opacity-50 disabled:cursor-not-allowed
                ${VARIANT_CLASSES[variant]}
                ${SIZE_CLASSES[size]}
                ${className}
            `}
            {...rest}
        >
            {isLoading && <Spinner size='sm' />}
            {children}
        </button>
    );
};

export default Button;
