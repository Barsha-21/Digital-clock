import React, { useState, useEffect } from 'react';

function DigitalClock() {
  const [time, setTime] = useState(new Date());
  const [colorIndex, setColorIndex] = useState(0);

  const colors = [
    '#ff007f', // Rose
    '#00ffcc', // Aquamarine
    '#7000ff', // Purple
    '#ffcc00', // Gold
    '#00d4ff', // Sky Blue
    '#ff4d4d'  // Coral
  ];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
      setColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [colors.length]);

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${ampm}`;
  };

  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return time.toLocaleDateString(undefined, options);
  };

  const padZero = (num) => {
    return (num < 10 ? '0' : '') + num;
  };

  return (
    <div className="clock-container" style={{ borderColor: colors[colorIndex], boxShadow: `0 0 20px ${colors[colorIndex]}` }}>
      <h1 className="clock-time" style={{ color: colors[colorIndex], textShadow: `0 0 10px ${colors[colorIndex]}` }}>
        {formatTime()}
      </h1>
      <p className="clock-date">{formatDate()}</p>
    </div>
  );
}

export default DigitalClock;
