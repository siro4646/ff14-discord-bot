// eorzea-utils/weather.js
export const EorzeaWeather = {
  weatherFrequency(date = new Date()) {
    const unixSeconds = Math.floor(date.getTime() / 1000);

    const bell = Math.floor(unixSeconds / 175);
    const increment = (bell + 8 - (bell % 8)) % 24;

    const totalDays = Math.floor(unixSeconds / 4200);
    const calcBase = totalDays * 100 + increment;

    let step1 = (calcBase << 11) ^ calcBase;
    step1 |= 0;

    let step2 = (step1 >> 8) ^ step1;
    step2 |= 0;

    return step2 % 100;
  }
};
