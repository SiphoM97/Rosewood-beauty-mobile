import Image from 'next/image';

const FeatureSectionDesktop = () => {
  return (
    <div className="relative pt-40 pb-[20px] overflow-hidden">
      {/* Background Oval */}
      <div className="absolute inset-0 z-0 top-0">
        <div className="absolute inset-x-0 top-0 h-[1200px] bg-[#f0e4de] rounded-[50%] transform translate-y-[133px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Text */}
        <div
          className="text-center mb-16 mx-auto"
          style={{
            width: '713px',
            height: '209px',
            fontFamily: "'Playfair Display', serif",
            color: '#5a3e36',
            fontSize: '48px',
            lineHeight: '1.2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transform: 'translateY(-100px)',
          }}
        >
          “Beauty elevated, luxury experienced. Personalized treatments crafted to reveal the most radiant version of you.”
        </div>

        {/* Images Container */}
        <div className="relative h-[1200px] w-full">
          {/* Feature 1 */}
          <div className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[calc(50%+260px)] w-[450px] h-[795px] rounded-full overflow-hidden shadow-lg">
            <Image src="/images/feature1.jpg" alt="Feature 1" fill className="object-cover" />
          </div>

          {/* 3rd paragraph */}
          <div
            className="absolute z-30"
            style={{
              left: '50%',
              top: 'calc(50% + 210px)',
              width: '320px',
              fontFamily: "'Playfair Display', serif",
              color: '#5a3e36',
              fontSize: '16px',
              lineHeight: '1.15',
              display: 'flex',
              alignItems: 'center',
              textAlign: 'left',
              transform: 'translateX(-50%)',
            }}
          >
            Experience the art of tranquility.  
            Let each moment wash over you with gentle grace.  
            Pause, reflect, and let your senses awaken.  
            This is your time to flourish, to glow, to thrive.  
            Beauty and serenity entwined, just for you.
          </div>

          {/* Feature 2 */}
          <div className="absolute z-20 top-[-25%] left-[-10%] translate-y-[720px] w-[300px] h-[450px] rounded-full overflow-hidden shadow-lg">
            <Image src="/images/feature2.jpg" alt="Feature 2" fill className="object-cover" />
          </div>

          {/* paragraph between feature2 & feature3 (kept exactly) */}
          <div
            className="absolute z-30"
            style={{
              left: '-6%',
              top: '7px',
              width: '321px',
              height: '170px',
              fontFamily: "'Playfair Display', serif",
              color: '#5a3e36',
              fontSize: '16px',
              lineHeight: '1.15',
              display: 'flex',
              alignItems: 'center',
              textAlign: 'left',
            }}
          >
            Indulge in intentional calm.  
            Melt into peaceful stillness.  
            Reconnect with your feminine softness.  
            Allow yourself to breathe, soften, receive.  
            This is your sanctuary, your reset, your rebirth.  
            Luxury is here – and it is for you.
          </div>

          {/* Feature 4 */}
          <div className="absolute z-20 top-[-25%] right-[0%] translate-y-[100px] translate-x-[150px] w-[316px] h-[475px] rounded-full overflow-hidden shadow-lg">
            <Image src="/images/feature4.jpg" alt="Feature 4" fill className="object-cover" />
          </div>

          {/* paragraph below feature 4 */}
          <div
            className="absolute z-30"
            style={{
              left: 'calc(55% + 250px)',
              top: '330px',
              width: '300px',
              fontFamily: "'Playfair Display', serif",
              color: '#5a3e36',
              fontSize: '16px',
              lineHeight: '1.15',
              display: 'flex',
              alignItems: 'center',
              textAlign: 'left',
            }}
          >
            Surrender to serene moments.  
            Feel the gentle embrace of peace.  
            Nourish your inner calm and let go.  
            This space is yours to recharge and bloom.  
            Elegance surrounds you – and it belongs to you.
          </div>

          {/* Feature 6 */}
          <div className="absolute z-20 top-1/2 right-[-20%] transform -translate-y-1/2 translate-y-[30px] translate-x-[-320px] w-[150px] h-[225px] rounded-full overflow-hidden shadow-lg">
            <Image src="/images/feature6.jpg" alt="Feature 6" fill className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureSectionMobile = () => {
  return (
    <div className="relative pt-16 pb-16 overflow-hidden bg-[#f0e4de]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Text */}
        <div className="text-center mb-12 font-serif text-[#5a3e36] text-3xl leading-snug">
          “Beauty elevated, luxury experienced. Personalized treatments crafted to reveal the most radiant version of you.”
        </div>

        {/* Feature 1 */}
        <div className="mb-8">
          <div className="w-full h-[300px] rounded-full overflow-hidden shadow-lg mb-4 relative">
            <Image src="/images/feature1.jpg" alt="Feature 1" layout="fill" objectFit="cover" />
          </div>
          <p className="text-[#5a3e36] font-serif text-base leading-relaxed">
            Experience the art of tranquility.  
            Let each moment wash over you with gentle grace.  
            Pause, reflect, and let your senses awaken.  
            This is your time to flourish, to glow, to thrive.  
            Beauty and serenity entwined, just for you.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="mb-8">
          <div className="w-full h-[250px] rounded-full overflow-hidden shadow-lg mb-4 relative">
            <Image src="/images/feature2.jpg" alt="Feature 2" layout="fill" objectFit="cover" />
          </div>
          <p className="text-[#5a3e36] font-serif text-base leading-relaxed">
            Indulge in intentional calm.  
            Melt into peaceful stillness.  
            Reconnect with your feminine softness.  
            Allow yourself to breathe, soften, receive.  
            This is your sanctuary, your reset, your rebirth.  
            Luxury is here – and it is for you.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="mb-8">
          <div className="w-full h-[300px] rounded-full overflow-hidden shadow-lg mb-4 relative">
            <Image src="/images/feature4.jpg" alt="Feature 3" layout="fill" objectFit="cover" />
          </div>
          <p className="text-[#5a3e36] font-serif text-base leading-relaxed">
            Surrender to serene moments.  
            Feel the gentle embrace of peace.  
            Nourish your inner calm and let go.  
            This space is yours to recharge and bloom.  
            Elegance surrounds you – and it belongs to you.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="mb-8">
          <div className="w-full h-[180px] rounded-full overflow-hidden shadow-lg mb-4 relative">
            <Image src="/images/feature6.jpg" alt="Feature 4" layout="fill" objectFit="cover" />
          </div>
        </div>
      </div>
    </div>
  );
};


const FeatureSection = () => {
    return (
        <>
            <div className="hidden md:block">
                <FeatureSectionDesktop />
            </div>
            <div className="md:hidden">
                <FeatureSectionMobile />
            </div>
        </>
    )
}


export default FeatureSection;