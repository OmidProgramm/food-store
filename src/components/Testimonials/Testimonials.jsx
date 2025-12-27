import React from 'react';
import Heading from "../Heading/Heading";
import { IoIosArrowForward} from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

const Testimonials = () => {
  return (
    <section>
        <div className='max-w-350 px-10 mx-auto py-20'>
            <Heading highligt="Customers" heading="Saying" />

            <div className='py-5'>
                <button>
                    <IoIosArrowForward />
                </button>
                <button>
                    <IoIosArrowBack />
                </button>
            </div>
        </div>
    </section>
  )
}

export default Testimonials;