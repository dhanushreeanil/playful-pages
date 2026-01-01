import AnimatedCounter from "./AnimatedCounter";
import ImpactCard from "./ImpactCard";

export default function Impact() {
  return (
    <div className="flex flex-col justify-evenly items-center p-4 relative min-h-screen 
                    rounded-xl shadow-xl">
      
      <h2 className="text-5xl text-center font-extrabold m-1 p-2 leading-tight
                     bg-clip-text text-transparent bg-gradient-to-t from-[#ff0084] to-[#33001b]">
        Why Reading Matters
      </h2>

      <div className="flex flex-col md:flex-row gap-4 mb-0">
            <ImpactCard
                title="Story Magic"
                icon="📖"
                animate
                className="flex-1 bg-gradient-to-tr from-yellow-100 to-pink-200 shadow-lg"
            >
                <p className="text-sm leading-relaxed">
                Watch a child’s eyes light up at the words,
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671] font-extrabold text-lg">
                “Once upon a time…”
                </span>
                </p>
                <p className="text-sm leading-relaxed">
                Stories unlock worlds of talking animals, brave heroes, and lessons in kindness and courage.
                </p>
            </ImpactCard>

            <ImpactCard
                title="Beyond Screen Time"
                icon="✨"
                animate
                className="flex-1 bg-gradient-to-tr from-green-100 to-blue-200 shadow-lg"
            >
            <p className="text-sm leading-relaxed">
                Read-aloud tales fuel language, spark imagination, and teach values through adventure and mystery.
                </p>
                <p className="text-sm leading-relaxed">
                Bedtime stories that entertain, inspire, and fill hearts with wonder.
                </p>
            </ImpactCard>

            <ImpactCard
                title="Adventure Begins"
                icon="🌙"
                animate
                className="flex-1 bg-gradient-to-tr from-pink-100 to-blue-100 shadow-lg"
            >
                <p className="text-sm leading-relaxed">
                    Snuggle up and let the adventure begin!
                </p>
                <ul className="list-none text-sm space-y-1">
                    <li>📚 Read together for 10 minutes daily</li>
                    <li>🗣️ Ask kids to retell the story</li>
                    <li>🎭 Encourage drawing or acting out scenes</li>
                </ul>
            </ImpactCard>
        </div>

        <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-t from-pink-700 to-purple-700 text-center"> Every story provides an opportunity to grow </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">
            <div className="hover:scale-105 transition-transform transition-shadow hover:shadow-lg bg-gradient-to-br from-yellow-100 to-pink-200 p-4 rounded-xl shadow-md">
                <AnimatedCounter
                endValue={90}
                duration={2}
                suffix="%"
                label="Boosting Vocabulary Retention by 90%"
                />
            </div>
            <div className="hover:scale-105 transition-transform transition-shadow hover:shadow-lg bg-gradient-to-br from-green-100 to-blue-200 p-4 rounded-xl shadow-md">
                <AnimatedCounter
                endValue={20}
                duration={2}
                suffix=" mins"
                label="20 Minutes of Daily Bonding Time"
                />
            </div>
            <div className="hover:scale-105 transition-transform transition-shadow hover:shadow-lg bg-gradient-to-br from-pink-100 to-blue-100 p-4 rounded-xl shadow-md">
                <AnimatedCounter
                endValue={50}
                duration={2}
                suffix="%"
                label="50% Improvement in Story Comprehension"
                />
            </div>
            
        </div>
    </div>
  );
}