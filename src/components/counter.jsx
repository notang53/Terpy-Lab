import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const deadline = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000 + 22 * 60 * 1000 + 9 * 1000);

function getTimeRemaining(endTime) {
  const total = Math.max(endTime - Date.now(), 0);
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return {
    total,
    days,
    hours,
    minutes,
    seconds,
  };
}

function format(value) {
  return String(value).padStart(2, '0');
}

export default function Counter() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(deadline));
  const [displayTime, setDisplayTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [initialAnimated, setInitialAnimated] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining(deadline));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (initialAnimated) {
      setDisplayTime({
        days: timeLeft.days,
        hours: timeLeft.hours,
        minutes: timeLeft.minutes,
        seconds: timeLeft.seconds,
      });
      return;
    }

    const duration = 300;
    const start = performance.now();
    const from = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const to = {
      days: timeLeft.days,
      hours: timeLeft.hours,
      minutes: timeLeft.minutes,
      seconds: timeLeft.seconds,
    };

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayTime({
        days: Math.round(from.days + (to.days - from.days) * progress),
        hours: Math.round(from.hours + (to.hours - from.hours) * progress),
        minutes: Math.round(from.minutes + (to.minutes - from.minutes) * progress),
        seconds: Math.round(from.seconds + (to.seconds - from.seconds) * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setInitialAnimated(true);
      }
    };

    requestAnimationFrame(tick);
  }, [timeLeft, initialAnimated]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-6">
      {[
        { label: 'Days', value: format(displayTime.days) },
        { label: 'Hours', value: format(displayTime.hours) },
        { label: 'Minutes', value: format(displayTime.minutes) },
        { label: 'Seconds', value: format(displayTime.seconds) },
      ].map(({ label, value }) => (
        <motion.div
          key={label}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center cursor-pointer"
        >
          <div className="bg-[#D8E5B8] text-black text-2xl sm:text-4xl font-md py-5 px-8 rounded-2xl flex items-center justify-center shadow-inner">
            {value}
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
            {label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
