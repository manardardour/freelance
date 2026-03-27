/** @type {import('next').NextConfig} */
const nextConfig = {
  /* tes autres configs ici, par exemple images, etc. */

  async headers() {
    return [
      {
        // appliquer ces headers à toutes les pages et routes
        source: '/:path*',
        headers: [
          {
            // Pré-résolution DNS
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            // HSTS : HTTPS forcé pendant 2 ans
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            // Filtre anti-XSS du navigateur
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            // Protection clickjacking
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            // Empêche le navigateur de deviner le type MIME
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            // Politique du Referrer
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  }
};

export default nextConfig;