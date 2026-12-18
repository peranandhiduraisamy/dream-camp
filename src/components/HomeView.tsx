import { useState } from 'react';
import {
  Compass,
  ShieldCheck,
  Trees,
  ArrowRight,
  X,
  Check,
  Clock,
  Users,
} from 'lucide-react';
import {
  ACTIVITIES,
  HERO_IMAGE_PATH,
  type ActivityCategory,
  type ActivityItem,
  type ActivityName,
} from '../data/campData';
import { ActivityVisual } from './ActivityVisual';

interface HomeViewProps {
  onNavigateRegister: (preselectedActivity?: ActivityName) => void;
}

const FILTER_TABS: ('All Activities' | ActivityCategory)[] = [
  'All Activities',
  'High Adventure',
  'Wilderness & Camp',
  'Group & Night',
];

export function HomeView({ onNavigateRegister }: HomeViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [activeFilter, setActiveFilter] = useState<
    'All Activities' | ActivityCategory
  >('All Activities');
  const [selectedActivity, setSelectedActivity] =
    useState<ActivityItem | null>(null);

  const filteredActivities =
    activeFilter === 'All Activities'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeFilter);

  const scrollToActivities = () => {
    const el = document.getElementById('activities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative w-full min-h-[580px] lg:min-h-[650px] bg-[#0F2417] flex items-end overflow-hidden"
      >
        {!heroImgError && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Dream Adventure Camp canvas tents pitched in the misty green hills of Tamil Nadu"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Solid gradient scrim for >= 4.5:1 text contrast (no blur or glassmorphism) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2417]/92 via-[#0F2417]/62 to-[#0F2417]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E5E7E2] uppercase">
              Tamil Nadu, India · Western Ghats Wilderness Basecamp
            </p>
            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.08]"
              style={{
                fontSize: 'clamp(2.25rem, 4.5vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              DREAM ADVENTURE CAMP
            </h1>
            <p className="font-display text-lg sm:text-2xl text-[#F7F4EC] font-medium">
              Explore Nature. Experience Adventure. Create Memories.
            </p>
            <p className="text-base sm:text-lg text-[#E5E7E2] leading-relaxed max-w-2xl">
              Nestled among misty shola forests and granite ridges in Tamil
              Nadu, Dream Adventure Camp offers guided outdoor expeditions,
              certified adventure sports, and zero-plastic eco-camping for
              families, students, and corporate teams.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToActivities}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#286137] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Activities
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateRegister()}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#FAF7F0] text-[#0F2417] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Basecamp Key Specs Strip */}
      <section className="bg-[#FAF7F0] border-b border-[#D8DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Basecamp Elevation
              </p>
              <p className="font-display text-2xl font-bold text-[#0F2417] tabular-nums">
                1,450 Meters
              </p>
              <p className="text-xs text-[#4A594F]">
                Cool highland forest climate year-round
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Guided Safety Ratio
              </p>
              <p className="font-display text-2xl font-bold text-[#0F2417] tabular-nums">
                1 : 6 Ratio
              </p>
              <p className="text-xs text-[#4A594F]">
                Certified wilderness &amp; rope instructors
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Trail &amp; Lake Access
              </p>
              <p className="font-display text-2xl font-bold text-[#0F2417] tabular-nums">
                10 Activities
              </p>
              <p className="text-xs text-[#4A594F]">
                Ridge treks, crag climbs, canopy &amp; water
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Eco-Camp Standard
              </p>
              <p className="font-display text-2xl font-bold text-[#0F2417]">
                100% Solar
              </p>
              <p className="text-xs text-[#4A594F]">
                Zero single-use plastic &amp; spring water
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-[#F7F4EC] py-16 lg:py-24 border-b border-[#D8DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Intro + Editorial Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                About Us · Tamil Nadu Wilderness
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#0F2417] tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Rooted in the Forested Hills of Tamil Nadu
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#37473C] leading-relaxed">
              <p>
                Dream Adventure Camp was founded along the pristine forested
                highlands of Tamil Nadu to reconnect people with unhurried
                outdoor living. Far from crowded hill-station highways, our
                private wooded plateau opens directly onto mist-covered trekking
                ridges, natural granite climbing crags, and a calm mountain
                reservoir.
              </p>
              <p>
                Whether you are planning a weekend family retreat, an
                educational school nature camp, or an invigorating corporate
                team expedition, every stay blends high-adrenaline outdoor
                challenges with grounded Tamil Nadu hospitality and freshly
                cooked highland meals.
              </p>
            </div>
          </div>

          {/* Mission and Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#D8DCD4]">
            <div className="bg-white rounded-2xl border border-[#D8DCD4] p-8 space-y-3">
              <div className="flex items-center gap-2.5 text-[#1E4D2B]">
                <Compass className="w-5 h-5 shrink-0" />
                <h3 className="font-display text-xl font-bold text-[#0F2417]">
                  Our Mission
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#37473C] leading-relaxed">
                To deliver safe, inclusive, and deeply memorable outdoor
                adventure experiences across Tamil Nadu’s natural landscapes—building
                confidence, teamwork, and lasting respect for forest ecosystems
                through certified instruction and sustainable camping practices.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#D8DCD4] p-8 space-y-3">
              <div className="flex items-center gap-2.5 text-[#6E472B]">
                <Trees className="w-5 h-5 shrink-0" />
                <h3 className="font-display text-xl font-bold text-[#0F2417]">
                  Our Vision
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#37473C] leading-relaxed">
                To stand as South India’s most trusted eco-adventure camp—where
                every trail leaves zero trace, local hill communities thrive as
                stewards and guides, and campers return home stronger, calmer,
                and closer to nature.
              </p>
            </div>
          </div>

          {/* Why Choose Our Adventure Camp + Safety + Nature-Friendly */}
          <div className="space-y-8 pt-4 border-t border-[#D8DCD4]">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Why Choose Our Adventure Camp
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2417]">
                Safety, Professional Guidance &amp; Eco-Conscious Craft
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#FAF7F0] rounded-2xl border border-[#D8DCD4] p-6 space-y-3">
                <span className="text-xs font-semibold text-[#6E472B] tabular-nums">
                  01.
                </span>
                <h4 className="font-display text-lg font-bold text-[#0F2417]">
                  Safety &amp; Certified Guidance
                </h4>
                <p className="text-sm text-[#4A594F] leading-relaxed">
                  All climbs, zipline runs, and water sessions use UIAA and
                  CE-certified gear inspected before every batch, supervised by
                  wilderness first-aid trained instructors.
                </p>
              </div>

              <div className="bg-[#FAF7F0] rounded-2xl border border-[#D8DCD4] p-6 space-y-3">
                <span className="text-xs font-semibold text-[#6E472B] tabular-nums">
                  02.
                </span>
                <h4 className="font-display text-lg font-bold text-[#0F2417]">
                  Nature-Friendly Camping
                </h4>
                <p className="text-sm text-[#4A594F] leading-relaxed">
                  We operate on solar micro-grids, strictly enforce zero
                  single-use plastics, compost kitchen organics, and preserve
                  natural wildlife corridors across our grounds.
                </p>
              </div>

              <div className="bg-[#FAF7F0] rounded-2xl border border-[#D8DCD4] p-6 space-y-3">
                <span className="text-xs font-semibold text-[#6E472B] tabular-nums">
                  03.
                </span>
                <h4 className="font-display text-lg font-bold text-[#0F2417]">
                  Authentic Tamil Nadu Terrain
                </h4>
                <p className="text-sm text-[#4A594F] leading-relaxed">
                  Experience shola ridge trails, granite rock faces, coffee-shade
                  groves, and calm highland waters all within one private
                  multi-ecosystem basecamp.
                </p>
              </div>

              <div className="bg-[#FAF7F0] rounded-2xl border border-[#D8DCD4] p-6 space-y-3">
                <span className="text-xs font-semibold text-[#6E472B] tabular-nums">
                  04.
                </span>
                <h4 className="font-display text-lg font-bold text-[#0F2417]">
                  24/7 Basecamp Support
                </h4>
                <p className="text-sm text-[#4A594F] leading-relaxed">
                  Dedicated medical infirmary tent, standby transport vehicle,
                  filtered spring drinking stations, and hygienic eco-restrooms
                  support every camper round the clock.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Adventure Activities Section */}
      <section id="activities" className="bg-[#FAF7F0] py-16 lg:py-24 border-b border-[#D8DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
                Adventure Activities
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#0F2417] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ten Guided Experiences in the Wild
              </h2>
              <p className="text-base text-[#37473C] leading-relaxed">
                Select any combination of activities when submitting your camp
                registration. Click Details on any activity card to inspect
                safety gear, age suitability, and session highlights.
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter activities by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E5E7E2] rounded-xl self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1E4D2B] text-white'
                        : 'text-[#37473C] hover:text-[#0F2417] hover:bg-[#F7F4EC]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Activity Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredActivities.map((activity) => (
              <article
                key={activity.id}
                className="group bg-white rounded-2xl border border-[#D8DCD4] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ActivityVisual
                  name={activity.name}
                  imagePath={activity.imagePath}
                  illustrationType={activity.illustrationType}
                />

                <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-2.5">
                    {/* Zero-pill unboxed metadata */}
                    <p className="text-xs font-medium text-[#6E472B]">
                      {activity.category} · {activity.duration} ·{' '}
                      {activity.difficulty}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0F2417]">
                      {activity.name}
                    </h3>
                    <p className="text-sm text-[#4A594F] leading-relaxed">
                      {activity.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7E2] flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#4A594F] tabular-nums">
                      Age: {activity.minAge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedActivity(activity)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E4D2B] text-white text-xs font-semibold hover:bg-[#163320] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call-to-Action Band */}
      <section className="bg-[#1E4D2B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-white"
              style={{ textWrap: 'balance' }}
            >
              Ready to Reserve Your Tamil Nadu Camp Dates?
            </h2>
            <p className="text-sm sm:text-base text-[#E5E7E2] leading-relaxed">
              Complete our official registration form with your preferred camp
              date, participant count, meal preferences, and chosen adventure
              activities.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateRegister()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FAF7F0] text-[#0F2417] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Go to Registration Form
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Activity Details Modal (No blur, no glassmorphism) */}
      {selectedActivity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
          className="fixed inset-0 z-50 bg-[#0F2417]/80 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="bg-[#FAF7F0] border border-[#D8DCD4] rounded-2xl max-w-2xl w-full overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <div className="max-h-72 overflow-hidden">
                <ActivityVisual
                  name={selectedActivity.name}
                  imagePath={selectedActivity.imagePath}
                  illustrationType={selectedActivity.illustrationType}
                />
              </div>
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Close activity details"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#0F2417] text-white flex items-center justify-center hover:bg-[#1E4D2B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#6E472B]">
                  {selectedActivity.category} · {selectedActivity.difficulty}
                </p>
                <h3
                  id="activity-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#0F2417]"
                >
                  {selectedActivity.name}
                </h3>
                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-[#4A594F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#1E4D2B]" />
                    {selectedActivity.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#1E4D2B]" />
                    {selectedActivity.minAge}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1E4D2B]" />
                    Instructor Supervised
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#37473C] leading-relaxed">
                {selectedActivity.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#D8DCD4]">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold tracking-wider text-[#0F2417] uppercase">
                    Session Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedActivity.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#37473C]"
                      >
                        <Check className="w-4 h-4 text-[#1E4D2B] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold tracking-wider text-[#0F2417] uppercase">
                    Safety Gear Provided
                  </h4>
                  <ul className="space-y-2">
                    {selectedActivity.safetyGear.map((gear) => (
                      <li
                        key={gear}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#37473C]"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#6E472B] shrink-0 mt-0.5" />
                        <span>{gear}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D8DCD4] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="px-5 py-2.5 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] text-sm font-medium hover:bg-[#E5E7E2] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = selectedActivity.name;
                    setSelectedActivity(null);
                    onNavigateRegister(chosen);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
                >
                  Register for {selectedActivity.name}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
