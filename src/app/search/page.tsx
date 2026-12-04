import Image from "next/image";
import searchIcon from "../../../public/assets/images/icon-search.svg";
import "../globals.css";

export default function SearchBar() {
  return (
    <section className="search-section flex flex-col gap-2">
      <div className="search-bar-container bg-(--card-background-01) p-3 rounded-lg">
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
    </section>
  );
}
