import Button from "./components/Button";

export default function App() {
  return (
    <section className="flex justify-center items-center">
      <form className="relative top-[85px] w-[370px] h-[326px] border border-[#EEEEEE] shadow-xl rounded-md p-2.5">
        <label
          htmlFor="all-pages"
          className="flex justify-between py-2 px-[15px]"
        >
          All pages
          <input id="all-pages" type="checkbox" className="size-[23px]" />
        </label>
        <div></div>
        <div></div>

        <Button />
      </form>
    </section>
  );
}
