/** @type {import('next').NextConfig} */
const nextConfig = {
  // 워크스페이스 루트 경고 해결
  outputFileTracingRoot: __dirname,
  
  // 성능 최적화
  compress: true,
  poweredByHeader: false,
  
  // 이미지 최적화 설정
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  
  // 실험적 기능 (필요시 활성화)
  // experimental: {
  //   optimizeCss: true,
  // }
}

module.exports = nextConfig