import emailjs from "@emailjs/browser";

export const emailConfig = {
  publicKey: "PuPX39kPOA2C6uoTl",
  serviceId: "service_6rct1bf",
  bookingTemplateId: "template_yxpscbu",
  enquiryTemplateId: "template_soq8uag",
};

emailjs.init({ publicKey: emailConfig.publicKey });

export default emailjs;
