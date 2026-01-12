import { HeroSection } from '@/components/sections/HeroSection';
import { Directions } from '@/components/sections/Directions';
import { Calculator } from '@/components/sections/Calculator';
import { CatalogPreview } from '@/components/sections/CatalogPreview';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { LeadForm } from '@/components/sections/LeadForm';
import { SectionSeparator } from '@/components/ui/SectionSeparator';

export default function Home() {
    return (
        <>
            <HeroSection />
            <SectionSeparator />
            <Directions />
            <Calculator />
            <CatalogPreview />
            <ProcessSteps />
            <LeadForm />
        </>
    );
}
