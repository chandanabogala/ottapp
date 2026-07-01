import React from 'react';

export const CardSkeleton = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2 shrink-0 w-[200px] sm:w-[240px] md:w-[280px]">
          <div className="aspect-[16/9] w-full rounded-xl shimmer border border-white/5"></div>
          <div className="h-4 w-3/4 rounded-md shimmer mt-1"></div>
          <div className="flex gap-2 items-center">
            <div className="h-3 w-1/4 rounded-md shimmer"></div>
            <div className="h-3 w-1/4 rounded-md shimmer"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export const HeroSkeleton = () => {
  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] bg-background border-b border-white/5 shimmer">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent flex flex-col justify-end p-8 md:p-16 gap-4">
        <div className="h-10 w-1/3 rounded-lg shimmer max-w-sm"></div>
        <div className="h-4 w-1/2 rounded-md shimmer max-w-md mt-2"></div>
        <div className="h-4 w-2/5 rounded-md shimmer max-w-sm"></div>
        <div className="flex gap-4 mt-4">
          <div className="h-12 w-28 rounded-xl shimmer"></div>
          <div className="h-12 w-28 rounded-xl shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export const DetailSkeleton = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/3 aspect-[2/3] max-w-[360px] rounded-2xl shimmer border border-white/5 self-start"></div>
      <div className="flex-1 flex flex-col gap-4">
        <div className="h-12 w-3/4 rounded-lg shimmer"></div>
        <div className="flex gap-3 mt-2">
          <div className="h-6 w-16 rounded shimmer"></div>
          <div className="h-6 w-16 rounded shimmer"></div>
          <div className="h-6 w-20 rounded shimmer"></div>
        </div>
        <div className="h-24 w-full rounded-lg shimmer mt-4"></div>
        <div className="h-6 w-1/4 rounded shimmer mt-4"></div>
        <div className="flex gap-4 mt-2">
          <div className="h-10 w-24 rounded-lg shimmer"></div>
          <div className="h-10 w-24 rounded-lg shimmer"></div>
          <div className="h-10 w-24 rounded-lg shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export const GridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="aspect-[2/3] w-full rounded-2xl shimmer border border-white/5"></div>
          <div className="h-4 w-3/4 rounded-md shimmer mt-1"></div>
          <div className="h-3 w-1/2 rounded-md shimmer"></div>
        </div>
      ))}
    </div>
  );
};
