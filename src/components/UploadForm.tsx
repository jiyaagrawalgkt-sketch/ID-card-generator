import React, { useRef, useState } from 'react';
import {
  User,
  Code,
  Sparkles,
  Pencil,
  Check,
  Upload,
  BriefcaseBusiness,
} from 'lucide-react';

import {
  BuilderData,
  PRESET_PHOTOS,
  BUILDER_TITLES,
} from '../types/builder';

interface UploadFormProps {
  builderData: BuilderData;
  onChange: (field: keyof BuilderData, value: string) => void;
  onPhotoUpload: (file: File) => void;
  onGenerate: () => void;
}

export const UploadForm: React.FC<UploadFormProps> = ({
  builderData,
  onChange,
  onPhotoUpload,
  onGenerate,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photoError, setPhotoError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const MAX_FILE_SIZE = 10 * 1024 * 1024;

  const validateAndUpload = (file: File) => {
    setPhotoError('');

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose an image file.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setPhotoError('That photo is too large. Please choose one under 10MB.');
      return;
    }

    onPhotoUpload(file);
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      validateAndUpload(file);
    }

    // Allows the same file to be selected again later
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];

    if (file) {
      validateAndUpload(file);
    }
  };

  const handlePresetSelect = (photoUrl: string) => {
    setPhotoError('');
    onChange('photoUrl', photoUrl);
  };

  const handleGenerateClick = () => {
    if (!builderData.photoUrl) {
      setPhotoError('Add a photo before creating your ID.');
      return;
    }

    if (!builderData.name.trim()) {
      return;
    }

    onGenerate();
  };

  const nameLength = builderData.name.length;
  const funFactLength = builderData.funFact.length;

  return (
    <div className="w-full bg-white/75 backdrop-blur-sm border border-[#dcebe0] rounded-3xl p-5 sm:p-6 shadow-[0_10px_35px_rgba(50,100,70,0.08)]">

      {/* Step 1 */}
      <div className="mb-7">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-7 h-7 rounded-full bg-[#3ca87b] text-white flex items-center justify-center text-xs font-semibold shadow-sm">
            1
          </div>

          <div>
            <h3 className="font-serif-display text-xl font-bold text-[#133d2b] leading-tight">
              Upload Your Photo
            </h3>

            <p className="text-[11px] text-[#71917f] mt-0.5">
              A clear photo works best for your card
            </p>
          </div>
        </div>

        {/* Upload area */}
        <div
          id="photo-upload-dropzone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative group cursor-pointer
            border-2 border-dashed
            rounded-2xl
            p-5
            flex flex-col items-center justify-center
            transition-all duration-200
            ${
              isDragging
                ? 'border-[#3ca87b] bg-[#eaf6ee]'
                : 'border-[#bdd9c3] bg-[#f4f9f4]/80 hover:border-[#3ca87b] hover:bg-[#eef7f0]'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/heic,image/heif"
            className="hidden"
          />

          {/* Photo preview */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white shadow-md mb-3 bg-[#eaf3ec]">

            {builderData.photoUrl ? (
              <>
                <img
                  src={builderData.photoUrl}
                  alt="Your uploaded profile"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-[#6f9580]">
                <Upload className="w-7 h-7 mb-1" />
                <span className="text-[10px]">Add photo</span>
              </div>
            )}
          </div>

          <p className="font-sans-ui text-xs text-[#366850] font-medium flex items-center gap-1">
            <Upload className="w-3.5 h-3.5" />

            {builderData.photoUrl
              ? 'Click or drag to change photo'
              : 'Click or drag to upload'}
          </p>

          <p className="text-[10px] text-[#87a495] mt-1">
            JPG, PNG or HEIC · Max 10MB
          </p>
        </div>

        {/* Upload status */}
        {builderData.photoUrl && !photoError && (
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#2e8e63] font-medium mt-2">
            <Check className="w-3.5 h-3.5" />
            <span>Photo uploaded successfully</span>
          </div>
        )}

        {/* Error */}
        {photoError && (
          <p className="text-center text-xs text-[#b45b4b] mt-2">
            {photoError}
          </p>
        )}

        {/* Presets */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 pt-3 border-t border-[#e2efe4]">
          <span className="text-[10px] text-[#6b8e7c] font-medium uppercase tracking-wider mr-1">
            Try a preset
          </span>

          {PRESET_PHOTOS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePresetSelect(preset.url);
              }}
              title={`Use ${preset.label}`}
              className={`
                w-7 h-7
                rounded-full
                overflow-hidden
                border-2
                transition-all
                hover:scale-110
                ${
                  builderData.photoUrl === preset.url
                    ? 'border-[#3ca87b] ring-2 ring-[#3ca87b]/30'
                    : 'border-white opacity-80 hover:opacity-100'
                }
              `}
            >
              <img
                src={preset.url}
                alt={preset.label}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Step 2 */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-7 h-7 rounded-full bg-[#3ca87b] text-white flex items-center justify-center text-xs font-semibold shadow-sm">
            2
          </div>

          <div>
            <h3 className="font-serif-display text-xl font-bold text-[#133d2b] leading-tight">
              Your Details
            </h3>

            <p className="text-[11px] text-[#71917f] mt-0.5">
              Tell us a little about yourself
            </p>
          </div>
        </div>

        <div className="space-y-4">

          {/* Name */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="input-builder-name"
                className="text-[11px] text-[#486e5c] font-semibold"
              >
                Name
              </label>

              <span className="text-[10px] text-[#9ab5a5]">
                {nameLength}/30
              </span>
            </div>

            <div className="relative">
              <input
                id="input-builder-name"
                type="text"
                value={builderData.name}
                maxLength={30}
                onChange={(e) =>
                  onChange('name', e.target.value)
                }
                placeholder="Your full name"
                className="
                  w-full
                  bg-white/90
                  border border-[#d2e5d6]
                  focus:border-[#3ca87b]
                  focus:ring-2 focus:ring-[#3ca87b]/20
                  rounded-xl
                  px-3.5 py-2.5
                  text-sm
                  text-[#133d2b]
                  font-medium
                  placeholder-[#9ab5a5]
                  outline-none
                  transition-all
                  pr-10
                "
              />

              <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#739b86]" />
            </div>
          </div>

          {/* Role */}
          <div>
            <label
              htmlFor="input-builder-stack"
              className="block text-[11px] text-[#486e5c] font-semibold mb-1"
            >
              Your Stack / Role
            </label>

            <div className="relative">
              <input
                id="input-builder-stack"
                type="text"
                value={builderData.stackRole}
                maxLength={35}
                onChange={(e) =>
                  onChange('stackRole', e.target.value)
                }
                placeholder="e.g. Python Developer"
                className="
                  w-full
                  bg-white/90
                  border border-[#d2e5d6]
                  focus:border-[#3ca87b]
                  focus:ring-2 focus:ring-[#3ca87b]/20
                  rounded-xl
                  px-3.5 py-2.5
                  text-sm
                  text-[#133d2b]
                  font-medium
                  placeholder-[#9ab5a5]
                  outline-none
                  transition-all
                  pr-10
                "
              />

              <Code className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#739b86]" />
            </div>
          </div>

          {/* Builder title */}
          <div>
            <label
              htmlFor="builder-title"
              className="block text-[11px] text-[#486e5c] font-semibold mb-1"
            >
              Builder Title
            </label>

            <div className="relative">
              <select
                id="builder-title"
                value={builderData.builderTitle}
                onChange={(e) =>
                  onChange('builderTitle', e.target.value)
                }
                className="
                  w-full
                  appearance-none
                  bg-white/90
                  border border-[#d2e5d6]
                  focus:border-[#3ca87b]
                  focus:ring-2 focus:ring-[#3ca87b]/20
                  rounded-xl
                  px-3.5 py-2.5
                  text-sm
                  text-[#133d2b]
                  font-medium
                  outline-none
                  transition-all
                  pr-10
                  cursor-pointer
                "
              >
                {BUILDER_TITLES.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </select>

              <BriefcaseBusiness className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#739b86]" />
            </div>
          </div>

          {/* Fun fact */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="input-builder-funfact"
                className="text-[11px] text-[#486e5c] font-semibold"
              >
                Something fun about you
                <span className="text-[#83a895] font-normal ml-1">
                  (optional)
                </span>
              </label>

              <span className="text-[10px] text-[#9ab5a5]">
                {funFactLength}/60
              </span>
            </div>

            <div className="relative">
              <input
                id="input-builder-funfact"
                type="text"
                value={builderData.funFact}
                maxLength={60}
                onChange={(e) =>
                  onChange('funFact', e.target.value)
                }
                placeholder="e.g. I build things at 2 AM"
                className="
                  w-full
                  bg-white/90
                  border border-[#d2e5d6]
                  focus:border-[#3ca87b]
                  focus:ring-2 focus:ring-[#3ca87b]/20
                  rounded-xl
                  px-3.5 py-2.5
                  text-sm
                  text-[#133d2b]
                  font-medium
                  placeholder-[#9ab5a5]
                  outline-none
                  transition-all
                  pr-10
                "
              />

              <Sparkles className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#739b86]" />
            </div>
          </div>
        </div>
      </div>

      {/* Generate button */}
      <button
        type="button"
        onClick={handleGenerateClick}
        
        id="btn-generate-card"
        className="
          w-full
          bg-[#3ca87b]
          hover:bg-[#2f956b]
          disabled:bg-[#b8d3c2]
          disabled:cursor-not-allowed
          text-white
          font-sans-ui
          font-medium
          text-sm
          py-3.5
          px-4
          rounded-2xl
          shadow-[0_8px_20px_rgba(45,145,102,0.20)]
          hover:shadow-[0_10px_25px_rgba(45,145,102,0.28)]
          transition-all
          duration-200
          flex
          items-center
          justify-center
          gap-2
        "
      >
        <span className="text-base leading-none">✦</span>
        <span>
          {builderData.photoUrl && builderData.name.trim()
            ? 'Create My Goa ID'
            : 'Add your details to continue'}
        </span>
      </button>

      {/* Small note */}
      <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-[#557b68] font-sans-ui">
        <Sparkles className="w-3.5 h-3.5 text-[#3ca87b]" />
        <span>Your card is created right here in your browser</span>
      </div>
    </div>
  );
};