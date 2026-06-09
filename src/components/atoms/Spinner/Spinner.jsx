const SIZE_CLASSES = {
    sm: 'h-4 w-4 border-2',
    md: 'h-7 w-7 border-[3px]',
    lg: 'h-12 w-12 border-4',
};

const Spinner = ({ size = 'md' }) => {
    return (
        <div
            className={`animate-spin rounded-full border-gray-200 border-t-blue-600 ${SIZE_CLASSES[size]}`}
        />
    );
};

export default Spinner;
