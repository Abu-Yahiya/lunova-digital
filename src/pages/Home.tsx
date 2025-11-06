import heroBg from '@/assets/hero-bg.jpg';
import PortfolioModal from '@/components/PortfolioModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
	ArrowRight,
	Award,
	Check,
	Code,
	Database,
	ExternalLink,
	Globe,
	GraduationCap,
	Lightbulb,
	Mail,
	MapPin,
	ShoppingCart,
	Target,
	Users,
	Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
	const { toast } = useToast();
	const [selectedProject, setSelectedProject] = useState<any>(null);
	const [modalOpen, setModalOpen] = useState(false);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		company: '',
		service: '',
		message: '',
	});

	const heroRef = useRef<HTMLDivElement>(null);
	const servicesRef = useRef<HTMLDivElement>(null);
	const portfolioRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Ensure DOM is ready
		const timer = setTimeout(() => {
			// Hero animations with stagger
			const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

			heroTimeline
				.fromTo(
					'.hero-badge',
					{ opacity: 0, y: 30 },
					{ opacity: 1, y: 0, duration: 0.8 }
				)
				.fromTo(
					'.hero-title',
					{ opacity: 0, y: 40 },
					{ opacity: 1, y: 0, duration: 0.8 },
					'-=0.4'
				)
				.fromTo(
					'.hero-description',
					{ opacity: 0, y: 30 },
					{ opacity: 1, y: 0, duration: 0.8 },
					'-=0.5'
				)
				.fromTo(
					'.hero-buttons',
					{ opacity: 0, y: 30 },
					{ opacity: 1, y: 0, duration: 0.8 },
					'-=0.5'
				)
				.fromTo(
					'.hero-stat',
					{ opacity: 0, y: 20 },
					{ opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
					'-=0.4'
				);

			// Animate section headers on scroll
			gsap.utils.toArray<HTMLElement>('.section-header').forEach((header) => {
				gsap.fromTo(
					header,
					{ opacity: 0, y: 50 },
					{
						opacity: 1,
						y: 0,
						duration: 1,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: header,
							start: 'top 95%',
							toggleActions: 'play none none none',
						},
					}
				);
			});

			// Service cards with proper stagger
			const serviceCards = gsap.utils.toArray<HTMLElement>('.service-card');
			if (serviceCards.length > 0) {
				gsap.fromTo(
					serviceCards,
					{ opacity: 0, y: 80, scale: 0.95 },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						duration: 0.8,
						stagger: 0.15,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: servicesRef.current,
							start: 'top 90%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Portfolio cards with scale effect
			const portfolioCards = gsap.utils.toArray<HTMLElement>('.portfolio-card');
			if (portfolioCards.length > 0) {
				gsap.fromTo(
					portfolioCards,
					{ opacity: 0, scale: 0.8, y: 60 },
					{
						opacity: 1,
						scale: 1,
						y: 0,
						duration: 0.7,
						stagger: 0.12,
						ease: 'back.out(1.2)',
						scrollTrigger: {
							trigger: portfolioRef.current,
							start: 'top 90%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Process cards animation
			const processCards = gsap.utils.toArray<HTMLElement>('.process-card');
			if (processCards.length > 0) {
				gsap.fromTo(
					processCards,
					{ opacity: 0, x: -50 },
					{
						opacity: 1,
						x: 0,
						duration: 0.8,
						stagger: 0.2,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.process-card',
							start: 'top 90%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Value cards animation
			const valueCards = gsap.utils.toArray<HTMLElement>('.value-card');
			if (valueCards.length > 0) {
				gsap.fromTo(
					valueCards,
					{ opacity: 0, y: 50, rotateX: -15 },
					{
						opacity: 1,
						y: 0,
						rotateX: 0,
						duration: 0.8,
						stagger: 0.15,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.value-card',
							start: 'top 90%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Testimonial cards
			const testimonialCards =
				gsap.utils.toArray<HTMLElement>('.testimonial-card');
			if (testimonialCards.length > 0) {
				gsap.fromTo(
					testimonialCards,
					{ opacity: 0, y: 60 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						stagger: 0.2,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.testimonial-card',
							start: 'top 90%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Logo cloud animation
			const logoTitle = document.querySelector('.logo-cloud-title');
			const logoItems = gsap.utils.toArray<HTMLElement>('.logo-item');
			if (logoTitle) {
				gsap.fromTo(
					logoTitle,
					{ opacity: 0, y: 30 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: logoTitle,
							start: 'top 85%',
							toggleActions: 'play none none none',
						},
					}
				);
			}
			if (logoItems.length > 0) {
				gsap.fromTo(
					logoItems,
					{ opacity: 0, scale: 0.8 },
					{
						opacity: 1,
						scale: 1,
						duration: 0.6,
						stagger: 0.1,
						ease: 'back.out(1.4)',
						scrollTrigger: {
							trigger: '.logo-item',
							start: 'top 85%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Stats animation with counter effect
			const statItems = gsap.utils.toArray<HTMLElement>('.stat-item');
			if (statItems.length > 0) {
				gsap.fromTo(
					statItems,
					{ opacity: 0, scale: 0.5, rotateY: 90 },
					{
						opacity: 1,
						scale: 1,
						rotateY: 0,
						duration: 1,
						stagger: 0.15,
						ease: 'back.out(1.5)',
						scrollTrigger: {
							trigger: '.stat-item',
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);

				// Animate numbers with reveal
				const statNumbers = gsap.utils.toArray<HTMLElement>('.stat-number');
				statNumbers.forEach((number) => {
					gsap.fromTo(
						number,
						{ opacity: 0, y: 20 },
						{
							opacity: 1,
							y: 0,
							duration: 0.8,
							ease: 'power3.out',
							scrollTrigger: {
								trigger: number,
								start: 'top 85%',
								toggleActions: 'play none none none',
							},
						}
					);
				});
			}

			// CTA Section animations
			const ctaTitle = document.querySelector('.cta-title');
			const ctaDescription = document.querySelector('.cta-description');
			const ctaButtons = document.querySelector('.cta-buttons');
			const ctaFeatures = document.querySelector('.cta-features');

			if (ctaTitle) {
				gsap.fromTo(
					ctaTitle,
					{ opacity: 0, y: 40, scale: 0.95 },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						duration: 1,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.cta-section',
							start: 'top 75%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (ctaDescription) {
				gsap.fromTo(
					ctaDescription,
					{ opacity: 0, y: 30 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						delay: 0.2,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.cta-section',
							start: 'top 75%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (ctaButtons) {
				gsap.fromTo(
					ctaButtons,
					{ opacity: 0, y: 30, scale: 0.9 },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						duration: 0.8,
						delay: 0.4,
						ease: 'back.out(1.3)',
						scrollTrigger: {
							trigger: '.cta-section',
							start: 'top 75%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (ctaFeatures) {
				gsap.fromTo(
					ctaFeatures,
					{ opacity: 0 },
					{
						opacity: 1,
						duration: 0.8,
						delay: 0.6,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: '.cta-section',
							start: 'top 75%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Badge items animation
			const badgeItems = gsap.utils.toArray<HTMLElement>('.badge-item');
			if (badgeItems.length > 0) {
				gsap.fromTo(
					badgeItems,
					{ opacity: 0, y: 50, rotateX: -20 },
					{
						opacity: 1,
						y: 0,
						rotateX: 0,
						duration: 0.8,
						stagger: 0.15,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.badge-item',
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// FAQ items animation
			const faqItems = gsap.utils.toArray<HTMLElement>('.faq-item');
			if (faqItems.length > 0) {
				gsap.fromTo(
					faqItems,
					{ opacity: 0, x: -30 },
					{
						opacity: 1,
						x: 0,
						duration: 0.6,
						stagger: 0.1,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: '.faq-item',
							start: 'top 85%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			// Final CTA animations
			const finalCtaBadge = document.querySelector('.final-cta-badge');
			const finalCtaTitle = document.querySelector('.final-cta-title');
			const finalCtaSubtitle = document.querySelector('.final-cta-subtitle');
			const finalCtaText = document.querySelector('.final-cta-text');
			const finalCtaButtons = document.querySelector('.final-cta-buttons');
			const finalCtaFeatures = document.querySelector('.final-cta-features');

			const finalCtaTrigger = document.querySelector('.final-cta');

			if (finalCtaBadge && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaBadge,
					{ opacity: 0, scale: 0.5 },
					{
						opacity: 1,
						scale: 1,
						duration: 0.6,
						ease: 'back.out(2)',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (finalCtaTitle && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaTitle,
					{ opacity: 0, y: 40 },
					{
						opacity: 1,
						y: 0,
						duration: 1,
						delay: 0.2,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (finalCtaSubtitle && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaSubtitle,
					{ opacity: 0, y: 30 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						delay: 0.4,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (finalCtaText && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaText,
					{ opacity: 0 },
					{
						opacity: 1,
						duration: 0.8,
						delay: 0.6,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (finalCtaButtons && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaButtons,
					{ opacity: 0, y: 30, scale: 0.95 },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						duration: 0.8,
						delay: 0.8,
						ease: 'back.out(1.3)',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}

			if (finalCtaFeatures && finalCtaTrigger) {
				gsap.fromTo(
					finalCtaFeatures,
					{ opacity: 0 },
					{
						opacity: 1,
						duration: 0.8,
						delay: 1,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: finalCtaTrigger,
							start: 'top 80%',
							toggleActions: 'play none none none',
						},
					}
				);
			}
		}, 100);

		return () => {
			clearTimeout(timer);
			ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
		};
	}, []);

	const services = [
		{
			icon: <ShoppingCart className='w-10 h-10' />,
			title: 'Ecommerce Solutions',
			description:
				'Build powerful online stores with seamless shopping experiences, secure payment integrations, and inventory management.',
			features: [
				'Custom shopping cart development',
				'Payment gateway integration',
				'Inventory & order management',
				'Multi-vendor marketplace solutions',
			],
		},
		{
			icon: <Code className='w-10 h-10' />,
			title: 'Custom Web Development',
			description:
				'Tailored web solutions built from scratch using cutting-edge technologies to match your unique business requirements.',
			features: [
				'Full-stack web applications',
				'Progressive web apps (PWA)',
				'API development & integration',
				'Responsive design implementation',
			],
		},
		{
			icon: <Database className='w-10 h-10' />,
			title: 'ERP Systems',
			description:
				'Enterprise resource planning solutions for streamlined business operations and real-time analytics.',
			features: [
				'Custom ERP development',
				'Business process automation',
				'Real-time analytics dashboard',
				'Multi-department integration',
			],
		},
		{
			icon: <Globe className='w-10 h-10' />,
			title: 'CMS Development',
			description:
				'Content management systems that make it easy to update and manage your website content without technical knowledge.',
			features: [
				'Custom CMS solutions',
				'Headless CMS implementation',
				'Content workflow automation',
				'SEO-optimized architecture',
			],
		},
		{
			icon: <GraduationCap className='w-10 h-10' />,
			title: 'LMS Platforms',
			description:
				'Complete learning management systems for content creators, educators, and organizations with course management.',
			features: [
				'Course creation & management',
				'Student progress tracking',
				'Video streaming integration',
				'Assessment & quiz systems',
			],
		},
		{
			icon: <Globe className='w-10 h-10' />,
			title: 'WordPress Development',
			description:
				'Custom WordPress solutions including themes, Elementor templates, and plugins for powerful websites.',
			features: [
				'Custom theme development',
				'Plugin development',
				'Elementor Pro templates',
				'WooCommerce customization',
			],
		},
	];

	const portfolio = [
		{
			title: 'Local Boutique - E-commerce Website',
			category: 'Ecommerce',
			description:
				'A clean, modern online store for a local fashion boutique with product catalog and contact features.',
			tags: ['WordPress', 'WooCommerce', 'Responsive Design'],
			image:
				'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
			longDescription:
				'Developed a professional e-commerce website for a local boutique in Dhaka. The site features a clean product catalog, mobile-responsive design, and easy content management for the store owner.',
			client: 'Local Boutique',
			duration: '3 weeks',
			results: [
				'Successfully launched online presence',
				'Mobile-friendly shopping experience',
				'Easy product management for owner',
				'Fast loading performance',
			],
		},
		{
			title: 'Tutor Connect - Educational Website',
			category: 'Education',
			description:
				'A professional website for a tutoring service with course listings and student registration forms.',
			tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
			image:
				'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
			longDescription:
				'Created a clean, professional website for a local tutoring service. Features include course catalog, tutor profiles, and online inquiry forms for prospective students.',
			client: 'Tutor Connect',
			duration: '2 weeks',
			results: [
				'Professional online presence established',
				'Inquiry form integration',
				'Course catalog management',
				'Mobile responsive design',
			],
		},
		{
			title: 'Restaurant Menu & Booking Site',
			category: 'Restaurant',
			description:
				'A beautiful website for a local restaurant featuring menu display and table reservation system.',
			tags: ['WordPress', 'Custom Theme', 'Booking Forms'],
			image:
				'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
			longDescription:
				'Designed and developed a modern website for a local restaurant with digital menu, photo gallery, and table reservation functionality. Easy for the restaurant owner to update daily specials.',
			client: 'Local Restaurant',
			duration: '2 weeks',
			results: [
				'Online reservation system implemented',
				'Digital menu with photos',
				'Mobile-friendly design',
				'Easy content updates for owner',
			],
		},
		{
			title: 'Portfolio Website - Photographer',
			category: 'Portfolio',
			description:
				"A stunning portfolio website showcasing a photographer's work with image galleries.",
			tags: ['HTML', 'CSS', 'JavaScript', 'Lightbox'],
			image:
				'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800',
			longDescription:
				'Created a clean, image-focused portfolio website for a professional photographer. Features include organized galleries, contact form, and responsive design that looks great on all devices.',
			client: 'Professional Photographer',
			duration: '1 week',
			results: [
				'Beautiful image galleries',
				'Fast loading performance',
				'Professional online presence',
				'Contact form integration',
			],
		},
		{
			title: 'Small Business Website',
			category: 'Business',
			description:
				'Professional corporate website for a local consultancy firm with service pages and contact forms.',
			tags: ['WordPress', 'Elementor', 'Contact Forms'],
			image:
				'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
			longDescription:
				'Developed a professional business website featuring company information, services offered, team profiles, and inquiry forms. Clean design that builds trust with potential clients.',
			client: 'Consultancy Firm',
			duration: '2 weeks',
			results: [
				'Professional brand presence',
				'Lead generation forms',
				'Service showcase',
				'SEO optimization',
			],
		},
		{
			title: 'Gym & Fitness Center Website',
			category: 'Fitness',
			description:
				'Dynamic website for a local gym with class schedules, trainer profiles, and membership information.',
			tags: ['WordPress', 'Custom Design', 'Forms'],
			image:
				'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
			longDescription:
				'Built a vibrant website for a local fitness center featuring class timetables, trainer bios, membership plans, and online inquiry forms. Designed to attract new members.',
			client: 'Local Gym',
			duration: '2 weeks',
			results: [
				'Class schedule management',
				'Membership signup forms',
				'Trainer profile showcase',
				'Mobile responsive',
			],
		},
		{
			title: 'NGO Information Website',
			category: 'Non-Profit',
			description:
				'Informational website for a non-profit organization with donation forms and volunteer registration.',
			tags: ['WordPress', 'Payment Integration', 'Forms'],
			image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800',
			longDescription:
				'Created a mission-focused website for an NGO including information about their programs, success stories, donation system, and volunteer signup forms.',
			client: 'Local NGO',
			duration: '3 weeks',
			results: [
				'Online donation system',
				'Volunteer registration',
				'Program information display',
				'Impact stories showcase',
			],
		},
	];

	const stats = [
		{ value: '15+', label: 'Projects Completed' },
		{ value: '10+', label: 'Happy Clients' },
		{ value: '2+', label: 'Years Experience' },
		{ value: '100%', label: 'Client Satisfaction' },
	];

	const process = [
		{
			step: '01',
			title: 'Discussion',
			description: 'Before we build, we talk — to align, explore, and define.',
		},
		{
			step: '02',
			title: 'BrainStorming and Sketching',
			description: 'Brainstorming sparks ideas; sketching gives them life.',
		},
		{
			step: '03',
			title: 'Development & Testing',
			description:
				"Our goals is to stisfy our client , so we will discuss every single process . or whole project .we won't move forward without your satisfaction",
		},
		{
			step: '04',
			title: 'Launch & Support',
			description:
				'We deploy your project smoothly and provide ongoing maintenance, updates, and technical support as needed.',
		},
	];

	const testimonials = [
		{
			quote:
				'LunovaDigital created a beautiful website for our boutique. They were professional, responsive, and delivered exactly what we needed. The website has helped us reach more customers online!',
			author: 'Ayesha Rahman',
			role: 'Owner, Local Boutique',
			rating: 5,
		},
		{
			quote:
				'Great experience working with this team. They built our restaurant website quickly and the design looks amazing. Easy to update and our customers love it!',
			author: 'Karim Ahmed',
			role: 'Restaurant Owner',
			rating: 5,
		},
		{
			quote:
				'Outstanding work! They developed our e-commerce store with all the features we needed. The team was patient with our requests and delivered a fantastic product.',
			author: 'Fatima Chowdhury',
			role: 'CEO, Fashion Store',
			rating: 5,
		},
		{
			quote:
				"Professional and reliable. They built our educational platform with a modern design. The students love the interface and it's very easy to manage. Highly recommend their services!",
			author: 'Rafiq Hasan',
			role: 'Director, Learning Center',
			rating: 5,
		},
	];

	const values = [
		{
			icon: <Target className='w-8 h-8' />,
			title: 'Mission-Driven',
			description:
				'Committed to delivering exceptional digital solutions that drive real business results.',
		},
		{
			icon: <Users className='w-8 h-8' />,
			title: 'Client-Focused',
			description:
				'Your success is our success. We work closely with you to achieve your goals.',
		},
		{
			icon: <Lightbulb className='w-8 h-8' />,
			title: 'Innovation First',
			description:
				'We stay ahead of technology trends to provide cutting-edge solutions.',
		},
		{
			icon: <Award className='w-8 h-8' />,
			title: 'Quality Assured',
			description:
				'Every project undergoes rigorous testing to ensure the highest standards.',
		},
	];

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		// Show loading state
		toast({
			title: 'Sending...',
			description: 'Please wait while we send your message.',
		});

		try {
			const response = await fetch(
				`${import.meta.env.VITE_API_URL}/api/contact`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify(formData),
				}
			);

			const data = await response.json();

			if (response.ok && data.success) {
				toast({
					title: 'Message Sent!',
					description: data.message || "We'll get back to you within 24 hours.",
				});

				// Reset form
				setFormData({
					name: '',
					email: '',
					phone: '',
					company: '',
					service: '',
					message: '',
				});
			} else {
				toast({
					title: 'Error',
					description:
						data.message || 'Failed to send message. Please try again.',
					variant: 'destructive',
				});
			}
		} catch (error) {
			console.error('Error sending message:', error);
			toast({
				title: 'Error',
				description:
					'Failed to send message. Please make sure the server is running.',
				variant: 'destructive',
			});
		}
	};

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const openProjectModal = (project: any) => {
		setSelectedProject(project);
		setModalOpen(true);
	};

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<main>
			{/* Hero Section */}
			<section
				ref={heroRef}
				id='home'
				className='relative min-h-screen flex items-center justify-center overflow-hidden'
			>
				<div className='absolute inset-0 z-0'>
					<img
						src={heroBg}
						alt='Digital innovation'
						className='w-full h-full object-cover opacity-5'
					/>
					<div className='absolute inset-0 bg-background'></div>
				</div>

				<div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-20 max-w-6xl'>
					<div className='hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8'>
						<Zap className='w-4 h-4 text-primary' />
						<span className='text-sm font-medium text-primary'>
							Custom Innovations and Solutions
						</span>
					</div>

					<h1 className='hero-title font-bold mb-6'>
						Innovation, crafted to
						<span className='block mt-2 text-primary'>match your essence.</span>
					</h1>

					<p className='hero-description text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed'>
						Transforming your vision into exceptional digital experiences —
						crafted with precision, driven by innovation and technology.
					</p>

					<div className='hero-buttons flex flex-col sm:flex-row gap-4 justify-center items-center'>
						<Button
							size='lg'
							className='text-base px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground shadow-medium hover:shadow-strong transition-all duration-300'
							onClick={() => scrollToSection('contact')}
						>
							Start Your Project <ArrowRight className='ml-2 w-4 h-4' />
						</Button>
						<Button
							variant='outline'
							size='lg'
							className='text-base px-8 h-12 border-2 border-border hover:border-primary hover:bg-primary/5 transition-all duration-300'
							onClick={() => scrollToSection('portfolio')}
						>
							Explore Our Work
						</Button>
					</div>

					<div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-24'>
						{stats.map((stat, index) => (
							<div
								key={index}
								className='hero-stat text-center group cursor-default'
							>
								<div className='text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300'>
									{stat.value}
								</div>
								<div className='text-sm text-muted-foreground tracking-wide uppercase'>
									{stat.label}
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Services Section */}
			<section ref={servicesRef} id='services' className='py-32 scroll-mt-16'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>Services</span>
						</div>
						<h2 className='font-bold mb-4'>What we do best</h2>
						<p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							Comprehensive digital solutions designed to elevate your business
						</p>
					</div>

					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
						{services.map((service, index) => (
							<Card
								key={index}
								className='service-card group hover:shadow-strong transition-all duration-300 hover:-translate-y-1 border-border bg-card hover:border-primary/50'
							>
								<CardContent className='p-8'>
									<div className='text-primary mb-6 group-hover:scale-110 transition-transform duration-300'>
										{service.icon}
									</div>
									<h3 className='text-xl font-bold mb-3 group-hover:text-primary transition-colors'>
										{service.title}
									</h3>
									<p className='text-muted-foreground mb-6 leading-relaxed'>
										{service.description}
									</p>
									<ul className='space-y-3'>
										{service.features.map((feature, idx) => (
											<li
												key={idx}
												className='flex items-start gap-3 text-sm text-muted-foreground'
											>
												<Check className='w-4 h-4 text-success flex-shrink-0 mt-0.5' />
												<span>{feature}</span>
											</li>
										))}
									</ul>
								</CardContent>
							</Card>
						))}
					</div>

					<div className='text-center mt-16'>
						<Button
							size='lg'
							className='px-8 h-12 bg-primary hover:bg-primary/90 shadow-medium hover:shadow-strong transition-all duration-300'
							onClick={() => scrollToSection('contact')}
						>
							Start Your Project <ArrowRight className='ml-2 w-4 h-4' />
						</Button>
					</div>
				</div>
			</section>

			{/* Portfolio Section */}
			<section
				ref={portfolioRef}
				id='portfolio'
				className='py-32 scroll-mt-16 bg-secondary/50'
			>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>
								Portfolio
							</span>
						</div>
						<h2 className='font-bold mb-4'>Featured work</h2>
						<p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							Discover how we've helped ambitious companies achieve exceptional
							digital outcomes
						</p>
					</div>

					<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
						{portfolio.map((project, index) => (
							<Card
								key={index}
								className='portfolio-card group overflow-hidden hover:shadow-strong transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border bg-card hover:border-primary/50'
								onClick={() => openProjectModal(project)}
							>
								<div className='relative h-64 overflow-hidden bg-muted'>
									<img
										src={project.image}
										alt={project.title}
										className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
									/>
									<div className='absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8'>
										<Button
											variant='secondary'
											size='sm'
											className='shadow-medium bg-card'
										>
											View Details <ExternalLink className='ml-2 w-4 h-4' />
										</Button>
									</div>
								</div>
								<CardContent className='p-6'>
									<h3 className='text-xl font-bold mb-2 group-hover:text-primary transition-colors'>
										{project.title}
									</h3>
									<p className='text-muted-foreground mb-4 text-sm leading-relaxed'>
										{project.description}
									</p>
									<div className='flex flex-wrap gap-2'>
										{project.tags.slice(0, 3).map((tag, idx) => (
											<span
												key={idx}
												className='text-xs px-3 py-1 bg-primary/10 text-primary rounded-full font-medium'
											>
												{tag}
											</span>
										))}
										{project.tags.length > 3 && (
											<span className='text-xs px-3 py-1 bg-accent/10 text-accent rounded-full font-medium'>
												+{project.tags.length - 3}
											</span>
										)}
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Strong CTA Section */}
			<section className='cta-section py-24 bg-card border-y border-border relative overflow-hidden'>
				<div className='absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5'></div>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10 text-center'>
					<h2 className='cta-title text-4xl md:text-5xl font-bold mb-6 text-foreground'>
						Ready to Build Your Website?
					</h2>
					<p className='cta-description text-xl mb-10 text-muted-foreground max-w-2xl mx-auto'>
						Let's discuss your project and how we can help bring your ideas to
						life. Get a free quote today.
					</p>
					<div className='cta-buttons flex flex-col sm:flex-row gap-4 justify-center items-center'>
						<Button
							size='lg'
							className='text-base px-10 h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-strong text-lg font-semibold'
							onClick={() => scrollToSection('contact')}
						>
							Get Free Quote
						</Button>
						<Button
							size='lg'
							variant='outline'
							className='text-base px-10 h-14 border-2 border-border hover:border-primary hover:bg-primary/5 text-lg font-semibold'
							onClick={() => scrollToSection('portfolio')}
						>
							View Our Work
						</Button>
					</div>
					<p className='cta-features mt-8 text-sm text-muted-foreground'>
						✓ Free consultation ✓ Affordable pricing ✓ Fast response
					</p>
				</div>
			</section>

			{/* Process Section */}
			<section id='process' className='py-32 scroll-mt-16'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>Process</span>
						</div>
						<h2 className='font-bold mb-4'>How we work</h2>
						<p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							A proven methodology refined over 150+ successful projects
						</p>
					</div>

					<div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
						{process.map((phase, index) => (
							<Card
								key={index}
								className='process-card text-center hover:shadow-strong transition-all duration-300 hover:-translate-y-1 border-border bg-card hover:border-primary/50 relative'
							>
								<CardContent className='p-8'>
									<div className='text-7xl font-bold text-primary/30 mb-4 leading-none'>
										{phase.step}
									</div>
									<h3 className='text-lg font-bold mb-3'>{phase.title}</h3>
									<p className='text-muted-foreground text-sm leading-relaxed'>
										{phase.description}
									</p>
								</CardContent>
								{index < process.length - 1 && (
									<div className='hidden lg:block absolute top-1/2 -right-3 w-6 h-6'>
										<ArrowRight className='w-4 h-4 text-primary/30' />
									</div>
								)}
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Why Choose Us Section */}
			<section id='about' className='py-32 scroll-mt-16 bg-secondary/50'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>About Us</span>
						</div>
						<h2 className='font-bold mb-4'>Why choose Lunova</h2>
						<p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							The principles and values that define our approach to every
							project
						</p>
					</div>

					<div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
						{values.map((value, index) => (
							<Card
								key={index}
								className='value-card group text-center hover:shadow-strong transition-all duration-300 hover:-translate-y-1 border-border bg-card hover:border-primary/50'
							>
								<CardContent className='p-8'>
									<div className='inline-block text-primary mb-6 group-hover:scale-110 transition-transform duration-300'>
										{value.icon}
									</div>
									<h3 className='text-lg font-bold mb-3'>{value.title}</h3>
									<p className='text-muted-foreground text-sm leading-relaxed'>
										{value.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Testimonials Section */}
			<section id='testimonials' className='py-32 scroll-mt-16'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>
								Testimonials
							</span>
						</div>
						<h2 className='font-bold mb-4'>Trusted by industry leaders</h2>
						<p className='text-lg text-muted-foreground'>
							Real results from real partnerships
						</p>
					</div>

					<div className='max-w-5xl mx-auto'>
						<Carousel
							opts={{
								align: 'start',
								loop: true,
							}}
							className='w-full'
						>
							<CarouselContent>
								{testimonials.map((testimonial, index) => (
									<CarouselItem
										key={index}
										className='md:basis-1/2 lg:basis-1/2'
									>
										<div className='p-2'>
											<Card className='testimonial-card hover:shadow-strong transition-all duration-300 border-border bg-card hover:border-primary/50 h-full'>
												<CardContent className='p-8'>
													<div className='flex mb-6'>
														{[...Array(testimonial.rating)].map((_, i) => (
															<span key={i} className='text-primary text-lg'>
																★
															</span>
														))}
													</div>
													<p className='text-muted-foreground mb-8 leading-relaxed min-h-[120px]'>
														"{testimonial.quote}"
													</p>
													<div className='flex items-center gap-3 pt-4 border-t border-border'>
														<div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold'>
															{testimonial.author.charAt(0)}
														</div>
														<div>
															<div className='font-bold text-sm'>
																{testimonial.author}
															</div>
															<div className='text-xs text-muted-foreground'>
																{testimonial.role}
															</div>
														</div>
													</div>
												</CardContent>
											</Card>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
							<CarouselPrevious className='hidden md:flex' />
							<CarouselNext className='hidden md:flex' />
						</Carousel>
					</div>
				</div>
			</section>

			{/* FAQ Section - Boosts conversions by addressing concerns */}
			<section className='py-32 bg-card'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>FAQ</span>
						</div>
						<h2 className='font-bold mb-4 text-foreground'>
							Frequently Asked Questions
						</h2>
						<p className='text-lg text-muted-foreground'>
							Everything you need to know about working with us
						</p>
					</div>

					<div className='space-y-4'>
						{[
							{
								q: 'How long does a typical project take?',
								a: "Most small to medium websites take 1-3 weeks to complete. We'll provide a clear timeline after discussing your specific requirements.",
							},
							{
								q: 'What is your pricing structure?',
								a: "Our pricing is affordable and transparent, tailored to your project needs. Contact us for a free quote - we'll discuss your requirements and provide a clear estimate.",
							},
							{
								q: 'Do you provide ongoing support?',
								a: "Yes! We offer website maintenance and support services. We'll make sure you know how to update your site, and we're available for any help you need.",
							},
							{
								q: 'What technologies do you work with?',
								a: "We work with WordPress, HTML/CSS/JavaScript, and other modern web technologies. We'll recommend the best solution based on your needs and budget.",
							},
							{
								q: 'Why should we choose LunovaDigital?',
								a: "We're a dedicated team focused on delivering quality websites at affordable prices. We work closely with our clients, communicate clearly, and deliver on time.",
							},
						].map((faq, index) => (
							<details
								key={index}
								className='faq-item group border border-border rounded-lg bg-background hover:border-primary/50 hover:shadow-medium transition-all duration-300'
							>
								<summary className='flex items-center justify-between p-6 cursor-pointer list-none'>
									<span className='font-semibold text-lg text-foreground'>
										{faq.q}
									</span>
									<span className='text-primary transition-transform duration-300 group-open:rotate-180'>
										<svg
											className='w-5 h-5'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M19 9l-7 7-7-7'
											/>
										</svg>
									</span>
								</summary>
								<div className='px-6 pb-6 text-muted-foreground leading-relaxed'>
									{faq.a}
								</div>
							</details>
						))}
					</div>
				</div>
			</section>

			{/* Contact Section */}
			<section id='contact' className='py-32 scroll-mt-16 bg-secondary/50'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'>
					<div className='section-header text-center mb-20'>
						<div className='inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6'>
							<span className='text-sm font-medium text-primary'>Contact</span>
						</div>
						<h2 className='font-bold mb-4'>Let's build something amazing</h2>
						<p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							Ready to transform your digital presence? Get in touch and let's
							discuss your vision
						</p>
					</div>

					<div className='grid lg:grid-cols-3 gap-8'>
						<div className='space-y-6'>
							{[
								{
									icon: <Mail className='w-5 h-5' />,
									title: 'Email',
									content: 'lunovadigital031@gmail.com',
									link: 'mailto:lunovadigital031@gmail.com',
								},
								{
									icon: <MapPin className='w-5 h-5' />,
									title: 'Location',
									content: 'Dhaka, Bangladesh',
									link: '#',
								},
							].map((info, index) => (
								<Card
									key={index}
									className='hover:shadow-premium transition-all duration-500 border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30'
								>
									<CardContent className='p-6'>
										<div className='flex items-start gap-4'>
											<div className='w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0'>
												{info.icon}
											</div>
											<div>
												<h3 className='font-bold text-sm mb-1.5'>
													{info.title}
												</h3>
												{info.link.startsWith('#') ? (
													<p className='text-sm text-foreground/60'>
														{info.content}
													</p>
												) : (
													<a
														href={info.link}
														className='text-sm text-foreground/60 hover:text-primary transition-colors'
													>
														{info.content}
													</a>
												)}
											</div>
										</div>
									</CardContent>
								</Card>
							))}
						</div>

						<div className='lg:col-span-2'>
							<Card className='border-border/50 bg-card/50 backdrop-blur-sm'>
								<CardContent className='p-8'>
									<h3 className='text-2xl font-bold mb-8'>Send us a message</h3>
									<form onSubmit={handleSubmit} className='space-y-6'>
										<div className='grid md:grid-cols-2 gap-6'>
											<div className='space-y-2'>
												<Label htmlFor='name' className='text-sm font-medium'>
													Full Name *
												</Label>
												<Input
													id='name'
													name='name'
													value={formData.name}
													onChange={handleChange}
													placeholder='John Doe'
													className='h-11'
													required
												/>
											</div>
											<div className='space-y-2'>
												<Label htmlFor='email' className='text-sm font-medium'>
													Email Address *
												</Label>
												<Input
													id='email'
													name='email'
													type='email'
													value={formData.email}
													onChange={handleChange}
													placeholder='john@example.com'
													className='h-11'
													required
												/>
											</div>
										</div>

										<div className='grid md:grid-cols-2 gap-6'>
											<div className='space-y-2'>
												<Label htmlFor='phone' className='text-sm font-medium'>
													Phone Number
												</Label>
												<Input
													id='phone'
													name='phone'
													type='tel'
													value={formData.phone}
													onChange={handleChange}
													placeholder='+1 (555) 123-4567'
													className='h-11'
												/>
											</div>
											<div className='space-y-2'>
												<Label
													htmlFor='company'
													className='text-sm font-medium'
												>
													Company Name
												</Label>
												<Input
													id='company'
													name='company'
													value={formData.company}
													onChange={handleChange}
													placeholder='Your Company'
													className='h-11'
												/>
											</div>
										</div>

										<div className='space-y-2'>
											<Label htmlFor='service' className='text-sm font-medium'>
												Service Interested In
											</Label>
											<select
												id='service'
												name='service'
												value={formData.service}
												onChange={handleChange}
												className='w-full h-11 px-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0'
											>
												<option value=''>Select a service</option>
												<option value='ecommerce'>Ecommerce Solutions</option>
												<option value='custom'>Custom Development</option>
												<option value='erp'>ERP Systems</option>
												<option value='cms'>CMS Development</option>
												<option value='lms'>LMS Platforms</option>
												<option value='wordpress'>WordPress Development</option>
											</select>
										</div>

										<div className='space-y-2'>
											<Label htmlFor='message' className='text-sm font-medium'>
												Message *
											</Label>
											<Textarea
												id='message'
												name='message'
												value={formData.message}
												onChange={handleChange}
												placeholder='Tell us about your project...'
												rows={6}
												required
											/>
										</div>

										<Button
											type='submit'
											size='lg'
											className='w-full h-12 shadow-strong hover:shadow-premium transition-all duration-300'
										>
											Send Message <ArrowRight className='ml-2 w-4 h-4' />
										</Button>
									</form>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</section>

			{/* Final CTA */}
			<section className='final-cta py-24 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-y border-border'>
				<div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center'>
					<div className='final-cta-badge inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6'>
						<span className='text-sm font-semibold text-primary'>
							Let's Work Together
						</span>
					</div>
					<h2 className='final-cta-title text-4xl md:text-5xl font-bold mb-6 text-foreground'>
						Ready to Start Your Project?
					</h2>
					<p className='final-cta-subtitle text-xl mb-4 text-foreground/80 max-w-2xl mx-auto'>
						We'd love to hear about your project and discuss how we can help
						bring it to life.
					</p>
					<p className='final-cta-text text-lg mb-10 text-muted-foreground'>
						Get in touch today for a free consultation and quote.
					</p>
					<div className='final-cta-buttons flex flex-col sm:flex-row gap-4 justify-center mb-8'>
						<Button
							size='lg'
							className='text-base px-10 h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-strong text-lg font-semibold'
							onClick={() => scrollToSection('contact')}
						>
							Contact Us
						</Button>
						<Button
							size='lg'
							variant='outline'
							className='text-base px-10 h-14 border-2 border-border hover:border-primary hover:bg-primary/5 text-lg font-semibold'
							onClick={() => scrollToSection('portfolio')}
						>
							View Portfolio
						</Button>
					</div>
					<div className='final-cta-features flex flex-wrap justify-center gap-6 text-sm text-muted-foreground'>
						<div className='flex items-center gap-2'>
							<Check className='w-5 h-5 text-success' />
							<span>Free consultation</span>
						</div>
						<div className='flex items-center gap-2'>
							<Check className='w-5 h-5 text-success' />
							<span>Affordable pricing</span>
						</div>
						<div className='flex items-center gap-2'>
							<Check className='w-5 h-5 text-success' />
							<span>Quick response time</span>
						</div>
					</div>
				</div>
			</section>

			<PortfolioModal
				project={selectedProject}
				open={modalOpen}
				onOpenChange={setModalOpen}
			/>
		</main>
	);
};

export default Home;
