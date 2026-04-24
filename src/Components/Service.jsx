import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "CATERING",
      desc: "Delight your guests with our flavors and presentation",
      icon: "/Images/icons/Vector (2).png",
    },
    {
      title: "FAST DELIVERY",
      desc: "We deliver your order promptly to your door",
      icon: "/Images/icons/fi-rr-time-fast.png",
    },
    {
      title: "ONLINE ORDERING",
      desc: "Explore menu & order with ease using our Online Ordering",
      icon: "/Images/icons/fi-rr-shopping-cart-check.png",
    },
    {
      title: "GIFT CARDS",
      desc: "Give the gift of exceptional dining with Foodi Gift Cards",
       icon: "/Images/icons/Vector (2).png",
    },
  ];

  return (
    <section id="services" className="bg-[#f8f8f8] py-16 md:py-24">
      <div className="container-max px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div>
            <p className="text-[#ff6868] text-xs md:text-sm font-semibold tracking-[4px] uppercase">
              Our Story & Services
            </p>

            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-black leading-tight">
              Our Culinary Journey
              <br />
              And Services
            </h2>

            <p className="mt-8 text-gray-500 text-lg leading-9 max-w-xl">
              Rooted in passion, we curate unforgettable dining experiences and
              offer exceptional services, blending culinary artistry with warm
              hospitality.
            </p>

            <button className="mt-10 bg-brand-green hover:bg-green-500 text-white font-medium px-8 py-4 rounded-full shadow-lg shadow-green-200 transition-all duration-300">
              Explore
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[28px] py-6 px-4 text-center shadow-[7px_12px_43px_0px_rgba(0,0,0,0.14)] hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-5 text-brand-green font-bold text-lg">
                  {item.title}
                </h3>

                <p className="mt-3 text-[20px] leading-6 text-[#90BD95] font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}