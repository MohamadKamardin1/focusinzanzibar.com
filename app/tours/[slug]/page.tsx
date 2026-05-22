import { notFound } from "next/navigation"
import { Metadata } from "next"
import { tours, getTourBySlug, getTourById } from "@/lib/data"
import { TourDetailClient } from "./tour-detail-client"

// TODO: Replace with → GET /api/tours/{slug}/ from Django backend

interface Props {
  params: Promise<{ slug: string }>
}

// Generate static params for all tours
export async function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug || tour.id.toString(),
  }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  // Try to find by slug first, then by ID
  const tour = getTourBySlug(slug) || getTourById(parseInt(slug))

  if (!tour) {
    return {
      title: "Tour Not Found | Focus Zanzibar Tours & Safaris",
    }
  }

  return {
    title: `${tour.name} | Focus Zanzibar Tours & Safaris`,
    description: tour.description,
    openGraph: {
      title: tour.name,
      description: tour.description,
      images: [{ url: tour.image, width: 1200, height: 630, alt: tour.name }],
    },
  }
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params
  // Try to find by slug first, then by ID
  const tour = getTourBySlug(slug) || getTourById(parseInt(slug))

  if (!tour) {
    notFound()
  }

  // Get related tours (same difficulty or random if not enough)
  const relatedTours = tours
    .filter((t) => t.id !== tour.id)
    .slice(0, 3)

  return <TourDetailClient tour={tour} relatedTours={relatedTours} />
}
