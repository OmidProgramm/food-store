import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Heading from "../Heading/Heading";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { FaStar } from "react-icons/fa6";
import person1 from "../../assets/images/person1.png";
import person2 from "../../assets/images/person2.png";
import person3 from "../../assets/images/person3.png";
import person4 from "../../assets/images/person4.png";
import person5 from "../../assets/images/person5.png";

import 'swiper/css';
import 'swiper/css/navigation';

const Testimonials = () => {
  return (
    <section className="">
      <div className="max-w-350 px-10 mx-auto py-5">
        <Heading highligt="Customers" heading="Saying" />

        <div className="flex justify-end py-5 gap-x-3">
          <button className="custom-prev text-2xl rounded-lg w-11 h-11 flex justify-center items-center text-pink-400 hover:bg-linear-to-b hover:text-blue-300 cursor-pointer from-pink-200 to-pink-600">
            <IoIosArrowBack />
          </button>
          <button className="custom-next text-2xl rounded-lg w-11 h-11 flex justify-center items-center text-pink-400 hover:bg-linear-to-b hover:text-blue-300 cursor-pointer from-pink-200 to-pink-600">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper 
        navigation={{
            nextEl:".custom-next",
            prevEl:".custom-prev"
        }} 
        loop={true}
        breakpoints={{
            640:{slidesPerView:1},
            768:{slidesPerView:2},
            1024:{slidesPerView:3},
        }}
        modules={[Navigation]} className="mySwiper">
          {review.map((item) => {
            return (
              <SwiperSlide
                className="rounded-xl p-4"
                key={item.id}
              >
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} alt="personality image" className="w-full h-full"/>
                  </div>
                  <div>
                    <h5 className="text-xl font-bold text-pink-400">
                      {item.name}
                    </h5>
                    <p className="text-blue-300">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                        {Array.from({length:item.rating}, (_, index)=>(
                            <FaStar />
                        ))}
                        </span>
                  </div>
                </div>
                <div className="mt-10 min-h-[15vh]">
                  <p className="text-blue-300 text-left wrap-break-word">{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

const review = [
  {
    id: 1,
    name: "First Person",
    profession: "Something",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.",
    image: person1,
  },
  {
    id: 2,
    name: "Second Person",
    profession: "Something",
    rating: 3,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.",
    image: person2,
  },
  {
    id: 3,
    name: "Third Person",
    profession: "Something",
    rating: 5,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.",
    image: person3,
  },
  {
    id: 4,
    name: "Fourth Person",
    profession: "Something",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.",
    image: person4,
  },
  {
    id: 5,
    name: "Fifth Person",
    profession: "Something",
    rating: 3,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.",
    image: person5,
  },
];
