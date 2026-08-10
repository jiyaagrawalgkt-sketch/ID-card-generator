import React, { useState } from 'react';
import { Download, Info, Check } from 'lucide-react';
import { BuilderCard } from './BuilderCard';
import { BuilderData } from '../types/builder';
import { generateCardCanvas } from '../utils/cardCanvas';

interface BuilderCardPreviewProps {
  data: BuilderData;
}

export const BuilderCardPreview: React.FC<BuilderCardPreviewProps> = ({
  data,
}) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [shared, setShared] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);

      const dataUrl = await generateCardCanvas(data);

      const safeName =
        data.name.trim().replace(/\s+/g, '_') || 'Builder';

      const link = document.createElement('a');

      link.download = `HH_Goa_2026_Builder_Card_${safeName}.png`;
      link.href = dataUrl;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);

      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    } catch (error) {
      console.error(
        'Failed to download card image:',
        error
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = () => {
    const text = encodeURIComponent(
      `Excited for HH GOA 2026! Here's my Builder ID as a ${
        data.stackRole || 'Developer'
      }. See you in Goa! 🌴`
    );

    const hashtags = encodeURIComponent(
      'FrameInGoa,HHGoa2026,BuildTheFuture'
    );

    const url =
      `https://x.com/intent/tweet?text=${text}&hashtags=${hashtags}`;

    window.open(
      url,
      '_blank',
      'width=600,height=400'
    );

    setShared(true);

    setTimeout(() => {
      setShared(false);
    }, 3000);
  };

  return (
    <div className="w-full">

      {/* Builder Card */}
      <BuilderCard data={data} />

      {/* Action Buttons */}
      <div className="w-full space-y-4 mt-5">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">

          {/* Download */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="glass-button rounded-2xl py-3 px-4 flex items-center justify-center gap-3 text-left group cursor-pointer transition-all active:scale-[0.98]"
            id="btn-download-card"
          >
            <div className="w-8 h-8 rounded-xl bg-[#edf6f0] text-[#2d7d59] flex items-center justify-center group-hover:bg-[#3ca87b] group-hover:text-white transition-colors">

              {downloadSuccess ? (
                <Check className="w-4 h-4 text-emerald-600 group-hover:text-white" />
              ) : (
                <Download className="w-4 h-4" />
              )}

            </div>

            <div className="flex flex-col">

              <span className="font-sans-ui text-xs font-bold text-[#133d2b]">
                {downloading
                  ? 'Generating...'
                  : downloadSuccess
                  ? 'Downloaded!'
                  : 'Download Image'}
              </span>

              <span className="font-sans-ui text-[10px] text-[#557d69] font-medium">
                PNG
              </span>

            </div>
          </button>

          {/* Share on X */}
          <button
            onClick={handleShare}
            className="glass-button bg-[#eef7f1]/80 hover:bg-[#e4f3e8] border-[#c2e2cc] rounded-2xl py-3 px-4 flex items-center justify-center gap-3 text-left group cursor-pointer transition-all active:scale-[0.98]"
            id="btn-share-x"
          >

            <div className="w-8 h-8 rounded-xl bg-[#dbeee0] text-[#1a4a35] flex items-center justify-center group-hover:bg-[#1a4a35] group-hover:text-white transition-colors">

              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>

            </div>

            <div className="flex flex-col">

              <span className="font-sans-ui text-xs font-bold text-[#133d2b]">
                {shared ? 'Opening X...' : 'Share on X'}
              </span>

              <span className="font-sans-ui text-[10px] text-[#367a5b] font-medium">
                #FrameInGoa
              </span>

            </div>

          </button>

        </div>

        {/* Small posting reminder */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-[#426a57] font-sans-ui font-medium text-center pt-1">

          <Info className="w-3.5 h-3.5 text-[#3ca87b] shrink-0" />

          <span>
            Download your card first, then attach it to your X post.
            <br />
            Don't forget <strong className="text-[#133d2b]">
              @hhgoa_official
            </strong>{' '}
            and <strong className="text-[#133d2b]">
              #FrameInGoa
            </strong>.
          </span>

        </div>

      </div>
    </div>
  );
};