import React from "react";
import PageTitle from "./PageTitle";

export default function About() {
  const h3Style = "text-lg font-semibold text-primary dark:text-light mb-2";
  const pStyle = "text-gray-600 dark:text-lighter";

  return (
    <div className="max-w-[1152px] min-h-[852px] mx-auto px-6 py-8 font-primary">
      <PageTitle title="About Us" />
      {/* About Us Content */}
      <p className="leading-6 mb-8 text-gray-600 dark:text-lighter">
        <span className="text-lg font-semibold text-primary dark:text-light">
          eazy store
        </span>{" "}
        is an initiative by{" "}
        <span className="text-lg font-semibold text-primary dark:text-light">
          Photography by Dehemi Perera
        </span>
        , dedicated to offering you stunning photographs captured with passion and precision!
      </p>

      {/* Why Choose Us Section */}
      <h2 className="text-2xl leading-[32px] font-bold text-primary dark:text-light mb-6">
        Why Choose Us?
      </h2>

      {/* Features */}
      <div className="space-y-8">
        {/* Feature: Premium Quality */}
        <div>
          <h3 className={h3Style}>Premium Quality</h3>
          <p className={pStyle}>
            We strive to provide every customer with the utmost satisfaction by
            delivering high-quality photographic prints crafted with care and attention to detail.
          </p>
        </div>

        {/* Feature: Product Innovation */}
        <div>
          <h3 className={h3Style}>Product Excellence</h3>
          <p className={pStyle}>
            Our photographic prints feature premium matte or glossy finish options and are produced using professional-grade printing technology. Printed on archival-quality paper that resists fading and wear, our prints are designed to preserve your memories and enhance your space for years to come.
          </p>
        </div>

        {/* Feature: Excellent Service */}
        <div>
          <h3 className={h3Style}>Excellent Service</h3>
          <p className={pStyle}>
            Customer satisfaction is our top priority, and we're committed to
            delivering an exceptional shopping experience.
          </p>
        </div>

        {/* Feature: Designs You'll Love */}
        <div>
          <h3 className={h3Style}>Captures You'll Love</h3>
          <p className={pStyle}>
            With a diverse portfolio spanning landscapes, portraits, urban scenes, and candid moments, our collection showcases the beauty of life through the lens. Each photograph tells a story and brings emotion to your walls. And we're just getting started—stay tuned for more breathtaking captures and print options!
          </p>
        </div>
      </div>
    </div>
  );
}