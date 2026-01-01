import CountUp from 'react-countup';

const AnimatedCounter = ({ label, endValue, duration = 2, suffix = "" }) => (
  <div className="min-w-[20rem] max-w-[20rem] flex flex-col items-center justify-center ">
    <h2
      className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#642B73] to-[#C6426E] bg-[length:200%_200%] animate-[gradientShift_3s_linear_infinite]"
      aria-label={`${label}: ${endValue}${suffix}`}
    >
      <CountUp start={0} end={endValue} duration={duration} suffix={suffix} />
    </h2>
    <p className="text-xs md:text-sm text-gray-700 text-center">{label}</p>
  </div>
);

export default AnimatedCounter;