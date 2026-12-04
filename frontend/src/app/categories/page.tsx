'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Catalog from '@/components/Catalog';
import { Gift } from '@/types';
import { fetchGifts } from '@/lib/api';

function CategoriesCatalog({
  initialCategory,
  initialOccasion,
}: {
  initialCategory: string;
  initialOccasion: string;
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeOccasion, setActiveOccasion] = useState(initialOccasion);
  const [gifts, setGifts] = useState<Gift[]>([]);

  useEffect(() => {
    let active = true;
    fetchGifts(activeCategory, activeOccasion).then((data) => {
      if (active) setGifts(data);
    });
    return () => {
      active = false;
    };
  }, [activeCategory, activeOccasion]);

  return (
    <div className="pt-10">
      <Catalog
        gifts={gifts}
        activeCategory={activeCategory}
        activeOccasion={activeOccasion}
        onCategoryChange={(cat) => setActiveCategory(cat)}
        onOccasionChange={(occ) => setActiveOccasion(occ)}
      />
    </div>
  );
}

function CategoriesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialOccasion = searchParams.get('occasion') || 'all';

  return (
    <CategoriesCatalog
      key={`${initialCategory}:${initialOccasion}`}
      initialCategory={initialCategory}
      initialOccasion={initialOccasion}
    />
  );
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="text-center py-20 text-xs text-[#6E6180]">Loading curated category...</div>}>
          <CategoriesContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
