import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Truck, RefreshCw, Shield, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLang } from '../context/LangContext';
import ProductCard from '../components/ui/ProductCard';
import './Home.css';

export default function Home() {
  const { t } = useLang();
  const [featured, setFeatured]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    const load = async () => {
      const [{ data: prods }, { data: cats }] = await Promise.all([
        supabase
          .from('products')
          .select('*, categories(name, name_ar, slug)')
          .eq('is_featured', true)
          .eq('is_active', true)
          .limit(8),
        supabase.from('categories').select('*').limit(6),
      ]);
      setFeatured(prods || []);
      setCategories(cats || []);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="home">
      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <p className="hero__tag">{t.heroTag}</p>
          <h1 className="hero__title">
            {t.heroTitle}<br />
            <span>{t.heroTitleSpan}</span>
          </h1>
          <p className="hero__sub">{t.heroSub}</p>
          <div className="hero__cta">
            <Link to="/shop" className="btn btn-primary hero__btn">
              {t.shopNow} <ArrowLeft size={18} />
            </Link>
            <Link to="/shop?cat=wedding" className="btn btn-outline hero__btn">
              {t.weddingCollection}
            </Link>
          </div>
        </div>
        <div className="hero__flowers">
          <img src="https://images.unsplash.com/photo-1548586196-aa5803b77379?w=700" alt="ورود طازجة" />
        </div>
      </section>

      {/* ---- Features strip ---- */}
      <section className="features-strip">
        <div className="container features-strip__grid">
          {[
            { icon: <Truck size={24} />,      title: t.sameDay,    desc: t.sameDaySub },
            { icon: <RefreshCw size={24} />,  title: t.freshness,  desc: t.freshnessSub },
            { icon: <Shield size={24} />,     title: t.secure,     desc: t.secureSub },
            { icon: <Phone size={24} />,      title: t.support,    desc: t.supportSub },
          ].map((f) => (
            <div key={f.title} className="features-strip__item">
              <div className="features-strip__icon">{f.icon}</div>
              <div>
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Categories ---- */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.shopByCategory}</h2>
          <p className="section-subtitle">{t.shopByCategorySub}</p>
          <div className="home-categories">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/shop?cat=${cat.slug}`} className="home-cat-card">
                <div className="home-cat-card__img">
                  <img src={cat.image_url} alt={cat.name} loading="lazy" />
                </div>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Featured Products ---- */}
      <section className="section section--tinted">
        <div className="container">
          <h2 className="section-title">{t.featured}</h2>
          <p className="section-subtitle">{t.featuredSub}</p>
          {loading ? (
            <div className="spinner" />
          ) : (
            <div className="grid-4">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/shop" className="btn btn-outline">
              {t.viewAll} <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Banner ---- */}
      <section className="home-banner">
        <div className="container home-banner__inner">
          <div>
            <h2>{t.weddingBannerTitle}</h2>
            <p>{t.weddingBannerSub}</p>
            <Link to="/shop?cat=wedding" className="btn btn-primary">
              {t.exploreWedding}
            </Link>
          </div>
          <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500" alt="زهور الزفاف" />
        </div>
      </section>

      {/* ---- Testimonials ---- */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.testimonials}</h2>
          <p className="section-subtitle">{t.testimonialsSub}</p>
          <div className="grid-3">
            {[
              { name: 'سارة أ.', text: 'باقة رائعة بالفعل! الورود ظلت طازجة لأكثر من أسبوعين.', stars: 5 },
              { name: 'محمد ك.', text: 'طلبت زهور الزفاف — فاقت كل توقعاتي. رائعة حقاً!', stars: 5 },
              { name: 'لينا ر.', text: 'التوصيل في نفس اليوم كان مثالياً. أحبت والدتي الباقة كثيراً.', stars: 5 },
            ].map((t) => (
              <div key={t.name} className="testimonial-card card">
                <div className="testimonial-card__stars">{'★'.repeat(t.stars)}</div>
                <p>"{t.text}"</p>
                <strong>— {t.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
