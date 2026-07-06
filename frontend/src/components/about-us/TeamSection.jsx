// TeamSection.jsx

import supervisorImg from "../../assets/1.png";
import dev1 from "../../assets/Basir.jpeg";
import dev2 from "../../assets/sd.png";
import dev3 from "../../assets/zahid.png";
import dev4 from "../../assets/4.jpeg";
import dev5 from "../../assets/yousaf.png";

export default function TeamSection() {
  return (
    <section className="relative overflow-hidden bg-[#061231] py-16">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_40%)]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center">

          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Development Team
          </h1>

          <div className="flex justify-center mt-4">
            <div className="w-20 h-[3px] rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
          </div>

          <p className="mt-2 text-sm md:text-base text-gray-300">
            Meet the amazing people behind this project
          </p>
        </div>

        {/* ================= SUPERVISOR ================= */}
        <div className="mt-12">

          <div className="flex items-center justify-center gap-6 mb-14">
            <div className="w-16 h-[2px] bg-blue-500"></div>

            <h2 className="uppercase text-blue-500 font-bold tracking-[4px] text-2xl">
              Super Visor
            </h2>

            <div className="w-16 h-[2px] bg-blue-500"></div>
          </div>

          {/* Supervisor Card */}
          <div className="flex justify-center">
            <div className="relative w-[400px] h-[330px]">

              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-blue-500 to-cyan-400 rotate-[6deg]"></div>

              {/* Card */}
              <div className="absolute inset-0 rounded-[30px] bg-white flex flex-col items-center justify-center px-8 text-center shadow-2xl">

                <img
                  src={supervisorImg}
                  alt="Supervisor"
                  className="w-36 h-36 rounded-full object-cover border-[5px] border-blue-500 shadow-xl"
                />

                <h3 className="mt-8 text-3xl font-bold text-gray-900">
                 Assistant Prof. <br /> Sameer Khliqi
                </h3>

                <p className="mt-2 text-xl text-gray-500">
                  Super Visor
                </p>

              </div>
            </div>
          </div>
        </div>

        {/* ================= DEVELOPERS ================= */}
        <div className="mt-16">

          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="w-16 h-[2px] bg-purple-500"></div>

            <h2 className="uppercase text-purple-400 font-bold tracking-[4px] text-2xl">
              Developers
            </h2>

            <div className="w-16 h-[2px] bg-purple-500"></div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

            {/* DEV 1 */}
            <div className="relative h-[360px]">
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-cyan-400 to-blue-500 rotate-[6deg]"></div>

              <div className="absolute inset-0 bg-white rounded-[30px] flex flex-col items-center justify-center px-6 text-center shadow-2xl">

                <img src={dev1} className="w-28 h-28 rounded-full object-cover border-4 border-cyan-400" />

                <h3 className="mt-6 text-[20px] font-bold text-gray-900">
                  Abdul Basir Yousafzai
                </h3>

                <p className="mt-2 text-gray-500 text-lg">Developer</p>
              </div>
            </div>

            {/* DEV 2 */}
            <div className="relative h-[360px]">
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-purple-400 to-pink-500 rotate-[6deg]"></div>

              <div className="absolute inset-0 bg-white rounded-[30px] flex flex-col items-center justify-center px-6 text-center shadow-2xl">

                <img src={dev2} className="w-28 h-28 rounded-full object-cover border-4 border-purple-400" />

                <h3 className="mt-6 text-[20px] font-bold text-gray-900">
                  Shakirullah Mohammadi
                </h3>

                <p className="mt-2 text-gray-500 text-lg">Developer</p>
              </div>
            </div>

            {/* DEV 3 */}
            <div className="relative h-[360px]">
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-pink-400 to-fuchsia-500 rotate-[6deg]"></div>

              <div className="absolute inset-0 bg-white rounded-[30px] flex flex-col items-center justify-center px-6 text-center shadow-2xl">

                <img src={dev3} className="w-28 h-28 rounded-full object-cover border-4 border-pink-400" />

                <h3 className="mt-6 text-[20px] font-bold text-gray-900">
                  Zahidullah Shirzai
                </h3>

                <p className="mt-2 text-gray-500 text-lg">Developer</p>
              </div>
            </div>

            {/* DEV 4 */}
            <div className="relative h-[360px]">
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-cyan-400 to-teal-500 rotate-[6deg]"></div>

              <div className="absolute inset-0 bg-white rounded-[30px] flex flex-col items-center justify-center px-6 text-center shadow-2xl">

                <img src={dev4} className="w-28 h-28 rounded-full object-cover border-4 border-teal-400" />

                <h3 className="mt-6 text-[20px] font-bold text-gray-900">
                  Said Hameed Banoori
                </h3>

                <p className="mt-2 text-gray-500 text-lg">Developer</p>
              </div>
            </div>

            {/* DEV 5 */}
            <div className="relative h-[360px]">
              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-orange-300 to-pink-500 rotate-[6deg]"></div>

              <div className="absolute inset-0 bg-white rounded-[30px] flex flex-col items-center justify-center px-6 text-center shadow-2xl">

                <img src={dev5} className="w-28 h-28 rounded-full object-cover border-4 border-orange-300" />

                <h3 className="mt-6 text-[20px] font-bold text-gray-900">
                  Mohammad Yousaf Hamide
                </h3>

                <p className="mt-2 text-gray-500 text-lg">Developer</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}