import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadForm } from './components/UploadForm';
import { BuilderCardPreview } from './components/BuilderCardPreview';
import { BackgroundDecoration } from './components/BackgroundDecoration';
import { Footer } from './components/Footer';
import { AboutModal } from './components/AboutModal';
import {
  BuilderData,
  DEFAULT_BUILDER_DATA,
} from './types/builder';

export default function App() {
  const [builderData, setBuilderData] = useState<BuilderData>(
    DEFAULT_BUILDER_DATA
  );

  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Update any field from the form
  const handleFieldChange = (
    field: keyof BuilderData,
    value: string
  ) => {
    setBuilderData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle photo upload
  const handlePhotoUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      window.alert('Please choose an image file.');
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const result = event.target?.result;

      if (typeof result === 'string') {
        setBuilderData((prev) => ({
          ...prev,
          photoUrl: result,
        }));
      }
    };

    reader.onerror = () => {
      window.alert('Something went wrong while reading the photo. Please try again.');
    };

    reader.readAsDataURL(file);
  };

  // Generate the final card
  const handleGenerate = () => {
    if (isGenerating) return;

    // Basic check before generating
    if (!builderData.name.trim()) {
      window.alert('Please enter your name first.');
      return;
    }

    if (!builderData.photoUrl) {
      window.alert('Please upload a photo first.');
      return;
    }

    setIsGenerating(true);

    /*
     * The card is generated locally, so there is no need
     * for a long loading screen. A very small delay gives
     * the button a chance to show feedback before the
     * preview is displayed.
     */
    window.setTimeout(() => {
      setIsGenerating(false);

      // On smaller screens, take the user directly to the card
      if (window.innerWidth < 1024) {
        const previewElement =
          document.getElementById('builder-id-card');

        if (previewElement) {
          previewElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      }
    }, 250);
  };

  // Start over with a fresh card
  const handleStartOver = () => {
    setBuilderData(DEFAULT_BUILDER_DATA);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background decoration */}
      <BackgroundDecoration />

      {/* Header */}
      <Header
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        
        {/* Intro */}
        <Hero />

        {/* Builder area */}
        <section
          className="
            w-full
            max-w-6xl
            mx-auto
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-6
            lg:gap-10
            items-start
            mt-4
            mb-10
          "
        >
          {/* Details form */}
          <div className="w-full">
            <UploadForm
              builderData={builderData}
              onChange={handleFieldChange}
              onPhotoUpload={handlePhotoUpload}
              onGenerate={handleGenerate}
            />

            {/* Small status message */}
            {isGenerating && (
              <p className="mt-3 text-center text-sm text-gray-500">
                Creating your Goa ID...
              </p>
            )}
          </div>

          {/* Generated card */}
          <div
            id="builder-id-card"
            className="w-full"
          >
            <BuilderCardPreview data={builderData} />
          </div>
        </section>

        
      </main>

      {/* Footer */}
      <Footer />

      {/* About */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </div>
  );
}