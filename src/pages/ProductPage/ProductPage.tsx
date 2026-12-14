import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import CoutureProductHero from '@/components/ui/couture-product-hero';
import { SIZE_CARDS } from '../../data/demoCollections';
import { useStorefront } from '../../context/StorefrontContext';
import { storefrontProvider } from '../../services/storefront/storefront.provider';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function ProductPage({ handle }: { handle?: string }) {
  const { products, addToCart, toggleSaved, isSaved, openModal } = useStorefront();
  const location = useLocation();

  const product = React.useMemo(() => {
    if (handle && !location.search) {
      return storefrontProvider.getProductByParam(`?slug=${encodeURIComponent(handle)}`);
    }
    return storefrontProvider.getProductByParam(location.search);
  }, [handle, location.search]);

  const sizeImagesMap = React.useMemo(
    () =>
      Object.fromEntries(SIZE_CARDS.map((card) => [card.label, card.image])),
    [],
  );

  React.useEffect(() => {
    document.title = `${product.title} · Label PJ Mittal`;
  }, [product.title]);

  const relatedProducts = React.useMemo(() => {
    const sameLook = products.filter(
      (p) => p.id !== product.id && p.lookNumber === product.lookNumber,
    );
    const others = products.filter(
      (p) => p.id !== product.id && p.lookNumber !== product.lookNumber,
    );
    return [...sameLook, ...others].slice(0, 4);
  }, [products, product]);

  const heroVariants = React.useMemo(
    () =>
      product.variants.map((v) => ({
        name: v.name,
        backdropWord: v.backdropWord,
        swatch: v.swatch,
        tint: v.tint,
        src: v.src,
        gallery: v.gallery,
        soldOut: v.soldOut,
        stock: v.stock,
      })),
    [product],
  );

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="lpm-crumb-bar">
        <div className="lpm-crumb-inner">
          <nav className="lpm-crumbs" aria-label="Breadcrumb">
            <Link to="/#runway">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">Our Collection</Link>
            <span aria-hidden="true">/</span>
            <strong>{product.title}</strong>
          </nav>
          <Link className="lpm-back-link" to="/products">
            &larr; All Runway Pieces
          </Link>
        </div>
      </div>

      {/* Product Hero & Structured Details */}
      <main>
        <CoutureProductHero
          variants={heroVariants}
          sku={product.sku}
          eyebrow={product.eyebrow}
          title={product.title}
          description={product.description}
          rating={product.rating}
          reviewCount={product.reviewCount}
          compareAtPrice={product.compareAtPrice?.amount}
          deliveryBadge={product.deliveryBadge}
          deliveryHoursText={
            product.deliveryBadge === '72 hrs' ? '72 hours delivery' : '48 hours delivery'
          }
          fabric={product.fabric}
          fit={product.fit}
          craft={product.craft}
          care={product.care}
          delivery={product.delivery}
          modelNote={product.modelNote}
          specifications={product.specifications}
          sellerInfo={product.sellerInfo}
          sizes={product.sizes}
          sizeImages={sizeImagesMap}
          price={product.price.amount}
          liked={isSaved(product.legacyIndex)}
          onOpenSizeGuide={() => openModal('size-guide')}
          onOpenLogin={() => openModal('login')}
          onLikeChange={(next) => toggleSaved(product.legacyIndex, next)}
          onAddToCart={({ variant, size, price: chosenPrice }) => {
            const matchedVariant = product.variants.find((v) => v.name === variant.name);
            addToCart(product, {
              variantId: matchedVariant?.id,
              size,
              priceAmount: chosenPrice,
            });
          }}
        />

        {/* Related Pieces / Complete the Look */}
        <section className="lpm-related-sec" aria-label="Complete the Look">
          <div className="wrap">
            <div className="lpm-related-head">
              <div>
                <div className="kicker">Our Collection &middot; Paired Pieces</div>
                <h2 className="sec-title">Complete the Look</h2>
              </div>
              <Link className="lpm-back-link" to="/products">
                Explore Full Collection &rarr;
              </Link>
            </div>
            <div className="shop-grid">
              {relatedProducts.map((item, pos) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  pos={pos}
                  variant="wardrobe"
                  animateImmediate
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
