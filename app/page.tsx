import Image from "next/image";
import { Callout } from "./ui/Callout";
import { Header } from "./ui/Header";
import { HeroSection } from "./ui/HeroSection";
import { Testimonial } from "./ui/Testimonial";
import { Video } from "./ui/video";
import { Footer } from "./ui/Footer";
import { QA } from "./ui/QA";
import { Button } from "./ui/Button";

import {PhoneIcon, MessageSquareCheckIcon} from "lucide-react"
import { DifferenceTable } from "./ui/Table";

export default function Home() {

  let feedback3 = "We’ve been working with Quikcrats and overall the experience has been very positive. Deliveries are mostly on time, and the quality of materials meets our operational standards. <br> The communication from their team is professional and responsive, especially when we need urgent restocking. Pricing is competitive compared to other vendors in the market."
  let feedback2 = "Quikcrats has been a dependable supplier for our restaurant operations. Product quality is satisfactory, and the team is cooperative when handling bulk orders. <br> They understand the urgency of the food industry, which is important for us.  Overall, we are satisfied with the partnership.";
  let feedback1 = "Quikcrats has been an excellent supply partner for our restaurant and their pricing structure supports our cost management goals. In the restaurant business, time and reliability are everything — and Quikcrats understands that. <br> We highly recommend Quikcrats to other restaurant owners looking for a reliable supply chain partner."

  return (
    <div className=" h-screen font-dm-sans bg-logo  overflow-hidden">
      <div className="h-screen overflow-scroll relative bg-bg-color overscroll-none scroll-smooth">
        <Video></Video>
        <HeroSection></HeroSection>
        <Header text={"We have served more than 100+ restaurant"}></Header>
        <div className="md:px-24 px-5 md:py-10 py-2 flex flex-col md:flex-row gap-2 justify-between">

          <Testimonial star={5} name="Name" restaurantName="Restaurant" position="Owner" title="Outstanding Supply Support for Our Restaurant" feedback={feedback1} serving="jan 2025" photo="empty"></Testimonial>
          <Testimonial star={4} name="Name" restaurantName="Restaurant" position="Owner" title="Good Supplier with Room to get Better" feedback={feedback2} serving="jan 2025" photo="empty"></Testimonial>
          <Testimonial star={4.5} name="Name" restaurantName="Restaurant" position="Owner" title="Reliable Supply Partner with Strong Service" feedback={feedback3} serving="jan 2025" photo="empty"></Testimonial>
        </div>

        <Header text={"How it works?"}></Header>
        
        <div className="md:px-24 px-5 md:py-10 py-2 flex flex-col md:flex-row gap-2 md:gap-10 justify-center items-center ">
          <Callout title="Order us" content="simply send the order to us via the whatsapp to our registered number" iconURL="/whatsapp.png"></Callout>
          <Callout title="Confirmation" content="we will send you the text for the confirmation in case of new onboarding" iconURL="/tick.png"></Callout>
          <Callout title="Delivered" content="As per your given time, the delivery will be made to the desired location" iconURL="/delivery.png"></Callout>
        </div>
        <div className="flex justify-between md:items-center items-start  md:flex-row flex-col ">
        <Header idValue={"price"} text={"Weekly Fixed Rates"}></Header>
        <div className="md:px-24 px-5 md:py-10 md:mt-0 -mt-5 md:text-3xl text-md font-light text-light">
            {/* // fetching the data here */}
          1 Mar - 7 Mar
        </div>
        </div>

        <Header idValue={"benefit"} text={"Benefits"}></Header>
        <DifferenceTable></DifferenceTable>        

        <div className="flex justify-center md:gap-15 gap-4 mt-2">
        <Button text={"Call us"} type={"primary"} action="call" Icon={<PhoneIcon/>}></Button>
        <Button text={"Whatsapp"} type={"secondary"} action={"whatsapp"} Icon={<MessageSquareCheckIcon/>}></Button>
        </div>

        <Header idValue={"faq"} text={"Frequently Asked Questions"}></Header>

        <QA Q={"Do we provide credit to restaurants ?"} A={"Yes, we for further detail contact us."}></QA>
        <QA Q={"Do we provide delivery out of Delhi ?"} A={"We are trying our best to widen the span of our delivery area, we will are currently operating in the West Delhi zone."}></QA>
        <QA Q={"What is our return policy?"} A={"No question asked, we will return commodity in case it does meet your requirement on the same day."}></QA>
        <QA Q={"How are we different from local vendors ?"} A={"We try to provide the first class service with quality and standard meeting your requirement through out the year. Local vendor may provide one but not all."}></QA>
        <QA Q={"What is the benefits to restaurants ?"} A={"Having a simple one vendor which enables restaurant owner to manage their cashflow better."}></QA>
      

        <Footer></Footer>
      </div>
    </div>
  );
}
