"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FaPhone, FaEnvelope, FaMapMarked } from "react-icons/fa";

const info = [
  {
    icon: <FaPhone />,
    title: "Phone",
    value: "+8801622422800",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "md.likhonislam2x@gmail.com",
  },
  {
    icon: <FaMapMarked />,
    title: "Address",
    value: "Kushtia , Khulna, Bangladesh",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 xl:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-[6px]">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold mt-4 text-white">
            Contact <span className="text-accent">Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col xl:flex-row gap-[30px]">
            {/* Form */}
            <div className="w-full xl:w-[54%] order-2 xl:order-none">
              <form className="flex flex-col gap-6 p-6 md:p-10 bg-[#27272c] rounded-xl">
                <h2 className="text-2xl md:text-4xl text-accent">
                  Get in touch
                </h2>
                <p className="text-base md:text-lg text-white/60">
                  Fill out the form below to send me a message and I will get
                  back to you as soon as possible.
                </p>

                {/* Input Fields */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Input
                    type="name"
                    label="Name"
                    placeholder="Enter your name"
                    className="rounded-md"
                  />
                  <Input
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    className="rounded-md"
                  />
                  <Input
                    type="phone"
                    label="Phone"
                    placeholder="Enter your phone"
                    className="rounded-md"
                  />
                </div>

                {/* Service Selection */}
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select a Service</SelectLabel>
                      <SelectItem value="frontend">
                        Frontend Development (React)
                      </SelectItem>
                      <SelectItem value="fullstack">
                        Full Stack Development (MERN)
                      </SelectItem>
                      <SelectItem value="nextjs">Next.js</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>

                {/* Textarea for Message */}
                <Textarea
                  className="h-[150px] md:h-[200px] rounded-md"
                  placeholder="Type your message here"
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="md"
                  className="w-full md:max-w-[180px] py-3"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info Section */}
            <div className="flex flex-1 items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
              <ul className="flex flex-col gap-6 md:gap-10">
                {info.map((item, index) => (
                  <li key={index} className="flex gap-4 md:gap-6 items-center">
                    <div className="w-[48px] h-[48px] rounded-xl md:w-[60px] md:h-[60px] bg-[#37373c] text-accent flex items-center justify-center">
                      <div className="text-xl md:text-2xl">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white/60 text-sm md:text-base">
                        {item.title}
                      </h3>
                      <p className="text-base md:text-xl">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
