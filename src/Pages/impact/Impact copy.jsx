import AnimatedCounter from "./AnimatedCounter";
import ImpactCard from "./ImpactCard";

export default function Impact() {
  return (
    <div className="flex flex-col justify-evenly items-center p-4 m-4 relative bg-gradient-to-br from-pink-200 via-indigo-200 to-blue-200 min-h-screen">
        <h2 className="text-4xl text-center font-bold mb-6">Why reading matters</h2>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671] my-2 mb-6"> A Healthy Alternative to Screentime</span>
        <div className="flex flex-col md:flex-row gap-6">
            <ImpactCard title="Story Magic" icon="📖" animate>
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

            <ImpactCard title="Beyond Screen Time" icon="✨" animate>
                <p className="text-sm leading-relaxed">
                Read-aloud tales fuel language, spark imagination, and teach values through adventure and mystery.
                </p>
                <p className="text-sm leading-relaxed">
                Bedtime stories that entertain, inspire, and fill hearts with wonder.
                </p>
            </ImpactCard>

            <ImpactCard title="Adventure Begins" icon="🌙" animate>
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

        <div className="flex flex-wrap items-center justify-evenly p-4 m-4">
            <AnimatedCounter endValue={90} duration={2} suffix=" %" label="Boosting Vocabulary Retention by 90%" />
            <AnimatedCounter endValue={20} duration={2} suffix=" mins" label="20 Minutes of Daily Bonding Time" />
            <AnimatedCounter endValue={50} duration={2} suffix=" %" label="50% Improvement in Story Comprehension" />
            {/* <AnimatedCounter endValue={75} duration={2} suffix=" %" label="Nights with Improved Sleep Quality" /> */}
        </div>
    </div>
  );
}