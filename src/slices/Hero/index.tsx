import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { PrismicNextImage } from '@prismicio/next';
import { PrismicRichText } from '@prismicio/react';
import { Container } from '@/components/Container';

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <Container
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative min-h-screen overflow-hidden"
    >
      <PrismicNextImage
        field={slice.primary.image}
        fallbackAlt=""
        preload
        fill
      />
      <PrismicRichText field={slice.primary.heading} />
    </Container>
  );
};

export default Hero;
