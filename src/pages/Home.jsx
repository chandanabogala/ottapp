import React from 'react';
import { useContent } from '../context/ContentContext';
import HeroBanner from '../components/Movie/HeroBanner';
import CategoryCarousel from '../components/Movie/CategoryCarousel';
import { HeroSkeleton, CardSkeleton } from '../components/Common/Skeleton';

const Home = () => {
  const {
    trending,
    popularMovies,
    popularTVShows,
    topRated,
    actionList,
    comedyList,
    horrorList,
    romanceList,
    sciFiList,
    continueWatching,
    loading,
    error
  } = useContent();

  if (loading) {
    return (
      <div className="bg-background min-h-screen pb-12">
        <HeroSkeleton />
        <div className="mt-8 flex flex-col gap-8 px-6 sm:px-12 md:px-16">
          <div className="flex flex-col gap-3">
            <div className="h-6 w-48 rounded shimmer"></div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
              <CardSkeleton count={5} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && trending.length === 0) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md flex flex-col gap-4">
          <h2 className="text-xl font-bold text-accent">An error occurred</h2>
          <p className="text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  // Pick first trending item as featured billboard
  const featuredMovie = trending[0] || popularMovies[0];

  return (
    <div className="bg-background min-h-screen pb-16 overflow-x-hidden">
      {/* Featured cinematic header */}
      <HeroBanner movie={featuredMovie} />

      {/* Main categories listing layout */}
      <div className="flex flex-col gap-6 -mt-16 sm:-mt-24 md:-mt-32 relative z-20 pb-4">
        {/* Continue Watching row */}
        {continueWatching && continueWatching.length > 0 && (
          <CategoryCarousel
            title="Continue Watching"
            items={continueWatching}
            isHorizontal={true}
          />
        )}

        {/* Trending Now */}
        <CategoryCarousel
          title="Trending Now"
          items={trending}
          isHorizontal={true}
        />

        {/* Popular Movies */}
        <CategoryCarousel
          title="Popular Movies"
          items={popularMovies}
          isHorizontal={true}
        />

        {/* Popular TV Shows */}
        <CategoryCarousel
          title="Popular TV Shows"
          items={popularTVShows}
          isHorizontal={true}
        />

        {/* Top Rated */}
        <CategoryCarousel
          title="Top Rated Blockbusters"
          items={topRated}
          isHorizontal={false}
        />

        {/* Genre Tracks */}
        <CategoryCarousel
          title="Sci-Fi Thrillers"
          items={sciFiList}
          isHorizontal={true}
        />

        <CategoryCarousel
          title="Action & Adventure"
          items={actionList}
          isHorizontal={true}
        />

        <CategoryCarousel
          title="Comedy Hits"
          items={comedyList}
          isHorizontal={true}
        />

        <CategoryCarousel
          title="Horror & Mysteries"
          items={horrorList}
          isHorizontal={false}
        />

        <CategoryCarousel
          title="Romance Collection"
          items={romanceList}
          isHorizontal={true}
        />
      </div>
    </div>
  );
};

export default Home;
