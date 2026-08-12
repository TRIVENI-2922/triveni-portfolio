import React, { useState, useEffect, useRef } from 'react';
import { User, Upload, Trash2, Plus, AlertCircle, CheckCircle2, Camera } from 'lucide-react';
import { personalData } from '../data/portfolioData';

interface ProfilePhotoProps {
  size?: 'sm' | 'md' | 'lg';
  showUploadNote?: boolean;
}

const STORAGE_KEY = 'portfolio_profile_photo';

// Helper to compress image before saving to localStorage to prevent quota limits
const compressImage = (dataUrl: string, maxWidth = 800, maxHeight = 800): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      if (width > maxWidth || height > maxHeight) {
        if (width > height) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } else {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  size = 'md',
  showUploadNote = true,
}) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved photo from localStorage on mount
  useEffect(() => {
    try {
      const savedPhoto = localStorage.getItem(STORAGE_KEY);
      if (savedPhoto) {
        setPhoto(savedPhoto);
      }
    } catch {
      // Gracefully handle any localStorage read error
    }
  }, []);

  // Responsive size mapping
  const sizeClasses = {
    sm: 'w-24 h-24 sm:w-28 sm:h-28',
    md: 'w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52',
    lg: 'w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64',
  };

  const triggerFileInput = () => {
    setError(null);
    setSuccess(null);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(null);

    // 1. Validation: File Type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    const isImage = file.type.startsWith('image/') || validTypes.includes(file.type.toLowerCase());

    if (!isImage) {
      setError('Invalid file type. Please select a JPG, JPEG, PNG, or WEBP image.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // 2. Validation: File Size (5MB Max)
    const MAX_SIZE_MB = 5;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed size is ${MAX_SIZE_MB}MB.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // 3. Read & Compress
    const reader = new FileReader();
    reader.onload = async (event) => {
      const result = event.target?.result as string;
      if (result) {
        try {
          const compressed = await compressImage(result);
          setPhoto(compressed);
          try {
            localStorage.setItem(STORAGE_KEY, compressed);
          } catch {
            // Storage quota limit fallback
          }
          setSuccess('Profile photo updated successfully!');
          setTimeout(() => setSuccess(null), 3500);
        } catch {
          setError('Could not process the selected image. Please try another photo.');
        }
      }
    };
    reader.onerror = () => {
      setError('Failed to read image file. Please try again.');
    };

    reader.readAsDataURL(file);

    // Reset input value so re-selecting the same file fires onChange
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore localStorage error
    }
    setSuccess('Photo removed. Returned to default placeholder.');
    setTimeout(() => setSuccess(null), 3500);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Hidden HTML File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/jpeg,image/png,image/webp,image/jpg"
        className="hidden"
        aria-label="Upload profile photo"
      />

      {/* Main Avatar Circle Container */}
      <div className="relative group inline-block">
        {/* Outer Glow Halo */}
        <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 rounded-full blur-md opacity-40 group-hover:opacity-75 transition duration-500" />

        <div
          className={`relative ${sizeClasses[size]} rounded-full p-1.5 bg-slate-950 border-2 border-slate-700/80 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center cursor-pointer`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={triggerFileInput}
          title={photo ? 'Click to change photo' : 'Click to add photo'}
        >
          {photo ? (
            /* Selected Custom Photo Preview */
            <img
              src={photo}
              alt={personalData.name || 'Profile'}
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            /* Professional Default Placeholder */
            <div className="w-full h-full rounded-full bg-gradient-to-b from-slate-900 via-slate-950 to-blue-950/80 flex flex-col items-center justify-center p-4 border border-slate-800/80">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-extrabold flex items-center justify-center mb-2 shadow-inner group-hover:scale-110 transition-transform">
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400" />
              </div>

              <span className="text-xs sm:text-sm font-bold text-slate-100 tracking-tight">
                Add Your Photo
              </span>

              <span className="text-[10px] text-cyan-400/90 font-mono mt-1 px-2 py-0.5 rounded bg-slate-900/80 border border-cyan-500/20">
                src/assets/profile.jpg
              </span>
            </div>
          )}

          {/* Hover Overlay */}
          <div
            className={`absolute inset-0 bg-slate-950/80 backdrop-blur-xs rounded-full transition-opacity duration-300 flex flex-col items-center justify-center text-white p-3 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Upload className="w-6 h-6 text-cyan-400 mb-1 animate-bounce" />
            <span className="text-xs font-bold text-slate-100">
              {photo ? 'Change Photo' : 'Add Photo'}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
              JPG, PNG, WEBP
            </span>
          </div>
        </div>
      </div>

      {/* Control Buttons: [ Add / Change Photo ] and [ Remove Photo ] */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {!photo ? (
          <button
            type="button"
            onClick={triggerFileInput}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 border border-cyan-500/30 shadow-md shadow-cyan-500/15 hover:shadow-cyan-500/25 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Photo</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={triggerFileInput}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700/90 border border-slate-700/80 shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              <span>Change Photo</span>
            </button>

            <button
              type="button"
              onClick={handleRemovePhoto}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Remove Photo</span>
            </button>
          </>
        )}
      </div>

      {/* Editable Path Location Footnote */}
      {showUploadNote && !photo && (
        <div className="mt-3 flex items-center justify-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 font-medium shadow-sm backdrop-blur-md">
            <Camera className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Location: <code className="text-cyan-300 font-mono text-[10px] bg-slate-800 px-1 py-0.5 rounded border border-slate-700">src/assets/profile.jpg</code></span>
          </div>
        </div>
      )}

      {/* Validation Error Message Alert */}
      {error && (
        <div className="mt-3 max-w-xs text-left flex items-start gap-2 p-2.5 rounded-xl bg-rose-950/80 border border-rose-800/80 text-rose-200 text-xs shadow-lg animate-in fade-in zoom-in-95">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span className="leading-snug">{error}</span>
        </div>
      )}

      {/* Success Notification Alert */}
      {success && (
        <div className="mt-3 max-w-xs text-left flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-200 text-xs shadow-lg animate-in fade-in zoom-in-95">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="leading-snug">{success}</span>
        </div>
      )}
    </div>
  );
};
