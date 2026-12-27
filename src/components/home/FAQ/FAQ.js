import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import FAQAccordion from "@/components/common/FAQAccordion/FAQAccordion";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import { faqs } from "@/data/faqs";
import "./FAQ.css";

export default function FAQSection() {
  return (
    <section className="section faq-sec">
      <div className="container faq-layout">
        <div className="reveal reveal-left">
          <SectionHeading
            eyebrow="Questions"
            title={<>BEFORE YOU <span className="t-accent">BOOK.</span></>}
            desc="Straight answers on film, coatings, servicing and getting a quote. Still unsure? Ask us directly."
          />
          <FAQAccordion items={faqs} />
        </div>
        <div className="faq-form-col reveal reveal-right">
          <div className="faq-form-head">
            <h3 className="faq-form-title">Ask a question</h3>
            <p className="t-serif-sm">Personal studio response within working hours</p>
          </div>
          <EnquiryForm compact />
        </div>
      </div>
    </section>
  );
}
