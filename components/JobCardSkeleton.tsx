
import React from 'react';

const JobCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col gap-4 relative overflow-hidden animate-pulse">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <div className="w-20 h-20 rounded-3xl bg-gray-200 flex-shrink-0" />
        
        <div className="flex-1 w-full space-y-4">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
            <div className="space-y-2 w-full lg:w-2/3">
              <div className="h-7 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-5 bg-gray-100 rounded-lg w-1/2" />
            </div>
            <div className="h-8 bg-gray-50 rounded-2xl w-24" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-4 bg-gray-100 rounded-lg w-full" />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-16 h-7 bg-gray-50 rounded-xl" />
              ))}
            </div>
            <div className="w-32 h-10 bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCardSkeleton;
