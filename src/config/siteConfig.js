/**
 * Editable portfolio configuration.
 * - `profileImage`: path to your portrait in `public/images/profile.jpg`.
 * - `showreelVideoUrl`: dedicated showreel MP4 path in `public/videos/` played on site open and Watch Reel.
 * - `socials`: live Instagram and YouTube profile URLs.
 * - `formEndpoint`: backend API endpoint for contact form submissions.
 */
export const SITE_CONFIG = {
  brandShort: 'PRANEETH',
  brandFull: 'PRANEETH KUMAR',
  role: 'VIDEO EDITOR',
  subtitle: 'VIDEO EDITOR & VISUAL STORYTELLER',
  availability: 'AVAILABLE FOR FREELANCE',
  profileImage: '/images/profile.jpg',
  showreelVideoUrl: '/videos/Showreel.mp4',
  email: 'vundavillipraneethkumar@gmail.com',
  whatsappDisplay: '+91 9014284373',
  whatsappHref: 'https://wa.me/919014284373',
  socials: {
    instagram: {
      label: 'INSTAGRAM',
      handle: '@praneeth._irl',
      url: 'https://www.instagram.com/praneeth._irl/',
    },
    youtube: {
      label: 'YOUTUBE',
      handle: '@tfitalks-k8d',
      url: 'https://www.youtube.com/@tfitalks-k8d',
    },
  },
  formEndpoint: '/api/contact',
};
