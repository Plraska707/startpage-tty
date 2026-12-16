import Art from "./assets/art.jpg";
import DayAndTime from "./components/DayAndTime";

function App() {
  return (
    <>
      <div className="w-creen h-screen flex items-center justify-center">
        <div className="flex flex-row items-center justify-center lg:justify-between w-full lg:w-[90vw] xl:w-[60vw] h-full">
          <img
            src={Art}
            className="w-80 hidden lg:block border-foreground border-2"
            alt=""
          />
          <div className="flex flex-col h-full items-center gap-8 justify-center">
            <DayAndTime />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-16">
              <div className="flex flex-col">
                <div className="text-xl text-fg-red font-bold">Programming</div>
                <a
                  href="https://claude.ai"
                  className="text-xl text-muted hover:text-foreground hover:font-bold transition-colors"
                >
                  Claude
                </a>
                <div className="text-xl text-muted">StackOverflow</div>
                <div className="text-xl text-muted">Slack</div>
              </div>
              <div className="flex flex-col">
                <div className="text-xl text-fg-red font-bold">Programming</div>
                <div className="text-xl text-muted">Claude</div>
                <div className="text-xl text-muted">StackOverflow</div>
                <div className="text-xl text-muted">Slack</div>
              </div>
              <div className="flex flex-col">
                <div className="text-xl text-fg-red font-bold">Programming</div>
                <div className="text-xl text-muted">Claude</div>
                <div className="text-xl text-muted">StackOverflow</div>
                <div className="text-xl text-muted">Slack</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
