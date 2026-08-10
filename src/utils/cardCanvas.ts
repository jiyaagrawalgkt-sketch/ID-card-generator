import { BuilderData } from '../types/builder';

export async function generateCardCanvas(
  data: BuilderData
): Promise<string> {
  const width = 1080;
  const height = 1080;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas context not available');
  }

  // --------------------------------------------------
  // Basic card settings
  // --------------------------------------------------

  const padding = 50;
  const cardWidth = width - padding * 2;
  const cardHeight = height - padding * 2;
  const cardRadius = 48;

  // Use user's information
  const name = data.name.trim() || 'Your Name';
  const role = data.stackRole.trim() || 'Builder';
  const builderTitle = data.builderTitle.trim() || 'Builder';

  // --------------------------------------------------
  // Helper function for rounded rectangles
  // --------------------------------------------------

  const drawRoundedRect = (
    x: number,
    y: number,
    w: number,
    h: number,
    radius: number
  ) => {
    ctx.beginPath();

    ctx.moveTo(x + radius, y);

    ctx.arcTo(
      x + w,
      y,
      x + w,
      y + h,
      radius
    );

    ctx.arcTo(
      x + w,
      y + h,
      x,
      y + h,
      radius
    );

    ctx.arcTo(
      x,
      y + h,
      x,
      y,
      radius
    );

    ctx.arcTo(
      x,
      y,
      x + w,
      y,
      radius
    );

    ctx.closePath();
  };

  // --------------------------------------------------
  // Helper function to prevent long text overflow
  // --------------------------------------------------

  const getTextSize = (
    text: string,
    maxWidth: number,
    startingSize: number,
    minimumSize: number,
    fontFamily: string
  ) => {
    let size = startingSize;

    while (size > minimumSize) {
      ctx.font = `bold ${size}px ${fontFamily}`;

      if (ctx.measureText(text).width <= maxWidth) {
        break;
      }

      size -= 2;
    }

    return size;
  };

  // --------------------------------------------------
  // Background
  // --------------------------------------------------

  const backgroundGradient = ctx.createLinearGradient(
    0,
    0,
    0,
    height
  );

  backgroundGradient.addColorStop(
    0,
    '#eaf3eb'
  );

  backgroundGradient.addColorStop(
    0.5,
    '#f3f9f2'
  );

  backgroundGradient.addColorStop(
    1,
    '#e4efe5'
  );

  ctx.fillStyle = backgroundGradient;
  ctx.fillRect(0, 0, width, height);

  // --------------------------------------------------
  // Main card
  // --------------------------------------------------

  ctx.save();

  ctx.shadowColor =
    'rgba(18, 58, 40, 0.12)';

  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 20;

  drawRoundedRect(
    padding,
    padding,
    cardWidth,
    cardHeight,
    cardRadius
  );

  ctx.fillStyle = '#edf5ee';
  ctx.fill();

  ctx.restore();

  // Card border
  ctx.save();

  drawRoundedRect(
    padding,
    padding,
    cardWidth,
    cardHeight,
    cardRadius
  );

  ctx.strokeStyle = '#d2e4d5';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();

  // Keep the design inside the rounded card
  ctx.save();

  drawRoundedRect(
    padding,
    padding,
    cardWidth,
    cardHeight,
    cardRadius
  );

  ctx.clip();

  // --------------------------------------------------
  // Soft light in the background
  // --------------------------------------------------

  const sunGradient = ctx.createRadialGradient(
    width / 2,
    400,
    10,
    width / 2,
    400,
    350
  );

  sunGradient.addColorStop(
    0,
    '#fffdf2'
  );

  sunGradient.addColorStop(
    0.6,
    'rgba(247, 252, 245, 0.8)'
  );

  sunGradient.addColorStop(
    1,
    'rgba(234, 243, 235, 0)'
  );

  ctx.fillStyle = sunGradient;

  ctx.fillRect(
    padding,
    padding,
    cardWidth,
    cardHeight
  );

  // --------------------------------------------------
  // Goa-style hills
  // --------------------------------------------------

  // Back hill
  ctx.fillStyle =
    'rgba(173, 210, 180, 0.5)';

  ctx.beginPath();

  ctx.moveTo(padding, 600);

  ctx.quadraticCurveTo(
    300,
    480,
    540,
    540
  );

  ctx.quadraticCurveTo(
    800,
    600,
    width - padding,
    500
  );

  ctx.lineTo(
    width - padding,
    height - padding
  );

  ctx.lineTo(
    padding,
    height - padding
  );

  ctx.closePath();
  ctx.fill();

  // Front hill
  ctx.fillStyle =
    'rgba(130, 184, 144, 0.55)';

  ctx.beginPath();

  ctx.moveTo(padding, 700);

  ctx.quadraticCurveTo(
    250,
    580,
    500,
    640
  );

  ctx.quadraticCurveTo(
    750,
    700,
    width - padding,
    620
  );

  ctx.lineTo(
    width - padding,
    height - padding
  );

  ctx.lineTo(
    padding,
    height - padding
  );

  ctx.closePath();
  ctx.fill();

  // --------------------------------------------------
  // Small decorative leaves
  // --------------------------------------------------

  ctx.fillStyle =
    'rgba(46, 99, 75, 0.35)';

  ctx.beginPath();

  ctx.ellipse(
    120,
    790,
    15,
    35,
    -0.7,
    0,
    Math.PI * 2
  );

  ctx.fill();

  ctx.beginPath();

  ctx.ellipse(
    950,
    760,
    12,
    28,
    0.7,
    0,
    Math.PI * 2
  );

  ctx.fill();

  // --------------------------------------------------
  // Header
  // --------------------------------------------------

  ctx.textAlign = 'center';

  ctx.fillStyle = '#123a28';

  ctx.font =
    'bold 52px "Cormorant Garamond", Georgia, serif';

  ctx.fillText(
    'HH GOA 2026',
    width / 2,
    140
  );

  ctx.fillStyle = '#2f7855';

  ctx.font =
    'bold 22px "Plus Jakarta Sans", sans-serif';

  ctx.fillText(
    'BUILD THE FUTURE',
    width / 2,
    178
  );

  // Small HH mark
  ctx.fillStyle = '#123a28';

  ctx.font =
    'bold 36px "Cinzel", Georgia, serif';

  ctx.fillText(
    'HH',
    width - 120,
    150
  );

  // --------------------------------------------------
  // Profile image
  // --------------------------------------------------

  const imageRadius = 140;
  const imageX = width / 2;
  const imageY = 410;

  // Dark outer ring
  ctx.save();

  ctx.beginPath();

  ctx.arc(
    imageX,
    imageY,
    imageRadius + 8,
    0,
    Math.PI * 2
  );

  ctx.fillStyle = '#123d2b';
  ctx.fill();

  ctx.restore();

  // Load user's image
  try {
    const image = new Image();

    image.crossOrigin = 'anonymous';

    await new Promise<void>(
      (resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () =>
          reject(
            new Error('Could not load image')
          );

        image.src = data.photoUrl;
      }
    );

    ctx.save();

    // Make photo circular
    ctx.beginPath();

    ctx.arc(
      imageX,
      imageY,
      imageRadius,
      0,
      Math.PI * 2
    );

    ctx.clip();

    // Crop image from the center
    const smallestDimension = Math.min(
      image.width,
      image.height
    );

    const sourceX =
      (image.width - smallestDimension) / 2;

    const sourceY =
      (image.height - smallestDimension) / 2;

    ctx.drawImage(
      image,
      sourceX,
      sourceY,
      smallestDimension,
      smallestDimension,
      imageX - imageRadius,
      imageY - imageRadius,
      imageRadius * 2,
      imageRadius * 2
    );

    ctx.restore();
  } catch (error) {
    console.error(
      'Could not load profile image:',
      error
    );

    // Simple fallback
    ctx.save();

    ctx.beginPath();

    ctx.arc(
      imageX,
      imageY,
      imageRadius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = '#2d7855';
    ctx.fill();

    ctx.fillStyle = '#ffffff';

    ctx.textAlign = 'center';

    ctx.font =
      'bold 72px "Cormorant Garamond", Georgia, serif';

    ctx.fillText(
      name.charAt(0).toUpperCase(),
      imageX,
      imageY + 25
    );

    ctx.restore();
  }

  // --------------------------------------------------
  // Name
  // --------------------------------------------------

  ctx.textAlign = 'center';

  const nameSize = getTextSize(
    name,
    820,
    56,
    36,
    '"Cormorant Garamond", Georgia, serif'
  );

  ctx.fillStyle = '#123a28';

  ctx.font =
    `bold ${nameSize}px "Cormorant Garamond", Georgia, serif`;

  ctx.fillText(
    name,
    width / 2,
    630
  );

  // --------------------------------------------------
  // Role
  // --------------------------------------------------

  const roleText =
    `✦ ${role.toUpperCase()} ✦`;

  const roleSize = getTextSize(
    roleText,
    820,
    24,
    15,
    '"Plus Jakarta Sans", sans-serif'
  );

  ctx.fillStyle = '#2f7855';

  ctx.font =
    `bold ${roleSize}px "Plus Jakarta Sans", sans-serif`;

  ctx.fillText(
    roleText,
    width / 2,
    680
  );

  // --------------------------------------------------
  // Builder title
  // --------------------------------------------------

  ctx.fillStyle = '#557b68';

  ctx.font =
    '18px "Plus Jakarta Sans", sans-serif';

  ctx.fillText(
    '── BUILDER TITLE ──',
    width / 2,
    730
  );

  const titleText =
    `✦ ${builderTitle} ✦`;

  const titleSize = getTextSize(
    titleText,
    760,
    44,
    28,
    '"Cormorant Garamond", Georgia, serif'
  );

  ctx.fillStyle = '#123a28';

  ctx.font =
    `bold ${titleSize}px "Cormorant Garamond", Georgia, serif`;

  ctx.fillText(
    titleText,
    width / 2,
    785
  );

  // --------------------------------------------------
  // Footer divider
  // --------------------------------------------------

  ctx.strokeStyle =
    'rgba(18, 58, 40, 0.2)';

  ctx.lineWidth = 2;

  ctx.beginPath();

  ctx.moveTo(
    padding + 40,
    920
  );

  ctx.lineTo(
    width - padding - 40,
    920
  );

  ctx.stroke();

  // --------------------------------------------------
  // Footer
  // --------------------------------------------------

  ctx.fillStyle = '#123a28';

  ctx.font =
    '22px "Plus Jakarta Sans", sans-serif';

  ctx.textAlign = 'left';

  // UPDATED EVENT DATE
  ctx.fillText(
    '28–31 OCTOBER ✦',
    padding + 40,
    965
  );

  ctx.textAlign = 'center';

  ctx.font =
    'bold 22px "Plus Jakarta Sans", sans-serif';

  ctx.fillText(
    '#FrameInGoa ✦',
    width / 2,
    965
  );

  ctx.textAlign = 'right';

  ctx.font =
    '22px "Plus Jakarta Sans", sans-serif';

  ctx.fillText(
    'GOA, INDIA',
    width - padding - 40,
    965
  );

  // Finish clipping
  ctx.restore();

  // --------------------------------------------------
  // Return the card as a PNG
  // --------------------------------------------------

  return canvas.toDataURL('image/png');
}