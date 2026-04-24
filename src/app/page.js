"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Clients from "@/components/Clients";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import CourseSegmentation from "@/components/CourseSegmentation";
import WhoShouldJoin from "@/components/WhoShouldJoin";
import CATFramework from "@/components/CATFramework";
import HowWeDeliver from "@/components/HowWeDeliver";
import FAQs from "@/components/FAQs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import LeadCaptureModal from "@/components/LeadCaptureModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero onEnquireClick={openModal} />
        <Stats />
        <Clients />
        <AccredianEdge />
        <DomainExpertise />
        <CourseSegmentation />
        <WhoShouldJoin />
        <CATFramework />
        <HowWeDeliver />
        <FAQs onEnquireClick={openModal} />
        <Testimonials />
      </main>
      <Footer onEnquireClick={openModal} />
      <LeadCaptureModal isOpen={isModalOpen} onClose={closeModal} />

      {/* Hidden trigger for navbar enquire button */}
      <button
        id="lead-modal-trigger"
        onClick={openModal}
        className="hidden"
        aria-hidden="true"
      />
    </>
  );
}
