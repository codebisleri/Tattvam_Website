import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const services = [
	[
		"Ayurveda Consultations",
		"Personalised guidance rooted in body constitution, symptoms and lifestyle.",
		"https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=82",
	],
	[
		"Panchakarma",
		"A structured path for purification, restoration and renewed vitality.",
		"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=82",
	],
	[
		"Pranic Healing",
		"Subtle-energy healing supporting physical, emotional and mental wellbeing.",
		"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=82",
	],
];
const packages = [
	"Weight Loss",
	"Bridal Prep",
	"Garbhasamskara",
	"Senior Citizen Care",
	"Monthly Care",
	"Skin & Hair",
	"Peace Package",
	"Seasonal Detox",
	"Couple Infertility Care",
];

export default function Home() {
	return (
		<>
			<section className="hero">
				<div className="container">
					<div className="hero-copy">
						<div className="hero-kicker">Tattvam Ayurveda · Traditional healing</div>
						<h1><em>Home for Healing</em></h1>
						<p className="hero-sub">A thoughtful Ayurvedic approach for restoring balance across body, mind and daily life.</p>
						<div className="hero-actions">
							<Link className="button button-gold" href="/services">Explore Treatments</Link>
							<Link className="button button-outline" href="/contact">Book an Appointment</Link>
						</div>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container intro-grid">
					<div className="image-wrap">
						<div className="portrait-frame">
							<Image
								src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=85"
								alt="Traditional holistic wellness therapy"
								fill
								sizes="(max-width:760px) 100vw, 45vw"
								style={{ objectFit: "cover" }}
							/>
						</div>
						<div className="floating-note">
							<strong>Heal</strong>
							<br />
							the World.
						</div>
					</div>
					<div className="split-copy">
						<span className="eyebrow">The Tattvam Philosophy</span>
						<h2>Care that honours the whole human being</h2>
						<p>
							Tattvam Ayurveda brings together Ayurvedic care, Panchakarma, Pranic
							Healing and conscious lifestyle guidance. Our approach recognises
							that health is not only the absence of illness, but a harmonious
							state across body, mind, relationships and purpose.
						</p>
						<Link className="text-link" href="/why-tattvam">
							Discover why Tattvam{" "}
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</section>
			<section className="section" style={{ background: "#eef0e8" }}>
				<div className="container">
					<SectionHeading
						eyebrow="Ancient Science"
						title="Why choose Ayurveda?"
						text="Ayurveda is an ancient system of health that understands every individual as unique. It looks beyond isolated symptoms to restore balance through nature, rhythm and personalised care."
					/>
					<div className="principles">
						<div className="principle">
							<span>01</span>
							<h3>Individualised</h3>
							<p>
								Care shaped around your constitution, present imbalance and lived
								circumstances.
							</p>
						</div>
						<div className="principle">
							<span>02</span>
							<h3>Root-cause focused</h3>
							<p>
								A holistic lens that considers digestion, energy, emotions, routines
								and environment.
							</p>
						</div>
						<div className="principle">
							<span>03</span>
							<h3>Preventive & restorative</h3>
							<p>
								Daily practices and therapies designed to support resilience and
								lasting wellbeing.
							</p>
						</div>
					</div>
				</div>
			</section>
			<section className="botanical-section section">
				<div className="container">
					<div className="botanical-heading">
						<span className="eyebrow">Rooted in Nature</span>
						<h2>Ayurveda begins with the living wisdom of plants.</h2>
					</div>
					<div className="botanical-grid">
						<article className="botanical-feature">
							<Image
								src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=88"
								alt="Traditional Ayurvedic herbs and spices"
								fill
								sizes="(max-width:760px) 100vw, 42vw"
							/>
							<div>
								<span>01 · Traditional herbs</span>
								<h3>A garden of wellbeing</h3>
							</div>
						</article>
						<div className="botanical-list">
							<article>
								<Image
									src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=86"
									alt="Tulsi-like medicinal green leaves"
									width={240}
									height={180}
								/>
								<div>
									<h3>Tulsi</h3>
									<p>Traditionally valued in everyday Ayurvedic practice.</p>
								</div>
							</article>
							<article>
								<Image
									src="https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=700&q=86"
									alt="Turmeric root and powder"
									width={240}
									height={180}
								/>
								<div>
									<h3>Turmeric</h3>
									<p>A familiar kitchen and traditional wellness ingredient.</p>
								</div>
							</article>
							<article>
								<Image
									src="https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&w=700&q=86"
									alt="Fresh green botanical leaves"
									width={240}
									height={180}
								/>
								<div>
									<h3>Neem & Amla</h3>
									<p>Botanical traditions represented through natural imagery.</p>
								</div>
							</article>
						</div>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<SectionHeading
						eyebrow="Our Approach"
						title="Healing through three dimensions"
					/>
					<div className="card-grid">
						{services.map(([title, text, image], i) => (
							<article className="service-card" key={title}>
								<Image src={image} alt={title} width={700} height={420} />
								<div className="card-body">
									<h3>{title}</h3>
									<p>{text}</p>
									<Link
										className="text-link"
										href={["/ayurveda", "/panchakarma", "/pranic-healing"][i]}
									>
										{title}
										<ArrowRight size={14} />
									</Link>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
			<section className="section dark-section">
				<div className="container">
					<SectionHeading
						eyebrow="Signature Healing"
						title="Restoration, vitality and inner clarity"
						light
					/>
					<div className="care-grid">
						<Link className="care-feature" href="/panchakarma">
							<Image
								src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85"
								alt="Panchakarma wellness therapy"
								fill
							/>
							<div className="care-feature-content">
								<h3>Panchakarma</h3>
								<p>
									A traditional purification and rejuvenation pathway that prepares
									the body for profound restorative change.
								</p>
							</div>
						</Link>
						<Link className="care-feature" href="/conscious-living">
							<Image
								src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85"
								alt="Peaceful nature and conscious living"
								fill
							/>
							<div className="care-feature-content">
								<h3>Conscious Living</h3>
								<p>
									Align everyday choices with natural rhythm through seasonal,
									dietary and mindful practices.
								</p>
							</div>
						</Link>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<SectionHeading
						eyebrow="Personalised Care"
						title="Featured treatment packages"
						text="Explore structured care journeys. Package suitability and duration are determined through consultation and individual needs."
					/>
					<div className="package-grid">
						{packages.map((name, i) => (
							<div className="package" key={name}>
								<span>Care pathway {String(i + 1).padStart(2, "0")}</span>
								<h3>{name}</h3>
								<p>
									{i < 3
										? "A personalised journey designed around a meaningful life stage or health goal."
										: "A structured approach to sustainable wellbeing and seasonal balance."}
								</p>
							</div>
						))}
					</div>
					<div style={{ textAlign: "center", marginTop: "34px" }}>
						<Link className="button button-dark" href="/services">
							View all services & packages
						</Link>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<SectionHeading
						eyebrow="Our Founders"
						title="Guided by purpose, grounded in practice"
					/>
					<div className="founder-grid">
						<article className="founder-card">
							<Image
								src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85"
								alt="Profile placeholder for Dr Vinushree M K S"
								width={500}
								height={700}
							/>
							<div className="founder-info">
								<h3>Dr. Vinushree M.K.S</h3>
								<div className="role">Founder · Tattvam Ayurveda</div>
								<p>
									Advancing a whole-person approach through Ayurveda, healing
									practices and conscious wellbeing.
								</p>
								<Link className="text-link" href="/founders">
									View profile <ArrowRight size={14} />
								</Link>
							</div>
						</article>
						<article className="founder-card">
							<Image
								src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85"
								alt="Profile placeholder for Dr Akshay Kamble"
								width={500}
								height={700}
							/>
							<div className="founder-info">
								<h3>Dr. Akshay Kamble</h3>
								<div className="role">Co-founder · Tattvam Ayurveda</div>
								<p>
									Integrating traditional wisdom with modern understanding for
									thoughtful, personalised care.
								</p>
								<Link className="text-link" href="/founders">
									View profile <ArrowRight size={14} />
								</Link>
							</div>
						</article>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<div className="cta-panel">
						<span className="eyebrow">Begin from where you are</span>
						<h2>
							Online consultations are available for thoughtful, personal
							guidance.
						</h2>
						<p>
							Share your wellbeing goals and take the first step towards a
							considered healing journey.
						</p>
						<Link className="button button-dark" href="/contact">
							Book a Consultation
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
