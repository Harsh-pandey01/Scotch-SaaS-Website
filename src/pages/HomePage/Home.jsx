import Footer from "../../component/Footer";
import Banner from "./Banner";
import Cta from "./Cta";
import Hero from "./Hero";
import Inventry from "./Inventry";
import Invoice from "./Invoice";
import Payment from "./Payment";

export default function Home() {
  return (
    <div>
      <Hero />
      <Inventry />
      <Payment />
      <Invoice />
      <Cta />
      <Banner />
      <Footer />
    </div>
  );
}
