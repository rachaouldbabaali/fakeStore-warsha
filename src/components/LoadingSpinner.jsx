const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="relative">
        <div className="h-20 w-20 rounded-full border-4 border-gray-200"></div>
        <div className="h-20 w-20 rounded-full border-4 border-primary border-t-transparent animate-spin absolute top-0 left-0"></div>
        <div className="text-primary font-semibold mt-4">Loading products...</div>
      </div>
    </div>
  );
};

export default LoadingSpinner;