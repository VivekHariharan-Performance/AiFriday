// src/components/LoadingStates.jsx
// Reusable loading/error components for consistent UI

import React from 'react';

/**
 * Loading Skeleton - Shimmer animation while fetching data
 */
export const LoadingSkeleton = ({ count = 3 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
      </div>
    ))}
  </div>
);

/**
 * Full Page Loading Spinner
 */
export const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center min-h-screen gap-4">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 border-4 border-blue-200 dark:border-gray-700 rounded-full animate-spin-slow border-t-blue-600 dark:border-t-blue-400"></div>
    </div>
    <p className="text-gray-600 dark:text-gray-400">{message}</p>
  </div>
);

/**
 * Error State Component
 */
export const ErrorState = ({ 
  message = 'Something went wrong', 
  onRetry = null,
  icon = '⚠️'
}) => (
  <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-4">
    <div className="text-6xl">{icon}</div>
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Error
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  </div>
);

/**
 * Empty State Component
 */
export const EmptyState = ({ 
  title = 'No data',
  message = 'Nothing to show yet',
  icon = '📭',
  action = null
}) => (
  <div className="flex flex-col items-center justify-center py-12 gap-4">
    <div className="text-5xl">{icon}</div>
    <div className="text-center">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {message}
      </p>
      {action && action}
    </div>
  </div>
);

/**
 * Data Loading Hook
 */
export const useDataLoader = (fetchFn, initialData = null) => {
  const [data, setData] = React.useState(initialData);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const load = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load data');
      console.error('Data loading error:', err);
    } finally {
      setLoading(false);
    }
  }, [fetchFn]);

  React.useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
};

export default {
  LoadingSkeleton,
  LoadingSpinner,
  ErrorState,
  EmptyState,
  useDataLoader,
};
