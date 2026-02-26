import { Button } from "./Button";
import { NavBar } from "./Navbar";

export function HeroSection() {
    return <div className="md:p-24 md:h-11/12 h-10/12 p-5 relative z-10">
        <NavBar></NavBar>
        <div  className="md:text-8xl font-medium text-white text-6xl md:mt-20 mt-10">
            <span>Ease</span> <span className="md:text-6xl text-4xl">your</span> <span className="underline decoration-sky-500 decoration-5 decoration-double">Inventory</span>
        </div>
        <div className="font-thin text-white md:text-xl text-md px-1 mt-10">
          Running a restaurant is in itself superhuman task, so we just want to be your ally in helping managing your supply with zero hassle
        </div>
        <div className="font-thin text-yellow-400 md:text-xl text-md px-1 mt-10">
          All in one vendor solution 
        </div>
        <Button text={"Order us"} type={"primary"} action="whatsapp" ></Button>
    </div>
}