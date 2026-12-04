import type { Industry } from "@/lib/projects";

/** Short, factual blurbs for each industry page. */
export const industryCopy: Record<Industry, { blurb: string; needs: string[] }> = {
  Legal: {
    blurb: "Law firm websites that explain practice areas plainly, build trust at first glance and turn visitors into consultations.",
    needs: ["Practice area pages people can scan", "Attorney profiles and credentials", "Consultation forms that reach the right inbox", "Clear calls to action on every page"],
  },
  "E-commerce": {
    blurb: "Online stores and product sites set up to sell: clean product pages, simple checkout and the payments and shipping configured.",
    needs: ["Product pages with variants and photos", "Checkout, payments and shipping rates", "Collections and search that help people find things", "Order emails and policies in place"],
  },
  "Health & Wellness": {
    blurb: "Sites for clinics, coaches, gyms and practitioners that feel calm and credible and make booking the easy next step.",
    needs: ["Services and programmes explained simply", "Booking and enquiry flows", "Practitioner and coach profiles", "Privacy-minded forms"],
  },
  "Home & Trade": {
    blurb: "Websites for contractors and local service businesses that show the work, list the services and bring in quote requests.",
    needs: ["Service and area pages", "Project galleries", "Quote request forms", "Local search basics"],
  },
  "Hospitality & Travel": {
    blurb: "Rentals, retreats, cafes and venues presented the way guests want to see them: photos first, then simple booking.",
    needs: ["Photo-led layouts", "Menus, rooms or amenities pages", "Booking links and enquiry forms", "Location and opening details"],
  },
  "Education & Publishing": {
    blurb: "Sites for authors, educators and course creators that present books, classes and programmes clearly and sell them simply.",
    needs: ["Book and course catalogues", "Class schedules and sign ups", "Author and teacher profiles", "Newsletter capture"],
  },
  "Professional Services": {
    blurb: "Consultancies, agencies and specialist firms with sites that explain what they do, who they help and how to start.",
    needs: ["Service pages with clear outcomes", "Team and credentials", "Lead forms and booking", "Insights or resources sections"],
  },
};
