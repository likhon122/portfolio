"use client";

import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaFigma,
  FaDocker,
  FaPhone,
  FaEnvelope,
  FaMapMarked,
} from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";
import { BsArrowDownRight } from "react-icons/bs";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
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

import ProjectsSection from "@/components/ProjectsSection";

import slide1 from "@/public/work/thumb1.png";
import slide2 from "@/public/work/thumb2.png";
import slide3 from "@/public/work/thumb3.png";
import slide4 from "@/public/work/thumb5.png";

// ─── Projects Data ──────────────────────────────────────────
const projects = [
  {
    _id: "1",
    num: 1,
    title: "Template's For Creative Professionals",
    category: "Full Stack",
    description:
      "A portfolio website built with Next.js, Express, Typescript, Tailwind CSS, and Framer Motion.",
    stack: [
      { name: "Next.js" },
      { name: "Express" },
      { name: "Typescript" },
      { name: "Tailwind CSS" },
      { name: "Stripe" },
      { name: "Shadcn UI" },
      { name: "JWT" },
      { name: "MongoDB" },
      { name: "Mongoose" },
      { name: "RTK Query" },
      { name: "Redux Toolkit" },
    ],
    image: slide4,
    live: "https://lz-fly-frontend.vercel.app/",
    github: "https://github.com/likhon122/lz-fly-frontend",
  },
  {
    _id: "2",
    num: 2,
    title: "Chat Application",
    category: "Full Stack",
    description:
      "A chat application built with React, Node.js, Socket.io, and Express.js.",
    stack: [
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Node.js" },
      { name: "Socket.io" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "Mongoose" },
      { name: "JWT" },
      { name: "Bcrypt" },
      { name: "RTK Query" },
      { name: "Redux Toolkit" },
      { name: "Styled Components" },
      { name: "Web Push Notifications" },
    ],
    image: slide1,
    live: "https://friends-adda.netlify.app",
    github: "https://github.com/likhon122/Chat-app",
  },
  {
    _id: "3",
    num: 3,
    title: "E-commerce",
    category: "Full Stack",
    description:
      "An e-commerce application built with React, Node.js, Express.js, and MongoDB.",
    stack: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "Mongoose" },
      { name: "JWT" },
      { name: "Bcrypt" },
      { name: "RTK Query" },
      { name: "Redux Toolkit" },
      { name: "Styled Components" },
    ],
    image: slide2,
    live: "https://carfision.vercel.app/",
    github: "https://github.com/likhon122/car-fision-frontend",
  },
  {
    _id: "4",
    num: 4,
    title: "Portfolio",
    category: "Frontend",
    description: "My portfolio website built with Next.js and Framer Motion.",
    stack: [
      { name: "Next.js" },
      { name: "Framer Motion" },
      { name: "Tailwind CSS" },
      { name: "React Icons" },
    ],
    image: slide3,
    live: "https://likhonislam.me",
    github: "https://github.com/likhon122/protfolio",
  },
];

// ─── Services Data ──────────────────────────────────────────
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

// ─── Resume Data ────────────────────────────────────────────
const about = {
  title: "About Me",
  description:
    "I am Likhon Islam, a Full Stack Developer with a passion for learning and creating. I am a self-taught developer with a background in Computer Science. I have experience in building web applications using React, Next.js, Node.js, and Tailwind CSS. I am also familiar with Figma for designing user interfaces. I am currently looking for opportunities to work on exciting projects and expand my skill set.",
  info: [
    { fieldName: "Name", value: "Likhon Islam", isLink: false },
    { fieldName: "Email", value: "md.likhonislam2x@gmail.com", isLink: true },
    { fieldName: "Phone", value: "+8801622422800", isLink: true },
    { fieldName: "Location", value: "Kushtia, Bangladesh", isLink: false },
    {
      fieldName: "Experience",
      value: "3 years in web development Online Market place Fiverr",
      isLink: false,
    },
    { fieldName: "Languages", value: "English, Bengali, Hindi", isLink: false },
    { fieldName: "Nationality", value: "Bangladeshi", isLink: false },
    { fieldName: "Freelance", value: "Available", isLink: false },
    {
      fieldName: "Website",
      value: "https://www.fiverr.com/fahim_hossen1",
      isLink: true,
    },
  ],
};

const experience = {
  icon: "/resume/badge.svg",
  title: "My Experience",
  description:
    "I have 3 years of experience in web development. I have worked on various projects and have experience in building web applications using React, Next.js, Node.js, and Tailwind CSS.",
  items: [
    {
      company: "Fiverr",
      position: "Freelancer",
      date: "2022 - Present",
    },
  ],
};

const education = {
  icon: "/resume/cap.svg",
  title: "My Education",
  description:
    "I have a background in Computer Science and I'm currently studying for a Diploma in Computer Science.",
  items: [
    {
      institution: "Taragunia Secondary High School",
      degree: "SSC in Humanities",
      date: "2021 - 2022",
    },
    {
      institution: "Kushtia Polytechnic Institute",
      degree: "Diploma in Computer Science",
      date: "2022 - Present",
    },
    {
      institution: "Open Source Programming",
      degree: "Full Stack Development",
      date: "2022 - Present",
    },
  ],
};

const skills = {
  title: "My Skills",
  description:
    "I have experience in building web applications using React, Next.js, Node.js, and Tailwind CSS. I am also familiar with Figma for designing user interfaces.",
  items: [
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Figma", icon: <FaFigma /> },
    { name: "Docker", icon: <FaDocker /> },
  ],
};

// ─── Contact Data ───────────────────────────────────────────
const contactInfo = [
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

// ─── Section Wrapper for animations ────────────────────────
const SectionReveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true, margin: "0px 0px -40px 0px" }}
    className={className}
  >
    {children}
  </motion.div>
);

// ═══════════════════════════════════════════════════════════
//  MAIN SINGLE PAGE CLIENT COMPONENT
// ═══════════════════════════════════════════════════════════
const SinglePageContent = ({ heroData }) => {
  return (
    <div className="overflow-x-hidden">
      {/* ───────── RESUME SECTION ───────── */}
      <section id="resume" className="py-20 xl:py-28">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-[4px] uppercase mb-3 block">
                My Journey
              </span>
              <h2 className="h2 mb-4">
                My <span className="text-accent">Resume</span>
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <Tabs
              defaultValue="experience"
              className="flex flex-col xl:flex-row gap-[40px] md:gap-[60px]"
            >
              <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-4 md:gap-6">
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="about">About Me</TabsTrigger>
              </TabsList>

              <div className="min-h-[70vh] w-full">
                {/* Experience */}
                <TabsContent value="experience" className="w-full">
                  <div className="flex flex-col gap-[30px] ">
                    <div className="flex flex-col gap-[30px] text-center lg:text-left">
                      <h2 className="text-2xl md:text-4xl font-bold lg:text-start">
                        {experience.title}
                      </h2>
                      <p className="max-w-[600px] text-white/60 text-sm md:text-base lg:text-left">
                        {experience.description}
                      </p>
                    </div>
                    <ScrollArea className="h-[300px] md:h-[400px]">
                      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-[30px]">
                        {experience.items.map((item, index) => (
                          <li
                            key={index}
                            className="flex flex-col bg-[#232329] h-[180px] md:h-[184px] py-4 px-6 md:py-6 md:px-10 rounded-xl items-start justify-center gap-1"
                          >
                            <span className="text-accent">{item.date}</span>
                            <h3 className="text-base md:text-xl max-w-[260px] min-h-[60px]">
                              {item.position}
                            </h3>
                            <div className="flex items-center gap-2 md:gap-3">
                              <span className="w-[4px] h-[4px] md:w-[6px] md:h-[6px] rounded-full bg-accent"></span>
                              <h3 className="text-white/60 text-sm md:text-base">
                                {item.company}
                              </h3>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </TabsContent>

                {/* Education */}
                <TabsContent value="education" className="w-full">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-[30px] text-center lg:text-left">
                      <h2 className="text-2xl md:text-4xl font-bold lg:text-start">
                        {education.title}
                      </h2>
                      <p className="max-w-[600px] text-white/60 text-sm md:text-base lg:text-left">
                        {education.description}
                      </p>
                    </div>

                    <ScrollArea className="h-[400px] md:h-[400px] lg:h-[400px]">
                      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-[30px]">
                        {education.items.map((item, index) => (
                          <li
                            key={index}
                            className="flex flex-col bg-[#232329] h-[180px] md:h-[184px] py-4 px-6 md:py-6 md:px-10 rounded-xl items-start justify-center gap-1"
                          >
                            <span className="text-accent">{item.date}</span>
                            <h3 className="text-base md:text-xl max-w-[260px] min-h-[60px]">
                              {item.degree}
                            </h3>
                            <div className="flex items-center gap-2 md:gap-3">
                              <span className="w-[4px] h-[4px] md:w-[6px] md:h-[6px] rounded-full bg-accent"></span>
                              <h3 className="text-white/60 text-sm md:text-base">
                                {item.institution}
                              </h3>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </TabsContent>

                {/* Skills */}
                <TabsContent value="skills" className="w-full">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-[30px] text-center lg:text-left">
                      <h2 className="text-2xl md:text-4xl font-bold lg:text-start">
                        {skills.title}
                      </h2>
                      <p className="max-w-[600px] text-white/60 text-sm md:text-base lg:text-left">
                        {skills.description}
                      </p>
                    </div>

                    <ScrollArea className="h-[400px] md:h-[400px] lg:h-[400px]">
                      <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-[30px]">
                        {skills.items.map((skill, index) => (
                          <li key={index}>
                            <TooltipProvider delayDuration={50}>
                              <Tooltip>
                                <TooltipTrigger className="w-[80%] mx-auto sm:mx-0 sm:w-full h-[100px] sm:h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                                  <div className="text-6xl group-hover:text-accent transition-all duration-300">
                                    {skill.icon}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent
                                  style={{ borderRadius: "0.5rem" }}
                                >
                                  <h3 className="text-base md:text-xl capitalize">
                                    {skill.name}
                                  </h3>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </TabsContent>

                {/* About */}
                <TabsContent
                  value="about"
                  className="w-full text-center xl:text-left"
                >
                  <div className="flex flex-col gap-[30px]">
                    <div className="flex flex-col gap-[30px] text-center lg:text-left">
                      <h2 className="text-2xl md:text-4xl font-bold lg:text-start">
                        {about.title}
                      </h2>
                      <p className="max-w-[600px] text-white/60 text-sm md:text-base lg:text-left">
                        {about.description}
                      </p>
                    </div>
                    <ScrollArea className="h-[400px] md:h-[400px] lg:h-[400px]">
                      <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px] mx-auto md:mx-0 ">
                        {about.info.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-center justify-center md:justify-start gap-4"
                          >
                            <span className="text-accent">
                              {item.fieldName}
                            </span>
                            {item.isLink ? (
                              <a
                                href={
                                  item.fieldName === "Email"
                                    ? `mailto:${item.value}`
                                    : item.fieldName === "Phone"
                                    ? `tel:${item.value}`
                                    : item.value
                                }
                                target={
                                  item.fieldName === "Website"
                                    ? "_blank"
                                    : "_self"
                                }
                                rel={
                                  item.fieldName === "Website"
                                    ? "noopener noreferrer"
                                    : ""
                                }
                                className="text-orange-200 hover:underline truncate max-w-full text-base sm:text-lg"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <span className="text-white/60 text-base sm:text-lg truncate max-w-full">
                                {item.value}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </SectionReveal>
        </div>
      </section>

      {/* ───────── PROJECTS SECTION ───────── */}
      <ProjectsSection projects={projects} />

      {/* ───────── SERVICES SECTION ───────── */}
      <section id="services" className="py-20 xl:py-28">
        <div className="container mx-auto">
          <SectionReveal>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-[4px] uppercase mb-3 block">
                What I Do
              </span>
              <h2 className="h2 mb-4">
                My <span className="text-accent">Services</span>
              </h2>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service) => (
                <div
                  key={service._id}
                  className="flex flex-col gap-6 justify-center group"
                >
                  <div className="w-full flex justify-between items-center">
                    <div className="text-5xl font-extrabold text-outline group-hover:text-transparent duration-300">
                      {service.serviceNum}
                    </div>
                    <div className="w-[40px] bg-white/80 h-[40px] md:w-[50px] md:h-[50px] rounded-full group-hover:bg-accent transition-all duration-300 flex items-center justify-center group-hover:rotate-[-90deg] cursor-pointer">
                      <BsArrowDownRight className="text-primary text-2xl" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[22px] md:text-[30px] xl:text-[35px] group-hover:text-accent text-white/80 transition-all duration-300 ">
                      {service.title}
                    </h3>
                    <p className="text-white/60">{service.description}</p>
                    <div className="border-b border-white/20 w-full mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="text-center mt-10">
              <p className="text-lg text-white/80">
                Ready to start your project?{" "}
                <a href="#contact" className="text-accent underline">
                  Contact me
                </a>
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ───────── CONTACT SECTION ───────── */}
      <section id="contact" className="py-20 xl:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <SectionReveal>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-[4px] uppercase mb-3 block">
                Get In Touch
              </span>
              <h2 className="h2 mb-4">
                Contact <span className="text-accent">Me</span>
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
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

                  <Textarea
                    className="h-[150px] md:h-[200px] rounded-md"
                    placeholder="Type your message here"
                  />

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
                  {contactInfo.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-4 md:gap-6 items-center"
                    >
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
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default SinglePageContent;
