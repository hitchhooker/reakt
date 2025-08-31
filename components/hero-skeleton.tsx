export default function HeroSkeleton() {
  return (
    <div className="min-h-screen flex items-center px-6 lg:px-12 py-12" style={{ backgroundColor: "#00181e" }}>
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        {/* Left Content Skeleton */}
        <div className="space-y-8">
          <div className="space-y-6">
            {/* Title skeleton */}
            <div className="space-y-4">
              <div className="hero-skeleton h-16 lg:h-20 w-full rounded"></div>
              <div className="hero-skeleton h-16 lg:h-20 w-4/5 rounded"></div>
            </div>

            {/* Description skeleton */}
            <div className="space-y-3">
              <div className="hero-skeleton h-6 w-full rounded"></div>
              <div className="hero-skeleton h-6 w-3/4 rounded"></div>
            </div>

            {/* Buttons skeleton */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="hero-skeleton h-14 w-48 rounded"></div>
              <div className="hero-skeleton h-14 w-52 rounded"></div>
            </div>
          </div>

          {/* Features skeleton */}
          <div className="space-y-8 pt-12">
            <div className="hero-skeleton h-8 w-64 rounded"></div>
            <div className="grid gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="hero-skeleton w-12 h-12 rounded-full flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="hero-skeleton h-6 w-48 rounded"></div>
                    <div className="hero-skeleton h-4 w-full rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content Skeleton */}
        <div className="flex justify-center lg:justify-end">
          <div className="hero-skeleton w-80 h-80 lg:w-96 lg:h-96 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}
