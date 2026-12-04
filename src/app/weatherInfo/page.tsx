import localFont from "next/font/local";
import Image from "next/image";
import bgWeatherCardSm from "../../../public/assets/images/bg-today-small.svg";
import sunnyIcon from "../../../public/assets/images/icon-sunny.webp";
import "../globals.css";

const DMSansFontItalic = localFont({
  src: "../../../public/assets/fonts/DM_Sans/DMSans-Italic-VariableFont_opsz,wght.ttf",
});

export default function WeatherInfo() {
  return (
    <section className="weather-info-section flex flex-col gap-4">
      <div className="relative w-full max-w-full overflow-hidden weather-today pt-4">
        <Image src={bgWeatherCardSm} alt="Today's Weather" loading="eager" />
        <div className="absolute inset-0 flex flex-col gap-2 p-10">
          <h2 className="location text-center text-2xl font-bold text-white">
            Berlin, Germany
          </h2>
          <span className="date-today text-center">Tuesday, Aug 5, 2025</span>
          <div className="temperature-today flex flex-row p-5 w-full justify-center items-center gap-6">
            <Image
              src={sunnyIcon}
              alt="Sunny Weather Icon"
              width={96}
              height={96}
            />
            <p
              className={`${DMSansFontItalic.className} font-bold temp-value text-8xl text-white`}
            >
              20°
            </p>
          </div>
        </div>
        <div className="additional-weather-info grid grid-cols-2 grid-rows-2 gap-4 pt-4">
          <div className="feels-like bg-(--card-background-01) rounded-lg p-4">
            <dt>Feels Like:</dt>
            <dd>18°</dd>
          </div>
          <div className="humidity bg-(--card-background-01) rounded-lg p-4">
            <dt>Humidity:</dt>
            <dd>46%</dd>
          </div>
          <div className="wind bg-(--card-background-01) rounded-lg p-4">
            <dt>Wind:</dt>
            <dd>13 km/h</dd>
          </div>
          <div className="precipitation bg-(--card-background-01) rounded-lg p-4">
            <dt>Precipitation:</dt>
            <dd>0mm</dd>
          </div>
        </div>
      </div>
      <h3 className="forecast-heading text-lg font-bold">Daily Forecast</h3>
      <div className="daily-forecast grid grid-cols-3 grid-rows-3 gap-4 aspect-2/3">
        <div className="forecast-tue bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Tue</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-wed bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Wed</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-thur bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Thu</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-tue bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Fri</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-tue bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Sat</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-tue bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Sun</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
        <div className="forecast-tue bg-(--card-background-01) rounded-lg flex h-full flex-col items-center pt-3">
          <dt className="day">Mon</dt>
          <Image
            src={sunnyIcon}
            alt="Sunny Weather Icon"
            width={48}
            height={48}
            className="daily-icon my-auto"
          />
          <div className="daily-temperature flex flex-row gap-8 pb-3">
            <dd className="max-temp font-bold">20°</dd>
            <dd className="min-temp">14°</dd>
          </div>
        </div>
      </div>
    </section>
  );
}
