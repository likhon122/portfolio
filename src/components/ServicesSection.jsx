"use client";

import { motion } from "framer-motion";
import { BsArrowDownRight } from "react-icons/bs";

const services = [
  {
    _id: "1",
    serviceNum: "01",
    title: "Frontend Development",
    description:
      "Crafting beautiful and responsive user interfaces using React, Tailwind CSS, and modern frontend technologies for an exceptional user experience.",
  },
  {
    _id: "2",
    serviceNum: "02",
    title: "Backend Development",
    description:
      "Building scalable and secure backend systems with Node.js, Express, and MongoDB to ensure your application runs smoothly and efficiently.",
  },
  {
    _id: "3",
    serviceNum: "03",
    title: "API Development",
    description:
      "Creating RESTful APIs and integrating third-party services to enhance your application's functionality and connectivity.",
  },
  {
    _id: "4",
    serviceNum: "04",
    title: "MERN Stack Development",
    description:
      "Developing full-stack applications using the MERN stack, delivering fully functional web applications tailored to your needs.",
  },
  {
    _id: "5",
    serviceNum: "05",
    title: "Next.js Development",
    description:
      "Leveraging Next.js for fast, SEO-friendly web applications that deliver an exceptional user experience.",
  },
  {
    _id: "6",
    serviceNum: "06",
    title: "E-commerce Development",
    description:
      "Building e-commerce websites with Shopify, WooCommerce, and custom solutions that drive sales and enhance customer experience.",
  },
  {
    _id: "7",
    serviceNum: "07",
    title: "Web Hosting & Deployment",
    description:
      "Expertise in deploying applications to popular hosting platforms like Vercel, Netlify, and Heroku, ensuring high availability and performance.",
  },
  {
    _id: "8",
    serviceNum: "08",
    title: "Web Performance Optimization",
    description:
      "Optimizing websites for speed and performance using modern techniques to improve user experience and SEO.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 xl:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-[6px]">
            What I Do
          </span>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold mt-4 text-white">
            My <span className="text-accent">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 justify-center group"
            >
              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-extrabold text-outline group-hover:text-transparent duration-500">
                  {service.serviceNum}
                </div>
                <div className="w-[40px] bg-white/80 h-[40px] md:w-[50px] md:h-[50px] rounded-full group-hover:bg-accent transition-all duration-500 flex items-center justify-center group-hover:rotate-[-90deg] cursor-pointer">
                  <BsArrowDownRight className="text-primary text-2xl" />
                </div>
              </div>
              <div>
                <h3 className="text-[22px] md:text-[30px] xl:text-[35px] group-hover:text-accent text-white/80 transition-all duration-500">
                  {service.title}
                </h3>
                <p className="text-white/60">{service.description}</p>
                <div className="border-b border-white/20 w-full mt-4"></div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-lg text-white/80">
            Ready to start your project?{" "}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-accent underline"
            >
              Contact me
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
