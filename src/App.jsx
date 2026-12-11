import React, { useState, useEffect } from "react";
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import Facilities from "./components/Facilities/Facilities.jsx";
import ExerciseGuide from "./components/ExerciseGuide/ExerciseGuide.jsx";
import MembershipCard from "./components/MembershipCard/MembershipCard.jsx";
import EnrollModal from "./components/EnrollModal/EnrollModal.jsx";
import Footer from "./components/Footer/Footer.jsx";
import SplashCursor from "./components/SplashCursor/SplashCursor.jsx";
import { getMemberData, saveMemberData, clearMemberData } from "./utils/storageHelper.js";

const App = () => {
  const [member, setMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check if UST employee is already registered in localStorage
  useEffect(() => {
    const savedMember = getMemberData();
    if (savedMember) {
      setMember(savedMember);
    }
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Save the new enrollment, close the modal and scroll to the fresh digital pass
  const handleSaveMember = (newMember) => {
    saveMemberData(newMember);
    setMember(newMember);
    setIsModalOpen(false);

    setTimeout(() => {
      const passSection = document.getElementById("dashboard");
      if (passSection) {
        passSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 350);
  };

  // Update the preferred shift slot in both state and localStorage
  const handleUpdateSlot = (newSlot) => {
    const updatedMember = { ...member, preferredSlot: newSlot };
    saveMemberData(updatedMember);
    setMember(updatedMember);
  };

  // Ask for confirmation, then wipe the membership and return to guest view
  const handleCancelMembership = () => {
    const isConfirmed = window.confirm(
      "Cancel your Fit@UST membership? Your ₹700/month payroll deduction will stop from next month.",
    );
    if (!isConfirmed) {
      return;
    }
    clearMemberData();
    setMember(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Header member={member} onOpenModal={handleOpenModal} />

      <main>
        <Hero member={member} onOpenModal={handleOpenModal} />

        {member && (
          <Dashboard member={member} onUpdateSlot={handleUpdateSlot} onCancelMembership={handleCancelMembership} />
        )}

        <Facilities />
        <ExerciseGuide />
        <MembershipCard member={member} onOpenModal={handleOpenModal} />
      </main>

      <Footer />

      <EnrollModal isOpen={isModalOpen} onClose={handleCloseModal} onSaveMember={handleSaveMember} />

      {/* Orange ink fluid trail for every section below the hero (hidden while the hero is in view) */}
      <SplashCursor
        rainbow={false}
        colors={["#F97316", "#FB923C", "#FBBF24"]}
        intensity={0.75}
        size={0.9}
        swirl={3}
        trail={0.85}
        quality="medium"
        intro={false}
        zIndex={40}
      />
    </div>
  );
};

export default App;
