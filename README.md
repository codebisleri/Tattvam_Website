# Tattvam Health Care Website

Premium Next.js demo for Tattvam Health Care, built with the App Router, TypeScript and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Demo placeholders

- WhatsApp number: `919999999999`
- Email: `contact@tattvamhealthcare.com`
- Founder portraits and clinical photographs are temporary stock/placeholders.
- Enquiry forms are frontend-only demonstrations. They do not send or store data.

Before launch, replace placeholders with client-approved content and configure contact details in `.env.example`.

## Deployment preparation

1. Copy `.env.example` to `.env.local` for local values or add the variables to the hosting provider.
2. Configure the client-owned domain with the provider's DNS instructions.
3. Add HTTPS and production SEO metadata.
4. Replace stock founder images and add real consent-approved photographs.
5. Connect the enquiry form to an approved clinic-owned backend or email service before enabling real submissions.

The project is provider-neutral and can be deployed to Vercel, Netlify or a Node-capable hosting service.
