import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer4, { type FooterColumn } from '@/components/ui/footer-section-4';
import { useStorefront } from '../../context/StorefrontContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Footer() {
  const { setActiveFilter, openDrawer, openModal } = useStorefront();
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const goToSection = React.useCallback(
    (sectionId: string, filter?: string) => {
      if (filter) setActiveFilter(filter);
      const behavior = reducedMotion ? 'auto' : 'smooth';
      if (location.pathname === '/' || location.pathname === '/index.html') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior });
      } else {
        navigate(`/#${sectionId}`);
      }
    },
    [setActiveFilter, reducedMotion, location.pathname, navigate],
  );

  const columns = React.useMemo<FooterColumn[]>(
    () => [
      {
        title: 'Shop',
        links: [
          { label: 'Women', href: '/#collections', onClick: () => goToSection('collections') },
          { label: 'Men', href: '/#collections', onClick: () => goToSection('collections') },
          { label: 'Bridal', href: '/#collections', onClick: () => goToSection('collections') },
          { label: 'Jewellery', href: '/#collections', onClick: () => goToSection('collections') },
          { label: 'Sale', href: '/#price-edit', onClick: () => goToSection('price-edit') },
        ],
      },
      {
        title: 'Wardrobe',
        links: [
          { label: 'All Pieces', href: '/products', onClick: () => navigate('/products') },
          { label: 'Suits', href: '/products?filter=look-0', onClick: () => navigate('/products?filter=look-0') },
          { label: 'Kurtas', href: '/products?filter=look-1', onClick: () => navigate('/products?filter=look-1') },
          { label: 'Sarees', href: '/products?filter=look-2', onClick: () => navigate('/products?filter=look-2') },
          { label: 'Dresses', href: '/products?filter=look-3', onClick: () => navigate('/products?filter=look-3') },
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Runway Line', href: '/#runway', onClick: () => goToSection('runway') },
          { label: "Prices You'll Love", href: '/#price-love', onClick: () => goToSection('price-love') },
          { label: 'Best Price Offers', href: '/#price-edit', onClick: () => goToSection('price-edit') },
          { label: 'Shop By Sizes', href: '/#shopBySizes', onClick: () => goToSection('shopBySizes') },
          { label: 'Loungewear', href: '/products?filter=look-4', onClick: () => navigate('/products?filter=look-4') },
        ],
      },
      {
        title: 'Client Care',
        links: [
          { label: 'Shopping Bag', onClick: () => openDrawer('bag') },
          { label: 'Saved Pieces', onClick: () => openDrawer('saved') },
          { label: 'Search Archive', onClick: () => openModal('search') },
          { label: 'Couture Size Guide', onClick: () => openModal('size-guide') },
          { label: 'Private Client Access', onClick: () => openModal('login') },
        ],
      },
    ],
    [goToSection, navigate, openDrawer, openModal],
  );

  return (
    <Footer4
      brandName="Label PJ Mittal"
      kicker="Kota · Flagship Atelier"
      statement="Handcrafted couture, bridal ensembles & contemporary silhouettes curated from our Kota flagship."
      address="Bheru Gali, Rampura Bazar, Ladpura, Kota, Rajasthan 324006"
      mapUrl="https://share.google/3DT9VuwuhGB2oaKO0"
      timings={[
        { days: 'Mon – Fri', time: '11:00 AM – 7:50 PM' },
        { days: 'Saturday', time: '11:00 AM – 7:00 PM' },
        { days: 'Sunday', time: 'Closed' },
      ]}
      phone="+91 63769 88942"
      email="labelpjmittal@gmail.com"
      columns={columns}
      copyright="© 2027 Label PJ Mittal. All rights reserved."
      onBrandClick={(e) => {
        e.preventDefault();
        goToSection('runway');
      }}
      onBackToTop={(e) => {
        e.preventDefault();
        goToSection('runway');
      }}
    />
  );
}
