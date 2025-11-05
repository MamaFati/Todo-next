// import connectDB from "@/config/database"
const HeroSection = () => {
  // console.log(connectDB());
    return ( <>
        <section>
          <div className="container mx-auto flex flex-col items-center text-primary mt-28">
                 
                     <h1 className="text-6xl  font-bold">Boot Your <span className="text-pink"> Productivity, </span> <br /> </h1>
                    <h2 className="text-6xl font-bold" >Simplify Your Life </h2>
                    <p className="mt-4">We’re here to simplify the intricacies of your life, providing a user-friendly platform that not only manages </p>
                    <p>your tasks effortlessly but also enhances your overall effeciency.</p>
                    <button className="px-10 py-2 bg-btn-background mt-4 rounded-full text-white">Get Started</button>
          </div>
        </section>
    </> );
}
 
export default HeroSection;