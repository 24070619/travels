import React, { useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Hand,
  Sparkles,
  Menu,
  Home,
  Phone,
  X,
  User,
  CalendarCheck,
} from "lucide-react";

import logo from "../assets/images/logo3.png";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const goTo = (path) => {
    navigate(path);
    setOpen(false);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(pillRef.current, {
        y: -20,
        opacity: 0,
        scale: 0.95,
      });

      gsap.to(pillRef.current, {
        y: 0,
        opacity: 1,
        scale: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: document.body,
          start: "top+=120 top",
          toggleActions: "play none none reverse",
        },
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!mobileMenuRef.current) return;

    gsap.to(mobileMenuRef.current, {
      y: open ? 0 : -20,
      opacity: open ? 1 : 0,
      pointerEvents: open ? "auto" : "none",
      duration: 0.3,
      ease: "power2.out",
    });
  }, [open]);

  return (
    <nav
      ref={navRef}
      className="fixed top-4 left-0 z-[999] w-full px-4 md:px-8 flex items-center justify-between"
    >
      {/* LOGO */}
      <div
        onClick={() => goTo("/")}
        className="w-28 md:w-40 -rotate-12 cursor-pointer transition hover:scale-110 hover:rotate-1"
      >
        <img src={logo} alt="logo" className="w-full" />
      </div>

      {/* DESKTOP NAV */}
      <div
        ref={pillRef}
        className="hidden md:flex items-center gap-8 px-8 py-4 rounded-full bg-white shadow-lg"
      >
        <NavItem
          icon={<Home size={18} />}
          text="Home"
          onClick={() => goTo("/")}
          isActive={currentPath === "/"}
        />

        <NavItem
          icon={<Sparkles size={18} />}
          text="Packeges"
          onClick={() => goTo("/events")}
          isActive={currentPath === "/events"}
        />

        <NavItem
          icon={<Hand size={18} />}
          text="Reviews"
          onClick={() => goTo("/Reviews")}
          isActive={currentPath === "/Reviews"}
        />

        <NavItem
          icon={<CalendarCheck size={18} />}
          text="My Packages"
          onClick={() => goTo("/myevents")}
          isActive={currentPath === "/myevents"}
        />

        <NavItem
          icon={<Phone size={18} />}
          text="Contact"
          onClick={() => goTo("/contact")}
          isActive={currentPath === "/contact"}
        />
      </div>

      {/* DESKTOP ACTION */}
      <div className="hidden md:flex items-center">
        <ActionBtn
          icon={<CalendarCheck size={18} />}
          text="Cakender"
          onClick={() => goTo("/calendar")}
        />
      </div>

      {/* MOBILE TOGGLE */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* MOBILE MENU */}
      <div
        ref={mobileMenuRef}
        className="absolute top-16 left-4 right-4 rounded-2xl bg-white shadow-xl p-6 opacity-0 pointer-events-none md:hidden"
      >
        <MobileItem
          icon={<Home size={18} />}
          text="Home"
          onClick={() => goTo("/")}
          isActive={currentPath === "/"}
        />

        <MobileItem
          icon={<Sparkles size={18} />}
          text="Packages"
          onClick={() => goTo("/events")}
          isActive={currentPath === "/events"}
        />

        <MobileItem
          icon={<Hand size={18} />}
          text="Reviews"
          onClick={() => goTo("/reviews")}
          isActive={currentPath === "/reviews"}
        />

        <MobileItem
          icon={<CalendarCheck size={18} />}
          text="My Packages"
          onClick={() => goTo("/myevents")}
          isActive={currentPath === "/myevents"}
        />

        <MobileItem
          icon={<Phone size={18} />}
          text="Contact"
          onClick={() => goTo("/contact")}
          isActive={currentPath === "/contact"}
        />

        <div className="mt-4 border-t pt-4">
          <MobileItem
            icon={<CalendarCheck size={18} />}
            text="Calender"
            onClick={() => goTo("/profile")}
            isActive={currentPath === "/profile"}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

const NavItem = ({ icon, text, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-2 text-sm font-medium
      p-3 rounded-full transition
      ${
        isActive
          ? "bg-[#feeecb] text-black"
          : "text-gray-800 hover:text-black hover:bg-[#feeecb]"
      }
    `}
  >
    <span className={isActive ? "text-black" : "text-emerald-500"}>
      {icon}
    </span>
    {text}
  </button>
);

const MobileItem = ({ icon, text, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-3 py-3 px-3
      text-sm font-medium w-full text-left rounded-lg transition
      ${
        isActive
          ? "bg-[#feeecb] text-black"
          : "text-gray-800 hover:bg-gray-100"
      }
    `}
  >
    <span className={isActive ? "text-black" : "text-emerald-500"}>
      {icon}
    </span>
    {text}
  </button>
);

const ActionBtn = ({ icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm font-medium hover:scale-105 transition"
  >
    {icon}
    {text}
  </button>
);
