import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="bg-[#f8f8f8] py-20 overflow-hidden">
      <div className="container-max px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative flex justify-center lg:justify-start w-full">
          <div className="absolute bottom-0 left-[10px] w-[400px] h-[300px] bg-brand-green  rounded-t-[180px] rounded-b-[40px] z-0" />

          <span className="absolute left-[15px] top-[65%] -translate-y-1/2 text-[32px] z-20">
            😋
          </span>

          <span className="absolute right-[20%] bottom-[20%] -translate-y-1/2 text-[26px] z-20">
            🍕
          </span>

          <Image
            src="/Images/chef.png"
            alt="Chef"
            width={430}
            height={560}
            priority
            className="relative z-10 object-contain h-auto"
          />

          <div className="absolute bottom-[10px] right-[30px] bg-white rounded-[20px] px-6 py-2 z-30 shadow-[7px_14px_43px_rgba(0,0,0,0.14)] flex items-center justify-center">
            <p className="text-[16px] font-semibold text-[#2d2d2d] whitespace-nowrap tracking-[-0.2px]">
              Our Best Chef 😁
            </p>
          </div>
        </div>

        <div className="max-w-[520px]">
          <p className="text-[#ff6b57] uppercase tracking-[4px] font-semibold text-sm">
            Testimonials
          </p>

          <h2 className="text-[42px] leading-[54px] font-bold text-black mt-4">
            What Our Customers
            <br />
            Say About Us
          </h2>

          <p className="text-[#6d6d6d] text-[24px] leading-[40px] mt-6 font-medium">
            “I had the pleasure of dining at Foodi last night, and I'm still
            raving about the experience! The attention to detail in presentation
            and service was impeccable”
          </p>

          <div className="flex items-center gap-5 mt-10">
            <div className="flex -space-x-3">
              {["12", "25", "33"].map((id) => (
                <Image
                  key={id}
                  src={`https://i.pravatar.cc/60?img=${id}`}
                  alt="Customer"
                  width={52}
                  height={52}
                  className="rounded-full border-[3px] border-white"
                />
              ))}
            </div>

            <div>
              <h4 className="text-[28px] font-semibold text-black">
                Customer Feedback
              </h4>

              <div className="flex items-center gap-2 mt-1">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="text-gray-800 font-medium text-lg">4.9</span>
                <span className="text-gray-500 text-lg">(18.6k Reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}