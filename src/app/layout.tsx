import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Image from "next/image";
import appLogo from "../../public/assets/images/logo.svg";
import searchIcon from "../../public/assets/images/icon-search.svg";
import WeatherInfo from "./weatherInfo/page";

const DMSansFont = localFont({
  src: "../../public/assets/fonts/DM_Sans/DMSans-VariableFont_opsz,wght.ttf",
});

const BricolageGrotesqueFont = localFont({
  src: "../../public/assets/fonts/Bricolage_Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf",
});

export const metadata: Metadata = {
  title: "Weather App",
  description: "Solution to the weather app challenge for Frontend Mentor",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${DMSansFont.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col p-4 gap-3">
        <div className="page-header grid grid-cols-2">
          <div className="logo-container">
            <Image
              src={appLogo}
              alt="Weather App Logo"
              className="w-full h-auto"
            />
          </div>
          <div className="unit-dropdown text-sm justify-self-end self-center">
            <label htmlFor="car-select">Units</label>
            <select id="unit-selection"></select>
          </div>
          <div className="page-heading col-span-2 text-center py-10">
            <h1
              className={`${BricolageGrotesqueFont.className} text-6xl font-bold tracking-wide`}
            >
              How&apos;s the sky looking today?
            </h1>
          </div>
        </div>
        <div className="search-bar-container flex flex-col bg-(--card-background-01) p-3 rounded-lg">
          <div className="relative w-full max-w-sm">
            <Image
              src={searchIcon}
              alt=""
              className="absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search for a place..."
              className="search-bar w-full pl-10"
            />
          </div>
        </div>
        <div className="button-container flex justify-center flex-col">
          <button className="search-button bg-(--button-background) p-2 rounded-lg">
            Search
          </button>
        </div>
        <div className="weather-output">
          <WeatherInfo />
        </div>
        <main>{children}</main>
      </body>
    </html>
  );
}
