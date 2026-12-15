import { ReactNode } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { enquiryContent } from '@/components/commons/site';
import EnquiryForm from './LeadForm';
import { cn } from '@/lib/utils';

type Props = Partial<typeof enquiryContent> & {
  form?: ReactNode; // pass your existing form to override the default
  className?: string; // e.g. change the section background per page
};

export default function EnquirySection({
  heading = enquiryContent.heading,
  description = enquiryContent.description,
  address = enquiryContent.address,
  email = enquiryContent.email,
  form,
  className,
}: Props) {
  return (
    <section className={cn('bg-[#f4ebe4] px-4 pb-16 md:pb-24', className)}>
      <div className="mx-auto grid max-w-7xl gap-10 rounded-2xl bg-white p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-md text-sm text-neutral-500">{description}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-serif text-lg text-[#1b2150]">Location:</h3>
              <p className="mt-2 flex gap-2 text-sm text-[#b9825a]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> <span>{address}</span>
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg text-[#1b2150]">Email:</h3>
              <a
                href={`mailto:${email}`}
                className="mt-2 flex gap-2 text-sm break-all text-[#b9825a] hover:underline"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {email}
              </a>
            </div>
          </div>
        </div>
        <div className="self-center">{form ?? <EnquiryForm />}</div>
      </div>
    </section>
  );
}
