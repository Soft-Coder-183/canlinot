import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Geliştirme rozeti sol alttaki kullanıcı alanının üstüne biniyor; sunumda
  // ekran temiz görünsün diye kapatıldı.
  devIndicators: false,
};

export default nextConfig;
