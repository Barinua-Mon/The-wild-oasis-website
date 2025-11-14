import Image1 from "@/public/about-1.jpg"
import Image from "next/image";
import { getCabins } from "../_lib/data-service";

export const revalidate = 86400;

export const metadata = {
  title: "About"
}

export default async function Page() {
  const cabins = await getCabins()
  const cabin = cabins.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-x-8 sm:gap-x-12 lg:gap-x-24 gap-y-12 sm:gap-y-16 lg:gap-y-32 text-base sm:text-lg px-4 sm:px-6 lg:px-0">
      
      {/* First Section - Text */}
      <div className="lg:col-span-3">
        <h1 className="text-3xl sm:text-4xl mb-6 sm:mb-8 lg:mb-10 text-accent-400 font-medium">
          Welcome to The Wild Oasis
        </h1>

        <div className="space-y-6 sm:space-y-8">
          <p>
            Where nature&apos;s beauty and comfortable living blend seamlessly.
            Hidden away in the heart of the Italian Dolomites, this is your
            paradise away from home. But it&apos;s not just about the luxury cabins.
            It&apos;s about the experience of reconnecting with nature and enjoying
            simple pleasures with family.
          </p>
          <p>
            Our {cabin} luxury cabins provide a cozy base, but the real freedom and
            peace you&apos;ll find in the surrounding mountains. Wander through lush
            forests, breathe in the fresh air, and watch the stars twinkle above
            from the warmth of a campfire or your hot tub.
          </p>
          <p>
            This is where memorable moments are made, surrounded by nature&apos;s
            splendor. It&apos;s a place to slow down, relax, and feel the joy of
            being together in a beautiful setting.
          </p>
        </div>
      </div>

      {/* First Section - Image */}
      <div className="relative aspect-square lg:col-span-2 h-64 sm:h-80 lg:h-auto">
        <Image
          src="/about-1.jpg"
          fill
          className="object-cover rounded-lg lg:rounded-none"
          alt="Family sitting around a fire pit in front of cabin"
        />
      </div>

      {/* Second Section - Image (reordered for mobile) */}
      <div className="lg:col-span-2 order-last lg:order-none">
        <Image 
          src={Image1}
          placeholder="blur"
          quality={80}
          className="rounded-lg lg:rounded-none w-full h-auto"
          alt="Family that manages The Wild Oasis" 
        />
      </div>

      {/* Second Section - Text */}
      <div className="lg:col-span-3">
        <h1 className="text-3xl sm:text-4xl mb-6 sm:mb-8 lg:mb-10 text-accent-400 font-medium">
          Managed by our family since 1962
        </h1>

        <div className="space-y-6 sm:space-y-8">
          <p>
            Since 1962, The Wild Oasis has been a cherished family-run retreat.
            Started by our grandparents, this haven has been nurtured with love
            and care, passing down through our family as a testament to our
            dedication to creating a warm, welcoming environment.
          </p>
          <p>
            Over the years, we&apos;ve maintained the essence of The Wild Oasis,
            blending the timeless beauty of the mountains with the personal
            touch only a family business can offer. Here, you&apos;re not just a
            guest; you&apos;re part of our extended family. So join us at The Wild
            Oasis soon, where tradition meets tranquility, and every visit is
            like coming home.
          </p>

          <div>
            <a
              href="/cabins"
              className="inline-block mt-2 sm:mt-4 bg-accent-500 px-6 sm:px-8 py-4 sm:py-5 text-primary-800 text-base sm:text-lg font-semibold hover:bg-accent-600 transition-all rounded-lg lg:rounded-none"
            >
              Explore our luxury cabins
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}