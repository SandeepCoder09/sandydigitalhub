'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, FileImage, FileText, LockKeyhole, QrCode, Search, Type, X, Wrench } from 'lucide-react';
import { UniversePageIntro } from './UniversePageIntro';

const tools = [
	{
		href: '/tools/govt-photo-resizer',
		title: 'Govt Job Photo & Signature Resizer',
		category: 'Images',
		description: 'Resize photos and signatures for application specifications.',
		icon: FileImage,
		badge: 'Popular',
	},
	{
		href: '/image-tools/compress',
		title: 'Image Compressor',
		category: 'Images',
		description: 'Reduce image file size directly in your browser.',
		icon: FileImage,
		badge: 'Popular',
	},
	{
		href: '/image-tools/passport-photo',
		title: 'Passport Photo Maker',
		category: 'Images',
		description: 'Prepare standard passport-size photo sheets.',
		icon: FileImage,
	},
	{
		href: '/image-tools/background-remove',
		title: 'Background Remover',
		category: 'Images',
		description: 'Remove a plain background from an image.',
		icon: FileImage,
	},
	{
		href: '/image-tools/convert',
		title: 'Image Format Converter',
		category: 'Images',
		description: 'Convert JPG, PNG, and WebP files.',
		icon: FileImage,
	},
	{
		href: '/image-tools/resize',
		title: 'Image Resizer',
		category: 'Images',
		description: 'Resize images to specific dimensions.',
		icon: FileImage,
	},
	{
		href: '/image-tools/crop',
		title: 'Image Cropper',
		category: 'Images',
		description: 'Crop images with common aspect ratios.',
		icon: FileImage,
	},
	{
		href: '/image-tools/watermark',
		title: 'Watermark Adder',
		category: 'Images',
		description: 'Add a custom text watermark to images.',
		icon: FileImage,
	},
	{
		href: '/image-tools/image-to-pdf',
		title: 'Image to PDF',
		category: 'Documents',
		description: 'Combine image files into a printable PDF.',
		icon: FileText,
	},
	{
		href: '/image-tools/qr-generator',
		title: 'QR & UPI Generator',
		category: 'Utilities',
		description: 'Create a QR code from a URL, text, Wi-Fi, or UPI details.',
		icon: QrCode,
		badge: 'Useful',
	},
	{
		href: '/tools/word-counter',
		title: 'Word & Character Counter',
		category: 'Text',
		description: 'Count words, characters, sentences, and reading time.',
		icon: Type,
		badge: 'Browser based',
	},
	{
		href: '/tools/password-generator',
		title: 'Secure Password Generator',
		category: 'Utilities',
		description: 'Generate passwords with adjustable length and character sets.',
		icon: LockKeyhole,
		badge: 'Browser based',
	},
];
const filters = ['All tools', 'Images', 'Documents', 'Text', 'Utilities'];

export function ToolsDirectory() {
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState('All tools');
	const visibleTools = useMemo(
		() =>
			tools.filter((tool) => {
				const matchesCategory = category === 'All tools' || tool.category === category;
				return (
					matchesCategory &&
					`${tool.title} ${tool.description} ${tool.category}`
						.toLowerCase()
						.includes(query.trim().toLowerCase())
				);
			}),
		[category, query]
	);

	return (
		<div className="universe-page">
			<UniversePageIntro
				eyebrow="Practical little helpers"
				title="Good tools. No fuss."
				description="Find browser utilities for images, documents, writing, and everyday tasks. Your search and filters update instantly; individual tools open in their existing, working experiences."
				index="04"
			/>
			<section className="universe-container universe-tools-directory" id="content">
				<div className="universe-directory-controls">
					<label className="universe-search">
						<Search size={17} />
						<span className="sr-only">Search digital tools</span>
						<input
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Search the toolbox…"
						/>
						{query && (
							<button
								type="button"
								aria-label="Clear search"
								onClick={() => setQuery('')}
							>
								<X size={15} />
							</button>
						)}
					</label>
					<div
						className="universe-filter-list"
						aria-label="Filter tools by category"
					>
						{filters.map((item) => (
							<button
								key={item}
								type="button"
								className={category === item ? 'is-selected' : ''}
								aria-pressed={category === item}
								onClick={() => setCategory(item)}
							>
								{item}
							</button>
						))}
					</div>
				</div>
				<div className="universe-tools-lead">
					<Wrench size={17} />
					<span>
						Tools open their existing functional pages · image workflows process
						in your browser where supported
					</span>
				</div>
				<p className="universe-results-count">
					{visibleTools.length}{' '}
					{visibleTools.length === 1 ? 'tool' : 'tools'} available
				</p>
				{visibleTools.length ? (
					<div className="universe-tool-directory-grid">
						{visibleTools.map(
							({ href, title, description, category: itemCategory, icon: Icon, badge }) => (
								<Link className="universe-tool-directory-card" href={href} key={href}>
									<div>
										<span className="universe-tool-icon tone-cyan">
											<Icon size={19} />
										</span>
										<span className="universe-tool-card-open">
											<ArrowUpRight size={16} />
										</span>
									</div>
									<small>
										{itemCategory}
										{badge ? ` · ${badge}` : ''}
									</small>
									<h2>{title}</h2>
									<p>{description}</p>
									<span className="universe-tool-card-action">
										Open tool <ArrowUpRight size={13} />
									</span>
								</Link>
							)
						)}
					</div>
				) : (
					<div className="universe-empty-state">
						<Search size={22} />
						<h2>No tools found</h2>
						<p>Try a different search or category.</p>
						<button
							type="button"
							onClick={() => {
								setQuery('');
								setCategory('All tools');
							}}
						>
							Clear filters
						</button>
					</div>
				)}
			</section>
		</div>
	);
}
