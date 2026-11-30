import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, ShieldCheck, KeyRound, CalendarCheck, Building2, MapPin, Quote, Star } from 'lucide-react';
import { HeroSearchBar } from '@/components/properties/hero-search-bar';
import { FadeIn } from '@/components/ui/fade-in';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { FeaturedProperties } from '@/components/properties/featured-properties';
import { getCityPropertySummaries, getFeaturedProperties } from '@/lib/data/properties';
import { formatPrice } from '@/lib/utils/format';
import { SPANISH_CITIES } from '@/lib/utils/constants';
import { TESTIMONIALS } from '@/lib/data/testimonials';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'ImmoSpain — Alquiler de apartamentos en España',
  description:
    'Encuentra tu próximo alojamiento en España. ImmoSpain facilita la búsqueda, visita y reserva de apartamentos en Madrid, Barcelona, Valencia y otros lugares.',
};

const STEPS = [
  {
    icon: Building2,
    title: 'Descubre nuestras propiedades',
    description: 'Elija su tipo de alojamiento y luego filtre por destino, presupuesto y capacidad.',
  },
  {
    icon: CalendarCheck,
    title: 'Reserva una visita',
    description: 'Elija una fecha y un plazo y envíe su solicitud a la Agencia de forma gratuita.',
  },
  {
    icon: ShieldCheck,
    title: 'Envíe su reserva',
    description: 'Envía tu solicitud de alquiler y nuestro equipo revisará tu expediente.',
  },
  {
    icon: KeyRound,
    title: 'Mudaos.',
    description: 'Cuando validemos tu expediente, podrás recoger las llaves de tu nueva vivienda.',
  },
];

export default async function HomePage() {
  const [citySummaries, featuredProperties] = await Promise.all([
    getCityPropertySummaries(),
    getFeaturedProperties(3),
  ]);

  const summariesByCity = new Map(citySummaries.map((summary) => [summary.city, summary]));
  const destinations = [
    ...SPANISH_CITIES.map((city) => ({
      city,
      summary: summariesByCity.get(city),
      imageUrl: `/cities/${city.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')}.webp`,
    })),
    ...citySummaries
      .filter((summary) => !SPANISH_CITIES.some((city) => city === summary.city))
      .map((summary) => ({ city: summary.city, summary, imageUrl: summary.imageUrl })),
  ];

  return (
    <>
      <section className="brand-hero relative isolate overflow-hidden bg-ink-950">
        <div className="container-app grid max-w-6xl items-center gap-7 pb-14 pt-10 sm:gap-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <h1 className="max-w-xl text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-white">
              Encuentre su próximo alojamiento en España
            </h1>
            <p className="mt-5 max-w-md text-base font-semibold text-canal-100 sm:text-lg">
              Alquila un apartamento en la ciudad que más te convenga.
            </p>
          </div>
          <HeroSearchBar />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-5 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)] sm:h-9" />
      </section>

      <section className="bg-white pb-12 pt-7 sm:pb-16 sm:pt-9" aria-labelledby="popular-cities">
        <div className="container-app max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="popular-cities" className="text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">
              Descubre las ciudades más buscadas
            </h2>
            <Link href="/appartements" className="inline-flex items-center gap-2 text-sm font-bold text-canal-700 hover:underline">
              Todos los apartamentos <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7">
            {destinations.map(({ city, summary, imageUrl }) => (
              <Link
                key={city}
                href={`/appartements?city=${encodeURIComponent(city)}`}
                className="group block min-w-0 rounded-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-canal-50 sm:aspect-[2/1]">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1152px) 33vw, 350px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center text-canal-600"><MapPin className="h-7 w-7" aria-hidden="true" /></span>
                  )}
                </div>
                <h3 className="mt-2 break-words font-extrabold text-ink-950 group-hover:text-canal-700">{city}</h3>
                <p className="mt-0.5 text-xs font-medium text-ink-600 sm:text-sm">
                  {summary
                    ? `${summary.count} apartamento${summary.count === 1 ? '' : 's'} · Promedio ${formatPrice(summary.averagePrice)} / mes`
                    : 'Ver anuncios'}
                </p>
              </Link>
            ))}
          </div>
          <Link href="/mentions-legales#fotocredits" className="mt-5 inline-block text-xs text-ink-600 underline underline-offset-4">
            Créditos fotográficos
          </Link>
        </div>
      </section>

      <FeaturedProperties properties={featuredProperties} />

      <div className="container-app">
        <div className="canal-divider" />
      </div>

      {/* COMMENT ÇA MARCHE */}
      <section className="py-16 sm:py-20">
        <div className="container-app">
          <FadeIn>
            <SectionHeading
              eyebrow="Proceso"
              title="Cómo funciona"
              description="Te acompañamos desde la búsqueda hasta la mudanza."
              align="center"
              className="mx-auto"
            />
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.08} className="h-full">
                <div className="relative flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
                  <span className="text-eyebrow text-ink-300">Paso {i + 1}</span>
                  <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-canal-50 text-canal-700">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-900">{step.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="mt-10 text-center">
            <Link href="/comment-ca-marche">
              <Button variant="ghost">
                Más información sobre nuestro proceso
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-ink-100 bg-sand-100/60 py-16 sm:py-20">
        <div className="container-app">
          <FadeIn>
            <SectionHeading title="Testimonios de clientes" />
          </FadeIn>
          <div className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:thin]">
            {TESTIMONIALS.map((testimonial, index) => (
              <article
                key={index}
                className="flex min-h-64 w-[85vw] max-w-sm shrink-0 snap-start flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft sm:w-80"
              >
                <div className="flex items-center justify-between gap-3">
                  <Quote className="h-7 w-7 text-canal-600" aria-hidden="true" />
                  <div className="flex gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink-600">
                  “{testimonial.quote}”
                </blockquote>
                <p className="mt-5 border-t border-ink-100 pt-4 text-xs font-semibold tracking-wide text-ink-400">
                  {testimonial.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="pb-20">
        <div className="container-app">
          <FadeIn>
            <div className="brand-hero relative isolate overflow-hidden rounded-3xl bg-ink-950 px-6 py-14 text-center sm:px-16">
              <h2 className="text-display-sm font-extrabold text-white sm:text-display-md">
                ¿Listo para descubrir su próximo destino?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sand-200">
                Recorre nuestros anuncios verificados y reserva una visita en cuestión de minutos.
              </p>
              <Link href="/appartements" className="mt-7 inline-block">
                <Button size="lg">
                  Ver viviendas disponibles
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
