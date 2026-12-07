import { Clock, Home, MapPin, Star } from 'lucide-react';
import { showPlaceholders, trustItems, recentJobs } from '@/lib/site-data';

const icons = { star: Star, clock: Clock, home: Home, pin: MapPin };

// Items with value: null are waiting on the client. They only show (marked) in dev or preview builds.
export function TrustStrip() {
  const items = trustItems.filter((item) => item.value || showPlaceholders);
  return (
    <section className="trustStrip" aria-label="Why choose ACE Power Shutter">
      <ul className="wrap trustList">
        {items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.label} className={item.value ? 'trustItem' : 'trustItem isPlaceholder'}>
              <Icon size={20} aria-hidden="true" />
              <span>
                <b>{item.value || item.placeholder}</b>
                {item.label}
              </span>
              {!item.value && <em>To confirm</em>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// Before and after photos of real jobs. Hidden until recentJobs has entries (placeholders show in dev or preview builds).
export function RecentJobs() {
  const jobs = recentJobs.length
    ? recentJobs
    : showPlaceholders
      ? [
          { title: 'Motor replacement', suburb: 'Suburb' },
          { title: 'Stuck shutter repair', suburb: 'Suburb' },
          { title: 'New window shutters', suburb: 'Suburb' },
        ]
      : [];
  if (!jobs.length) return null;
  return (
    <section className="section recentJobs">
      <div className="wrap">
        <div className="eyebrow">Recent work</div>
        <h2>Before and after.</h2>
        <div className="jobsGrid">
          {jobs.map((job, i) => (
            <article className="jobCard" key={`${job.title}-${i}`}>
              <div className="jobPhotos">
                {['before', 'after'].map((side) => (
                  <figure key={side}>
                    {job[side] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={job[side]} alt={`${job.title} in ${job.suburb}, ${side}`} loading="lazy" />
                    ) : (
                      <div className="photoPlaceholder">{side} photo</div>
                    )}
                    <figcaption>{side}</figcaption>
                  </figure>
                ))}
              </div>
              <h3>{job.title}</h3>
              <p>{job.suburb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
